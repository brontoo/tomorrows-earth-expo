"""Orchestration and acoustic modelling for Tidal Light, the original game score.

Render offline with NumPy and SciPy. All run-time audio is included in music/.
The 6/8-like subdivisions sit across common time at 80 beats per minute.
"""
import math, subprocess, warnings
from functools import lru_cache
from pathlib import Path
from fractions import Fraction
import numpy as np
from scipy import signal as sp
from scipy.io import wavfile

studio = Path(__file__).resolve().parent
music = studio.parent / 'music'
music.mkdir(exist_ok=True)
rate = 32000
beat = .75
rng = np.random.default_rng(7025)
rand = rng.uniform
pi = math.pi
warnings.filterwarnings('ignore',category=wavfile.WavFileWarning)
def clock(seconds):
    return np.arange(round(seconds*rate),dtype=np.float64)/rate

def m(note):
    if isinstance(note,(int,float)): return note
    return (int(note[-1])+1)*12+dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[note[0]]+note.count('#')-note.count('b')

def eq(x,low=45,high=13800):
    return sp.sosfilt(sp.butter(2,[low,high],btype='bandpass',fs=rate,output='sos'),x,axis=0)
def db(x): return 10**(x/20)
def unit(x,percussive=False):
    # Match the loudest 80 ms, retaining performance attacks and decays.
    hop=min(len(x),int((.045 if percussive else .105)*rate))
    power=(x[:len(x)//hop*hop].reshape(-1,hop)**2).mean(axis=1)
    return x / np.sqrt(power.max()+1e-15)
def env(t,attack,release):
    return np.sin(pi/2*np.minimum(1,t/attack))**2*np.sin(pi/2*np.minimum(1,(t[-1]-t)/release))**2
def stereo(x,pan):
    return x[:,None]*np.array([math.sqrt(.5-.5*pan),math.sqrt(.5+.5*pan)])[None,:]

# VSCO 2 labels middle C differently in the string and keyboard folders.
names = {}
for path in sorted((studio/'library').glob('*.wav')):
    inst,note=path.stem.split('-')
    if inst in ['violin','cello','viola','piano','harp']:
        names.setdefault(inst,{})[m(note)+(12 if inst in ('violin','cello','viola') else 0)]=path.stem
@lru_cache(maxsize=60)
def raw(name):
    sr,x=wavfile.read(studio/'library'/(name+'.wav'))
    x=x.astype('float64')
    if x.ndim==2: x=x.mean(1)
    x/=max(abs(x))
    start=max(0,np.argmax(abs(x)>.017)-round(.005*sr))
    return x[start:],sr

@lru_cache(maxsize=160)
def played(inst,n):
    if inst in ['drum','shaker']:
        sample=inst+'-'+str(n)
        ratio=1
    else:
        ref=min(names[inst],key=lambda v:abs(v-n))
        sample=names[inst][ref]
        ratio=2**((n-ref+({'harp':.077,'piano':.019}.get(inst,0)))/12)
    x,sr=raw(sample)
    f=Fraction(rate/(sr*ratio)).limit_denominator(320)
    x=sp.resample_poly(x[:int(6.75*sr)],f.numerator,f.denominator)
    lo,hi={'violin':(180,4500),'viola':(115,3600),'cello':(48,2550),
            'piano':(52,4600),'harp':(96,7600),'shaker':(2800,11800),'drum':(38,2600)}[inst]
    return unit(eq(x,lo,hi),inst in ['drum','shaker','piano','harp'])

def course(inst,n,t,slide=0):
    # Two short fretless strings or a longer, bright three-string zither course.
    # Each harmonic has its own pick response, decay and bridge resonance.
    lute=inst=='oud'
    f=440*2**((n-69)/12)
    y=np.zeros_like(t)
    body=[(182,87,1.7),(385,99,1.56),(609,175,.87),(1012,140,.92),(2040,470,.67)] if lute else [(380,140,1.1),(1000,410,1.25),(2540,700,.97)]
    pick=rand(.122,.18) if lute else rand(.062,.11)
    for j,cents in enumerate([-2.4,2.4] if lute else [-3.6,.7,3.0]):
        delay=.0038*j
        tt=np.maximum(0,t-delay)
        drift=slide*np.exp(-tt/.034)+.045*np.sin(2*pi*5.44*tt)*np.minimum(1,tt/.16)*(1 if lute else .08)
        phase=2*pi*f/rate*np.cumsum((t>delay)*2**((drift+cents*.01)/12))
        u=1-np.exp(-tt/.0016)
        for k in range(1,min(int(12700/f),23)+1):
            freq=f*k
            gain=sum(v/(1+((freq-b)/w)**2) for b,w,v in body)+.63
            a=gain*math.sin(k*pi*pick)/k**(1.18 if lute else .99)
            decay=(2.8+.77*k if lute else 1.58+.38*k)
            y+=a*u*np.exp(-tt*decay)*np.sin(phase*k*(1+(.000002 if lute else .000007)*k*k)+rand(-.24,.24))
    noise=eq(rng.standard_normal(len(t)),860,4800 if lute else 8400)
    y=unit(y,True)+noise*np.exp(-t/.012)*.66
    return eq(y,76,5750 if lute else 10100)
def modal(inst,n,t):
    f=440*2**((n-69)/12)
    if inst=='riq':
        noise=eq(rng.standard_normal(len(t)),3100,12200)
        y=noise*.23*np.exp(-t*28)
        for k in [1,1.57,2.2,2.97,4.3,5.34]:
            y+=np.sin(2*pi*(t*f+.75*(1-np.exp(-95*t)))*k)*np.exp(-t*(17+6*k))/k**.64
    elif inst=='haze':
        y=np.zeros_like(t)
        for k in [1,2,3,4]:
            for s in [-.0024,0,.0028]:
                y+=np.sin(2*pi*(t*f*(1+s)*k)+.26*np.sin(t*rand(1.7,2.4))+rand(0,6.28))/k**1.72
    else:
        y=sum(np.sin(t*f*k*2*pi)*np.exp(-t*d)*a for k,d,a in [(1,1.23,1),(2.01,2.65,.51),(3.01,2.4,.13),(4.98,4,.14)])
    return unit(y,True)
@lru_cache(maxsize=1)
def room():
    # A fairly short warm stereo hall with discrete early reflections.
    t=clock(3.4)
    early=[(.026,.24),(.046,.18),(.065,-.19),(.089,.123),(.115,.123),(.152,-.092)]
    chans=[]
    for _ in range(2):
        y=eq(rng.standard_normal(len(t)),200,8000)*np.exp(-t*5.9)
        y+=eq(rng.standard_normal(len(t)),136,2480)*np.exp(-t*2.66)
        y*=np.minimum(1,np.maximum(0,(t-.018)/.054))
        y/=np.sqrt((y*y).sum())
        for at,g in early:y[int((at+rand(-.005,.005))*rate)]+=g
        chans.append(y)
    return chans

class Track:
    def __init__(self,name,bars=16):
        self.name=name
        self.length=int(bars*4*beat*rate)
        self.x=np.zeros((self.length,2))
        self.send=np.zeros(self.length)
    def mix(self,at,x,pan,wet):
        first=round(at*rate)%self.length
        end=first+len(x)
        st=stereo(x,pan)
        num=min(end,self.length)-first
        self.x[first:first+num]+=st[:num]
        self.send[first:first+num]+=x[:num]*wet
        if num<len(x):
            self.x[:len(x)-num]+=st[num:]
            self.send[:len(x)-num]+=x[num:]*wet
    def note(self,inst,pitch,at,duration,vol,pan=0,wet=.42,slide=0,attack=None,release=None):
        # Times are measured in quarter notes. Stereo reverberation wraps at loop points.
        secs=duration*beat
        if inst in ('oud','qanun'):
            t=clock(secs)
            x=course(inst,m(pitch),t,slide)
            a,r=.0006,.094 if inst=='oud' else .21
        elif inst in ('haze','glass','riq'):
            t=clock(secs)
            x=modal(inst,m(pitch),t)
            a,r={'haze':(.5,.86),'glass':(.018,.33),'riq':(.001,.05)}[inst]
        else:
            x=played(inst,pitch if inst in ('shaker','drum') else m(pitch))[:round(secs*rate)]
            t=np.arange(len(x))/rate
            a,r=(.37,.73) if inst in ('viola','cello','violin') else (.0012,min(.37,.36*secs))
        x=x*env(t,attack or a,min(release or r,.47*secs))*db(vol+rand(-.68,.62))
        self.mix(at*beat+rand(-.006,.007),x,pan,wet)
    def finish(self,level):
        for c,ir in enumerate(room()):
            tail=sp.oaconvolve(self.send,ir)
            self.x[:,c]+=(tail[:self.length]+np.pad(tail[self.length:],(0,2*self.length-len(tail))))*.68
        x=self.x
        x*=db(level)/np.sqrt((x*x).mean())
        x=.85*np.tanh(x/.85)
        if self.name=='arrival':
            # The arrival phrase plays once and ends in silence.
            x*=env(np.arange(len(x))/rate,.024,1.1)[:,None]
        print(self.name,'peak %.2f dBFS'%(20*np.log10(np.max(abs(x)))),flush=True)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','pipe:0','-c:a','libmp3lame','-b:a','128k','-write_xing','1','-metadata','title=Tidal Light • '+self.name,str(music/(self.name+'.mp3'))],input=x.astype('<f4').tobytes(),check=True)

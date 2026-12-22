"""Tidal Light • an original instrumental score in D, written for Troubled Waters."""
from orchestra import Track, m, rand

# Each row is one bar, ordered from the bass to an upper common tone.
# The low D, Eb to F# turn and G minor answer anchor the melody.
chords = [
 "D2 A2 D3 F#4 A4","D2 Bb2 D3 G4 Bb4","Bb2 F3 A3 D4 F4","C2 G2 Eb3 G4 D5",
 "Eb2 Bb2 G3 D4 G4","G2 D3 Bb3 D4 A4","D2 A2 D3 G4 A4","D2 A2 D3 F#4 A4",
 "D2 A2 D3 F#4 A4","G2 Bb2 D3 G4 Bb4","Bb2 F3 A3 D4 F4","C2 G2 Eb3 G4 D5",
 "Eb2 Bb2 G3 D4 G4","G2 D3 Bb3 D4 A4","D2 A2 D3 G4 A4","D2 A2 D3 F#4 A4"
]
chords=[c.split() for c in chords]

def strings():
    b=Track("estuary")
    for i,(bass,fifth,third,top,hi) in enumerate(chords):
        q=i*4
        for name,pitch,pan,gain,start in [
            ('cello',bass,.19,-10,-.23),('cello',fifth,.32,-14,-.17),
            ('viola',third,-.085,-15,-.15),('violin',top,-.39,-17,.026),
            ('violin',hi,-.21,-23,.21)]:
            if i%8 in [0,4,7] and pitch==hi:continue
            b.note(name,pitch,q+start,4.73,gain+(1.6 if i>8 else 0),pan,.59,attack=.54,release=.6)
        b.note('haze',bass,q-.31,5.13,-17,-.09,.32)
        if i in [1,4,5,10,13]:
            b.note('haze',m(hi)-12,q+1.33,3.1,-22,.28,.56)
        if i in [0,2,5,8,10,12,13,15]:
            b.note('piano',m(bass)+12,q+.025,4.6,-9,.05,.42)
        b.note('harp',m(fifth)+12,q+.07,3,-12,.31,.58)
    b.finish(-22.7)

def song():
    b=Track('courses')
    # The melody rests frequently so the player can hear the paddle and the shore.
    bars=[
    '0:D4:1.58 1.47:A3:.63 2:D4:.38 2.43:Eb4:.28 2.85:F#4:.83 3.7:G4:.35',
    '0:Bb4:.6 .68:A4:.29 1:G4:1.06 2.52:D4:1.43',
    '1.0:F4:.54 1.55:G4:.5 2:A4:1.3 3.45:F4:.54',
    '0:Eb4:1.7 1.93:D4:.52 2.51:C4:1.13',
    '0:G3:.92 1:D4:1.57 2.7:Eb4:.21 2.98:D4:.74',
    '0:Bb3:1.23 1.49:A3:.59 2:G3:1.75',
    '1.37:A3:.61 2:D4:.67 2.95:G4:.43 3.45:Eb4:.54',
    '0:F#4:1.27 1.5:Eb4:.36 2:D4:1.81',
    '.42:D4:.52 1:A4:1.04 2.4:G4:.41 2.92:F#4:.86',
    '0:G4:1.38 1.42:A4:.49 2:Bb4:.92 3.1:G4:.64',
    '0:F4:.88 1:D4:1.18 2.53:A3:1.21',
    '1:C4:.81 2:Eb4:.74 2.88:G4:1.01',
    '0:Bb4:1.24 1.51:G4:.43 2:Eb4:.88 3:D4:.85',
    '0:D4:1 1:Bb3:.54 1.52:A3:.44 2:G3:1.31 3.6:Bb3:.32',
    '0:A3:1.23 1.48:D4:.62 2:Eb4:.42 2.49:G4:1.05',
    '0:F#4:1.04 1.44:Eb4:.42 2:D4:1.95']
    for i,phrase in enumerate(bars):
        for j,term in enumerate(phrase.split()):
            pos,p,n=term.split(':')
            q=4*i+float(pos)
            n=float(n)
            if i in [1,5,8,12,15] and j==0:
                b.note('oud',m(p)-2,q-.107,.16,-12,-.11,.33)
            gain=-5 if n>1 else (-11 if n<.5 else -7.7)
            b.note('oud',p,q,n+.19,gain,-.14,.47,slide=-.57 if n>.9 else -.17)
            if n>1.28 and (i+j)%3==0:
                b.note('oud',p,q+.47,.7,-13,-.11,.43)
        if i%4 in [0,3]:
            b.note('oud',m(chords[i][0])+12,4*i+.025,1.67,-10,.1,.38)
    # Short, asymmetrically paired high notes answer the lute.
    for i,line in enumerate(['A4 D5','G4 D5 Bb4','D5 A4','G4 C5 D5','G4 Bb4','A4 G4 D5','A4 D5','F#4 A4 D5']*2):
        for j,p in enumerate(line.split()):
            if i in (6,11,14) and j==0:continue
            q=i*4+[.05,1.53,3.05][j]+(.46 if i%4==3 else 0)
            b.note('qanun',p,q,1.5,-15+j*.52,.34,.57)
            if i%4 in (1,3) and j==2:
                for k in range(3):
                    b.note('qanun',p,q+.112*(k+1),.64,-17.9-k,.3,.52)
    b.finish(-21.6)

def field():
    b=Track('notebook')
    for i,(bass,fifth,third,top,hi) in enumerate(chords):
        q=i*4
        b.note('piano',m(third)+12,q,3.7,-6.5,-.27,.56)
        b.note('piano',fifth,q+.042,3.5,-10,.16,.53)
        notes=[top,hi,m(fifth)+24,m(top)+12]
        for k,t in enumerate([.78,1.52,2.43,3.22] if i%2 else [.55,1.51,2.53,3.55]):
            n=notes[[0,1,2,3][k] if i<8 else [1,0,3,2][k]]
            if k==3 and i%3:continue
            b.note('harp' if k!=1 else 'piano',n,q+t,2.33,-10.6-k*.94,.29 if k%2 else -.19,.72)
        if i%2==0:
            b.note('glass',m(hi)+12,q+.08,3.99,-17.5,.17,.91)
        if i in [1,4,6,10,12,14]:
            b.note('glass',m(top),q+2,2.15,-16.4,-.37,.9)
    b.finish(-22.2)

def tide():
    b=Track('pulse',8)
    for i in range(8):
        q=i*4
        for at,vol in [(0,-5),(1.54,-9),(2.02,-8),(3.71,-15)]:
            if at==1.54 and i%2==1 or at==3.71 and i%4!=3:continue
            b.note('drum','mp_1' if at==0 else 'ppp_1',q+at,1.02,vol,.085,.26)
        for at,vol in [(.77,-16),(1,-11),(2.52,-14),(3.01,-10),(3.55,-16)]:
            if at==.77 and i%4!=2:continue
            b.note('riq','E4' if at%1>.41 else 'B3',q+at,.29,vol,-.31,.2)
        for j in range(8):
            b.note('shaker',1+(j+i)%3,q+j*.5+(.03 if j%2 else -.026),.31,-23 if j%2==0 else -19,.39,.16)
    b.finish(-26.6)

def inlet():
    b=Track('silt',8)
    for i,(bass,fifth,third,top,hi) in enumerate(chords[:8]):
        q=i*4
        b.note('haze',bass,q-.37,5.6,-6,.04,.51)
        b.note('viola',m(third)+12,q+.1,4.3,-12,.29,.7,attack=.91)
        for p,g in [(0,-7),(1.5,-12),(2.5,-13),(3.01,-10)]:
            b.note('piano',m(bass)+(12 if p>0 else 0),q+p,1.8,g,.07,.46)
        if i%2==0:
            b.note('glass','D5',q+.09,6,-17,-.29,.93)
        if i%4 in [0,2]:
            b.note('qanun',('Eb4' if i%4==0 else 'A4'),q+1.44,2.57,-13,.23,.87)
    b.finish(-23.1)

def ending():
    b=Track('arrival',4)
    for i,chord in enumerate(['D2 A2 F#3 A3 D4 A4','G2 D3 B3 D4 G4 B4','D2 A2 D3 F#4 A4 D5']):
        q=[0,3,6][i]
        for j,p in enumerate(chord.split()):
            n=4.03 if i<2 else 8.1
            b.note(['cello','cello','viola','viola','violin','violin'][j],p,q+.015*j,n,-11-j*.69,.26-j*.107,.64,attack=.29,release=1.5 if i==2 else .65)
            b.note('piano',p,q+.054*j,4.73,-12-.34*j,.074,.55)
    for j,(q,p) in enumerate([(0,'D4'),(.53,'F#4'),(.99,'A4'),(1.47,'D5'),(3,'B4'),(3.51,'A4'),(4,'G4'),(4.51,'A4'),(5.43,'C#5'),(6,'D5'),(7.5,'A4'),(8,'F#4'),(9,'D4')]):
        b.note('oud',p,q,1.37,-6 if j in [0,3,4,9,12] else -9,-.18,.51,-.29)
        b.note('qanun',m(p)+12,q+.044,2.57,-14,.32,.65)
        if j in [0,4,9]:
            b.note('glass',m(p)+12,q+.054,4.2,-15,.08,.87)
            b.note('drum','mp_1',q,1,-13,0,.56)
    b.finish(-20.1)
if __name__=='__main__':
    for f in [strings,field,tide,inlet,ending,song]:
        f()

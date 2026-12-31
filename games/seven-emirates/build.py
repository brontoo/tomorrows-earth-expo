"""Produce either a standalone preview or the integrated same-origin map."""
from pathlib import Path
from base64 import b64encode
import sys,json
def uri(f,typ='image/webp'):
    return 'data:'+typ+';base64,'+b64encode(Path(f).read_bytes()).decode()
def images(prefix,count):
    return json.dumps([uri(f'{prefix}{i}.webp') for i in range(count)])
src=Path('index.tpl').read_text()
for token,files in [('CSS',['style.css','motion.css','cinema.css']),('SCRIPT',['atlas.js','motion.js','fx.js','scenes.js','cinema.js','journey.js'])]:
    src=src.replace('/*'+token+'*/','\n'.join(Path(f).read_text() for f in files))
for i in [1,4,5,6,8]:
    src=src.replace('@font'+str(i)+'@',uri(str(i)+'.ttf','font/ttf'))
for key,value in {'cloudbank':uri('cumulus.webp'),'landscapes':images('haven',2),'guardian':uri('turtle.webp'),'relief':uri('relief.webp'),'paths':Path('paths.json').read_text(),'sea':Path('sea.json').read_text(),'cards':images('m',7),'models':images('model',7),'clouds':images('cloud',2)}.items():
    src=src.replace('@'+key+'@',value)
src=src.replace('<!--LICENSE-->','<!--\n'+'\n'.join((Path('licenses')/(f+'.txt')).read_text() for f in ['fraunces','dmsans','notosansarabic'])+'\n-->')
dest=Path(sys.argv[1] if len(sys.argv)>1 else 'Atlas.html')
dest.parent.mkdir(parents=True,exist_ok=True)
dest.write_text(src)

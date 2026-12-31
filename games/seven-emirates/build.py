"""Produce either a standalone preview or the integrated same-origin map."""
from pathlib import Path
from base64 import b64encode
import sys,json,shutil
from html import escape

dest=Path(sys.argv[1] if len(sys.argv)>1 else 'Atlas.html')
dest.parent.mkdir(parents=True,exist_ok=True)
web=dest.name=='index.html' and dest.parent.name=='seven-emirates'
if web:
    assets=dest.parent/'media'
    assets.mkdir(exist_ok=True)
def uri(f,typ='image/webp'):
    if web:
        shutil.copyfile(f,assets/f)
        return 'media/'+f
    return 'data:'+typ+';base64,'+b64encode(Path(f).read_bytes()).decode()
def images(prefix,count):
    return json.dumps([uri(f'{prefix}{i}.webp') for i in range(count)])
src=Path('index.tpl').read_text()
for token,files in [('CSS',['style.css','motion.css','cinema.css']),('SCRIPT',['startup.js','atlas.js','motion.js','fx.js','scenes.js','cinema.js','journey.js'])]:
    src=src.replace('/*'+token+'*/','\n'.join(Path(f).read_text() for f in files))
for i in [1,4,5,6,8]:
    src=src.replace('@font'+str(i)+'@',uri(str(i)+'.ttf','font/ttf'))
for key,value in {'cloudbank':uri('cumulus.webp'),'landscapes':images('haven',2),'guardian':uri('turtle.webp'),'relief':uri('relief.webp'),'paths':Path('paths.json').read_text(),'sea':Path('sea.json').read_text(),'cards':images('m',7),'models':images('model',7),'clouds':images('cloud',2)}.items():
    src=src.replace('@'+key+'@',value)
src=src.replace('<!--LICENSE-->','<!--\n'+'\n'.join((Path('licenses')/(f+'.txt')).read_text() for f in ['fraunces','dmsans','notosansarabic'])+'\n-->')
# These links are available even if scripts are blocked or the transfer is interrupted.
missions=json.loads(Path('atlas.js').read_text().split('const reg=',1)[1].split('];',1)[0]+']')
links=[]
for reg,url in zip(missions,Path('urls').read_text().splitlines(),strict=True):
    en,ar,title,title_ar=map(escape,reg[:4])
    links.append(f'<a href="{url}"><span>{en} · {title}</span><span dir="rtl" lang="ar">{ar} · {title_ar}</span></a>')
src=src.replace('<!--DIRECT_LINKS-->','\n'.join(links))
if web:
    # Avoid collisions with scripts and browser globals in embedded webviews.
    src=src.replace('<script>', '<script>\n(()=>{\n').replace('</script>', '\n})();\n</script>')
dest.write_text(src)

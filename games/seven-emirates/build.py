"""Produce either a standalone preview or the integrated same-origin map."""
from pathlib import Path
from base64 import b64encode
import sys,json,shutil,subprocess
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
src=Path('index.tpl').read_text().replace('<!--EXPO-->',Path('expo.tpl').read_text()).replace('<!--BASE_MAP-->',Path('base-map.tpl').read_text())
logo=src.split('<div class="brand">',1)[1].split('</svg>',1)[0]+'</svg>'
src=src.replace('<div class="baseBrand">','<div class="baseBrand">'+logo)
for token,files in [('CSS',['style.css','motion.css','cinema.css','base-map.css','passport.css','expo.css','portal.css']),('SCRIPT',['startup.js','atlas.js','motion.js','fx.js','restoration.js','scenes.js','passport.js','cinema.js','finale.js','certificate.js','expo.js','portal.js','journey.js'])]:
    src=src.replace('/*'+token+'*/','\n'.join(Path(f).read_text() for f in files))
for i in [1,4,5,6,8]:
    src=src.replace('@font'+str(i)+'@',uri(str(i)+'.ttf','font/ttf'))
# Production uses the existing mission files in place. Standalone exports embed them.
def mission_art(path):
    return '../'+path if web else uri(Path('../../client/public/games')/path)
workshop='sharjah-waste-warriors/rich/'
ajman='ajman-hidden-world/'
pearl='umm-al-quwain-pearl/art/'
coast='fujairah-2050/art/'
plates=[uri('haven0.webp'),uri('haven1.webp')]+[mission_art(path) for path in [
    workshop+'textile.webp',ajman+'meadow.webp',pearl+'recovery.webp',
    'ras-al-khaimah-before-the-flood/art/basin.webp',coast+'campus.webp']]
props=[[],[],[workshop+name+'.webp' for name in ['bottle','flakes','spool']],
       [ajman+'asters.webp',ajman+'insects.webp'],[pearl+'spat.webp'],[],[coast+'plan.webp']]
src=src.replace('@skyline@','../fujairah-2050/sound/skyline.mp3' if web else uri('../../client/public/games/fujairah-2050/sound/skyline.mp3','audio/mpeg'))
src=src.replace('@props@',json.dumps([list(map(mission_art,group)) for group in props]))
for key,value in {'cloudbank':uri('cumulus.webp'),'landscapes':json.dumps(plates),'guardian':uri('turtle.webp'),'relief':uri('relief.webp'),'paths':"Array.from(document.querySelectorAll('#baseBorders path'),el=>el.getAttribute('d'))",'sea':Path('sea.json').read_text(),'cards':images('m',7),'models':images('model',7),'clouds':images('cloud',2)}.items():
    src=src.replace('@'+key+'@',value)
src=src.replace('<!--LICENSE-->','<!--\n'+'\n'.join((Path('licenses')/(f+'.txt')).read_text() for f in ['fraunces','dmsans','notosansarabic'])+'\n-->')
# Load only the selected chapter on the web. Embed clips for the downloadable preview.
chapter_ids=['abu-dhabi','dubai','sharjah','ajman','umm-al-quwain','ras-al-khaimah','fujairah']
preview='--journey' in sys.argv
def chapter_media(slug,ext,kind):
    name=slug+ext
    if web: return '/book/'+name
    return uri(Path('../../client/public/book')/name,kind) if preview else ''
media=[[chapter_media(s,'.mp4','video/mp4'),chapter_media(s,'-rest.webp','image/webp')] for s in chapter_ids]
hands='./hands-v1.js'
if web or preview:
    result=subprocess.run(['../../node_modules/.bin/esbuild','hands.ts','--format=esm','--bundle','--minify','--target=es2020'],check=True,stdout=subprocess.PIPE)
    if web: (dest.parent/'hands-v1.js').write_bytes(result.stdout)
    else: hands='data:text/javascript;base64,'+b64encode(result.stdout).decode()
src=src.replace('@chaptermedia@',json.dumps(media)).replace('@hands@',hands).replace('@preview@',json.dumps(preview))
# These links are available even if scripts are blocked or the transfer is interrupted.
missions=json.loads(Path('atlas.js').read_text().split('const reg=',1)[1].split('];',1)[0]+']')
links,leaders,borders=[],[],[]
# All units are kilometres in the same projection used by the animated view.
centres=[(301,316),(195,224),(206,175),(220,126),(236,77),(275,28),(482,253)]
geometry=json.loads(Path('paths.json').read_text())
for i,(reg,url,shape,(x,y)) in enumerate(zip(missions,Path('urls').read_text().splitlines(),geometry,centres,strict=True)):
    en,ar,title,title_ar=map(escape,reg[:4])
    u,v=280+reg[7],240+reg[8]
    art=uri(f'model{i}.webp')
    borders.append(f'<a href="{url}" tabindex="-1"><path d="{shape}"/></a>')
    leaders.append(f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}"/><circle cx="{u}" cy="{v}" r="3.1"/>')
    links.append(f'<a class="basePin" href="{url}" style="left:{x/5.6:.4f}%;top:{y/4.8:.4f}%"><img alt="" src="{art}"><span class="en" title="{title}">{en}</span><span class="ar" lang="ar" dir="rtl" title="{title_ar}">{ar}</span></a>')
for token,items in [('DIRECT_LINKS',links),('LEADERS',leaders),('BORDERS',borders)]:
    src=src.replace('<!--'+token+'-->','\n'.join(items))
if web:
    # Serve a regular deferred script for clients restricting large inline scripts.
    # The page keeps every map link even if the optional controller cannot load.
    head,rest=src.split('<script>',1)
    script,tail=rest.split('</script>',1)
    result=subprocess.run(['../../node_modules/.bin/esbuild','--format=iife','--target=es2018'],
                          input=script,text=True,check=True,stdout=subprocess.PIPE)
    (dest.parent/'atlas-v7.js').write_text(result.stdout)
    src=head.rstrip().replace('</head>','<script defer src="atlas-v7.js"></script></head>')+tail
dest.write_text(src)

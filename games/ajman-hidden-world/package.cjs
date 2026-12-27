const fs=require('node:fs');
const base=__dirname+'/../../client/public/games/ajman-hidden-world/';
const data=name=>fs.readFileSync(base+name).toString('base64');
const license=name=>fs.readFileSync(__dirname+'/../troubled-waters/assets/'+name+'.txt','utf8');
const portable=fs.readFileSync(base+'index.html','utf8')
 .replace(/\.\.\/sharjah-waste-warriors\/([1468])\.ttf/g,(_,n)=>"data:font/ttf;base64,"+data('../sharjah-waste-warriors/'+n+'.ttf'))
 .replace('</head>',()=>'<!--\n'+license('dmsans')+'\n'+license('notosansarabic')+'\n-->\n</head>')
 .replace(/(noora|kit|ridge|rig)\.png/g,file=>'data:image/png;base64,'+data(file));
fs.writeFileSync(__dirname+'/The-Hidden-World.html',portable);

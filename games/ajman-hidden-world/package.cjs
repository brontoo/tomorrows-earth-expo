const fs=require('node:fs');
const base=__dirname+'/../../client/public/games/ajman-hidden-world/';
const portable=page=>page.replace(/@font-face[^}]*}/g,"").replace(/font:16px\/1.45 DM,Ar,system-ui,sans-serif/,"font:16px/1.45 Arial,system-ui,sans-serif").replace("noora.png",()=>asset("noora.png")).replace("kit.png",()=>asset("kit.png")).replace("ridge.png",()=>asset("ridge.png"));
function asset(name){return 'data:image/png;base64,'+fs.readFileSync(base+name).toString('base64')}
fs.writeFileSync(__dirname+'/The-Hidden-World.html',portable(fs.readFileSync(base+'index.html','utf8')));

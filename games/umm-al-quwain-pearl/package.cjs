const fs=require('node:fs'),{execFileSync}=require('node:child_process');
process.chdir(__dirname);
const assets={};
for(const name of fs.readdirSync('art').filter(f=>f.endsWith('.png'))){
 const data=execFileSync('convert',['art/'+name,'-quality','94','webp:-'],{maxBuffer:8000000});
 assets[name.slice(0,-4)]='data:image/webp;base64,'+data.toString('base64');
}
const licenses=['fraunces','dmsans','notosansarabic'].map(name=>fs.readFileSync('../troubled-waters/assets/'+name+'.txt','utf8')).join('\n');
const html=fs.readFileSync('index.html','utf8')
 .replace(/url\(([^)]+\.ttf)\)/g,(_,file)=>'url(data:font/ttf;base64,'+fs.readFileSync(file).toString('base64')+')')
 .replace('/* assets */{}',()=>JSON.stringify(assets))
 .replace('</html>',()=>'<!--\n'+licenses+'\n-->\n</html>');
fs.writeFileSync(process.argv[2]||'The-Pearl-Divers-Secret.html',html);

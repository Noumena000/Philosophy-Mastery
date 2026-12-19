global.window={};
const fs=require("node:fs");
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/src="\.\/([^"]+\.js)"/g)){
 if(!['app.js','textbook.js'].includes(file))require('../'+file);
}
const w=window;
const byId=new Map([...w.PHILOSOPHY_LESSONS,...w.PHILOSOPHY_ADVANCED,...w.PHILOSOPHY_NEW_CHAPTERS].map(c=>[c.id,{...c,...w.PHILOSOPHY_REVISIONS[c.id]}]));
const ix=w.PHILOSOPHY_INTERACTIVES;
const rows=w.PHILOSOPHY_VOLUMES.flatMap((b,v)=>b.parts.flatMap((p,j)=>p.chapters.map((id,i)=>({activities:(ix[id]||[]).map(({title,id,section})=>({title,id,section})),volume:v+1,book:b.title,slug:b.id,part:p.title,number:(j+1)+'.'+(i+1),...byId.get(id)}))));
if(require.main===module)console.log(JSON.stringify(rows));
module.exports=rows;

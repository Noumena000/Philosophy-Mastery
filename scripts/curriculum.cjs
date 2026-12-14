const {load}=require('./audit_assessments.cjs');
const fs=require('node:fs');
const chapters=load();
const lookup=new Map(chapters.map(c=>[c.id,c]));
if(lookup.size!==chapters.length) throw Error('Duplicate chapter');
const volumes=window.PHILOSOPHY_VOLUMES.map(({id,title,parts})=>({id,title,chapters:parts.flatMap(part=>part.chapters.map(key=>{
  const c=lookup.get(key);
  if(!c?.title || !c.sections.length || !c.checks.length) throw Error(key);
  return {id:key,title:c.title};
}))}));
const content=JSON.stringify({schema:1,edition:'2026-12-14.1',base:'https://noumena000.github.io/Philosophy-Mastery/#',volumes},null,2)+'\n';
const path=__dirname+'/../curriculum.v1.json';
if(process.argv.includes('--write')) fs.writeFileSync(path,content);
else require('node:assert/strict').equal(fs.readFileSync(path,'utf8'),content,'Review curriculum version and regenerate manifest');

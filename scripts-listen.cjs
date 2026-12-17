const fs=require('node:fs');
global.window={};
for(const f of ['lessons','advanced-lessons','learning-tools','curriculum','revisions','rewrites','editorial','editorial-logic'])require('./'+f+'.js');
const chapters=new Map([...window.PHILOSOPHY_LESSONS,...window.PHILOSOPHY_ADVANCED,...window.PHILOSOPHY_NEW_CHAPTERS].map(c=>{
 const {id,title,sections}={...c,...window.PHILOSOPHY_REVISIONS[c.id]};
 return [id,{id,title,sections}];
}));
const volumes=window.PHILOSOPHY_VOLUMES.map(book=>({title:book.title,items:book.parts.flatMap(p=>p.chapters.map(id=>chapters.get(id)))}));
fs.writeFileSync('../Philosophy-Mastery-Listen.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Philosophy Mastery · Listen</title>
<style>:root{--paper:#fffefa;--ink:#1a3535;--line:#b4c5be;--accent:#135b58}
*{box-sizing:border-box}body{margin:0;background:#f4f0e6;color:var(--ink);font:1rem/1.6 system-ui}main{max-width:48rem;margin:auto;padding:clamp(1rem,5vw,3rem)}h1,h2{font:normal clamp(1.9rem,5vw,2.6rem)/1.2 Georgia}a{color:var(--accent)}.identity{letter-spacing:.15em;text-transform:uppercase;font-weight:700;font-size:.83rem;color:var(--accent)}#book{display:block;width:100%;font:inherit;padding:.7rem;background:var(--paper);color:var(--ink);border:1px solid var(--line)}summary{cursor:pointer}article{font:1.2rem/1.65 Georgia}small{display:block;margin:2rem 0} @media(prefers-color-scheme:dark){:root{--paper:#1d3131;--ink:#edf4e8;--line:#456965;--accent:#9cdbcf}body{background:#112322}}
${fs.readFileSync('styles.css','utf8').split('/* Read aloud */')[1]}</style>
<main><div class="identity">Philosophy Mastery · Listen</div><h1></h1><label>Choose a chapter<select id="book"></select></label><div id="audio"></div>
<details><summary>Read along</summary><article></article></details>
<small>Chapter prose adapted for listening from <a href="https://noumena000.github.io/Philosophy-Mastery/">Philosophy Mastery</a> by Benjamin Moss · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Figures, exercises and references remain in the full textbook.</small></main>
<script>${fs.readFileSync('listen.js','utf8')}</script><script>
const books=${JSON.stringify(volumes).replaceAll('<','\\u003c')};
const select=document.querySelector('#book'),audio=document.querySelector('#audio'),article=document.querySelector('article');
for(const book of books){
 const group=document.createElement('optgroup');group.label=book.title;select.append(group);
 for(const ch of book.items)group.append(new Option(ch.title,ch.id));
}
function show(){
 let id=location.hash.slice(1);
 try{id=id||localStorage.getItem('pm:last-audio');}catch{}
 select.value=id||'critical-01';
 if(!select.value)select.value='critical-01';
 const book=books.find(b=>b.items.some(x=>x.id===select.value)),ch=book.items.find(x=>x.id===select.value);
 try{localStorage.setItem('pm:last-audio',ch.id);}catch{}
 document.querySelector('h1').textContent=ch.title;
 audio.replaceChildren();article.replaceChildren();
 ch.sections.forEach(([title,paras],i)=>[title,...[paras].flat()].forEach((text,j)=>{
   const node=document.createElement(j?'p':'h2');node.textContent=text;node.id='section-'+(i+1)+(j?'-p-'+j:'');article.append(node);
 }));
 PhilosophyAudio.mount(audio,ch,book.items);
}
select.onchange=()=>location.hash=select.value;
window.addEventListener('hashchange',show);show();
</script></html>`);

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=f=>fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8');
test('Companion is discoverable, cacheable and untracked',()=>{
 for(const path of ['index.html','offline.js'])assert.ok(read(path).includes('./moral-reasons.html'));
 const article=read('moral-reasons.html');
 assert.equal(article.match(/<section id=/g).length,4);
 assert.equal(article.match(/<details>/g).length,4);
 assert.doesNotMatch(article,/<script|<form|localStorage/);
 assert.match(article,/creativecommons.org\/licenses\/by\/4.0/);
});

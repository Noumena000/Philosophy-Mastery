const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const rows=require('../publication/snapshot.cjs');
const inventory=require('../publication/CHAPTER_INVENTORY.json');
test('active chapters, instructional cases and study prompts reach the publication snapshot',()=>{
  assert.deepEqual(rows.map(c=>c.id),inventory.map(c=>c.id));
  assert.equal(rows.length,72);
  for(const [i,c] of rows.entries()){
    assert.equal(inventory[i].questions,c.checks.length);
    assert.deepEqual(inventory[i].sections.map(s=>s.heading),c.sections.map(s=>s[0]));
    if(c.volume===1){
      assert.equal(c.seminar.length,3);
      assert.ok(c.summary.length>=2 && c.textbookNotes.length);
      assert.ok(c.sections.at(-1)[1].every(p=>p.trim()));
    }
  }
});
test('legacy keys and active items are disjoint across the final overlay',()=>{
  const active=new Set(rows.flatMap(c=>c.checks.map(q=>q.id)));
  assert.equal(active.size,674);
  for(const c of rows)for(const q of c.retiredChecks||[])assert.ok(!active.has(q.id));
  for(const c of rows.filter(c=>c.volume===1))for(const q of c.checks)
    assert.ok(fs.readFileSync(__dirname+'/../publication/moodle.xml','utf8').includes('<text>'+q.id+'</text>'));
});

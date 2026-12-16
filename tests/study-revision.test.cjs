const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const {load} = require("../scripts/audit_assessments.cjs");
const chapters = load();
const book = new Map(window.PHILOSOPHY_VOLUMES.flatMap(b =>
  b.parts.flatMap(p => p.chapters.map(id => [id, b.id]))));
const items = new Map(chapters.flatMap(c => c.checks.map(q => [q.id, c])));
test("diagnostic selects live items in sixteen chapters across eight volumes", () => {
  const app = fs.readFileSync(require.resolve("../app.js"), "utf8");
  const ids = JSON.parse(app.match(/const diagnosticIds = (\[[^;]+\]);/)[1]);
  assert.equal(ids.length, 16);
  const selected = ids.map(id => { assert.ok(items.has(id), id); return items.get(id).id; });
  assert.equal(new Set(selected).size, 16);
  assert.equal(new Set(selected.map(id => book.get(id))).size, 8);
  assert.ok(selected.includes("adv-logic-02"));
});
test("core chapter summaries, teaching notes and review contexts are available", () => {
  for (const c of chapters.filter(c => /^intro-|^adv-method-|^adv-logic-0[12]$/.test(c.id))) {
    assert.ok(c.summary?.length && c.textbookNotes?.length, c.id);
    for (const n of c.textbookNotes) assert.ok(c.sections[n.section] && n.prose.length);
  }
  for (const id of ["adv-logic-02-scope","adv-logic-02-audit","adv-logic-03-q2",
    "adv-logic-03-fresh","adv-logic-03-empty-class","adv-research-02-scope"])
    assert.ok(items.get(id).checks.find(q => q.id === id).context, id);
  assert.ok(chapters.every(c => c.primaryReading?.citation && c.readingAnalysis));
});
test("all seven superseded questions retain their original object values in the archive", () => {
  let retired = 0;
  for (const [id, before] of Object.entries(window.PHILOSOPHY_PRE_DEC16)) {
    const c = chapters.find(c => c.id === id);
    for (const q of before.checks.filter(q => !items.has(q.id))) {
      assert.deepEqual(c.retiredChecks.find(old => old.id === q.id), q);
      retired++;
    }
  }
  assert.equal(retired, 7);
});

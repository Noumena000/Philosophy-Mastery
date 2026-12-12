// Version 2.0 editorial apparatus and depth milestones.
const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
for (const file of ["lessons", "advanced-lessons", "learning-tools", "curriculum", "revisions", "rewrites", "editorial", "editorial-logic", "experiments", "interactives", "interactives-data", "study"])
  require("../" + file + ".js");

const base = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED, ...(window.PHILOSOPHY_NEW_CHAPTERS || [])];
const chapters = base.map(c => ({ ...c, ...(window.PHILOSOPHY_REVISIONS[c.id] || {}) }));
const byId = new Map(chapters.map(c => [c.id, c]));
const words = c => c.sections.flatMap(s => s[1]).join(" ").trim().split(/\s+/).length;

test("Foundations 8–12 receive summaries and editorial notes", () => {
  for (let n = 8; n <= 12; n++) {
    const c = byId.get("intro-" + String(n).padStart(2, "0"));
    assert.ok(c.summary?.length >= 2, c.id);
    assert.ok(c.textbookNotes?.length >= 3, c.id);
    for (const note of c.textbookNotes) assert.ok(note.section >= 0 && note.section < c.sections.length, c.id);
  }
});

test("Method and Logic chapters expose the apparatus needed for transfer", () => {
  for (const id of ["adv-method-01", "adv-method-02", "adv-method-03", "adv-logic-01", "adv-logic-02", "adv-logic-03", "adv-logic-04", "adv-logic-05", "adv-logic-06", "adv-logic-07"]) {
    const c = byId.get(id);
    assert.ok(c.summary?.length >= 2, id);
    assert.ok(c.textbookNotes?.length >= 3, id);
    assert.ok(c.primaryReading?.citation && c.primaryReading?.url, id);
    assert.ok(c.sections.every(s => s[1].length >= 1), id);
  }
});

test("Applied Critical Thinking chapters have reconstructed prose and preserved question IDs", () => {
  for (const id of ["critical-13", "critical-14", "critical-15"]) {
    const c = byId.get(id);
    assert.ok(words(c) >= 1000, id);
    assert.ok(c.summary?.length >= 2, id);
    assert.ok(c.textbookNotes?.length >= 3, id);
    assert.ok(c.sections.flat(2).join(" ").match(/countermodel|necessary|sufficient|translation|assumption/i), id);
    assert.equal(new Set(c.checks.map(q => q.id)).size, c.checks.length, id);
    assert.ok(c.checks.every(q => q.id.startsWith(id + "-v1-")), id);
  }
});

test("the editorial overlay does not alter the active assessment count", () => {
  assert.equal(chapters.reduce((n, c) => n + c.checks.length, 0), 674);
});

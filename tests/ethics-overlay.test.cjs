// The ethics expansion must keep every earlier paragraph and question, and add well-formed questions.
const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
for (const file of ["lessons", "learning-tools", "advanced-lessons", "curriculum", "revisions", "rewrites", "editorial", "editorial-logic"]) require("../" + file + ".js");
const ids = ["adv-normative-01", "adv-normative-02", "adv-bioethics-01", "adv-bioethics-02"];
const all = () => [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED, ...(window.PHILOSOPHY_NEW_CHAPTERS || [])];
const read = id => structuredClone({ ...all().find(c => c.id === id), ...window.PHILOSOPHY_REVISIONS[id] });
const before = Object.fromEntries(ids.map(id => [id, read(id)]));
require("../editorial-ethics.js");

for (const id of ids) {
  test(id + ": expansion keeps earlier material and adds well-formed questions", () => {
    const old = before[id], now = read(id);
    assert.ok(now.sections.length > old.sections.length, "expansion applied");
    // Sections up to the insertion point keep their numbers; a closing synthesis may move to the end.
    old.sections.forEach(([title, paragraphs], i) => {
      const at = title === "Synthesis" ? now.sections.length - 1 : i;
      assert.equal(now.sections[at][0], title);
      assert.deepEqual(now.sections[at][1].slice(0, paragraphs.length), paragraphs);
    });
    for (const q of old.checks) assert.deepEqual(now.checks.find(x => x.id === q.id), q);
    const added = now.checks.filter(q => q.id.startsWith(id + "-ed1-"));
    assert.ok(added.length >= 12);
    assert.equal(new Set(now.checks.map(q => q.id)).size, now.checks.length);
    for (const q of added) {
      assert.ok(q.section >= 0 && q.section < now.sections.length, q.id);
      assert.equal(new Set(q.options).size, 4, q.id);
      assert.ok(q.feedback.every(t => t.split(/\s+/).length >= 7), q.id + " feedback too short");
      assert.ok(q.options[q.answer].length < 1.25 * Math.max(...q.options.filter((_, i) => i !== q.answer).map(o => o.length)), q.id + " key much longer");
    }
  });
}

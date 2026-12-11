// Surface-cue limits for chapters whose question banks have been rewritten in the editorial initiative.
// Add a chapter here only after its questions have been rewritten and reviewed.
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, analyse } = require("../scripts/audit_assessments.cjs");
const REVISED = ["intro-01", "intro-02", "intro-03", "intro-04", "intro-05", "intro-06", "intro-07", "intro-08", "intro-09", "intro-10", "intro-11", "intro-12", "adv-logic-01"];
const chapters = load();

for (const id of REVISED) {
  test(id + ": answer length and feedback do not give the key away", () => {
    const c = chapters.find(ch => ch.id === id);
    const flags = c.checks.map(analyse);
    assert.ok(flags.filter(f => f.longestUnique).length <= Math.ceil(c.checks.length / 3), "too many longest keys");
    for (const [i, f] of flags.entries()) assert.ok(f.ratio < 1.25, c.checks[i].id + " key much longer than distractors");
    for (const q of c.checks) assert.ok(q.feedback.every(t => t.split(/\s+/).length >= 7), q.id + " feedback too short");
  });
}

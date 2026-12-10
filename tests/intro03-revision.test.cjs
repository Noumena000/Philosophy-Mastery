// Regression checks for the December 10 editorial revision of Chapter 3 (intro-03).
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, analyse } = require("../scripts/audit_assessments.cjs");
const chapters = load();
const c = chapters.find(ch => ch.id === "intro-03");
const before = window.PHILOSOPHY_PRE_TEXTBOOK["intro-03"];
const text = c.sections.flat(2).join(" ");

test("superseded questions are archived unchanged and new IDs are unique", () => {
  const all = [...c.checks, ...c.retiredChecks];
  for (const old of [...before.checks, ...before.retiredChecks]) {
    if (old.id === "intro-03-ed2-sufficient") continue;
    assert.deepEqual(c.retiredChecks.find(q => q.id === old.id), old, old.id);
    assert.ok(!c.checks.some(q => q.id === old.id), old.id);
  }
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  assert.ok(c.checks.filter(q => q.id !== "intro-03-ed2-sufficient").every(q => q.id.startsWith("intro-03-ed3-")));
});

test("the retained question keeps its key and choices", () => {
  const old = before.checks.find(q => q.id === "intro-03-ed2-sufficient");
  const now = c.checks.find(q => q.id === "intro-03-ed2-sufficient");
  assert.equal(now.answer, old.answer);
  assert.deepEqual(now.options, old.options);
  assert.deepEqual(window.PHILOSOPHY_PRE_EDITORIAL_FEEDBACK[now.id], old.feedback);
});

test("answer length no longer reveals the key", () => {
  const flags = c.checks.map(analyse);
  assert.ok(flags.filter(f => f.longestUnique).length <= Math.ceil(c.checks.length / 4));
  assert.ok(flags.every(f => f.ratio < 1.25));
  assert.ok(c.checks.every(q => q.feedback.every(f => f.split(/\s+/).length >= 7)), "feedback explains");
  assert.ok(c.checks.every((q, i) => i === 0 || c.checks[i - 1].section <= q.section));
});

test("the borrowed-book example concerns care, and intention gets its own controlled case", () => {
  assert.ok(!/vary both intention and outcome/.test(text));
  assert.match(c.sections[2][1].join(" "), /neither meant to damage the book/);
  assert.match(c.sections[2][1].join(" "), /tears out the pages on purpose/);
  assert.ok(c.checks.some(q => q.id === "intro-03-ed3-intention"));
});

test("guided reading, terminology, table and bibliography follow the review", () => {
  assert.match(c.primaryReading.citation, /Republic II/);
  assert.match(c.readingAnalysis, /What does the ring change\?/);
  assert.ok(!/possible worlds|transcendental|hermeneutic|Carnap|promising suggestion/i.test(text));
  assert.match(text, /pro tanto reasons, from the Latin/);
  assert.match(text, /Crito 50a–53a/);
  const thought = c.visuals[0].rows.find(r => r[1] === "Thought experiment");
  assert.match(thought[2], /sharpened question/);
  assert.ok(c.references.some(r => r[0].startsWith("John Rawls")));
  assert.ok(!c.references.some(r => /Gettier|Experimental Philosophy|noumena000\.github\.io/.test(r[0] + r[1])));
  assert.ok(c.navigation.every(r => r[1].startsWith("https://noumena000.github.io/Philosophy-Mastery/#")));
});

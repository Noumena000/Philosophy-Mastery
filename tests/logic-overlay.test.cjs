const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
const files = ["lessons", "advanced-lessons", "learning-tools", "curriculum", "revisions", "rewrites", "editorial"];
for (const file of files) require("../" + file + ".js");
const before = JSON.parse(JSON.stringify(window.PHILOSOPHY_REVISIONS["adv-logic-01"]));
const baselineIds = new Set();
for (const c of Object.values(window.PHILOSOPHY_REVISIONS)) for (const q of [...(c.checks || []), ...(c.retiredChecks || [])]) baselineIds.add(q.id);
require("../editorial-logic.js");
for (const file of ["experiments", "study"]) require("../" + file + ".js");

const id = "adv-logic-01";
const chapter = window.PHILOSOPHY_REVISIONS[id];
const words = text => text.split(/\s+/).filter(Boolean).length;

test("the overlay applied and replaced the chapter", () => {
  assert.notDeepEqual(chapter.sections, before.sections);
  assert.equal(chapter.sections.length, 9);
  assert.ok(chapter.sections.flatMap(s => s[1]).join(" ").split(/\s+/).length > 4500);
});

test("earlier prose and questions are preserved, not lost", () => {
  assert.deepEqual(window.PHILOSOPHY_PRE_TEXTBOOK[id], before.sections);
  assert.deepEqual(chapter.retiredChecks.slice(-before.checks.length), before.checks);
  assert.equal(chapter.checks.length, 22);
});

test("new question IDs are unique across the whole library", () => {
  const seen = new Set();
  for (const q of chapter.checks) {
    assert.ok(q.id.startsWith(id + "-ed1-"), q.id);
    assert.ok(!baselineIds.has(q.id), "reused an existing ID: " + q.id);
    assert.ok(!seen.has(q.id), q.id);
    seen.add(q.id);
  }
});

test("every new question is well formed", () => {
  for (const q of chapter.checks) {
    assert.ok([4, 5].includes(q.options.length), q.id);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
    assert.equal(q.feedback.length, q.options.length, q.id);
    assert.ok(q.options.concat(q.feedback, [q.question, q.hint]).every(t => t.trim()), q.id);
    assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
    assert.ok(q.section >= 0 && q.section < chapter.sections.length, q.id);
    assert.ok(q.feedback[q.answer].startsWith("Correct"), q.id);
  }
});

test("the correct answer is rarely the longest option and never far longer than the rest", () => {
  let unique = 0;
  for (const q of chapter.checks) {
    const lengths = q.options.map(o => o.length);
    const correct = lengths[q.answer];
    const rest = Math.max(...lengths.filter((_, i) => i !== q.answer));
    if (correct > rest) unique += 1;
    assert.ok(correct < 1.25 * rest, "length cue in " + q.id);
  }
  assert.ok(unique <= chapter.checks.length * 0.35, "correct option is the longest too often: " + unique);
});

test("the lab remains attached to the truth-table section", () => {
  assert.match(chapter.sections[2][0], /truth-table/i);
  assert.ok(chapter.visuals.some(v => v.section === 2));
});

test("references and the primary reading are well formed", () => {
  for (const [title, url] of chapter.references) {
    assert.ok(title.trim());
    assert.equal(new URL(url).protocol, "https:");
  }
  assert.ok(chapter.primaryReading.citation.includes("Tarski"));
  assert.equal(new URL(chapter.primaryReading.url).protocol, "https:");
  assert.ok(words(chapter.readingAnalysis) > 80);
});

test("typographic quotation marks only: no straight double quotes in learner-facing text", () => {
  const texts = [...chapter.sections.flatMap(s => [s[0], ...s[1]]), chapter.readingAnalysis,
    ...chapter.checks.flatMap(q => [q.question, q.hint, ...q.options, ...q.feedback])];
  for (const t of texts) assert.ok(!t.includes('"'), t.slice(0, 60));
});

// Independent re-check of the logical facts the chapter relies on.
const rows = n => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, j) => Boolean((i >> (n - 1 - j)) & 1)));
const imp = (a, b) => !a || b;
const counters = (n, premises, conclusion) => rows(n).filter(v => premises.every(p => p(...v)) && !conclusion(...v));

test("logical claims used in the text hold", () => {
  assert.equal(counters(2, [(p, q) => imp(p, q), p => p], (p, q) => q).length, 0);
  assert.deepEqual(counters(2, [(p, q) => imp(p, q), (p, q) => q], p => p), [[false, true]]);
  assert.deepEqual(counters(3, [(p, q, r) => imp(p && q, r), (p, q, r) => !r], (p, q) => !p && !q).map(String).sort(), [[false, true, false], [true, false, false]].map(String));
  assert.equal(counters(3, [(p, q, r) => imp(p || q, r), (p, q, r) => !r], (p, q) => !p && !q).length, 0);
  assert.equal(counters(2, [(p, q) => p || q, p => !p], (p, q) => q).length, 0);
  assert.equal(counters(2, [p => p, p => !p], (p, q) => q).length, 0);
  assert.equal(counters(3, [(p, q, r) => imp(p, r)], (p, q, r) => imp(p && q, r)).length, 0);
});

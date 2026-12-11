// Chapter 2 reconstruction: vocabulary anchors, preserved records, notes and stable question identifiers.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../scripts/audit_assessments.cjs');
const chapters = load();
require('../textbook.js');
const { terms, introductions } = window.PHILOSOPHY_TEXTBOOK;
const chapter = chapters.find(c => c.id === 'intro-02');
const prior = window.PHILOSOPHY_PRE_RECONSTRUCTION['intro-02'];

test('every Chapter 2 term is bolded once, at its selected defining phrase', () => {
  const seen = new Set();
  const found = chapter.sections.flatMap(([, paras]) => paras.flatMap(p => introductions(chapter, p, seen)));
  const owned = terms.filter(t => t[2] === 'intro-02');
  assert.equal(owned.length, 10);
  assert.equal(found.length, owned.length);
  const paras = chapter.sections.flatMap(s => s[1]);
  for (const [term] of owned) {
    const anchor = chapter.vocabularyIntroductions[term];
    assert.ok(anchor.toLowerCase().startsWith(term.toLowerCase()), term);
    assert.equal(paras.filter(p => p.toLowerCase().includes(anchor.toLowerCase())).length, 1, term);
  }
  const names = terms.map(t => t[0].toLowerCase());
  assert.equal(new Set(names).size, names.length, 'duplicate glossary entry');
});

test('kept questions are unchanged and replaced questions are archived verbatim', () => {
  const kept = chapter.checks.filter(q => q.id.includes('-ed3-'));
  for (const q of kept) assert.deepEqual(q, prior.checks.find(p => p.id === q.id));
  for (const id of ['intro-02-ed3-courage', 'intro-02-ed3-repair']) {
    assert.ok(!chapter.checks.some(q => q.id === id));
    assert.deepEqual(chapter.retiredChecks.find(q => q.id === id), prior.checks.find(q => q.id === id));
  }
  for (const q of prior.retiredChecks) assert.deepEqual(chapter.retiredChecks.find(r => r.id === q.id), q);
  assert.equal(chapter.checks.length, 20);
  assert.equal(new Set(chapter.checks.map(q => q.id)).size, 20);
  assert.ok(chapter.checks.every((q, i) => i === 0 || chapter.checks[i - 1].section <= q.section));
  for (const q of chapter.checks.filter(q => q.id.includes('-ed4-')))
    assert.ok(q.options.length === 4 && q.feedback.length === 4 && q.answer >= 0 && q.answer < 4 && q.hint);
});

test('summary, notes, table and references are complete and target existing sections', () => {
  assert.equal(chapter.sections.length, 7);
  assert.equal(chapter.summary.length, 2);
  assert.equal(chapter.textbookNotes.length, 4);
  for (const note of chapter.textbookNotes) {
    assert.ok(note.section >= 0 && note.section < chapter.sections.length);
    assert.ok(note.title && note.prose.every(p => p.trim()));
  }
  assert.equal(chapter.visuals[0].section, 4);
  assert.ok(chapter.visuals[0].alternative.length > 80);
  assert.ok(chapter.references.every(([, url]) => !url.includes('noumena000.github.io')));
  assert.ok(chapter.navigation[0][0].startsWith('Next chapter: Philosophical Questions and Methods'));
  assert.ok(!/Laches 19\d|persistence is courageous/.test(chapter.sections.flatMap(s => s[1]).join(' ')),
    'the Laches example now belongs to Chapter 5');
});

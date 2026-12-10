const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../scripts/audit_assessments.cjs');
const chapters = load();
require('../textbook.js');
const { terms, introductions } = window.PHILOSOPHY_TEXTBOOK;
const chapter = chapters.find(c => c.id === 'intro-01');

test('vocabulary anchors locate one substantive introduction rather than incidental matches', () => {
  const seen = new Set();
  const found = chapter.sections.flatMap(([_, paras]) => paras.flatMap(p => introductions(chapter, p, seen)));
  const owned = terms.filter(t => t[2] === chapter.id);
  assert.equal(found.length, owned.length);
  for (const [term] of owned) {
    const anchor = chapter.vocabularyIntroductions[term];
    assert.ok(anchor.toLowerCase().startsWith(term.toLowerCase()));
    const paras = chapter.sections.flatMap(s => s[1]);
    assert.equal(paras.filter(p => p.toLowerCase().includes(anchor.toLowerCase())).length, 1, term);
  }
  const philosophy = found.find(hit => hit.term[0] === 'Philosophy');
  assert.equal(philosophy.text, 'Philosophy');
  assert.deepEqual(introductions(chapter, 'Philosophy is fascinating. Logic and ethics matter.', new Set()), []);
  assert.deepEqual(introductions(chapter, 'Philosophy is the systematic examination.', seen), []);
  assert.deepEqual(introductions({id: 'intro-01'}, 'Philosophy is the systematic examination.', new Set()), []);
});

test('the benchmark preserves the complete preceding question bank and every saved record', () => {
  const old = window.PHILOSOPHY_PRE_TEXTBOOK['intro-01'];
  for (const q of [...old.checks, ...old.retiredChecks]) {
    assert.deepEqual(chapter.retiredChecks.find(item => item.id === q.id), q);
    const saved = {answers:{[q.id]:q.answer},questionBookmarks:{[q.id]:true},attempts:{[q.id]:[{at:1,choice:q.answer,correct:true,confidence:2}]}};
    const restored = window.PHILOSOPHY_STUDY.restore({}, {format:'philosophy-mastery',version:1,state:saved});
    assert.equal(restored.answers[q.id], q.answer);
    assert.equal(restored.questionBookmarks[q.id], true);
    assert.deepEqual(restored.attempts[q.id], saved.attempts[q.id]);
    assert.equal(window.PHILOSOPHY_STUDY.evidence(chapter, restored).answered, 0);
  }
  assert.equal(chapter.checks.length, 18);
  assert.ok(chapter.checks.every(q => q.id.startsWith('intro-01-ed3-')));
});

test('summary and selective supporting notes have content and stable section targets', () => {
  assert.equal(chapter.sections.length, 8);
  assert.equal(chapter.summary.length, 2);
  assert.equal(chapter.textbookNotes.length, 3);
  for (const note of chapter.textbookNotes) {
    assert.ok(note.section >= 0 && note.section < chapter.sections.length);
    assert.ok(note.title && note.prose.every(p => p.trim()));
  }
  const ids = new Set(chapters.map(c => c.id));
  for (const [,meaning,id] of terms) {assert.ok(meaning); assert.ok(ids.has(id));}
});

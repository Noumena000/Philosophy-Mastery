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


test('contextual dictionary covers every chapter without changing prose or explicit anchors', () => {
  const { lookupTerms, termsForChapter, lookupHits } = window.PHILOSOPHY_TEXTBOOK;
  assert.equal(new Set(lookupTerms.map(t => t[0].toLowerCase())).size, lookupTerms.length);
  const ids = new Set(chapters.map(c => c.id));
  for (const [term, meaning, id] of lookupTerms) {
    assert.ok(term && meaning.trim());
    assert.ok(ids.has(id));
  }
  for (const c of chapters) {
    const seen = new Set();
    let count = 0;
    for (const [, prose] of c.sections) {
      const sectionSeen = new Set();
      for (const p of Array.isArray(prose) ? prose : [prose]) {
        const bold = introductions(c, p, seen);
        const hits = lookupHits(c, p, sectionSeen, bold);
        let last = 0, reconstructed = '';
        for (const hit of hits) {
          assert.ok(hit.index >= last, c.id);
          assert.equal(p.slice(hit.index, hit.index + hit.text.length), hit.text);
          assert.ok(termsForChapter(c).some(t => t[0] === hit.term[0]));
          reconstructed += p.slice(last, hit.index) + hit.text;
          last = hit.index + hit.text.length;
        }
        assert.equal(reconstructed + p.slice(last), p, c.id);
        assert.equal(hits.filter(h => h.anchored).length, bold.length);
        count += hits.length;
      }
    }
    assert.ok(count > 0, 'No interactive vocabulary: ' + c.id);
  }
  const c9 = chapters.find(c => c.id === 'intro-09');
  const hits = lookupHits(c9, 'Knowledge is factive; epistemic luck is a problem.', new Set());
  assert.deepEqual(hits.map(h => h.term[0]), ['Factivity', 'Epistemic luck']);
});

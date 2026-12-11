// Invariants for every chapter reconstructed to the textbook benchmark (Chapter 2 onward).
// Add a chapter ID here when its reconstruction block lands in editorial.js.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../scripts/audit_assessments.cjs');
const chapters = load();
require('../textbook.js');
const { terms, introductions } = window.PHILOSOPHY_TEXTBOOK;
const RECONSTRUCTED = ['intro-02', 'intro-03', 'intro-04', 'intro-05', 'intro-06', 'intro-07'];
const ids = new Set(chapters.map(c => c.id));

test('glossary entries are unique and point at real chapters', () => {
  const names = terms.map(t => t[0].toLowerCase());
  assert.equal(new Set(names).size, names.length);
  for (const t of terms) {
    assert.ok(ids.has(t[2]), t[0]);
    for (const other of t[3] || []) assert.ok(ids.has(other), t[0] + ' → ' + other);
  }
});

for (const id of RECONSTRUCTED) {
  const c = chapters.find(ch => ch.id === id);
  const prior = window.PHILOSOPHY_PRE_RECONSTRUCTION[id];
  test(id + ': every owned term is bolded once at its selected phrase', () => {
    const owned = terms.filter(t => t[2] === id);
    assert.ok(owned.length >= 5);
    const seen = new Set();
    const found = c.sections.flatMap(([, ps]) => ps.flatMap(p => introductions(c, p, seen)));
    assert.equal(found.length, owned.length);
    const paras = c.sections.flatMap(s => s[1]);
    for (const [term] of owned) {
      const anchor = c.vocabularyIntroductions[term];
      assert.ok(anchor && anchor.toLowerCase().startsWith(term.toLowerCase()), term);
      assert.equal(paras.filter(p => p.toLowerCase().includes(anchor.toLowerCase())).length, 1, term);
    }
  });
  test(id + ': no prior question or saved record is lost or altered', () => {
    for (const q of [...prior.checks, ...prior.retiredChecks]) {
      const now = c.checks.find(x => x.id === q.id) || c.retiredChecks.find(x => x.id === q.id);
      assert.deepEqual(now, q, q.id);
    }
    const all = [...c.checks, ...c.retiredChecks].map(q => q.id);
    assert.equal(new Set(all).size, all.length);
    assert.ok(c.checks.every((q, i) => i === 0 || c.checks[i - 1].section <= q.section));
    for (const q of c.checks) {
      assert.ok(q.section < c.sections.length && q.options.length >= 4 && q.answer < q.options.length);
      assert.equal(q.feedback.length, q.options.length);
    }
  });
  test(id + ': summary, notes and references are in place', () => {
    assert.ok(c.summary.length >= 2 && c.summary.every(p => p.length > 200));
    assert.ok(c.textbookNotes.length >= 3);
    for (const n of c.textbookNotes) assert.ok(n.section < c.sections.length && n.title && n.prose.every(p => p.trim()));
    assert.ok(c.sections.length >= prior.sections.length);
    assert.ok(c.references.every(([, url]) => /^https:\/\//.test(url) && !url.includes('noumena000.github.io')));
  });
}

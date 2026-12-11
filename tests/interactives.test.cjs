// Invariants for the teaching components (interactives.js + interactives-data.js).
// Each specification must validate against the real chapter, and every claim the engine computes
// (truth-table validity, equivalence, countermodels) must match what the author declared.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../scripts/audit_assessments.cjs');
const chapters = load();
const IX = window.PHILOSOPHY_IX;
const DATA = window.PHILOSOPHY_INTERACTIVES;
const byId = new Map(chapters.map(c => [c.id, c]));
const all = Object.entries(DATA).flatMap(([cid, specs]) => specs.map(s => [cid, s]));

test('the engine and data are loaded', () => {
  assert.ok(IX && DATA);
  assert.ok(all.length >= 10);
});

test('every specification belongs to a real chapter and validates', () => {
  for (const [cid, spec] of all) {
    const c = byId.get(cid);
    assert.ok(c, 'unknown chapter ' + cid);
    assert.deepEqual(IX.validate(spec, c.sections.length), [], spec.id);
  }
});

test('component ids are unique and prefixed by their chapter', () => {
  const ids = all.map(([, s]) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [cid, s] of all) assert.ok(s.id.startsWith(cid + '-'), s.id);
});

test('every component has a title, a lead and learner-visible text', () => {
  for (const [, s] of all) {
    assert.ok(s.title.length > 5 && s.lead.length > 30, s.id);
    assert.ok(IX.searchText(s).length > 200, s.id);
  }
});

test('truth tables: declared validity matches the computed table', () => {
  const truth = all.filter(([, s]) => s.type === 'truth');
  assert.ok(truth.length >= 2);
  for (const [, s] of truth) {
    const a = IX.analyse(s);
    if (s.mode === 'argument') assert.equal(a.valid, s.expect.valid, s.id);
    else assert.deepEqual(a.classes, s.expect.classes, s.id);
  }
});

test('logic engine: standard forms behave correctly', () => {
  const v = (p, c) => IX.analyse({ mode: 'argument', premises: p, conclusion: c });
  assert.equal(v(['P → Q', 'P'], 'Q').valid, true);
  assert.equal(v(['P → Q', '¬Q'], '¬P').valid, true);
  assert.equal(v(['P → Q', 'Q'], 'P').valid, false);
  assert.equal(v(['P → Q', '¬P'], '¬Q').valid, false);
  assert.equal(v(['P ∨ Q', '¬P'], 'Q').valid, true);
  assert.equal(v(['P → Q', 'Q → R'], 'P → R').valid, true);
  assert.equal(v(['P ∧ ¬P'], 'Q').vacuous, true);
  assert.equal(IX.analyse({ mode: 'formulas', formulas: ['P → Q', '¬Q → ¬P'] }).equivalent, true);
  assert.equal(IX.analyse({ mode: 'formulas', formulas: ['P → Q', 'Q → P'] }).equivalent, false);
});

test('arguments: every reply targets a real premise and every premise has a challenge', () => {
  for (const [, s] of all.filter(([, x]) => x.type === 'argument')) {
    const ids = new Set(s.premises.map(p => p.id));
    for (const r of s.replies) assert.ok(ids.has(r.target), s.id + ' → ' + r.target);
    for (const p of s.premises) assert.ok(p.challenge && p.challenge.length > 40, s.id + ' ' + p.id);
    assert.ok(s.premises.some(p => p.implicit) || s.id.includes('crito'), s.id);
  }
});

test('sorting grids: every placement is inside the grid and every item is explained', () => {
  for (const [, s] of all.filter(([, x]) => x.type === 'grid')) {
    for (const it of s.items) {
      assert.ok(it.where.length >= 1 && it.why.length > 40 && it.hint.length > 10, s.id + ': ' + it.text);
      for (const [r, c] of it.where) {
        assert.ok(r >= 0 && r < s.rows.length && c >= 0 && c < s.cols.length, s.id);
      }
    }
    const used = new Set(s.items.flatMap(i => i.where.map(w => w.join())));
    assert.ok(used.size >= 2, s.id + ' uses only one cell');
  }
});

test('comparison matrices are complete', () => {
  for (const [, s] of all.filter(([, x]) => x.type === 'matrix')) {
    for (const row of s.rows) for (const col of s.cols) {
      const cell = row.cells[col.id];
      assert.ok(cell && cell.verdict && cell.why.length > 25, s.id + ': ' + row.label + ' / ' + col.id);
    }
  }
});

test('timelines are chronological and every person has a profile', () => {
  for (const [, s] of all.filter(([, x]) => x.type === 'timeline')) {
    const sorted = s.items.map(i => i.sort);
    assert.deepEqual(sorted, [...sorted].sort((a, b) => a - b), s.id);
    for (const it of s.items) if (it.kind === 'person') assert.ok(it.profile && it.profile.ideas.length, it.label);
  }
});
// Rendering (live and static) needs a real DOM, so tests/interactives_browser.py covers it.

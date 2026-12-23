// Invariants for the static figures (figures.js + figures-data.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('../scripts/audit_assessments.cjs');
const chapters = load();
const KIT = window.PHILOSOPHY_FIGURES_KIT;
const DATA = window.PHILOSOPHY_FIGURES;
const all = Object.entries(DATA).flatMap(([cid, specs]) => specs.map(s => [cid, s]));
const svgText = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"/g)].map(m => [Number(m[1]), Number(m[2])]);

test('every chapter has at least two figures and no figure is orphaned', () => {
  assert.deepEqual(Object.keys(DATA).sort(), chapters.map(c => c.id).sort());
  for (const c of chapters) assert.ok(DATA[c.id].length >= 2, c.id);
});

test('every figure validates against its chapter, with a unique prefixed id', () => {
  const byId = new Map(chapters.map(c => [c.id, c]));
  for (const [cid, f] of all) {
    assert.deepEqual(KIT.validate(f, byId.get(cid).sections.length), []);
    assert.ok(f.id.startsWith(cid + '-fig-'), f.id);
  }
  assert.equal(new Set(all.map(([, f]) => f.id)).size, all.length);
});

test('drawings are self-contained and stay inside their frame', () => {
  for (const [, f] of all) for (const mode of ['live', 'static']) {
    const svg = KIT.svg(f, mode), height = Number(/viewBox="0 0 400 (\d+)"/.exec(svg)[1]);
    assert.doesNotMatch(svg.replace('http://www.w3.org/2000/svg', ''), /<script|<foreignObject|<image|href=|https?:|url\(/i, f.id);
    assert.doesNotMatch(svg, /"@/, f.id);
    if (mode === 'static') assert.doesNotMatch(svg, /var\(/, f.id);
    if (!svg.includes('<g ')) for (const [x, y] of svgText(svg)) assert.ok(x >= 0 && x <= 400 && y >= 8 && y <= height, `${f.id}: text at ${x},${y}`);
  }
});

test('the text equivalent carries every label in the drawing', () => {
  const flat = s => s.replace(/\u00ad/g, '').replace(/\s+/g, ' ').toLowerCase();
  for (const [, f] of all) {
    const words = flat(KIT.describe(f));
    assert.ok(words.length > 60, f.id);
    if (f.type === 'art') continue;
    const labels = [...KIT.svg(f, 'static').matchAll(/<text[^>]*>([^<]*)<\/text>/g)]
      .map(m => m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
    for (const label of labels) for (const word of flat(label).split(' ')) {
      assert.ok(words.includes(word.replace(/[.-]$/, '')), `${f.id}: “${word}” is missing from the description`);
    }
  }
});

test('page, offline cache and tests load the figures in the same order', () => {
  const root = path.join(__dirname, '..');
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const offline = fs.readFileSync(path.join(root, 'offline.js'), 'utf8');
  for (const source of [page, offline]) {
    const at = ['figures.js', 'figures-data.js', 'app.js'].map(f => source.indexOf('./' + f));
    assert.ok(at[0] > 0 && at[0] < at[1] && at[1] < at[2]);
  }
});

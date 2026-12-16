const test = require("node:test");
const assert = require("node:assert/strict");
const {load} = require("../scripts/audit_assessments.cjs");
const chapters = load();
const plates = window.PHILOSOPHY_PLATES;
test("each volume includes an illustrated section, with valid figure destinations", () => {
  for (const book of window.PHILOSOPHY_VOLUMES) {
    const ids = book.parts.flatMap(p => p.chapters);
    assert.ok(plates.some(p => ids.includes(p.chapter)), book.id);
  }
  for (const p of plates) {
    assert.ok(chapters.find(c => c.id === p.chapter)?.sections[p.section], p.title);
  }
});
test("static figures have text equivalents and no external dependencies", () => {
  for (const p of plates) {
    assert.ok(p.title && p.description.length > 50 && p.caption.length > 50);
    assert.ok(p.svg.includes('viewBox="0 0 400 ' + p.height + '"'));
    assert.doesNotMatch(p.svg, /<script|<foreignObject|href=|url\(|\son\w+=/i);
  }
});

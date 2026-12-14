const test = require("node:test");
const assert = require("node:assert/strict");
global.window = {};
for (const file of ["lessons", "advanced-lessons", "learning-tools", "curriculum", "revisions", "rewrites", "editorial", "experiments", "study"]) {
  require("../" + file + ".js");
}

const baseline = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED];
const chapters = [...baseline, ...window.PHILOSOPHY_NEW_CHAPTERS].map(c => ({
  ...c, ...window.PHILOSOPHY_REVISIONS[c.id]
}));
const books = window.PHILOSOPHY_VOLUMES;
const { merge, restore, schedule, evidence } = window.PHILOSOPHY_STUDY;

test("eight volumes each contain stable, unique chapter IDs", () => {
  assert.equal(books.length, 8);
  assert.deepEqual(books.map(b => b.id), ["foundations", "critical-thinking", "reasoning", "history", "knowledge", "value", "special", "research"]);
  assert.equal(baseline.length, 39);
  const ids = books.flatMap(b => b.parts.flatMap(p => p.chapters));
  assert.deepEqual(ids.toSorted(), chapters.map(c => c.id).toSorted());
  assert.equal(new Set(ids).size, ids.length);
  for (const chapter of baseline) {
    const published = chapters.find(c => c.id === chapter.id);
    for (const original of chapter.checks) {
      const current = [...published.checks, ...(published.retiredChecks || [])].find(q => q.id === original.id);
      assert.equal(current.answer, original.answer);
      assert.deepEqual(current.options.slice(0, 3), original.options.slice(0, 3));
    }
  }
});

test("the three-volume core curriculum contains 37 distinct chapters", () => {
  const core = books.filter(b => b.curriculumTier === "core");
  assert.deepEqual(core.map(b => b.id), ["foundations", "critical-thinking", "reasoning"]);
  const ids = core.flatMap(b => b.parts.flatMap(p => p.chapters));
  assert.equal(ids.length, 37);
  assert.equal(new Set(ids).size, 37);
  assert.equal(books.filter(b => b.curriculumTier === "further").length, 5);
});

test("every question has a valid key, section, hint and four or five explained choices", () => {
  const ids = new Set();
  for (const c of chapters) {
    assert.ok(c.objectives.length && c.sections.length >= 3 && c.references.length);
    for (const q of c.checks) {
      assert.ok(!ids.has(q.id), q.id);
      ids.add(q.id);
      assert.ok(q.question.trim() && q.hint.trim(), q.id);
      assert.ok([4, 5].includes(q.options.length), q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
      assert.equal(q.feedback.length, q.options.length, q.id);
      assert.ok(q.options.concat(q.feedback).every(t => t.trim()), q.id);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.id);
      assert.ok(Number.isInteger(q.section) && q.section >= 0 && q.section < c.sections.length, q.id);
      assert.ok(["foundational", "intermediate", "advanced"].includes(q.difficulty), q.id);
    }
    for (const [, url] of c.references) assert.equal(new URL(url).protocol, "https:");
    for (const visual of c.visuals || []) {
      assert.ok(visual.alternative && visual.caption && visual.section < c.sections.length);
      assert.ok(visual.rows.every(row => row.length === visual.columns.length));
    }
  }
});

test("glossary and flashcard links point to existing chapters", () => {
  assert.equal(window.PHILOSOPHY_CARDS.length, 24);
  assert.equal(new Set(window.PHILOSOPHY_CARDS.map(c => c[0])).size, 24);
  for (const card of window.PHILOSOPHY_CARDS) {
    assert.equal(card.length, 4);
    assert.ok(card.every(Boolean));
    assert.ok(chapters.some(c => c.id === card[3]));
  }
});

test("backup restoration retains previous notes, scores and preferences and de-duplicates attempts", () => {
  const a = { at: 2000, choice: 0, correct: true, confidence: 1 };
  const b = { at: 1000, choice: 1, correct: false, confidence: 3 };
  const previous = { notes: { a: "older note" }, readingNotes: { c: "reading" }, theme: "dark",
    map: { p1: "A premise" }, cards: { old: { due: 123 } }, attempts: { q: [a] } };
  const backup = { format: "philosophy-mastery", version: 1, state: {
    notes: { b: "imported note" }, bookmarks: { b: true }, attempts: { q: [a, b] }
  }};
  const result = restore(previous, backup);
  assert.deepEqual(result.notes, { a: "older note", b: "imported note" });
  assert.deepEqual(result.readingNotes, previous.readingNotes);
  assert.deepEqual(result.map, previous.map);
  assert.deepEqual(result.cards, previous.cards);
  assert.equal(result.theme, "dark");
  assert.equal(result.bookmarks.b, true);
  assert.deepEqual(result.attempts.q, [b, a]);
  assert.deepEqual(restore(result, backup).attempts.q, [b, a]);
  assert.throws(() => restore(previous, { ...backup, state: { notes: [] } }));
  assert.throws(() => restore(previous, { ...backup, state: { attempts: { q: [{ ...a, choice: 12 }] } } }));
});

test("rapid retries cannot advance the schedule or demonstrate retention", () => {
  const day = 86_400_000;
  const a = { at: 100, correct: true };
  assert.deepEqual(schedule([a, { ...a, at: day - 1 }]), { due: day + 100, retained: false });
  assert.deepEqual(schedule([a, { ...a, at: day + 100 }]), { due: 4 * day + 100, retained: true });
  assert.deepEqual(schedule([a, { correct: false, at: 200 }]), { due: 200, retained: false });
  const state = merge({ done: { "intro-01": true }, answers: { "intro-01-q1": 0 }, attempts: {} }, {});
  assert.deepEqual(evidence(chapters[0], state),
    { exposed: true, answered: 0, latestCorrect: 0, applied: 0, retained: 0, firstCorrect: 0, retried: 0, retryCorrect: 0 });
});

test("chapter experiments implement their stated logical and probabilistic models", () => {
  const { posterior, valuations, modal } = window.PHILOSOPHY_EXPERIMENTS;
  assert.ok(Math.abs(posterior(0.01, 0.9, 0.09).probability - 10 / 109) < 1e-12);
  assert.equal(posterior(0.01, 0, 0).probability, null);
  assert.equal(posterior(0.5, 1, 0).probability, 1);
  assert.equal([false, true].flatMap(p => [false, true].map(q => valuations(p, q)))
    .filter(row => row.countermodel).length, 1);
  assert.deepEqual(modal({ self: false, other: false }, false, true),
    { box: true, diamond: false, atW: false });
  assert.deepEqual(modal({ self: true, other: true }, false, true),
    { box: false, diamond: true, atW: false });
});

test("chapter evidence distinguishes first success from a successful retry", () => {
  const c = chapters.find(c => c.id === "intro-01");
  const a = { at: 0, correct: false };
  const facts = evidence(c, { done: {}, attempts: { [c.checks[0].id]: [a, { at: 100, correct: true }] } });
  assert.equal(facts.firstCorrect, 0);
  assert.equal(facts.retryCorrect, 1);
  assert.equal(facts.retained, 0);
});

test("editorial replacements retain immutable prior questions without counting them toward current mastery", () => {
  const legacyIds = new Set();
  for (const c of chapters) for (const retired of c.retiredChecks || []) {
    assert.ok(!legacyIds.has(retired.id));
    legacyIds.add(retired.id);
    assert.ok(!chapters.some(ch => ch.checks.some(q => q.id === retired.id)));
    const old = window.PHILOSOPHY_PRE_EDITORIAL[c.id]?.checks.find(q => q.id === retired.id) || window.PHILOSOPHY_PRE_SCAFFOLDING?.[c.id]?.checks.find(q => q.id === retired.id)
      || window.PHILOSOPHY_PRE_TEXTBOOK?.[c.id]?.checks?.find(q => q.id === retired.id)
      || window.PHILOSOPHY_PRE_RECONSTRUCTION?.[c.id]?.checks?.find(q => q.id === retired.id);
    assert.deepEqual(retired, old);
    const saved = { done: {}, answers: { [retired.id]: retired.answer },
      attempts: { [retired.id]: [{ at: 100, choice: retired.answer, correct: true, confidence: 3 }] },
      questionBookmarks: { [retired.id]: true } };
    const restored = restore({}, { format: "philosophy-mastery", version: 1, state: saved });
    assert.deepEqual(restored.attempts, saved.attempts);
    assert.deepEqual(restored.questionBookmarks, saved.questionBookmarks);
    assert.equal(evidence(c, restored).answered, 0);
  }
  assert.ok(legacyIds.size >= 15);
  for (const id of ["intro-01", "intro-02", "intro-03", "adv-metaethics-01"]) {
    const c = chapters.find(c => c.id === id);
    assert.ok(c.checks.length >= 15);
    assert.ok(c.sections.length >= window.PHILOSOPHY_PRE_EDITORIAL[id].sections.length);
  }
});

test("the editorial countervaluation really preserves both premises and falsifies the conclusion", () => {
  const c = chapters.find(c => c.id === "intro-04");
  const item = c.retiredChecks.find(q => q.id === "intro-04-ed1-consequent");
  const valuations = [[true, true], [true, false], [false, true], [false, false]];
  const countermodels = valuations.flatMap(([k, t], i) => ((!k || t) && t && !k) ? [i] : []);
  assert.deepEqual(countermodels, [item.answer]);
});

test("foundational argument lesson introduces examples before symbols and does not assess deferred metatheory", () => {
  const c = chapters.find(c => c.id === "intro-04");
  assert.ok(c.sections[0][1].join(" ").includes("premises"));
  assert.ok(c.sections[2][1].join(" ").includes("sound argument"));
  assert.ok(c.sections.slice(0,3).every(s => !/[→¬⊨⊢]/.test(s[1].join(" "))));
  assert.ok(c.sections[3][1].join(" ").includes("modus ponens"));
  assert.ok(c.sections[3][1].join(" ").includes("modus tollens"));
  assert.ok(c.checks.some(q=>q.id==="intro-04-ed3-symbols"));
  assert.ok(c.checks.some(q=>q.id==="intro-04-ed3-converse"));
  assert.ok(c.retiredChecks.some(q=>q.id==="intro-04-ed2-symbols") && c.retiredChecks.some(q=>q.id==="intro-04-ed2-converse"));
  assert.ok(!c.checks.some(q=>/soundness theorem|Bayesian|explosion|derivability/i.test(q.question)));
  assert.equal(c.retiredChecks.find(q=>q.id==="intro-04-ed1-systems").answer,1);
  assert.ok(c.sections.flat(2).every(t=>!/[⊨⊢Γ]/.test(t)));
});

test("opening lessons build from a concrete question to examples, interpretation and cumulative application", () => {
  const a = chapters.find(c => c.id === "intro-01"), b = chapters.find(c => c.id === "intro-02");
  // The textbook-first rewrites replaced the "Start here" scaffolding prose, so wording is no longer pinned.
  // What must survive is structure, practice progression and the preserved assessment history.
  for (const c of [a,b]) {
    assert.ok(c.checks.length >= 15);
    assert.ok(c.checks.every((q,i)=>i===0 || c.checks[i-1].section<=q.section));
    assert.ok(c.checks.some(q=>q.cross && q.cumulative));
    assert.ok(c.checks.some(q=>q.difficulty==="foundational"));
    assert.ok(c.navigation.some(r=>r[0].startsWith("Optional deeper study")));
    const prior=window.PHILOSOPHY_PRE_SCAFFOLDING[c.id];
    for (const old of [...prior.checks,...prior.retiredChecks]) {
      const current=[...c.checks,...c.retiredChecks].find(q=>q.id===old.id);
      assert.deepEqual(current,old);
    }
  }
});

test("foundational methods chapter teaches conditions and method selection without premature symbolic logic", () => {
  const c=chapters.find(c=>c.id==="intro-03");
  assert.ok(c.sections[3][1].join(" ").includes("reflective equilibrium"));
  assert.ok(c.sections.flat(2).every(t=>!/[→¬∧∨⊨⊢∀∃]/.test(t)));
  assert.ok(c.checks.every(q=>![q.question,...q.options,...q.feedback,q.hint].some(t=>/[→¬∧∨⊨⊢∀∃]/.test(t))));
  assert.ok(c.checks.every((q,i)=>i===0||c.checks[i-1].section<=q.section));
  assert.ok(c.checks.some(q=>q.cross&&q.cumulative));
  assert.ok(c.navigation.some(r=>r[0].startsWith("Next chapter: Arguments")));
  assert.ok(c.retiredChecks.some(q=>q.id==="intro-03-ed1-sufficient"));
  const prior=window.PHILOSOPHY_PRE_SCAFFOLDING[c.id];
  for(const old of [...prior.checks,...prior.retiredChecks]) assert.deepEqual([...c.checks,...c.retiredChecks].find(q=>q.id===old.id),old);
});

test("Socratic method chapter builds a guided refutation and distinguishes its limits", () => {
  const c=chapters.find(c=>c.id==="intro-05");
  assert.ok(c.sections[3][1].join(" ").includes("equivocation"));
  assert.ok(c.sections[5][1].join(" ").includes("aporia"));
  assert.ok(c.sections.flat(2).every(t=>!/[→¬∧∨⊨⊢∀∃]/.test(t)));
  assert.ok(c.checks.every((q,i)=>i===0||c.checks[i-1].section<=q.section));
  assert.ok(c.checks.some(q=>q.id==="intro-05-ed3-diagnosis"&&q.answer===2));
  assert.ok(c.retiredChecks.some(q=>q.id==="intro-05-ed2-diagnosis"&&q.answer===2));
  assert.ok(c.checks.some(q=>q.cross&&q.cumulative));
  assert.ok(c.navigation.some(r=>/^Next (step|chapter): Philosophical Thought/.test(r[0])));
  const prior=window.PHILOSOPHY_PRE_SCAFFOLDING[c.id];
  for(const old of [...prior.checks,...prior.retiredChecks]) assert.deepEqual([...c.checks,...c.retiredChecks].find(q=>q.id===old.id),old);
});

test("skepticism chapter keeps its questions, section map and history through the textbook-first rewrite", () => {
  const c = chapters.find(c => c.id === "intro-10");
  const before = window.PHILOSOPHY_PRE_TEXTBOOK["intro-10"];
  assert.equal(c.sections.length, 8);
  assert.equal(before.length, c.sections.length);
  assert.notDeepEqual(before, c.sections);
  assert.equal(c.checks.length, 20);
  assert.deepEqual(c.retiredChecks.map(q => q.id), ["intro-10-a", "intro-10-b", "intro-10-closure", "intro-10-context"]);
  assert.ok(c.checks.every(q => q.section >= 0 && q.section < c.sections.length));
  assert.ok(c.checks.every((q, i) => i === 0 || c.checks[i - 1].section <= q.section));
  const text = c.sections.flatMap(s => s[1]).join(" ");
  // Notation is defined before the argument that assesses it.
  assert.ok(text.indexOf("Write Kp for") < text.indexOf("modus tollens"));
  for (const term of ["modus ponens", "transmission", "contextualism", "hinge", "factive", "sensitive"]) {
    assert.ok(text.includes(term), term);
  }
  assert.ok(c.navigation.some(r => r[0].startsWith("Next chapter: Rationalism and Empiricism")));
});

test("links to other chapters are navigation, never bibliography", () => {
  const site = "https://noumena000.github.io/Philosophy-Mastery/#";
  const ids = new Set(chapters.map(c => c.id));
  for (const c of chapters) {
    assert.ok(c.references.every(([, url]) => !url.startsWith(site)), c.id);
    for (const [label, url] of c.navigation || []) {
      assert.ok(url.startsWith(site) && ids.has(url.slice(site.length).split("/")[0]), c.id + " " + url);
      if (label.startsWith("Next chapter:")) {
        const target = chapters.find(t => t.id === url.slice(site.length).split("/")[0]);
        assert.ok(label.includes(target.title.replace("'", "’")) || label.includes(target.title), c.id + " " + label);
      }
    }
  }
});


test("critical thinking is an additional development volume with twelve coherent chapter routes", () => {
  const critical = books.find(b => b.id === "critical-thinking");
  assert.equal(critical.development, true);
  const ids = critical.parts.flatMap(p => p.chapters);
  assert.deepEqual(ids, Array.from({length: 12}, (_, i) => "critical-" + String(i + 1).padStart(2, "0")));
  const selected = ids.map(id => chapters.find(c => c.id === id));
  assert.equal(selected.reduce((n, c) => n + c.checks.length, 0), 48);
  for (const [i, c] of selected.entries()) {
    assert.ok(c.primaryReading.citation && c.primaryReading.url && c.readingAnalysis);
    assert.ok(c.summary.length && c.developmentStatus);
    assert.ok(c.checks.some(q => q.cumulative));
    if (i < selected.length - 1) assert.ok(c.navigation.some(([label, url]) => label.startsWith("Next chapter:") && url.endsWith("#" + ids[i + 1])));
  }
});

test("AI ethics is a dedicated applied ethics part, separate from philosophy of AI", () => {
  const part = books.find(b => b.id === "value").parts.find(p => p.title === "AI ethics and responsible technology");
  assert.deepEqual(part.chapters, ["adv-aiethics-01","adv-aiethics-02","adv-aiethics-03","adv-aiethics-04"]);
  for (const id of part.chapters) {
    const chapter = chapters.find(c => c.id === id);
    assert.equal(chapter.checks.length, 8);
    assert.ok(chapter.summary.length && chapter.primaryReading.url);
  }
  assert.deepEqual(books.find(b => b.id === "special").parts.find(p => p.title === "Philosophy of AI").chapters, ["adv-ai-01", "adv-ai-02"]);
});

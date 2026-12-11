#!/usr/bin/env node
/*
 * Assessment-bias diagnostics for the active question bank.
 *
 * Loads the same ordered data files as the reader, assembles every chapter
 * (base + revisions + rewrites + editorial overlays) and reports, per chapter
 * and for the whole library, the surface cues that let a reader guess an
 * answer without understanding the philosophy:
 *
 *   - the correct option is uniquely longest or shortest by character and word count;
 *   - the correct option is at least 25% longer or shorter than every distractor;
 *   - the correct option is the most qualified (hedges such as "may", "can",
 *     "not necessarily", "further") while distractors carry absolutes
 *     ("always", "never", "every", "must", "only", "proves");
 *   - source-order answer position (informational: the reader shuffles
 *     options deterministically per question ID);
 *   - feedback so short that it probably restates rather than explains.
 *
 * These are flags for human review, not verdicts. Statistical balance is not
 * assessment quality: a question can pass every check here and still be bad.
 *
 * Usage: node scripts/audit_assessments.cjs [--md OUTPUT.md] [--json OUTPUT.json]
 */
"use strict";
const path = require("path");
const fs = require("fs");

const root = path.resolve(__dirname, "..");
const ORDER = ["lessons", "learning-tools", "advanced-lessons", "curriculum", "revisions",
  "rewrites", "editorial", "editorial-logic", "experiments", "interactives", "interactives-data", "study"];

function load() {
  global.window = {};
  const quiet = console.error;
  console.error = () => {};
  try {
    for (const f of ORDER) {
      const file = path.join(root, f + ".js");
      if (fs.existsSync(file)) require(file);
    }
  } finally { console.error = quiet; }
  const rev = window.PHILOSOPHY_REVISIONS || {};
  const all = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED, ...(window.PHILOSOPHY_NEW_CHAPTERS || [])]
    .map(c => ({ ...c, ...rev[c.id] }));
  const order = window.PHILOSOPHY_VOLUMES.flatMap(v => v.parts.flatMap(p => p.chapters));
  return order.map(id => all.find(c => c.id === id));
}

const ABSOLUTE = /\b(always|never|every|all|none|no one|must|only|cannot|proves?|proven|guarantees?|entirely|completely|whatever|regardless|automatically|any)\b/i;
const HEDGE = /\b(may|might|can|could|need not|does not (?:yet|by itself)|not necessarily|further|partly|some|still|without|rather than|while)\b/i;

function analyse(q) {
  const lens = q.options.map(o => o.length);
  const correct = lens[q.answer];
  const others = lens.filter((_, i) => i !== q.answer);
  const maxOther = Math.max(...others);
  const longestUnique = correct > maxOther;
  const maxLength = Math.max(...lens);
  const hasUniqueLongest = lens.filter(n => n === maxLength).length === 1;
  const ratio = correct / maxOther;
  const minOther = Math.min(...others);
  const shortestUnique = correct < minOther;
  const shortRatio = correct / minOther;
  const words = q.options.map(o => o.trim().split(/\s+/).length);
  const wordOthers = words.filter((_, i) => i !== q.answer);
  const wordLongestUnique = words[q.answer] > Math.max(...wordOthers);
  const wordShortestUnique = words[q.answer] < Math.min(...wordOthers);
  const distractorAbsolutes = q.options.filter((o, i) => i !== q.answer && ABSOLUTE.test(o)).length;
  const correctAbsolute = ABSOLUTE.test(q.options[q.answer]);
  const correctHedged = HEDGE.test(q.options[q.answer]);
  const absoluteCue = !correctAbsolute && distractorAbsolutes >= others.length - 1 && others.length >= 3;
  const shortFeedback = q.feedback.filter(f => f.split(/\s+/).length < 7).length;
  return { id: q.id, answer: q.answer, n: q.options.length, hasUniqueLongest, longestUnique, ratio, shortestUnique, shortRatio, wordLongestUnique, wordShortestUnique, absoluteCue,
    correctHedged, shortFeedback };
}

function main() {
  const args = process.argv.slice(2);
  const outMd = args.includes("--md") ? args[args.indexOf("--md") + 1] : null;
  const outJson = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
  const chapters = load();
  const rows = [];
  let total = 0, longest = 0, big = 0, abs = 0, shortFb = 0, fbTotal = 0;
  const pos = [0, 0, 0, 0, 0];
  for (const c of chapters) {
    const qs = (c.checks || []).map(analyse);
    const L = qs.filter(x => x.longestUnique).length;
    const B = qs.filter(x => x.ratio >= 1.25).length;
    const shortestUnique = qs.filter(x => x.shortestUnique).length;
    const ratio075 = qs.filter(x => x.shortRatio <= 0.75).length;
    const wordLongestUnique = qs.filter(x => x.wordLongestUnique).length;
    const wordShortestUnique = qs.filter(x => x.wordShortestUnique).length;
    const A = qs.filter(x => x.absoluteCue).length;
    const S = qs.reduce((s, x) => s + x.shortFeedback, 0);
    const F = qs.reduce((s, x) => s + x.n, 0);
    qs.forEach(x => pos[x.answer]++);
    total += qs.length; longest += L; big += B; abs += A; shortFb += S; fbTotal += F;
    // Chance of a uniquely longest key under uniform random placement: 1/n only if a unique longest option exists.
    const expected = qs.reduce((s, x) => s + (x.hasUniqueLongest ? 1 / x.n : 0), 0);
    rows.push({ id: c.id, title: c.title, questions: qs.length, longestUnique: L, expected: +expected.toFixed(1),
      ratio125: B, shortestUnique, ratio075, wordLongestUnique, wordShortestUnique, absoluteCue: A, shortFeedback: S, feedbackTotal: F,
      flagged: qs.filter(x => x.ratio >= 1.25 || x.shortRatio <= 0.75).map(x => x.id) });
  }
  const severity = r => r.questions ? r.longestUnique / r.questions : 0;
  const summary = { generated: new Date().toISOString().slice(0, 10), chapters: rows.length, questions: total,
    correctLongestUnique: longest, correctAtLeast25PctLonger: big, correctShortestUnique: rows.reduce((s,r)=>s+r.shortestUnique,0),
    correctAtLeast25PctShorter: rows.reduce((s,r)=>s+r.ratio075,0),
    wordLongestUnique: rows.reduce((s,r)=>s+r.wordLongestUnique,0), wordShortestUnique: rows.reduce((s,r)=>s+r.wordShortestUnique,0), absoluteLanguageCue: abs,
    shortFeedback: shortFb, feedbackTotal: fbTotal, sourcePositions: pos };
  if (outJson) fs.writeFileSync(outJson, JSON.stringify({ summary, rows }, null, 1) + "\n");
  const lines = [];
  lines.push("# Assessment-bias diagnostics", "",
    `Generated ${summary.generated} by \`node scripts/audit_assessments.cjs\` from the assembled reader data (all overlays applied). These are surface-cue flags for human review, not judgments of question quality.`, "",
    "## Whole bank", "",
    `- Active questions: ${total} in ${rows.length} chapters.`,
    `- Correct option is the unique longest: ${longest} (${(100 * longest / total).toFixed(1)}%). If the key were uniformly random among options, roughly ${rows.reduce((s, r) => s + r.expected, 0).toFixed(0)} would be expected, allowing for ties in longest choice.`,
    `- Correct option at least 25% longer than every distractor: ${big} (${(100 * big / total).toFixed(1)}%).`,
    `- Correct option is uniquely shortest (characters): ${summary.correctShortestUnique} (${(100 * summary.correctShortestUnique / total).toFixed(1)}%).`,
    `- Correct option at least 25% shorter than every distractor: ${summary.correctAtLeast25PctShorter}.`,
    `- Word-count cues: ${summary.wordLongestUnique} uniquely longest; ${summary.wordShortestUnique} uniquely shortest.`,
    `- Absolute-language cue (correct option unqualified by absolutes while the distractors use them): ${abs}.`,
    `- Feedback lines under seven words (likely restating rather than explaining): ${shortFb} of ${fbTotal}.`,
    `- Source-order answer positions 0–4: ${pos.join(" / ")}. The reader shuffles display order per question ID, so this is informational.`,
    "", "## By chapter (worst length cue first)", "",
    "| Chapter | Questions | Unique longest (chars) | Expected by chance | ≥25% longer | Unique shortest (chars) | ≥25% shorter | Longest / shortest (words) | Absolute cue | Short feedback |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|");
  for (const r of [...rows].sort((a, b) => severity(b) - severity(a)))
    lines.push(`| ${r.id} | ${r.questions} | ${r.longestUnique} | ${r.expected} | ${r.ratio125} | ${r.shortestUnique} | ${r.ratio075} | ${r.wordLongestUnique} / ${r.wordShortestUnique} | ${r.absoluteCue} | ${r.shortFeedback}/${r.feedbackTotal} |`);
  const md = lines.join("\n") + "\n";
  if (outMd) fs.writeFileSync(outMd, md); else process.stdout.write(md);
  return summary;
}

if (require.main === module) main();
module.exports = { load, analyse };

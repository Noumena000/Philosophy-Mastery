# Assessment-bias diagnostics

Generated 2026-12-19 by `node scripts/audit_assessments.cjs` from the assembled reader data (all overlays applied). These are surface-cue flags for human review, not judgments of question quality.

## Whole bank

- Active questions: 674 in 72 chapters.
- Correct option is the unique longest: 305 (45.3%). If length were unrelated to correctness, roughly 170 (about 23%) would be expected.
- Correct option at least 25% longer than every distractor: 178 (26.4%).
- Absolute-language cue (correct option unqualified by absolutes while the distractors use them): 159.
- Feedback lines under seven words (likely restating rather than explaining): 579 of 2696.
- Source-order answer positions 0–4: 168 / 195 / 177 / 134 / 0. The reader shuffles display order per question ID, so this is informational.

## By chapter (worst length cue first)

| Chapter | Questions | Correct = unique longest | Expected by chance | ≥25% longer | Absolute cue | Short feedback |
|---|---:|---:|---:|---:|---:|---:|
| adv-ancient-02 | 2 | 2 | 0.5 | 2 | 2 | 2/8 |
| adv-kant-02 | 2 | 2 | 0.5 | 2 | 1 | 1/8 |
| adv-chinese-01 | 2 | 2 | 0.5 | 2 | 1 | 4/8 |
| adv-medieval-01 | 2 | 2 | 0.5 | 2 | 2 | 4/8 |
| adv-african-01 | 2 | 2 | 0.5 | 0 | 1 | 3/8 |
| adv-language-02 | 3 | 3 | 0.8 | 2 | 2 | 3/12 |
| adv-normative-02 | 3 | 3 | 0.8 | 3 | 2 | 3/12 |
| adv-law-02 | 3 | 3 | 0.8 | 2 | 1 | 3/12 |
| adv-bioethics-02 | 2 | 2 | 0.5 | 2 | 1 | 6/8 |
| adv-ai-02 | 3 | 3 | 0.8 | 2 | 1 | 5/12 |
| adv-math-01 | 2 | 2 | 0.5 | 1 | 0 | 0/8 |
| adv-method-03 | 22 | 21 | 5.5 | 19 | 10 | 30/88 |
| adv-metaethics-01 | 20 | 18 | 5 | 12 | 13 | 21/80 |
| adv-method-01 | 21 | 18 | 5.3 | 14 | 8 | 33/84 |
| adv-method-02 | 21 | 18 | 5.3 | 18 | 8 | 38/84 |
| intro-12 | 18 | 15 | 4.5 | 15 | 7 | 42/72 |
| intro-09 | 17 | 14 | 4.3 | 13 | 9 | 22/68 |
| intro-10 | 20 | 16 | 5 | 14 | 11 | 27/80 |
| adv-religion-01 | 5 | 4 | 1.3 | 2 | 1 | 6/20 |
| adv-aesthetics-01 | 5 | 4 | 1.3 | 3 | 1 | 7/20 |
| adv-education-01 | 5 | 4 | 1.3 | 2 | 3 | 7/20 |
| adv-metaphysics-01 | 4 | 3 | 1 | 2 | 2 | 8/16 |
| adv-logic-07 | 3 | 2 | 0.8 | 2 | 0 | 6/12 |
| adv-metaphysics-02 | 3 | 2 | 0.8 | 2 | 1 | 4/12 |
| adv-earlymodern-01 | 5 | 3 | 1.3 | 2 | 1 | 4/20 |
| adv-kant-01 | 5 | 3 | 1.3 | 3 | 2 | 4/20 |
| adv-phenomenology-01 | 5 | 3 | 1.3 | 2 | 1 | 9/20 |
| adv-comparative-01 | 5 | 3 | 1.3 | 2 | 2 | 5/20 |
| adv-mind-01 | 5 | 3 | 1.3 | 2 | 1 | 7/20 |
| adv-normative-01 | 5 | 3 | 1.3 | 3 | 2 | 9/20 |
| adv-law-01 | 5 | 3 | 1.3 | 3 | 0 | 6/20 |
| adv-politics-01 | 5 | 3 | 1.3 | 1 | 2 | 6/20 |
| adv-research-01 | 5 | 3 | 1.3 | 2 | 0 | 4/20 |
| adv-logic-06 | 4 | 2 | 1 | 2 | 0 | 5/16 |
| adv-indian-01 | 2 | 1 | 0.5 | 1 | 1 | 2/8 |
| adv-epistemology-01 | 6 | 3 | 1.5 | 1 | 0 | 2/24 |
| adv-bioethics-01 | 2 | 1 | 0.5 | 0 | 0 | 3/8 |
| adv-science-01 | 4 | 2 | 1 | 1 | 2 | 4/16 |
| adv-ai-01 | 4 | 2 | 1 | 2 | 2 | 4/16 |
| critical-10 | 12 | 6 | 3 | 0 | 0 | 8/48 |
| adv-logic-04 | 5 | 2 | 1.3 | 1 | 0 | 8/20 |
| adv-ancient-01 | 5 | 2 | 1.3 | 1 | 2 | 6/20 |
| adv-socialep-01 | 5 | 2 | 1.3 | 1 | 2 | 9/20 |
| adv-language-01 | 5 | 2 | 1.3 | 1 | 2 | 5/20 |
| intro-04 | 20 | 7 | 5 | 0 | 3 | 0/80 |
| intro-01 | 18 | 6 | 4.5 | 0 | 0 | 0/72 |
| adv-logic-05 | 3 | 1 | 0.8 | 1 | 0 | 5/12 |
| adv-research-02 | 3 | 1 | 0.8 | 1 | 1 | 2/12 |
| critical-12 | 12 | 4 | 3 | 1 | 2 | 9/48 |
| intro-08 | 19 | 6 | 4.8 | 0 | 3 | 0/76 |
| adv-logic-02 | 19 | 6 | 4.8 | 3 | 0 | 17/76 |
| intro-02 | 20 | 6 | 5 | 0 | 2 | 0/80 |
| intro-07 | 20 | 6 | 5 | 0 | 8 | 0/80 |
| intro-11 | 18 | 5 | 4.5 | 0 | 2 | 0/72 |
| intro-03 | 22 | 6 | 5.5 | 0 | 4 | 0/88 |
| critical-01 | 16 | 4 | 4 | 0 | 2 | 24/64 |
| critical-03 | 12 | 3 | 3 | 0 | 1 | 2/48 |
| critical-04 | 12 | 3 | 3 | 0 | 3 | 7/48 |
| critical-05 | 12 | 3 | 3 | 0 | 1 | 4/48 |
| critical-07 | 12 | 3 | 3 | 1 | 3 | 3/48 |
| critical-11 | 12 | 3 | 3 | 0 | 1 | 4/48 |
| intro-06 | 18 | 4 | 4.5 | 0 | 3 | 0/72 |
| adv-logic-03 | 5 | 1 | 1.3 | 0 | 0 | 8/20 |
| intro-05 | 18 | 3 | 4.5 | 0 | 3 | 0/72 |
| critical-06 | 12 | 2 | 3 | 1 | 0 | 8/48 |
| critical-13 | 8 | 1 | 2 | 0 | 0 | 21/32 |
| critical-14 | 8 | 1 | 2 | 0 | 0 | 26/32 |
| critical-15 | 8 | 1 | 2 | 0 | 0 | 24/32 |
| critical-09 | 12 | 1 | 3 | 1 | 2 | 6/48 |
| adv-logic-01 | 22 | 1 | 5.5 | 0 | 2 | 0/88 |
| critical-02 | 12 | 0 | 3 | 0 | 3 | 7/48 |
| critical-08 | 12 | 0 | 3 | 0 | 0 | 7/48 |

# Editorial continuation record

## December 11 · Foundations assessment integrity candidate

Replaced the 55 active questions in intro-09, intro-10 and intro-12, preserving all prior records with new IDs. See [candidate evidence](docs-foundations-assessment-integrity.md). Assessment-only pass; no complete chapter reconstruction or independent review claimed. Full regression, browser and edition checks pending. Continue the existing reconstruction sequence.

## December 11 · Chapter 7 reconstructed

intro-07 (Appearance and Reality) brought to the benchmark: attributed arguments, Austin's objections, four notes, summary, 16 glossary terms, a new 20-question bank and an argument-from-illusion component (18 components in total). Next: intro-08.

## December 11 · Interactive pedagogy framework

Added reusable local components (interactives.js, interactives-data.js, INTERACTIVES.md) and 17 components across intro-01 to intro-12; library audit in TEXTBOOK_AUDIT.md (6 benchmark, 12 prose-complete, 39 stubs). Static equivalents in all editions. 70/70 Node tests, new and existing browser suites, seven editions rebuilt and validated. No independent review. Next: intro-07 apparatus (notes, summary, glossary, new questions), then the stub reconstructions.

## December 11 · Chapter 6 reconstructed

intro-06 completed with a new question bank; Chapter 3 duplicate note withdrawn (see the register). Next: intro-07.

## December 11 · Chapter 5 brought to the benchmark

intro-05 completed with a new question bank (see the register). Next: intro-06.

## December 11 · Chapter 4 reconstructed

intro-04 completed with a new question bank (see the register). Bolding now covers whole words. Next: intro-05.

## December 11 · Chapter 3 brought to the benchmark

intro-03 completed: see the register. Glossary terms can now be listed in more than one chapter. Next: intro-04 (prose benchmark plus a full question-bank rewrite).

## December 11 · Chapter 2 reconstructed; register repaired

The register (EDITORIAL_REVIEW.md) had been corrupted on main by commit 997b529 and has been restored. Chapter 2 was rebuilt to the Chapter 1 benchmark under the reconstruction directive: rewritten prose, 10 glossary terms, four notes, summary, verified references, two replaced and two new questions, and a cold review whose findings were fixed or recorded. All tests passed and all seven volume editions were rebuilt. Next: Chapter 3 (intro-03), then the remaining foundations in order; then adv-method-01 as the advanced benchmark. Details and remaining gaps are in the top entry of EDITORIAL_REVIEW.md.

## December 10 · current textbook continuation

Chapter 1 is the first benchmark increment under the comprehensive textbook directive. See the current entry at the top of EDITORIAL_REVIEW.md for scope, verified checks and remaining gaps. Next: Chapter 2, then the remainder of the foundations before advanced volumes. This supersedes the older continuation priorities below. Shared glossary data, explicit definition anchors, optional notes and summary now render across web and static editions. All 18 replaced Chapter 1 questions remain in the historical archive. A verified follow-up fixes native printing of closed supporting notes and restores their collapsed state after printing.

## December 10 · Round 2: foundations question banks and navigation (branch editorial/foundations-round-2)

- **Deployment of round 1.** PR #6 merged into main (6d196bc). The live site serves offline cache edition-8, so the round-1 release is deployed. Download checksums were not compared against the live files because this session cannot reach github.io directly.
- **Navigation separated library-wide.** One block in editorial.js and one edit in editorial-logic.js move every link to another chapter of this library out of References into "Continue reading": 23 links in 10 chapters. Labels that no longer matched their targets were corrected. intro-01's "Next step" pointed to Chapter 3 and now gives Chapter 3 as further study, with Chapter 2 as the next chapter; intro-08's next-chapter label named a non-existent title. A new test requires that no reference points inside the site and that every "Next chapter" label names its target's title.
- **Question banks rewritten: intro-02, intro-08, intro-11.** In each, the full rendered chapter and every active question were read first. Every superseded question is archived unchanged, and the replacements have new IDs. The correct option is the unique longest in 6/18, 6/19 and 5/18 respectively, against 15/16, 18/18 and 16/17 before; it is never 25% or more longer than every distractor, and no feedback line is under seven words. A separate reviewer context, which had not seen the drafting, checked each set; every finding was fixed or is recorded in the register. intro-08 received two factual corrections. intro-11's Section 6 was rewritten for a foundations reader, including a correction: the planet case is Putnam's, not Kripke's.
- **New test file** tests/assessment-quality.test.cjs applies the surface-cue limits to every chapter whose bank has been rewritten (intro-02, intro-03, intro-08, intro-11, adv-logic-01). Add a chapter only after its bank has been rewritten and reviewed.
- **Library-wide figure.** The correct option is the unique longest in about 62% of active questions, down from 71.8% at the start of the day (see ASSESSMENT_AUDIT.md).
- **Curriculum gaps recorded.** No chapter treats Ross and prima facie duties, the necessary a posteriori in depth, or the contingent a priori. Volume IV's reference chapter (adv-language-02) is the natural home for the latter two.
- **Next priorities.** (1) Question banks for adv-method-03 (21/22), adv-metaethics-01 (18/20), intro-07, adv-method-01 and adv-method-02, intro-12, intro-09 and intro-10; read each chapter in full first, and run the separate review before committing. (2) Short-bank advanced chapters (2–5 questions) need both question writing and chapter review. (3) Ross coverage. (4) Fold editorial-logic.js into editorial.js.

## December 10 · Phase 1: assessment diagnostics and Chapter 3 revision (branch editorial/intro-03-revision)

- **Library-wide assessment diagnostic.** New script scripts/audit_assessments.cjs assembles the reader data exactly as rendered and reports surface cues; the snapshot is in ASSESSMENT_AUDIT.md. Before this increment, the correct answer was the unique longest option in 347 of 483 active questions (71.8%; chance about 23%), and at least 25% longer than every distractor in 266 (55%). 645 of 1,932 feedback lines are under seven words. The worst chapters are intro-08 (18/18), adv-method-03 (21/22), intro-11 (16/17), intro-02 (15/16), adv-metaethics-01 (18/20), intro-07, adv-method-01/02, intro-12, intro-09, intro-10. Only adv-logic-01 and adv-logic-02 are near chance. The Chapter 3 finding is therefore systemic: the question bank needs rewriting chapter by chapter, not a mechanical fix, and every rewrite needs new IDs.
- **Chapter 3 (intro-03).** All items from the December 10 rendered review implemented; details in the EDITORIAL_REVIEW record. Correct-longest now 4 of 20, never 25% longer than every distractor.
- **Critical second pass.** A separate reviewer context read the revised chapter cold and found 13 issues, including three substantive philosophical errors introduced or kept in the first draft (the ring of Gyges, the earthquake case, the direction of the Crito speech). Ten were fixed; see the register. Lesson for later chapters: run the cold review on every revised chapter before committing.
- **Reader change.** Chapters may carry a navigation list rendered under "Continue reading" after References, so links to other chapters stay out of the bibliography and the Bibliography view. Only intro-03 uses it so far; 10 chapters (22 links) still list navigation as references.
- **Other recurrences checked.** The Euthyphro repetition is resolved (intro-01 keeps it). Gettier's paper is the guided reading in four chapters (intro-09, adv-epistemology-01, adv-research-01, adv-research-02) and Descartes' First Meditation in two (intro-07, intro-10): review whether each recurrence serves a distinct purpose. Internal production language ("primary publication record") now appears in one place (adv-method-02).
- **Tests.** node --test tests/*.cjs: 28/28 (the README's "node --test tests/" form runs the directory as one file and fails; use the glob). tests/browser.py: passes in full for the first time; two stale assertions fixed: questions now sit in a collapsed optional group, so the route check uses to_be_attached and the logic interaction opens the group first. Offline cache advanced to edition-8.
- **Editions.** Foundations and Reasoning PDF/EPUB rebuilt (Reasoning now also includes the adv-logic-01 rebuild) and validated by tests/editions.py; SHA256SUMS updated. The other five volumes are unchanged. Deployed checksums not verified: this session could read the repository but was not granted permission to push, so nothing was merged or deployed.
- **Next priorities.** (1) Rewrite question banks for the foundations chapters with the worst length cues, starting with intro-08, intro-02 and intro-11, reading each chapter in full first. (2) Move navigation links out of References in the other 10 chapters. (3) Add coverage of Ross and prima facie duties (no chapter discusses them). (4) Continue Phase 2 chapter reviews in order (intro-04 onward), using intro-03 as the benchmark for the review protocol. (5) Consider folding editorial-logic.js into editorial.js now that the large file can be edited by script.

## December 10 · adv-logic-01 rebuilt as a textbook chapter (branch editorial/logic-01-textbook, not merged)

- Replaced the five-section outline of adv-logic-01 (Semantic consequence and countermodels) with nine connected sections, about 5,570 prose words. Topics: validity and soundness; forms, valuations and the material conditional; semantic consequence, the truth-table test and the semantic deduction theorem; countermodels and backward search with worked valid and invalid cases; truth-functional expressiveness and the contested translation of "if"; monotonicity, cut and explosion; Tarski, Bolzano, logical constants and Etchemendy's objection; derivability, soundness, completeness and decidability; a worked application and a routine for evaluating an argument.
- Assessment: 22 new multiple-choice questions (IDs adv-logic-01-ed1-*), each with a hint and per-option feedback. The five earlier questions are unchanged in retiredChecks, and the earlier prose is kept in PHILOSOPHY_PRE_TEXTBOOK. In the source the correct option is the unique longest in 1 of 22 questions and never 25% longer than the next longest; the reader shuffles option order per question ID, so source-order position balance (6/6/5/5) is informational only.
- Implemented as a new overlay file, editorial-logic.js, loaded after editorial.js, because editorial.js (1.1 MB) cannot be edited through the tools available in this session. The overlay checks all of its data before replacing the chapter and otherwise leaves the earlier version in place and logs an error. Offline cache advanced to edition-7 and the new file added to the asset list. The site footer now discloses AI-assisted drafting and the absence of independent review and learner testing.
- What was verified: the chapter data parses as strict JSON; structure, uniqueness, answer ranges and length cues were checked by a script; every logical claim in the text and in the answer keys (validity verdicts, countervaluations, equivalences, the semantic deduction theorem on a battery of formulas, monotonicity, cut, explosion, the sixteen two-place truth functions) was confirmed by brute force. Sources were consulted online: SEP Logical Consequence, Bolzano's Logic, Classical Logic and Conditionals; the Stroinska-Hitchcock translation citation; Post 1921, Church and Turing 1936.
- What was NOT verified: the chapter has had no independent scholarly review and no learner testing. Exact in-article locations in Tarski's paper are not given in the learner text and remain to be checked against the translation. The generic replies to Etchemendy and the olp "Parts IV-VII and IX" citation (carried over unchanged) are unverified. The Tarski permutation-invariance lecture is described only as published in 1986. Accessibility (screen reader, keyboard) checks, the offline/service-worker path, the PDF and EPUB builds and tests/editions.py were not run.
- Test results actually obtained (Node 22, Chromium via Playwright, sandbox): node --test tests/content.test.cjs tests/logic-overlay.test.cjs: 23 of 23 pass (14 existing, 9 new). Rendering the chapter in desktop (1280 px) and mobile (390 px) Chromium: nine numbered sections, two tables, 22 questions, the countervaluation lab present, no console or page errors, no horizontal overflow. tests/browser.py FAILS at line 55 (expects "main .assessment-item" to be visible, but questions sit in a collapsed group); it fails identically on main, so the failure predates this change and the test needs updating.
- Known stale records: the register row for adv-logic-01 still describes the old chapter and its question count. The optional-exercise renderer is not yet built, so no exercises were added. PDF and EPUB editions do not yet include this chapter.
- Before merging, run: node --test tests/ ; python3 tests/browser.py ; and rebuild the editions.

## December 10 · textbook-first Chapter 10

- Rewrote intro-10 in eight connected sections (5,262 prose words, up from 3,856), in the plain register of the December 10 plain-language pass. Develops the skeptic's question, Descartes' stages of doubt and the limited reach of the cogito, the closure argument with notation introduced after the ordinary-language statement, fallibilism, relevant alternatives and closure denial (Dretske, Nozick), Moore's proof and transmission failure, contextualism and subject-sensitive views, hinge commitments, regress and epistemic circularity, and a synthesis that maps each reply to the premise it targets. Ends with a transition to Chapter 11. Chapter length is deliberately flagged: it is about 1,100 words longer than Chapter 9 and may warrant trimming if the plain-language direction is to hold.
- Implemented as a separate overlay in editorial.js after the plain-language pass ("textbook-first intro-10"). The previously rendered text is kept in PHILOSOPHY_PRE_TEXTBOOK. Section count and order, all 20 active questions, 4 archived objects, hints, objectives, primary reading and sources are unchanged; one next-chapter reference was added. Offline cache advanced to edition-6.
- Isolated before/after evaluation of all 57 chapters from the preceding commit and the working tree: only intro-10 sections and references differ. Active and archived question objects serialize identically; every question section index is valid.
- Source checks this session (consulted, not full verification): SEP Epistemic Closure (Dretske zebra and disguised mule; Hawthorne's competent-deduction formulation; closure and transmission are independent; the term "abominable conjunction" is used without a named originator, so the draft does not attribute it), SEP Epistemic Contextualism (DeRose, Cohen, Lewis; Hawthorne, Stanley, Fantl and McGrath), SEP Ancient Skepticism (suspension, tranquility, Pyrrhonist versus Academic), the Fieser excerpt of Moore (three conditions for a proof; claim to know the premise). Claims removed because the consulted sources did not support them: that Moore says he can know what he cannot prove, that he concedes he cannot prove he is not dreaming, and that external things are "met with in space".
- Not verified in this increment: the Descartes passages and AT references (the two Wikisource subpage URLs for Meditations I and II could not be retrieved here; the parent collection page exists), Sextus section numbers carried over from the earlier text, Wright and Davies on transmission failure (consistent with SEP's bibliography but not stated in the retrieved text), Pryor's dogmatism beyond SEP's one-line description, Pritchard and Moyal-Sharrock readings of hinges (consistent with secondary literature found by search, not read in full), Alston on epistemic circularity, and Wittgenstein On Certainty §§341-343 wording. Treat these as pending an editorial read against the sources.
- Tests: native node suite now passes 14 of 14. Three tests (opening lessons, methods chapter, Socratic chapter) were already failing on main because they pinned superseded scaffolding prose ("Start here" headings, specific sentences, a "Next step" label). Those wording assertions were removed or relaxed; every assertion protecting question history, ordering, cumulative items and the absence of premature symbols was kept, and a test for the intro-10 overlay was added. Browser tests, edition regeneration, deployment verification and independent scholarly review were not performed. PDFs and EPUBs still describe the older edition.
- Next: intro-11 (Rationalism and Empiricism), then intro-12. The logic and grounding audit in the draft pull request for adv-logic-01 and adv-grounding has not been rebased onto the textbook-first chapters and should be reconciled before release.

## December 10 · textbook-first Chapter 9

- Rewrote intro-09 in seven connected sections (4,095 prose words), moving from ordinary correct belief and Plato's Meno to justification, Gettier, environmental luck, sensitivity and safety, reliabilism, virtue epistemology and knowledge-first approaches. Explained notation and terminology in context; connected the chapter to skepticism.
- Isolated runtime evaluation confirmed that only intro-09 changed. All 17 active questions, four archived question objects, objectives, primary reading and seven section indices were preserved; answer and feedback indexing checked.
- Content committed to main (be6c454817b964a3f154ad4f39c4d2b27d1eaa4e). Full browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-10.

## December 10 · textbook-first Chapter 8

- Rewrote intro-08 in seven connected sections (3,735 prose words), opening with the prisoners' experience and situating the Cave within the Republic's inquiry into justice. Developed the Sun, Divided Line, ascent, education as reorientation, return and political obligation, and contemporary interpretive limits. Explained Greek terms in context and preserved the disputed geometric feature of the Line. Added a transition into epistemology.
- Isolated runtime evaluation confirmed that only intro-08 changed. All 18 active questions, four archived question objects, objectives, primary reading and seven section indices were preserved; answer and feedback indexing checked.
- Content committed to main (ddb6f5c2f4a235503a51141e028374141b893ab8). Full browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-09.

## December 10 · textbook-first Chapter 7

- Rewrote intro-07 in six connected sections (3,355 prose words), beginning with ordinary perceptual experience and developing Descartes' wax example, illusion and sense-data, intentionalism and direct realism, hallucination and disjunctivism, and perceptual justification. Introduced specialized terminology in context; added a transition to Plato's Cave.
- Isolated runtime evaluation confirmed that only intro-07 changed. All 16 active questions, four archived question objects, objectives, primary reading and six section indices were preserved; answer and feedback indexing checked.
- Content committed to main (c01d153aa4da11ff7f269a820674a6b9ef371151). Full browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-08.

## December 9 · textbook-first Chapter 6

- Rewrote intro-06 in six connected sections (3,322 prose words), developing the philosophical significance of imagination, kinds of possibility, Gettier's counterexamples, Thomson's trolley cases, epistemology of thought experiments and competing explanations. Retained the original lecturer and rescue examples, explained technical vocabulary in context, and connected the chapter to the discussion of perception in intro-07.
- Isolated runtime evaluation confirmed that only intro-06 changed. All 15 active questions, four archived question objects, objectives, primary reading and six section indices were preserved; answer and feedback indexing checked. Added a next-chapter reference.
- Content committed to main (813cf12bcc7a4af0ee60645b8318a1eea6d88233). Browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-07.

## December 9 · textbook-first Chapter 5

- Rewrote intro-05 in six connected sections (2,708 prose words), using Plato's Laches as a sustained philosophical narrative. Developed the educational context, accounts of courage as standing firm and endurance, the elenchus and its limits, Nicias' knowledge-based proposal, and the philosophical significance of aporia. Distinguished modern explanatory reconstructions from Plato's text; connected the chapter to Aristotle and the following discussion of thought experiments.
- Isolated runtime evaluation confirmed that only intro-05 changed. All 17 active questions, 13 archived question objects, objectives, primary reading, visual and six section indices were preserved; answer and feedback indexing checked.
- Content committed to main (e8d85dad22b2896255a26ead192634e9a69a35fa). Full browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-06.

## December 9 · textbook-first Chapter 4

- Rewrote intro-04 in seven connected sections (2,886 prose words), developing the distinction between conviction and argument, implicit premises, deduction, conditionals, induction, abduction and the scope of objections. Introduced notation after ordinary-language reasoning and retained the small existing symbol set. Connected Aristotle, Hume and Peirce to the substantive philosophical discussion and ended with a transition to the Laches.
- Isolated runtime evaluation confirmed that only intro-04 changed; all 19 active questions, 17 archived question objects, existing visual, objectives, primary reading and seven section indices remain unchanged. Checked answer and feedback indexing. Added the actual next-chapter link.
- Content committed to main (6f011ddd9b3a5c41761f9281307cf5522a75e296). Browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-05.

## December 9 · textbook-first Chapter 3

- Rewrote intro-03 in six connected sections (2,686 prose words), covering the relationship between questions and methods, conceptual analysis, necessary and sufficient conditions, thought experiments, reflective equilibrium and interpretation. Added the Ring of Gyges as a substantive historical example and a natural transition into Chapter 4.
- Isolated runtime evaluation confirmed that only intro-03 changed; all 18 active questions, 12 archived question objects, existing visual, objectives, primary reading and six section indices are preserved. Checked answer and feedback indexing. Added a Republic reading link; no new link-access audit.
- Content committed to main (9da3d92519d0e3d6f4b81473792e479a9bf11c50). Full browser tests, live deployment verification, independent scholarly review and PDF/EPUB regeneration remain pending. Next: intro-04.

## December 9 · textbook-first Chapter 2

- Rewrote intro-02 in seven continuous philosophical sections (2,427 words), opening with the distinction between means and ends and closing with a transition into philosophical methods. Developed the Apology and Crito, contextualized the oracle narrative, and distinguished the value of examination from the moral worth of a person.
- Preserved all 16 active questions, 17 retired question objects, objectives, primary reading, visual and seven section indices. Isolated before/after runtime evaluation established that only intro-02 changed; question indices, answer choices and feedback remained valid. Added a link to the actual next chapter, retaining Chapter 5 as further study.
- Chapter 2 content committed to main (9e90af04e195ac683daea741e0829aa69a8c6c04). Full browser and live deployment checks, independent scholarly review and PDF/EPUB regeneration remain outstanding. Next: intro-03.

## December 9 · textbook-first opening chapter

- Rewrote intro-01 as eight connected, substantive textbook sections (approximately 2,200 words), removing competency-style headings and adding a natural transition into Socrates' examined life. Existing section order and IDs remain stable.
- Fresh isolated runtime evaluation of both editorial versions confirmed that only intro-01 changed and all 18 active questions, 15 archived question objects and existing visual remained byte-equivalent when serialized.
- Reader layout now places all chapter questions in an optional collapsed assessment after the reading and references, retaining the dedicated practice route. JavaScript syntax checked; full browser regression, independent review, PDF/EPUB regeneration and live deployment verification remain pending.
- Next: revise intro-02 in the same authorial voice, then proceed sequentially through the foundations rather than imposing identical chapter lengths.

## December 9 · content-only foundation increment

- Replaced intro-05 with 2158 prose words and 15 explained assessments; retained all four previous question objects unchanged in the archive. Runtime evaluation confirmed all other revision objects unchanged and new keys valid.
- Replaced intro-06 with 2380 prose words and 15 explained assessments. All four historical question objects retained unchanged; runtime checks passed for the same preservation and integrity properties.
- Replaced intro-07 with 2685 prose words, 15 new explained assessments and one retained active item. All four archived objects unchanged; all historical assessment restore and mastery-exclusion checks passed using synthetic state.
- Replaced intro-08 with 3172 prose words and 18 explained assessments. Four historical objects retained unchanged; synthetic restore and mastery-exclusion checks passed for all 35 archived objects.
- Replaced intro-09 with 2960 prose words and 17 explained assessments. Four historical objects retained unchanged; synthetic restore and mastery-exclusion checks passed for all 39 archived objects.
- Replaced intro-10 with 3781 prose words and 20 explained assessments. Four historical objects retained unchanged; synthetic restore and mastery-exclusion checks passed for all 43 archived objects.
- Replaced intro-11 with 3406 prose words and 17 explained assessments. Four historical objects retained unchanged; synthetic restore and mastery-exclusion checks passed for all 47 archived objects.
- Replaced intro-12 with 2336 prose words and 18 explained assessments. Four historical objects retained unchanged; synthetic restore and mastery-exclusion checks passed for all 51 archived objects. Corrected Quine's inherited bibliographic link.
- Foundational editorial milestone: all 12 chapters have now received substantive philosophy-centered treatment or retained earlier revised prose. First pass through chapters 5–12 complete; independent review and full release verification remain outstanding.
- Current recomputed inventory: 57 chapters, 62,808 instructional words, 403 active questions and 51 archived items. Foundations: 30,210 words, 196 active questions.
- Volume II: Replaced adv-method-01 with 4504 prose words and 21 explained assessments; retained four historical objects unchanged. All 55 archived objects passed synthetic restore and mastery-exclusion tests.
- Current recomputed inventory: 57 chapters, 66,782 instructional words, 420 active questions and 55 archived items. Volume II: 12,826 words, 75 active questions.
- Volume II: Replaced adv-method-02 with 4407 prose words and 21 explained assessments; retained five historical objects unchanged. All 60 archived objects passed synthetic restore and mastery-exclusion tests.
- Current recomputed inventory: 57 chapters, 70,306 instructional words, 436 active questions and 60 archived items. Volume II: 16,350 words, 91 active questions.
- Volume II: Replaced adv-method-03 with 4696 prose words and 22 explained assessments; retained five historical objects unchanged. All 65 archived objects passed synthetic restore and mastery-exclusion tests.
- Methodology milestone: all three existing philosophical methodology chapters have received substantive advanced rewrites (13,607 prose words; 64 current questions). Independent review and complete release verification remain outstanding.
- Current recomputed inventory: 57 chapters, 74,185 instructional words, 453 active questions and 65 archived items. Volume II: 20,229 words, 108 active questions.
- Post-commit content verification: all nine existing synchronous tests in tests/content.test.cjs passed in a V8 evaluation with local test, assertion, module-loading and HTTPS URL-validation adapters (not the native Node runner). Verified stable curriculum IDs, question shape and reference URL format, flashcard links, synthetic backup restoration, scheduling, experiment computations, evidence accounting, historical questions and the editorial countervaluation. Browser, native Node, export and live-asset verification remain outstanding; local Git DNS lookup and remote web retrieval of editorial.js were unavailable.
- Foundational scaffolding revision: revisited intro-04 at the reader's request; reorganized 1990 words into seven sequential sections, introduced ordinary-language examples before two logical symbols, and deferred technical metatheory and quantitative confirmation. 19 active assessments (17 new, two retained); 13 newly archived items preserved unchanged. All 78 archived objects and ten adapted content tests passed. No browser, native Node, export or deployment checks performed.
- Current recomputed inventory: 57 chapters, 74,318 instructional words, 457 active questions and 78 archived items. Foundations: 30,343 words, 200 active questions.
- Foundational scaffolding revision: rewrote intro-01 (1564 prose words, 18 current questions) and intro-02 (1545 prose words, 16 current questions) for gradual skill recovery. Both begin with concrete questions, introduce terminology through examples, and conclude with cumulative application and optional advanced reading. Thirty new questions, four retained verbatim, 26 newly archived verbatim; prior exposition retained in source history and pre-scaffolding snapshots. All other chapter revision objects unchanged. All 104 historical assessment objects and eleven adapted content tests passed.
- Current recomputed inventory: 57 chapters, 73,860 instructional words, 461 active questions and 104 archived items. Foundations: 29,885 prose words, 204 active questions. A small reduction in total prose reflects removal of unnecessary density, not a reduction in philosophical ambition.
- Foundational scaffolding revision: rewrote intro-03 (1758 prose words, 18 current questions) for method selection and application in ordinary language before Chapter 4's symbolic logic. Eleven new questions, seven retained verbatim, eight newly archived verbatim; all other revision objects unchanged. All 112 historical assessment objects and twelve adapted content tests passed.
- Current recomputed inventory: 57 chapters, 73,710 instructional words, 464 active questions and 112 archived items. Foundations: 29,735 prose words, 207 active questions.
- Opening sequence milestone: intro-01 through intro-04 have received a pedagogical scaffolding pass. Independent learner and browser verification remain outstanding.
- Foundational scaffolding revision: rewrote intro-05 (1763 prose words, 17 current questions) around the Laches and a guided Socratic refutation, progressively introducing contradiction, elenchus, equivocation and aporia. Eleven new questions, six retained verbatim, nine newly archived verbatim; all other revision objects unchanged. All 121 historical objects and thirteen adapted content tests passed.
- Current recomputed inventory: 57 chapters, 73,315 instructional words, 466 active questions and 121 archived items. Foundations: 29,340 prose words, 209 active questions.
- Next pedagogical review: intro-06 (Philosophical Thought Experiments), then intro-07 onward; emphasize constructing and evaluating cases rather than repeating Chapter 3's introductory overview. Pause advanced-volume expansion until the foundations have coherent progression, defined prerequisites, accessible worked examples and aligned assessments. Preserve or link advanced material rather than making it a barrier to the core lesson. Do not equate greater length or technical vocabulary with stronger learning.
- Next: adv-logic-01, Semantic consequence and countermodels; then assess the previously expanded adv-logic-02 and revise remaining formal logic chapters in curricular order. Continue with primary texts and substantial exposition, not interface changes.
- This connector-based increment did not run browser or backup round-trip tests, regenerate binary editions, or verify deployed binary checksums. Existing PDF/EPUB editions describe the preceding release; do not mark a new release complete until all editions and tests are verified.

## Preceding release

Development edition **2026.12-editorial-1** retains 57 chapters and seven volumes. Its active bank has **299 questions**; **20 replaced items** remain available as immutable historical records when the learner has saved answers or bookmarks. This is not an academic Version 1.0 completion claim. The content was published at e20ae662974159af050e32e35c9c685e2a8ee338 and verified live; see DEPLOYMENT_VERIFICATION.json and TEST_REPORT.md.

## Completed in this editorial pass

- Synchronized the two preceding public commits, including the philosophy-centered introduction; did not overwrite that revision.
- Read all twelve foundation chapters and the metaethics chapter in full, including active questions, options and feedback.
- Rewrote intro-02 (1,957 prose words), intro-03 (1,908), intro-04 (1,857), and adv-metaethics-01 (3,391) as connected philosophical exposition. Each has primary reading, objections/replies and an explanatory comparison table. The three foundation rewrites have 15 new items each; metaethics has 20.
- Retained intro-01's 1,610-word philosophy-centered prose, retired two generic questions, kept six newer items and added nine, for 15 active questions.
- Corrected the similarity/indiscriminability assessment in intro-07 under a new ID. Corrected testimony versus a priori warrant in intro-11. Removed writing-directed language from the guides in intro-05 and adv-method-02 and the closing passage in adv-mind-01. Those two advanced wording corrections are not full editorial reviews.
- Collapsed optional objectives; added a read-only historical assessment archive. Old answers, attempts, confidence values and bookmarks remain in storage/backups. Current mastery excludes retired items.
- Added the chapter-by-chapter EDITORIAL_REVIEW.md with honest pending statuses and updated the instructional counts.

## Resume without repeating completed work

1. Read AGENTS.md, PEDAGOGICAL_STANDARDS.md and EDITORIAL_REVIEW.md. Runtime order is lessons → advanced-lessons → revisions → rewrites → editorial; edit the final override for an already overlaid chapter. curriculum.js remains authoritative for the 57 IDs and volume order.
2. **Next foundational rewrites: intro-05 and intro-08.** Their full read-through deficiencies are already recorded. Begin intro-05 with Plato's Laches rather than a clinical obedience scenario; work through elenchus, aporia and the problem of positive knowledge. Begin intro-08 with the Republic's connected arguments (sun, line, cave, return), not a generic information-silo lesson. Aim for substantive 1,500–3,000-word chapters and 15–25 explained questions, without padding.
3. Continue across volumes with **adv-method-01**, **adv-logic-03**, **adv-language-02**, **adv-normative-01** and **adv-research-01**, reading each complete rendered chapter and every question before editing. Their brief current treatments still need sustained philosophical exposition. Then follow the pending entries across all volumes; **44 advanced chapters still await full reading under this directive**. Eight foundation chapters still need major depth work even though they have now been read; targeted corrections are not complete rewrites.
4. Do not add chapters merely to increase coverage totals before repairing these existing treatments. The prior completion inventory remains relevant, but the current editorial directive governs priority.
5. For materially altered questions, append the old object unchanged to retiredChecks and assign a new ID. Preserve original answer positions for retained questions. Test visible archive behavior and backup restoration. Never count archived correctness as evidence for a replacement.
6. Run node --test tests/*.cjs and tests/browser.py with Playwright/Chromium. Build all seven release-labelled volume editions and affected individual chapters with scripts/build_editions.py. Validate via tests/editions.py; copy only volume PDF/EPUB files into downloads and update SHA256SUMS.
7. Publish with a lease against the current remote main, preserving intervening changes. Verify GitHub Pages serves exact changed assets and all 14 volume binary checksums; do not infer deployment from a successful commit alone.

## Limits that remain

This session did not complete the requested full-library scholarly review. Most advanced chapters remain short and under-assessed. The edited metaethics chapter is a substantial survey, not an exhaustive treatment of every contemporary variant. Independent scholarly review, physical-device/Apple Books testing and manual screen-reader review remain external. Reference HTTP availability and internal interpretation checks must not be described as peer review. The Gettier DOI resolved to the correct publisher route but returned HTTP 403 to automated access; retain the canonical citation and do not claim unrestricted full-text availability.

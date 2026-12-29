# Scholarly editorial register · 2026.12-editorial-1

## December 29 · Volume VIII applied courses (critical-16 to critical-27)

Added four courses of three chapters each: practical decision making, AI and critical thinking, consumer critical thinking, and critical thinking and the good life. Chapters are in `applied-courses.js` (about 1,000–1,400 prose words and eight questions each), with two static figures per chapter and contextual glossary entries. Drafted with AI assistance.

Evidence (automated only): structural tests and the figure, textbook, reader and interactive browser checks pass.

Gaps: no editorial read-through, independent scholarly review or learner testing. Citations were written from model knowledge and have not been checked against the source texts; the main reading links were checked for the right work, not every reference link. Chapters are below the 1,500-word foundational range. PDF and EPUB editions are not built for this volume.

## December 11 · Scholarly readability pass (targeted; not a full reconstruction)

**Status: internally revised on a dedicated branch; data-layer invariants checked; browser and edition verification pending.** Intended audience: returning readers with philosophy training who want to recover familiar concepts and learn unfamiliar topics. This pass improves explanations rather than lowering the academic level.

- Revised 22 paragraphs in intro-06, intro-07, intro-09, intro-10, intro-11 and intro-12. Examples and argumentative signposting clarify kinds of possibility, the argument from illusion, intentionalism and disjunctivism, epistemic luck and modal accounts, internalism/externalism, the skeptical closure argument, the regress of reasons, rationalism/empiricism, Kant, Quine's quantificational criterion, grounding and supervenience.
- Preserved chapter and section order, paragraph counts, existing vocabulary anchors, all question objects and IDs (active and archived), references, notes and other chapter metadata. No changes to the other volumes or UI.
- Validation: executed the data scripts through editorial.js and the proposed readability block; compared all chapter metadata other than sections against the baseline, checked section headings and paragraph counts, and verified that existing vocabulary anchors still occur. These are targeted data-layer checks, not a run of the repository's Node or browser suites.
- Outstanding: independently review prose and assessment alignment, run full tests, rebuild and validate all affected downloadable editions, verify cache version and deployed site. The current edit is not release-ready. Chapter 8 and the sequential whole-volume coherence review remain outstanding.

## Current continuation · December 10, 2026 · textbook benchmark

### Completed increment · December 23 · static figures in all 72 chapters

**Status: drafted with AI assistance; internally checked; not independently reviewed.** At the author's request, every chapter now has at least two static figures (225 in all).

- **Framework.** `figures.js` (drawing kit), `figures-data.js` (specifications), `figures()` in `app.js`, `.fig` styles, offline cache `edition-28`. All artwork is original SVG; no third-party images. See "Static figures" in INTERACTIVES.md.
- **No chapter prose, question, glossary entry, ID or storage key was changed.** Figures follow the prose of their section, are never scored and save nothing.
- **Overlap.** Drafts that repeated an existing table were replaced or removed. Several figures still sit beside a table on the same topic, where they show the relation rather than restate the cells.
- **Sources.** Figures follow the chapters. These details are not in the chapters or were taken from general knowledge, and were not checked against sources in this increment: some dates in the timelines (Rationalism and Empiricism, Hellenistic ethics, Chinese, medieval), and positions on the `scale` figures, which are guides to emphasis. The readings of Kant, Hegel, Menkiti and Gyekye most need a specialist.
- **Verification.** New `tests/figures.test.cjs` (5 tests) passes. Node suite: 84 of 87 pass; the same three tests in `tests/content.test.cjs` fail on unmodified main. New `tests/figures_browser.py` passes for every chapter at 1280 and 390 px in light and dark, including label collisions. `textbook_browser`, `reconstruction_browser` and `read_aloud_browser` pass. `browser.py`, `section_reader_browser.py` and `interactives_browser.py` stop at the same point on unmodified main. Seven editions rebuilt, validated and installed.
- **EPUB fix.** Pandoc named uncompressed SVG files `.svgz`; `scripts/build_editions.py` now renames them.
- **Not checked.** Independent scholarly review, axe-core, screen readers, physical devices, EPUB reading apps, learners, the deployed site.

### Completed increment · December 11 · intro-07 reconstructed; question bank replaced

**intro-07 · Appearance and Reality — status: internally revised; technically verified; not independently reviewed.** Self-review only; no separate-context review was run.

- **Prose.** The wax passage now says imagination cannot run through the wax's possible changes and quotes Descartes' "mind alone" (AT VII 31). The argument from illusion is set out in steps with Broad, Price and Ayer; a new paragraph gives Austin's objections (lectures 1947, published 1962). Indirect realism is defined where first used; Russell (1912) and Berkeley (1713) are dated; Harman, Dretske, Tye, Martin, Campbell, Hinton, Snowdon, McDowell and Robinson are named where their positions appear.
- **Apparatus.** Four notes (imagination and intellect; Austin profile; is transparency enough; the common kind assumption and the causal argument), two-paragraph summary, three objectives, sixteen glossary terms with anchors, two added SEP references, extended navigation, and an argument component for section 3 (premises, an unstated assumption, three replies).
- **Questions.** Twenty new `intro-07-ed2-` items replace the sixteen active ed1 items, which moved unchanged into `retiredChecks`. Correct option is the unique longest in 6 of 20 (limit 7); no key/longest ratio at or above 1.25; answer positions 5/5/5/5.
- **Sources checked.** Attributions were checked against SEP entries on the perception problem, disjunctivism and sense-data. Moore's role in transparency, Chisholm's and Sellars's dates, Dretske's low-level view, Peacocke's rich contents, Block on qualia, Siegel's criticism of Martin and Johnston's version of the causal argument are from general knowledge or only partly seen and need a specialist check.
- **Verification.** 74/74 Node tests; browser suites passed; editions rebuilt, validated and installed byte-identical.
- **Defect found.** A duplicate `"intro-07"` key in the component data would have silently dropped the existing matrix; merged into one array (18 components).
- **Not checked.** Independent scholarly review, axe-core, screen readers, devices, learners, the deployed site.

### Completed increment · December 11 · interactive pedagogy framework; 17 components in intro-01 to intro-12; library audit

**Status: internally authored; technically verified; not independently reviewed; not tested with learners.** No separate-context ("cold") review was run for this increment: the components were checked by their author against the chapter text, by automated tests and by looking at rendered screenshots. Earlier entries that record a cold review do not carry over to this work.

- **Framework.** `interactives.js` (engine and renderers), `interactives-data.js` (specifications), integration in `app.js`, `.ix*` styles, offline cache `edition-15`. Nine component types: layers, argument, matrix, grid, thought, timeline, levels, dialectic, truth. A small propositional-logic engine builds complete truth tables, so validity, countermodels and equivalence are computed, not asserted. Everything runs locally; no AI service, no network request, nothing saved, nothing scored. See INTERACTIVES.md.
- **Components (17).** intro-01: Euthyphro argument map; descriptive/conceptual/normative sorting. intro-02: Socrates timeline with profiles; Crito argument map. intro-03: necessary/sufficient sorting. intro-04: unstated-premise argument; modus tollens and affirming-the-consequent truth tables. intro-05: Laches dialectic map. intro-06: three-stage trolley sequence. intro-07: sense-datum / intentionalism / relational realism matrix. intro-08: Divided Line. intro-09: four analyses of knowledge across four cases. intro-10: closure argument with six replies. intro-11: necessity and apriority sorting. intro-12: Quine layers; universals matrix.
- **No chapter prose, question or glossary entry was changed.** All question IDs, choice indices and storage keys are untouched; components sit after the prose of their section. The release label was left at 2026.12-textbook-1, as in earlier increments.
- **Static equivalents.** Every component renders a text version in the reader (opened for printing) and as the only form in HTML, PDF and EPUB. Found by reading the PDF text: the first static sorting grid was a table that wrapped one word per line in print; it now prints as labelled lists. Remaining gap: the lead sentence of some components ("Choose a case...") still addresses an interactive reader in the printed edition.
- **Verification that was run.** `node --test tests/*.cjs`: 70/70 after merging main (the 10 tests in tests/interactives.test.cjs are new in this increment; 62/62 before the merge: every specification validates against its real chapter; IDs unique; each truth table's declared validity and classes match the computed table; every reply targets a real premise; every grid placement is in range; matrices complete; timelines in order). New tests/interactives_browser.py: all 17 components in 12 chapters operated through their controls at 1280 and 390 px in light and dark, no page overflow, no console or page errors, keyboard focus enters each component, export contains static text and no live controls. The existing tests/browser.py, tests/textbook_browser.py and tests/reconstruction_browser.py pass unchanged. All seven volume editions were rebuilt and validated with tests/editions.py in a scratch directory; the installed `downloads/` files are byte-identical to that validated build; `SHA256SUMS` regenerated and checked. Component titles confirmed present in the PDF and EPUB text.
- **Defects found and fixed by those checks.** Two class-name collisions (`ix-levels`, `ix-timeline` were also the figure's type classes) that forced the Divided Line figure to a fixed height so its last segment could not be clicked, and applied list and button rules to the whole timeline figure; the unreadable static grid above; a truth-table status label.
- **Sources.** Only one claim outside the chapters was checked against external sources this session: Robert Adams's modified divine command theory (Finite and Infinite Goods), where search results confirm the attribution and that whether it escapes the dilemma is disputed (the component says so). All other attributions in the components (Hume on tacit consent, Dretske, Nozick, DeRose, Cohen, Lewis on closure and contextualism, Kripke on the necessary a posteriori and the contingent a priori, Quine's criterion, the Laches line references) come from the chapters or standard literature and were not re-opened against primary sources. They need scholarly review before the components are treated as settled.
- **Not checked.** Axe-core or any automated accessibility audit; screen-reader behaviour; physical devices; the deployed site and its checksums; learner comprehension. Whether the matrix verdicts (for example the no-false-lemmas and sensitivity entries for the barn case) would satisfy an epistemologist is exactly what independent review should settle.
- **Library audit.** TEXTBOOK_AUDIT.md classifies all 57 chapters: 6 at the benchmark (intro-05 and intro-06 were reconstructed on main in parallel and merged before this increment), 12 with complete prose but no notes, summary or glossary, 39 at encyclopedia length (under 1,000 words). My earlier working estimate of about 33 stubs was low. The stubs need full reconstruction, not components; that work is not done.
- **Merge note.** Main gained the rewritten intro-05 and intro-06 while this work was in review. The Laches map and the trolley sequence were re-read against the new prose (line references, move order and the loop-case judgment agree) and the full test suite was rerun after merging. The editions were rebuilt after the merge.
- **Next.** intro-07 to intro-12: notes, summary, glossary, replacement question banks (the repo audit finds the correct option the unique longest in 55.8% of all active questions after the merge). Then the stubs in the order suggested in TEXTBOOK_AUDIT.md.

### Completed increment · December 11 · intro-06 reconstructed; question bank replaced

**intro-06 · Philosophical Thought Experiments — status: internally revised; technically verified; not independently reviewed.** Read in full as rendered, including all 15 active questions, before editing. About 3,600 prose words.
- **Prose.**
  - Section 0 now opens with Galileo's tied stones (Two New Sciences, 1638) instead of re-telling Chapter 3's ring of Gyges, which is now referred to in one sentence. Idealization is defined.
  - Section 1:
    - names Kripke and Putnam on water;
    - adds Descartes' Sixth Meditation argument and the philosophical zombie;
    - defines physicalism;
    - restates the conceivability objection fairly. The previous circularity framing was a strawman.
  - Section 2:
    - names the justified true belief analysis and Gettier cases;
    - attributes the stopped clock to Russell (Human Knowledge, 1948);
    - names Sosa and Pritchard on safety, and separates Williamson's non-analytic use of it.
  - Section 3:
    - credits Foot (1967) and Thomson, including who named the problem;
    - makes the footbridge case concrete;
    - adds the loop mechanism and Thomson's verdict;
    - traces double effect to Aquinas (ST II-II q.64 a.7);
    - glosses consequentialism.
  - Section 4 describes the order-effect studies accurately (the same pairs of cases in opposite orders; Schwitzgebel and Cushman, 2012) and glosses rationalism.
- **Vocabulary.** 13 anchored terms: idealization, the four kinds of possibility, philosophical zombie, justified true belief, disjunction, epistemic luck, Gettier case, trolley problem, doctrine of double effect, intuition. Thought experiment and safety are also listed in this chapter's definitions; Gettier case, epistemic luck and justified true belief are also listed in intro-09.
- **Notes.** Three: conceivability and possibility (Chalmers, and Kripke's own anti-identity use), a profile of Gettier, and a debate on what trolley cases can teach.
- **Summary** added, hedged to match the prose. Navigation now adds Chapter 9 and the Volume IV epistemology and mind chapters.
- **Chapter 3 overlap resolved.** Chapter 3's debate note on how thought experiments teach (Norton and Brown) is withdrawn, because Section 4 here treats that debate in full. Chapter 3 keeps three notes.
- **Questions.** All 15 previous items were archived unchanged: 11 keys were the longest option. 18 new -ed2- items, keyed 4/5/5/4 across positions. The correct option is the unique longest in 4 of 18.
- **Cold review.** A separate reviewer context read prose, notes, glossary and every question. Fixed:
  - Galileo item: wrong feedback.
  - Order-effect studies were misdescribed.
  - Stopped-clock item: key contestable; replaced with a safety item.
  - Conceivability: strawman in the prose and its item.
  - Williamson listed among the safety analysts.
  - Unhedged summary.
  - "Traditional" JTB.
  - Defensible Gyges distractor.
  - Absolute-worded distractors.
  - Giveaway hints and stems.
  - Loop mechanism missing.
  - Undefined terms.
  - Self-contradictory phrase in the conceivability note.
  - Kripke nuance.
  - Narrow "epistemic luck" and near-circular "metaphysical possibility" definitions.
- **Not fixed, recorded.** The ring of Gyges item in Section 0 now tests material taught mainly in Chapter 3 (it works as review). The SEP section numbers §§4.2–4.3 for "Thought Experiments" were confirmed earlier this session by opening the page.
- **Verified.** 60/60 Node tests; whole-library, benchmark and reconstruction browser suites (intro-02 to intro-06); seven volumes rebuilt and validated; cache edition-16.
- **Next:** intro-07. It is dense for a foundations chapter. Plan: keep the core (appearance and reality, the wax, illusion and hallucination, sense-data, direct and indirect realism); move epistemological disjunctivism and the finer intentionalist distinctions into "Going further" notes; add Locke's primary and secondary qualities; replace the question bank (14 of 16 keys longest).

### Completed increment · December 11 · intro-05 brought to the benchmark; question bank replaced

**intro-05 · The Socratic Method — status: internally revised; technically verified; not independently reviewed.** Read in full as rendered, including all 17 active questions, before editing. About 2,900 prose words. The exposition of the Laches was sound, so the prose received targeted additions rather than a rewrite.
- **Prose additions:**
  - *virtue* (aretē) is defined before it is used;
  - hoplite warfare is explained;
  - Plato's own examples are given with locations: Socrates' service with Laches (181b), knowledge versus a show of hands (184d–e), the Scythians and Plataea (191a–c), and the calculating soldier and the well-divers (192e–193c), including whom each case is compared with;
  - the physician objection is attributed to Laches and Nicias' reply located (195b–d);
  - the unity of the virtues is named, with Protagoras 329c–334c and 349a–360e;
  - *elenchus* and *aporia* are glossed;
  - the claim about the method's purpose is softened ("as the method is presented here").
- **Vocabulary:** 6 anchored terms (virtue, Socratic method, elenchus, equivocation, unity of the virtues, aporia).
- **Notes:** three notes:
  - Laches and Nicias as historical generals: Mantinea; Nicias' opposition to the Sicilian expedition, his co-command and the eclipse; the irony of 198e–199a.
  - Vlastos's problem of the elenchus, with the Gorgias passages he relied on and the critics' doubts.
  - Aristotle on courage as a mean, including the unnamed excess and his remark that Socrates thought courage was knowledge (1116b4–5).
- **Summary** added; it labels the paralysis case as a modern example.
- **References:** the Lamb translation on Perseus (opened this session, numbered) replaces an unverified alternate. The Modern Translation Project copy of the same translation is retained (its US public-domain status was checked on the page).
- **Questions:**
  - All 17 previous items were archived unchanged: the correct answer was the unique longest in 13 and much of the feedback restated the key.
  - There are 18 new -ed3- items. tests/content.test.cjs now pins intro-05-ed3-diagnosis and checks that its ed2 predecessor is archived.
  - The correct option is the unique longest in 3 of 18. Answer positions are 4/4/5/5.
- **Cold review:** a separate reviewer context checked prose, notes, glossary and all 18 items. Fixed:
  - the well-diver key and prose (what troubles the account is that Laches calls the less wise man more courageous, 193b–d);
  - absolute-worded distractors set against hedged keys;
  - hints and stems that gave answers away (the necessity, Nicias, unity and transfer items);
  - a transfer key that assumed the notion being defined;
  - the order-dependent stem in the conflict item;
  - overstatements in the Vlastos and Aristotle notes;
  - the historical irony;
  - the self-contradictory virtue gloss (piety added);
  - the glossary entries for elenchus and aporia;
  - "contradictions" in the objectives.
- **Test adjustment:** the glossary-search check in tests/textbook_browser.py now searches "Euthyphro" (unique to the Piety entry), because "piety" also matches the new Virtue definition. Search of definitions is intended behavior.
- **Verified:**
  - 56/56 Node tests;
  - whole-library, benchmark and reconstruction browser suites (intro-02 to intro-05);
  - seven volumes rebuilt and validated;
  - offline cache edition-15.
- **Overlap recorded for Phase IV:** the debate note on thought experiments added to Chapter 3 (Norton and Brown) duplicates Section 4 of Chapter 6. Resolve this when Chapter 6 is reconstructed.
- **Next:** intro-06. Section 0 repeats Glaucon's ring from Chapter 3 and should open with a different classic case (Galileo's falling bodies). Name Kripke, Putnam, Russell's stopped clock, the safety theorists, Foot's and Thomson's cases, and the order-effect studies. The question bank needs rewriting (11 of 15 keys longest).

### Completed increment · December 11 · intro-04 reconstructed; question bank replaced

**intro-04 · Arguments, Reasons and Justification — status: internally revised; technically verified; not independently reviewed.** Read in full as rendered, including all 19 active questions, before editing. About 3,100 prose words.
- **Prose.**
  - Section 3 is rebuilt around an everyday conditional (rain and a wet street) before the patterns are applied to soundness. Antecedent and consequent are now defined before use, and the opaque sentence about what a condition guarantees is replaced.
  - Soundness is now defined explicitly. Induction and the problem of induction are named.
  - Peirce's use of "abduction" is distinguished from Harman's "inference to the best explanation" (1965).
  - Pollock's rebutting and undercutting defeaters are added to Section 6.
  - The lucky-guess example becomes a lucky true belief (the stopped clock), with its missing premise made explicit.
  - The countermodel remark is corrected: a single case shows that this argument is invalid; a countermodel shows that a form is.
  - The opening now describes Cephalus correctly: he accepted the counterexample and Polemarchus took over.
  - The model answer now does what the reflection asks.
- **Vocabulary.** 16 anchored terms: premise, conclusion, enthymeme, deductive validity, sound argument, conditional, antecedent, consequent, modus ponens, modus tollens, affirming the consequent, induction, problem of induction, abduction, rebutting defeater, undercutting defeater. Deductive validity now belongs to this chapter and is also listed in adv-logic-01; countermodel stays with adv-logic-01 and is also listed here.
- **Rendering fix (all chapters).** Bolding now extends to the end of the word, so plural or inflected anchors ("premises", "considered judgments", "pro tanto reasons") are bolded whole. Chapter 3 had shipped with "pro tanto reason" plus an unbolded "s"; this corrects it.
- **Notes.** Four: Aristotle's own sense of the enthymeme (Rhetoric I.2); a profile of Aristotle; responses to Hume (his skeptical solution, Popper, Strawson, reliabilist replies); and van Fraassen's "best of a bad lot" with a reply. **Summary** added.
- **References.** Rhetoric I.2 (Roberts), Hume's Enquiry V, and the SEP entries on the problem of induction (Henderson) and abduction (Douven) were added and opened this session. The Enquiry IV range is corrected to E 4.14–4.23.
- **Questions.** All 19 previous items were archived unchanged: most feedback simply restated the answer in a few words, and several distractors were implausible. There are 20 new -ed3- items; correct answers in source order fall 6/5/4/5 across positions A–D. tests/content.test.cjs now pins intro-04-ed3-symbols and intro-04-ed3-converse and checks that their ed2 predecessors are archived. The correct option is the unique longest in 7 of 20 (the limit is 7).
- **Cold review.** A separate reviewer context checked prose, notes, glossary and all 20 questions. Fixed:
  - the Cephalus error;
  - the empty defeater claim and the circular defeater definition;
  - the overlap between the enthymeme section and the lucky-guess objection;
  - the conditional exposition;
  - the rival-theories item, which ignored predictions held with different confidence;
  - the misdirected feedback on the Hume item;
  - stems and hints that gave answers away, and a premise item answerable without reading;
  - key-position imbalance;
  - the model answer;
  - the countermodel wording;
  - the glossary definitions of countermodel and conditional, and the attribution of the problem of induction;
  - the Lyceum chronology, the Frege claim, the title of Hume's Section V, and an overconfident claim about where the modern sense of "enthymeme" comes from.
- **Not fixed, recorded.** Some keys remain mildly more hedged than their distractors (for example, "may be false" in the qualify item).
- **Verified.** 52/52 Node tests; whole-library, benchmark and reconstruction browser suites (intro-02 to intro-04, desktop and phone, light and dark); seven volumes rebuilt and validated; logical notation checked in the foundations PDF and EPUB text. Cache edition-14.
- **Next:** intro-05. Its prose is sound but needs terms (Socratic method, elenchus, aporia, equivocation, virtue, unity of the virtues), notes and references (the numbered Perseus Laches has been located). Its bank also needs rewriting: the correct answer is the unique longest option in 13 of 17.

### Completed increment · December 11 · intro-03 brought to the textbook benchmark

**intro-03 · Philosophical Questions and Methods — status: internally revised; technically verified; not independently reviewed.** Read in full as rendered (all sections, reading guide, table, references, all 20 active questions) before editing. The December 10 revision's argument, examples and question bank were sound, so this is a targeted reconstruction rather than a full rewrite (about 3,300 prose words).
- **Prose.**
  - Opening rewritten.
  - New paragraph giving a practical test that separates necessity from sufficiency.
  - "All things considered" is now explained.
  - Ross has his own paragraph, defined as Ross intended: a feature of an act that makes it right unless outweighed.
  - Considered judgments are defined in Rawls's terms.
  - Rawls's §9 distinction between kinds of equilibrium is stated accurately; "narrow" and "wide" are named in the 1974 paper.
  - The Gyges paragraph is shortened to avoid repeating the guided reading, and notes that Plato's text speaks of an ancestor of Gyges.
  - The two passages that repeated Chapter 2 (the readings of Apology 38a and the Crito's consent argument) now refer back to it.
  - Interpretive charity is phrased consistently in the prose, the note and the glossary.
  - The reading guide now says that Socrates places justice among goods valued both for themselves and for their consequences (358a).
- **Vocabulary.** 11 anchored terms: philosophical method, necessary and sufficient condition, pro tanto reason, prima facie duty, reflective equilibrium, considered judgment, wide reflective equilibrium, historical interpretation, argument reconstruction, interpretive charity.
- **Glossary infrastructure.** An optional fourth element lists other chapters that also show a term in their Chapter definitions; only the owning chapter bolds it. Pro tanto reason and reflective equilibrium now belong to the chapter that first teaches them, and remain listed in adv-method-01 and adv-method-03.
- **Notes.** Four:
  - testing necessity and sufficiency, including Wittgenstein's family resemblance;
  - a debate on how thought experiments teach (Norton and Brown), with the experimental-philosophy caveat;
  - Ross between utilitarianism and Kant-style exceptionless duties;
  - whether charity distorts history.
- **Summary** added.
- **References.** Numbered texts on Perseus for Republic II, the Euthyphro and the Crito, plus the SEP entries "William David Ross" and "Thought Experiments" (§§4.2–4.3). The SEP Ross, Thought Experiments and Republic II pages were opened this session.
- **Questions.** 22 active. All 20 previous items are unchanged. Two new items: intro-03-ed4-ross (on how conflicts are settled, keyed at the least-used answer position) and intro-03-ed4-anachronism. The correct option is the unique longest in 6 of 22.
- **Cold review.** A separate reviewer context read the chapter, notes, glossary and all 22 questions. Fixed:
  - the Ross definition and the account of his opponents;
  - the cue in the Ross item and the weak distractors in the charity item;
  - unhedged claims in the summary and notes;
  - the Gyges ancestor;
  - the 358a classification;
  - the Rawls chronology;
  - repetition between Section 2 and the reading guide;
  - the overloaded 3.3 paragraph;
  - the unattributed family-resemblance allusion;
  - the "until they cohere" definition;
  - an uncertain SEP author line, now removed rather than guessed.
- **Not fixed, recorded.** intro-03-ed3-limits: its stem and hint point to the key, and its feedback says support "lapses" where "gives no support as described" is more exact. Changing it requires a new ID and archiving; schedule this with the next Chapter 3 pass. The verified test also caught a rendering defect before release: an anchor that would have bolded "Prima facie duti". Anchors must now begin with the exact term in tests/reconstruction.test.cjs.
- **Verified.**
  - node --test tests/*.cjs: 48/48, including the new tests/reconstruction.test.cjs (invariants for every reconstructed chapter).
  - tests/browser.py, tests/textbook_browser.py and the new tests/reconstruction_browser.py (which replaces tests/intro02_browser.py and covers intro-02, intro-03, and a shared term listed in adv-method-03).
  - Seven volumes rebuilt and validated; downloads and SHA256SUMS replaced. Cache edition-13.
- **Next:** intro-04. Its question bank needs a full rewrite: 33 of 76 feedback lines are under seven words, and several distractors are implausible.

### Completed increment · December 11 · intro-02 reconstructed to the textbook benchmark

**Register repair.** Commit 997b529 stored this file as unreadable binary data (a bit-shifted copy with a garbage prefix). It was restored from d8fdfc3 plus that commit's new "end-of-chapter definitions" paragraph. Every part of the damaged copy that could still be decoded (about 45,000 bytes) matched the restoration exactly. If the corruption recurs, check the tool that wrote the commit before editing this file again.

**Reconstruction directive.** The user's supplementary reconstruction directive (December 11) now governs together with the comprehensive textbook directive. It authorizes rewriting whole chapters where that makes difficult philosophy clearer, without removing substance. It names adv-method-01 as the benchmark for advanced material.

**intro-02 · Philosophical Inquiry and the Examined Life — status: internally revised; technically verified; not independently reviewed.**
- Read in full first: every section, the reading guide, table, references, navigation and all 18 active questions (base plus overlays, as rendered).
- Main prose rewritten (about 3,700 words; the count is inventory only), keeping the seven-section sequence and its argument:
  - Section 0 introduces ends, means and eudaimonia before the examined life.
  - Section 1 adds dates, the prosecutors and charges (Apology 24b–c), the Thirty and the 403 amnesty (with why it matters), the Socratic problem, and Plato's presence at the trial (34a, 38b).
  - Section 2 follows the oracle story passage by passage (21a, 21b–22e, 21d, 23a–b). It corrects the "knew only that he knew nothing" slogan using 29b.
  - Section 3 places care of the soul at 29d–30b. The having-versus-using argument is now credited to the Euthydemus (278e–281e) rather than the Apology. Aristotle's reply is located at NE I.8, 1099a31–b8.
  - Section 4 replaces the courage example with Cephalus and the weapons case (Republic I, 331b–d), so that Chapter 5 keeps the Laches and Chapters 1, 2 and 5 no longer share one courage example.
  - Section 5 reconstructs the Laws' three arguments (50d–51c, 51b–c, 51d–53a). It introduces tacit consent and political obligation, and adds Leon of Salamis (32c–d) to the Apology–Crito tension.
  - Section 6 places 38a in its exile context (37e–38a) and weighs the strong, inclusive and narrow readings.
  - Stephanus and Bekker numbers are explained at first use.
- Vocabulary: 10 new glossary entries with editor-selected anchors (End, Means, Eudaimonia, Examined life, Socratic problem, Socratic wisdom, Care of the soul, External goods, Tacit consent, Political obligation). Intellectual humility remains a Chapter 1 term and is not bolded again.
- Supporting features: a two-paragraph summary and four notes:
  - a profile of Socrates;
  - Socratic wisdom versus skepticism (Arcesilaus);
  - a debate note on whether virtue is enough for a good life (Apology 30b–d and 41c–d against NE I.9–10 and Priam);
  - an objection and reply on tacit consent (Hume, "Of the Original Contract").
- The comparison table now sets out the weapons case.
- References give numbered Fowler texts (Perseus) for the Apology and Crito, Shorey for Republic I, Jowett as an older alternative, Xenophon's Memorabilia, NE I.8 (Ross), and the SEP entries "Socrates" (§2) and "Political Obligation" (§§1.1, 1.3). Each was opened, and its title, translator or passage content checked in this session. Passage checks against the Fowler text: Apology 21, 29–30, 32, 37–38; Crito 49; Republic 331.
- Questions:
  - 20 active. The 16 retained -ed3- items are unchanged.
  - intro-02-ed3-courage and intro-02-ed3-repair, which were tied to the old example, are archived verbatim and replaced by intro-02-ed4-weapons and intro-02-ed4-revise.
  - Two new items: intro-02-ed4-consent (tacit consent; Crito 50c handled in feedback) and intro-02-ed4-leon.
  - Diagnostics: correct option unique longest in 6 of 20; never 25% longer than every distractor.
  - 35 archived items in total.
- Cold review: a separate reviewer context read the chapter, notes, glossary and all 20 questions. Fixed:
  - the Euthydemus misattribution (prose and summary);
  - the definition of the sufficiency view and the Aristotle locations in the debate note, which now explains both readings of 30b;
  - the stem and distractor of the consent item;
  - the ambiguous "Surely not";
  - Cephalus "believing" a claim Socrates drew from him;
  - the amnesty's relevance;
  - Stephanus and Bekker numbers left unexplained;
  - "the first great text" (now "an early and influential");
  - an inconsistency between the Crito ranges;
  - the profile's Crito 52b gloss;
  - the definitions of End and External goods;
  - a SEP author attribution, now removed rather than guessed.
  The chapter now says in 2.4 that humility is not deference, which the humility item's feedback assumed.
- **Not fixed, recorded:** three kept -ed3- items have mild surface cues ("ends" — only the key contains "worth"; "examined" — the key echoes the definition; "soul" — the hint points to the key). The oracle stem says "the Apology's account" where part of the key is the chapter's gloss. Changing any of these needs new IDs and archiving; schedule this with the next Chapter 2 pass.
- Verified:
  - node --test tests/*.cjs: 41/41, including new tests/intro02-reconstruction.test.cjs (anchors, verbatim archive, section order, notes, references).
  - tests/browser.py (whole library), tests/textbook_browser.py and new tests/intro02_browser.py (10 bold terms, 4 notes, summary, definitions, table, no horizontal overflow at 1280/390 px in light and dark, export contents, glossary search, no page errors) all passed.
  - All seven volumes rebuilt and validated with tests/editions.py. Foundations PDF and EPUB text checked for the new sections; one PDF page visually inspected. Downloads replaced and SHA256SUMS regenerated.
  - Offline cache bumped to edition-12.
  - Not run this round: axe-core and physical devices. Not checked yet: deployed checksums after merge.
- **Next:** intro-03, then intro-04 to intro-12 in order, applying the reconstruction directive to chapters already revised on December 10.

### Follow-up · end-of-chapter definitions

The Chapter 1 reading now uses bold terms at first introduction and a dedicated **Chapter definitions** section after the reading and references. Clicking or keyboard activation is no longer needed. The master glossary remains searchable. Node tests pass; the browser regression was updated but could not be rerun in this environment because its temporary Chromium executable is unavailable. Edition regeneration is pending the next environment with Chromium; existing downloadable editions should not be described as regenerated for this follow-up.

This entry supersedes older Chapter 1 inventory, release-testing statements and continuation priorities below. The complete library transformation remains in progress. **Next: Chapter 7, then Chapters 8–12 in curriculum order, before advanced volumes (Chapters 2–6 completed December 11; see below).** Existing assessment improvements in Chapters 2, 3, 8 and 11 should be retained unless a full current read identifies a specific defect.

### Completed increment: intro-01 and shared textbook rendering

- Read all eight current Chapter 1 sections, guided reading, bibliography, table and 18 active questions before editing. Retained the chapter's connected narrative and natural transition to Chapter 2. Revised the opening and branch explanations so that questions precede names; defined premises and conclusion; clarified that explanatory priority in the Euthyphro is not temporal priority. Narrative: 2,256 words, excluding supporting notes, summary and assessments. This count is inventory, not an acceptance criterion.
- Replaced all 18 questions with new `intro-01-ed3-*` objects. All previous active items moved unchanged into `retiredChecks`; Chapter 1 now has 18 active and 33 archived questions. Distractors distinguish recognition from explanation, truth from consequence, contextual comparison from forced equivalence, and empirical evidence from identity claims. Every option has explanatory feedback. Six correct options are uniquely longest; the maximum ratio to the longest distractor is 1.102. These surface diagnostics do not certify philosophical or psychometric quality.
- Added a concise two-paragraph summary and three optional supporting notes: Plato/Socrates profile, sign versus explanation, and an objection/reply about the limits of criticism. The main reading remains continuous. Notes expand fully in static HTML/PDF/EPUB, while the web reader uses native disclosures.
- Moved the 46-entry glossary into shared `textbook.js`. All 22 Chapter 1 terms have explicitly selected defining phrases. Earlier incidental occurrences remain plain, including “philosophy” in the opening. Definitions use native keyboard buttons, `aria-expanded`, `aria-controls`, hidden text, and Escape without moving focus. The master glossary searches names and definitions and announces result counts/no results. Chapter glossaries are also available for existing entries in other chapters.
- Unreviewed chapters no longer acquire automatic inline emphasis merely because a glossary string appears. Their glossary entries remain accessible; editor-selected introductions must be added during each complete chapter review. The master glossary is **not yet comprehensive** across 57 chapters. Do not report this infrastructure increment as a finished glossary or completed foundational volume.
- Added the Noumena Open Education Initiative mission to the library view. All generated editions now include attribution, AI assistance/development disclosures, CC BY 4.0 content licensing, external-source terms and the MIT software distinction. Standalone HTML supports system dark mode. Existing licensing files and stable chapter IDs remain unchanged.

### Scholarly checks and limits

Internally compared the explanatory-direction account against Fowler's Euthyphro 10 and 11, and the definition request against 5 and 6, using the Tufts Perseus numbered text (1914 edition). Read the Aristotle Metaphysics I.2 wonder passage in Ross's translation and Russell's chapter XV in The Problems of Philosophy. Consulted Paul Woodruff's SEP “Plato's Shorter Ethical Works,” including its distinction between the Platonic and historical Socrates. References now identify translators, passage locations, primary/secondary status and older English. The old Perseus Hopper URL failed; the beta Perseus numbered page was successfully read instead. Jowett remains a linked alternative; no third-party excerpts were added to the distributed content.

The global historical survey remains an orientation, not a verified comparative history. A detailed check of its attributions and additional primary/secondary support remains for later foundations work. Independent scholarly review, learner trials, manual screen-reader testing and physical-device/Apple Books testing have not occurred. Reflective exercises and other supporting features should be added selectively where they serve the argument, rather than mechanically inserted into every section.

### Verification evidence

- `node --test tests/*.cjs`: **38/38 pass**, covering storage restoration, immutable retired items, mastery exclusion, unique IDs, section targets, vocabulary anchors and assessment cues.
- `tests/browser.py`: passes the existing whole-library route, interaction, archive, backup, phone, theme and offline regression.
- `tests/textbook_browser.py`: passes at 390/1280 pixels in both themes; all 22 definitions work with Enter/Space/Escape, controls retain focus, notes open, glossary filters/no-results work, static exports have matching bold terms/glossary/notes/summary, and a replaced Chapter 1 question remains visible in the records archive.
- Axe-core automated WCAG 2/2.1 A/AA checks: no violations in eight chapter/glossary × theme × viewport combinations, with definitions and notes expanded. This is not a manual accessibility certification. Desktop light and phone dark opening screenshots visually inspected.
- All seven volume HTML/tagged PDF/EPUB sets plus individual Chapter 1 rebuilt and validated for EPUB packaging, spine and internal links, matching HTML/PDF, and PDF tagging. Fourteen volume downloads and SHA256SUMS updated. The service worker cache version includes the shared vocabulary asset.
- Native-print follow-up: a real Chromium print-media check found that closed supporting notes were omitted by the web reader. Added beforeprint/afterprint handling that opens those notes for printing and restores their prior state. The benchmark browser test covers this behavior; all seven generated HTML sources remain byte-identical to the validated builds, so their PDF/EPUB downloads are unchanged.
- Publication/deployment verification is recorded separately in DEPLOYMENT_VERIFICATION.json. Do not infer deployed success from local checks or a commit alone.

### Next substantive work

Read Chapter 2's complete final data, including its newer `ed3` assessment set. Audit its prose voice, terminology and source claims; add only genuinely useful introductions, glossary entries and supporting features. Continue in order through the twelve foundations chapters. Then address short, under-assessed advanced chapters. Keep every changed assessment's history intact and regenerate editions for each publication increment.


## Continuation · foundations 5–12 and Volume II

The December 9 content-only increments below supersede the earlier intro-05 through intro-12 records and advance the Volume II review, beginning with adv-method-01. Other chapter records and shared technical evidence describe the preceding release. The reader content has advanced; PDF/EPUB editions have not been regenerated in this increment. No complete-volume release is claimed.

## Scope and standards

The published inventory remains 57 chapters in seven volumes. This pass read all twelve foundation chapters and the metaethics chapter in full, including their active assessments. Four chapters received complete new prose; the preceding philosophy-centered Chapter 1 rewrite was retained and its assessment expanded. Two further foundation chapters received precise corrections. Other chapters are explicitly pending, not implicitly approved by earlier rewrite labels. Targeted removal of writing language in two advanced chapters is not counted as full review.

Statuses distinguish preliminary read-through, substantive revision, internal academic review, technical verification and independent scholarly review. None has independent scholarly review. No chapter is marked academically complete merely because it renders, passes tests or is published. The new exposition and assessments are original AI-assisted instructional work, internally checked.

## Shared technical evidence

The regression suite checks every chapter/section route and the existing learning features. New storage tests compare retired objects exactly against the pre-editorial bank, preserve old answers, attempts and bookmarks through backup restoration, and exclude them from current mastery. Browser tests exercise the visible historical archive. Reference HTTP checks are in REFERENCE_CHECKS.json; content/bibliographical work is described below. The technical verification record gives export and deployment scope.

## Chapter records

### intro-01 · What Is Philosophy?

- **Stage:** Second editorial pass focused on accessibility, skill recovery and progressive understanding; independent review pending.
- **Current inventory:** 1564 prose words; 18 active questions; 15 archived items.
- **Initial deficiencies:** The prior 1610-word introduction moved rapidly among historical schools, epistemic luck, explanatory dependence, formal consequence and technical methods; several assessments assumed distinctions not yet developed.
- **Content reviewed / corrections:** Reorganized eight sections to move from familiar philosophical questions to a concise global context, a map of branches, a guided Euthyphro example, descriptive/conceptual/normative distinctions, basic methods and the limits of an objection. Added an accessible branch-comparison table and concrete analogies. Defers detailed technical methodologies and historical disputes to subsequent lessons, with optional links to advanced study. Retains the fuller previous chapter in the pre-scaffolding snapshot and source history; it is not presented as an additional required reader section.
- **Primary-source verification:** Retained previously checked Plato Euthyphro and Russell chapter XV reading references; guided reading now emphasizes understanding the question, example and objection. No full new edition or link-access audit in this pass.
- **Assessment work:** Sixteen new explained single-answer questions; two suitable previous items retained verbatim; thirteen newly retired questions preserved verbatim. Section-order practice progresses from recognizing basic concepts to cumulative application.
- **Remaining limitations:** Actual reader/browser usability and independent academic review remain outstanding. Historical survey is an orientation, not a global history textbook.
- **Technical verification:** All eleven synchronous content tests passed in adapted V8 evaluation, including stable IDs, exact preservation, synthetic restoration, mastery exclusion and opening-lesson sequencing. No native Node, browser, deployment or edition regeneration in this increment.
- **Independent scholarly review:** Not performed.

### intro-02 · Philosophical Inquiry and the Examined Life

- **Stage:** Second editorial pass focused on accessibility, skill recovery and progressive understanding; independent review pending.
- **Current inventory:** 1545 prose words; 16 active questions; 17 archived items.
- **Initial deficiencies:** The previous 1957-word chapter introduced epistemic position, authority, causal and ethical priority, and interpretive controversies at a pace more appropriate for advanced ancient philosophy.
- **Content reviewed / corrections:** Reorganized seven sections around ends and means, historical context, the oracle and intellectual humility, care of the soul, a worked Socratic questioning example, Crito's distinction between principle and application, and competing readings of the examined life. Explains unfamiliar terms in ordinary language and preserves substantive objections about material goods and opportunities for reflection. Added accessible guided questioning table and optional deeper readings. Retains the fuller earlier version in the pre-scaffolding snapshot and source history.
- **Primary-source verification:** Retained previously checked Apology 21b–23b, 29d–30b and 38a, and Crito 49a–d and 50a–54d references. Reading guidance narrows the core task and makes the additional comparison optional. No full new edition or link-access audit in this pass.
- **Assessment work:** Fourteen new explained single-answer questions; two previous items retained verbatim; thirteen newly retired questions preserved verbatim. Questions test understanding, application and comparison without requiring agreement with Socrates.
- **Remaining limitations:** Actual reader/browser usability, direct comparison of further ancient traditions and independent academic review remain outstanding.
- **Technical verification:** All eleven adapted content tests passed; all 104 historical objects passed exact comparison and synthetic restoration/mastery-exclusion checks. No native Node, browser, deployment or edition regeneration in this increment.
- **Independent scholarly review:** Not performed.
- **December 10 revision (question bank; supersedes the stage and inventory lines above):** Read the full rendered chapter, including all 16 active questions. Prose, reading and table kept: the chapter's exposition was judged sound. The question bank was replaced because the correct answer was the unique longest option in 15 of 16, and most distractors were absolutes nobody would choose. There are 18 new questions (IDs intro-02-ed3-*), and the 16 superseded items are archived unchanged. Distractors now encode real misreadings, for example confusing the poets with the craftspeople, treating a counterexample as proof of a rival, reading Apology 29d–30b as calling wealth worthless, or treating an unsound argument as one whose conclusion is false. A separate reviewer context confirmed every key and found ambiguity and cue problems, all fixed: a misstatement of Crito 48b in feedback, a hint that gave its answer away, an item whose stem depended on the previous item, grammar cues and weak distractors. Diagnostics: correct option unique longest in 6 of 18 (chance about 4.5), never 25% longer than every distractor. Inventory: about 2,330 prose words; 18 active questions; 33 archived items. Independent scholarly review not performed.

- **December 11 reconstruction (supersedes the stage and inventory lines above):** Internally revised and technically verified; see the December 11 increment at the top of this register. About 3,700 prose words; 20 active questions; 35 archived items; 10 glossary terms; four notes; summary. Independent scholarly review not performed.

### intro-03 · Philosophical Questions and Methods

- **Stage:** Substantively revised and internally verified (December 10); awaiting independent scholarly review. Not academically complete.
- **Current inventory:** About 2,950 prose words in six sections; 20 active questions; 29 archived items.
- **Deficiencies found in the December 10 rendered review:** 16 of 18 correct answers were the unique longest option; several distractors were implausible absolutes; feedback often restated the answer. The borrowed-book comparison was described as varying care but the following sentence and question intro-03-ed1-control spoke of intention, although neither borrower acted intentionally. The guided reading repeated Chapter 1's Euthyphro passage. Section 0 mentioned possible worlds and Section 4 listed transcendental inquiry, phenomenology and hermeneutics without explaining them; Section 5 named Carnap's explication in passing. The method table said thought experiments yield only "a reason to revise the claim." The reference list mixed chapter navigation with scholarship, cited Gettier and experimental philosophy without discussing them, and did not cite Rawls although reflective equilibrium is attributed to him. Prose: an accidental pun ("a promising suggestion"), a convoluted definition of pro tanto reasons, and an unexplained allusion to the Crito.
- **Revisions implemented:** One consolidated block in editorial.js ("editorial revision intro-03"). Borrowed-book case now explicitly involves no intention and isolates care; a third, deliberate borrower introduces intention versus negligence, with a note that purpose brings foresight with it and a forward reference to Chapter 6's intended/foreseen discussion. New paragraph on the different jobs thought experiments do (isolate a factor, sharpen a question, counterexample, motivate a theory); the method table now reflects this. Ring of Gyges developed in Section 2 (what the ring changes, what it holds fixed, what question it isolates; Glaucon's disclaimer) and made the guided reading. Pro tanto reasons defined directly, keeping the point that an overridden promise can still warrant an apology. Reflective equilibrium attributed to Rawls, A Theory of Justice §§4 and 9; wide equilibrium linked to Daniels. Crito passage now states the Laws' argument from residence as an implied agreement and frames it as an interpretive problem, with readers' continuing disagreement noted. Possible worlds, transcendental inquiry, hermeneutics and Carnap removed from the reading text; replaced by plain descriptions and forward references to material that exists (Volume II explication in adv-method-02; Husserl in Volume III). Euthyphro passage given its dramatic context. Preserved: fixed-outcome comparison, the apology point, the knowledge/truth qualifications, the recurring promise example.
- **Assessment work:** 19 new questions (IDs intro-03-ed3-*), one retained (intro-03-ed2-sufficient: key and choices unchanged, feedback expanded; old feedback in PHILOSOPHY_PRE_EDITORIAL_FEEDBACK). All 17 superseded items archived unchanged. Distractors now encode named confusions (necessity/sufficiency, counterexample as proof of a rival, cause versus blame, foresight versus intention, interpretation versus evaluation, coherence versus truth). New items on the ring of Gyges, intention versus negligence, testing a candidate account, and interpreting the Crito. Diagnostics: correct option is the unique longest in 4 of 20 (chance about 5), never 25% longer than every distractor; every feedback line is at least seven words.
- **Sources consulted this session:** SEP Reflective Equilibrium (Rawls 1971 pp. 19–21 and 47–51, wide equilibrium at p. 49; Daniels 1996); Harvard University Press page for the revised edition of A Theory of Justice; Project Gutenberg records for Jowett's Crito (1657), Republic (1497) and Euthyphro (1642); SEP Thought Experiments entry title. Stephanus locations (Republic 357b–360d, 358c disclaimer; Crito 49a–e, 50a–53a, 52e) are given from the editor's knowledge and were not checked against a numbered edition in this session.
- **Verification performed:** Read the full rendered chapter data before and after. node --test tests/*.cjs: 28 of 28 pass, including 5 new intro-03 checks (archive exactness, retained-item key, length-cue limits, care/intention example, reading/bibliography/terminology). tests/browser.py now passes in full (two stale assertions fixed; see PROGRESS). Chromium at 1280 px and 390 px: six sections, one table, 20 questions, References and Continue reading separated, no horizontal overflow, no page errors (one 404 for a non-content resource on desktop). Foundations and Reasoning PDF/EPUB rebuilt and validated with tests/editions.py; checksums updated.
- **Critical second pass (separate AI review context, not independent scholarly review):** A reviewer that had not seen the drafting read the full rendered chapter and reported 13 issues. Fixed: the ring of Gyges was said to leave the wearer's abilities unchanged (it adds unchecked power; only desires are held fixed) and the two-ring comparison at 360b–c is now described; one question's feedback wrongly denied that Glaucon offers the story as evidence; the "careful" borrower's earthquake case varied causation as well as care (both borrowers now lose the book to the same downpour, differing only in whether they heeded a forecast); the Crito speech was attributed to Socrates instead of the imagined Laws; "I'll probably be home" weakened the counterexample (now an unhedged forecast); wide reflective equilibrium was credited to A Theory of Justice (now: anticipated there, made explicit in "The Independence of Moral Theory", 1974); only the promise was called pro tanto (both reasons are); the lucky-guess example showed that true belief, not truth, is insufficient; feedback asserted that a justified breach wrongs no one (now left open); the descriptive example in Section 1 already presupposed the concept of promising. Partly addressed: the reviewer judged that absolute-language distractors and echo-wording remain a cue across the set; three keys were reworded, but the retained intro-03-ed2-sufficient item cannot change without a new ID. Not addressed: whether "Counterexample" should be a separate table row.
- **Curriculum gap found:** No chapter in the library discusses W. D. Ross or prima facie duties, although the initiative lists Rossian pluralism. Chapter 3 now mentions Ross without a forward reference.
- **Remaining work:** Independent scholarly review; learner testing; confirm the 1974 Rawls citation (Proceedings and Addresses of the APA) against a source; Stephanus locations against a numbered edition; whether the 2,950-word length suits the plain-register foundations volume. Other chapters still render navigation links inside References (10 chapters); the new navigation field should be adopted library-wide.
- **Independent scholarly review:** Not performed.

- **December 11 reconstruction (supersedes the stage and inventory lines above):** Internally revised and technically verified; see the December 11 increment at the top of this register. About 3,300 prose words; 22 active questions; 29 archived items; 11 glossary terms; four notes; summary. Independent scholarly review not performed.

### intro-04 · Arguments, Reasons and Justification

- **Stage:** Substantive second editorial pass focused on instructional sequencing and cognitive load; independent review pending.
- **Current inventory:** 1990 prose words; 19 active questions; 17 archived items (four pre-editorial, thirteen from the first revision).
- **Initial deficiencies:** The 1857-word first revision introduced semantic consequence, derivability, proof-system soundness, explosion, Bayesian confirmation and regress terminology prematurely, and included an assessment on soundness theorems.
- **Content reviewed / corrections:** Reorganized into seven connected sections: arguments, unstated reasons, deduction, elementary conditional patterns, induction, abduction and evaluation. Begins with a simple philosophical argument about moral consideration. Distinguishes validity, soundness and truth before introducing notation. Introduces only → and ¬, using consistent examples for modus ponens, modus tollens and affirming the consequent; includes a comparison table with an accessible text alternative. Defers proof-system terminology, nonclassical logic and quantitative confirmation to the designated advanced chapters; includes links to these and to epistemology. The fuller prior lesson remains recoverable from the source history and pre-scaffolding snapshot; fuller treatment of deferred topics remains part of the advanced editorial roadmap.
- **Primary-source verification:** Retained the previously verified Aristotle, Prior Analytics I.1, 24b18–20 and Hume, Enquiry IV Part II reading references; narrowed reading guidance to the contrast between necessary and fallible support. No new historical source claims requiring fresh verification.
- **Assessment work:** 17 new single-answer questions, with individual distractor feedback and hints; two suitable previous items retained verbatim; thirteen previous items archived verbatim, including proof-system soundness. Active questions progress by section. Historical answers and bookmarks are preserved using a distinct pre-scaffolding snapshot and the existing archive.
- **Remaining limitations:** Learner experience and usability need actual browser and reader testing; remaining foundational chapters require a separate sequencing review. Independent review and regeneration of downloadable editions remain outstanding.
- **Technical verification:** All ten content tests passed using adapted V8 test, assertion, module-loading and HTTPS URL-validation adapters (not native Node). Checks include unchanged other chapter revision objects, all 78 immutable archived assessment objects, synthetic restoration and mastery exclusion, and new sequencing/assessment checks. Browser, native Node, exports and live deployment not verified in this increment.
- **Independent scholarly review:** Not performed.

- **December 11 reconstruction (supersedes the stage and inventory lines above):** Internally revised and technically verified; see the December 11 increment at the top of this register. About 3,100 prose words; 20 new active questions; 36 archived items; 16 glossary terms; four notes; summary. Independent scholarly review not performed.

### intro-05 · The Socratic Method

- **Stage:** Second editorial pass focused on guided questioning, cumulative skill recovery and progressive difficulty; independent review pending.
- **Current inventory:** 1763 prose words; 17 active questions; 13 archived items.
- **Initial deficiencies:** The prior 2158-word scholarly rewrite moved rapidly from definitions and formal reconstruction to specialist disagreements about the epistemic reach of elenchus, historical terminology and the unity of the virtues.
- **Content reviewed / corrections:** Reorganized six connected sections around the purpose of questioning, Laches' first definition, a worked question-and-answer reconstruction of the endurance argument, the exact scope of refutation, Nicias' knowledge-based proposal and productive aporia. Reviews necessary/sufficient conditions, means/ends and argument evaluation from earlier chapters without requiring symbolic notation. Defines elenchus, contradiction, equivocation and aporia in context; distinguishes genuine assent from agreement under pressure. Added accessible five-move comparison table, cumulative application to knowledge and justice, and optional advanced pathways. Prior exposition remains in the pre-scaffolding snapshot and source history.
- **Primary-source verification:** Rechecked Lamb's numbered Laches translation (190d–193d, 194d–199e) and alternate numbered text; clearly labels modern teaching reconstruction. Focused core reading on the first two proposals, with Nicias' later argument as a deeper extension. Optional Aristotle reference retained; no full link-access audit.
- **Assessment work:** Eleven new explained single-answer questions; six suitable prior items retained verbatim; nine newly retired items preserved verbatim. Questions distinguish following an inference, identifying a conflict and choosing a justified revision.
- **Remaining limitations:** Actual reader/browser usability, direct learner comprehension, independent scholarly review and downloadable edition regeneration remain outstanding.
- **Technical verification:** All thirteen synchronous content tests passed in adapted V8 evaluation. New test checks guided refutation, its limits, section order and preservation. All other chapter revision objects unchanged; all 121 historical objects passed exact comparison and synthetic restoration/mastery-exclusion checks. Native Node, browser, deployment and exports not verified.
- **Independent scholarly review:** Not performed.

- **December 11 reconstruction (supersedes the stage and inventory lines above):** Internally revised and technically verified; see the December 11 increment at the top of this register. About 2,900 prose words; 18 new active questions; 30 archived items; 6 glossary terms; three notes; summary. Independent scholarly review not performed.

### intro-06 · Philosophical Thought Experiments

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 2380 prose words; 15 active questions; 4 archived items.
- **Initial deficiencies:** 430 words and four questions; generic examples with insufficient engagement with competing theories.
- **Content reviewed / corrections:** Replaced the final overlay after reading all prose and questions. Develops historical roles (Gyges and natural philosophy), logical and modal burdens, Gettier, Thomson, rival explanations, the epistemology of thought experiments, and reflective equilibrium. Original lecturer and causal-model cases distinguished from primary texts.
- **Primary-source verification:** Checked Gettier Case II, Thomson article identity and relevant cases against available indexed text, and SEP Thought Experiments. Full Thomson text and supplementary links not independently reverified in this increment; no verbatim passages reproduced.
- **Assessment work:** 15 original single-answer questions, each with a hint and four explained alternatives. Prior four objects preserved unchanged under retiredChecks.
- **Remaining limitations:** Detailed reading of Norton and Brown's original works and further discussion of the conceivability–possibility dispute belong in the advanced methodology chapter; independent review remains outstanding.
- **Technical verification:** Runtime data evaluated in JavaScript; every other overlay unchanged, new keys/section pointers checked, archived objects exactly matched. Browser/backup round-trip and binary edition regeneration not performed.
- **Independent scholarly review:** Not performed.

- **December 11 reconstruction (supersedes the stage and inventory lines above):** Internally revised and technically verified; see the December 11 increment at the top of this register. About 3,600 prose words; 18 new active questions; 19 archived items; 13 glossary terms; three notes; summary. Independent scholarly review not performed.

### intro-07 · Appearance and Reality

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 2685 prose words; 16 active questions; 4 archived items.
- **Initial deficiencies:** 428 words, four active items; limited explanation of theories of perception.
- **Content reviewed / corrections:** Read final overlay and all active/retired questions. New exposition separates phenomenology, metaphysics and epistemology; analyzes the wax and dreaming, illusion, sense-data, intentionalism, relational naive realism, hallucination, metaphysical and epistemological disjunctivism, and local versus global doubt.
- **Primary-source verification:** Consulted Haldane/Ross Meditation II at Wikisource and indexed primary text of the Meditations; verified SEP problem-of-perception and disjunctivism entries. Berkeley and Russell links not separately checked in this increment. No translated passages reproduced.
- **Assessment work:** 15 new items and the earlier corrected indiscriminability item retained unchanged at section 5. Three active legacy objects moved unchanged to archive; earlier archived item also unchanged.
- **Remaining limitations:** Detailed contemporary primary-paper analysis and independent scholarly review; this chapter is a foundation, not a complete advanced theory of perception.
- **Technical verification:** Runtime integrity and exact comparison of all 31 historical objects with the original snapshot; synthetic restore and mastery exclusion checks passed for all archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### intro-08 · Plato's Allegory of the Cave

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 3172 prose words; 18 active questions; 4 archived items.
- **Initial deficiencies:** 448 words and four questions; inadequate treatment of Book VI and competing interpretations.
- **Content reviewed / corrections:** Read the final overlay and all active questions. New exposition situates the Cave within the Republic's justice and philosopher-ruler arguments, develops Sun and Line, differentiates hypotheses and dialectic, considers the equal middle subdivisions and interpretive uncertainty, explains ascent and turning, and reconstructs and critiques the normative obligation to return. Separates textual interpretation from contemporary examples and comparison with Descartes.
- **Primary-source verification:** Consulted numbered Greek/English Republic VI–VII, including 511e, 514a–515b and 519c–520a, and the linked Book VI text. Broader passage references and supplementary bibliography not all independently rechecked in this increment; no translated passages reproduced.
- **Assessment work:** 18 new explained single-answer questions; four previously active objects retired unchanged.
- **Remaining limitations:** Detailed disputes over the metaphysics of the Good, precise Line/Cave correspondences, political interpretation and independent review remain open; the chapter is foundational, not a complete commentary on the Republic.
- **Technical verification:** Runtime integrity and exact historical-object comparison; synthetic restore and mastery-exclusion tests passed for all 35 archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.
- **December 10 revision (question bank and two corrections; supersedes the stage and inventory lines above):** Read the full rendered chapter, including all 18 active questions. Prose kept. Two corrections: Section 5 now reports Socrates' claim, which Glaucon accepts, that the prisoners would kill the one who tried to free them (517a). The reading citation no longer claims the Shorey translation, because the linked Ad Fontes page does not name its translator. The question bank was replaced because all 18 keys were the longest option. There are 19 new questions (IDs intro-08-ed2-*), and the 18 superseded items are archived unchanged. The new items test the Sun analogy's mapping (the Good to the sun, the Forms to visible things, the mind to the eye), the Good as source of being at 509b, the Line's dianoia/noesis contrast, 518b–d, 518e–519a, 519c–520e and 537e–539d. A separate reviewer context confirmed every key and found problems, all fixed: the stem's glosses of dianoia and noesis contradicted the chapter's own glosses, one distractor was defensible, there were hint and grammar cues, and the stem for 509b invited a straw man. Diagnostics: correct option unique longest in 6 of 19, never 25% longer. Inventory: about 3,770 prose words; 19 active questions; 22 archived items. Independent scholarly review not performed.

### intro-09 · The Nature of Knowledge

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 2960 prose words; 17 active questions; 4 archived items.
- **Initial deficiencies:** 484 words and four active questions; insufficient account of justification, epistemic luck and repair theories.
- **Content reviewed / corrections:** Read final overlay and all active questions. Develops the varieties of knowledge, historical comparison with Plato, factivity and fallibility, propositional and doxastic justification, both Gettier cases and their logical scope, no-false-lemma and defeater approaches, environmental luck, sensitivity and safety, reliabilism, competence and knowledge-first theories. Distinguishes original illustrations from historical cases.
- **Primary-source verification:** Verified Gettier article identity, publication and pagination against publisher listing; Case II checked against indexed text; consulted SEP Analysis of Knowledge for modal and repair-theory distinctions. Plato passages and original works by Nozick, Sosa and Williamson not independently checked in full in this increment. Supplementary links not all rechecked; no quoted passages.
- **Assessment work:** 17 new explained single-answer questions; four previously active objects retired unchanged.
- **Remaining limitations:** Detailed contemporary primary-paper analysis and independent scholarly review; foundational chapter rather than comprehensive treatment of all contemporary epistemological theories.
- **Technical verification:** Runtime integrity and exact historical-object comparison; synthetic restore and mastery-exclusion tests passed for all 39 archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### intro-10 · Skepticism and Certainty

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 5262 prose words (textbook-first revision, December 10); 20 active questions; 4 archived items.
- **Initial deficiencies:** 542 words and four active questions; compressed closure, Cartesian method and contextualism.
- **Textbook-first revision (December 10):** Prose rewritten as connected exposition in the plain register, same eight sections and questions; earlier text kept in PHILOSOPHY_PRE_TEXTBOOK. Attributions were checked against SEP closure, contextualism and ancient-skepticism entries and the Fieser Moore excerpt; unsupported Moore details were removed. Descartes passages, transmission-failure and hinge-reading attributions, Alston and Wittgenstein wording remain unverified against the primary and secondary sources. Chapter is longer than its neighbors and may need trimming.
- **Content reviewed / corrections:** Read final overlay and active questions. Develops historical Pyrrhonian and Cartesian approaches, stages of methodological doubt, limited scope of cogito, qualified epistemic closure and skeptical modus tollens, relevant alternatives and closure rejection, Moore's actual demonstration versus contemporary reversal, transmission of warrant, contextualism versus subject-sensitive invariantism, hinge epistemology and regress. Identifies disputed premises, objections, and differences between epistemic and psychological certainty.
- **Primary-source verification:** Consulted Haldane/Ross Meditation I, Moore's concluding proof and three conditions for proof in Fieser's HTML excerpt, and his later clarification; consulted SEP Skepticism and Epistemic Closure. Other primary texts and all supplementary links not independently verified in full; no translated or copyrighted passages reproduced.
- **Assessment work:** 20 new explained single-answer questions; four previously active objects retired unchanged.
- **Remaining limitations:** Extended primary-paper comparison of tracking, contextualist, hinge and transmission theories remains for advanced epistemology; independent review outstanding.
- **Technical verification:** Runtime integrity and exact historical-object comparison; synthetic restore and mastery-exclusion tests passed for all 43 archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### intro-11 · Rationalism and Empiricism

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 3406 prose words; 17 active questions; 4 archived items.
- **Initial deficiencies:** 520 words after partial correction; insufficient primary-text context and distinctions among acquisition, justification, modality, and meaning.
- **Content reviewed / corrections:** Read final overlay and active questions. Develops the historical limits of the two-school classification, apriority and testimonial warrant, Cartesian wax argument, Locke's explicit-assent objection and reflection, Leibniz's dispositional innateness, Hume's missing shade and induction, Kant's synthetic a priori and objective succession, and Kripke's necessary a posteriori and reference-fixing examples. Distinguishes Quinean semantic holism and the epistemic/modal dimensions.
- **Primary-source verification:** Prior register records verification of Hume IV and SEP apriority. This increment supplies primary-text section references from established bibliographic knowledge; the other linked editions and passages have not been independently checked in full. No translated or copyrighted passages reproduced. Primary-source link validation remains pending.
- **Assessment work:** 17 new explained single-answer questions; four previously active objects retired unchanged.
- **Remaining limitations:** Extended primary-text comparison of early modern rationalists and empiricists, transcendental arguments, and contemporary apriority; independent review outstanding.
- **Technical verification:** Runtime integrity and exact historical-object comparison; synthetic restore and mastery-exclusion tests passed for all 47 archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.
- **December 10 revision (Section 6 and question bank; supersedes the stage and inventory lines above):** Read the full rendered chapter, including all 17 active questions. Section 6 was rewritten for a foundations reader. It now asks three separate questions (necessity, apriority, analyticity) and develops Kripke's water/H₂O case, with the reference premise named as the premise that carries the argument. The contingent a priori (the metre-stick example) and Quine's critique of analyticity become a short pointer ahead to Volume IV, so the chapter no longer requires rigid designation or reference fixing. No later chapter yet treats the necessary a posteriori or the contingent a priori; this is recorded as a curriculum gap for Volume IV. The question bank was replaced because 16 of 17 keys were the longest option. There are 18 new questions (IDs intro-11-ed2-*), and the 17 superseded items are archived unchanged. The reference-fixing question was dropped with its material. A separate reviewer context found problems, all fixed. The planet case had been attributed to Kripke; it is Putnam's Twin Earth (1975), and Kripke's own case is now given. The first paragraph ignored the fact that Kant had already separated analyticity from apriority; it now says Kant kept the necessity–apriority link (B3–4). The key on the necessary a posteriori omitted that both terms must co-refer in fact. The essentialist premise was missing. Quine's paper is now named and dated. Feedback misdescribed Locke I.ii.5. Five hints gave their answers away, and several distractors were absolute or weak. The reference to an SEP page on Kripke, which could not be reached, was replaced by the SEP entry Rigid Designators, which was checked and discusses the necessary a posteriori.
Diagnostics: correct option unique longest in 6 of 18, never 25% longer. Inventory: about 3,440 prose words; 18 active questions; 21 archived items. Independent scholarly review not performed.

### intro-12 · The Nature of Reality

- **Stage:** Substantive foundational rewrite; internal editorial check, not independent review.
- **Current inventory:** 2336 prose words; 18 active questions; 4 archived items.
- **Initial deficiencies:** 509 words and four active questions; compressed ontology, universals and grounding; administrative examples.
- **Content reviewed / corrections:** Read final overlay and active questions. Develops Aristotle's inquiry into being and substance; Quine's negative existentials and quantificational criterion; realist, trope and nominalist explanations; Leibniz's Law and material constitution; the Ship of Theseus; essence, grounding, supervenience, fundamentality, elimination, theory choice and metaontology. Includes original formal reconstructions and competing objections.
- **Primary-source verification:** Corrected Quine's inherited reference to the verified JSTOR stable record 20123117 (1948, 21–38); checked indexed primary passages and accessible online transcription, Aristotle Metaphysics VII and relevant SEP reference entries. Carnap's original essay and Aristotle IV not independently checked in full. No translated or copyrighted passages reproduced.
- **Assessment work:** 18 new explained single-answer questions; four previously active objects retired unchanged.
- **Remaining limitations:** Detailed contemporary primary-paper analysis, ancient and medieval treatments of universals, and independent scholarly review; foundational chapter rather than exhaustive metaphysical theory.
- **Technical verification:** Runtime integrity and exact historical-object comparison; synthetic restore and mastery-exclusion tests passed for all 51 archived items. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### adv-method-01 · Argument reconstruction and interpretive charity

- **Stage:** Substantive advanced rewrite; internal editorial check, not independent review.
- **Current inventory:** 4504 prose words; 21 active questions; 4 archived items.
- **Initial deficiencies:** 530 words and four active questions; station-closure scenario dominated the chapter; no primary reading.
- **Content reviewed / corrections:** Read full existing overlay and four active items. Replaced with sustained treatment of assertion, inferential commitments and interpretive repairs; exegesis versus rational reconstruction; Republic I 338c–341a, including explicit predicate-logical reconstruction and the difference between Clitophon's belief-based response and Thrasymachus' strict-sense ruling response; Davidson's radical interpretation and charity; historical context and philosophical hermeneutics; layered normative reasoning, Hume's is/ought transition, scope, modal and defeasible inference, and internal critique. Added an accessible comparison table for the Republic passage. Clarified an assessment about inconsistent premises to ask for a direct derivation without explosion.
- **Primary-source verification:** Consulted numbered Republic I passage in Shorey translation via Perseus and Platonic Foundation/Ad Fontes search results; consulted Hume's numbered Treatise 3.1.1 and SEP discussions of Thrasymachus, Davidson, analysis and hermeneutics. Davidson's 1973 article identity, pagination and DOI verified with publisher; full primary article, Kant's Groundwork 4:428–429, and Gadamer's primary text not independently inspected in full. No copyrighted translations or extended quotations reproduced.
- **Assessment work:** 21 new explained single-answer questions, including predicate, quantifier and modal inference and competing interpretive repairs. Four previously active objects retired unchanged.
- **Remaining limitations:** Extended direct primary comparison with Davidson and Gadamer and independent scholarly review; full edition and browser verification outstanding.
- **Technical verification:** Runtime integrity, exact preservation of other revision objects and all 55 historical objects, and synthetic restoration/mastery-exclusion tests passed. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### adv-method-02 · Conceptual analysis and counterexamples

- **Stage:** Substantive advanced rewrite; internal editorial check, not independent review.
- **Current inventory:** 4407 prose words; 21 active questions; 5 archived items.
- **Initial deficiencies:** 883 words and five active questions; insufficient distinction between explanatory definition, linguistic analysis, explication and ameliorative inquiry.
- **Content reviewed / corrections:** Read complete existing overlay and all active items. Developed the aims and scope of analysis, necessary and sufficient conditions, actual and modal coextension, explanatory priority in Euthyphro 5d–6e and 9d–11b, Gettier's Case II and the methodology of repair, Moore's open-question argument and informative identities, Carnapian explication, Haslanger's ameliorative project and the evidential significance of experimental case judgments. Added an accessible comparison table.
- **Primary-source verification:** Consulted numbered Euthyphro passages and Moore's Principia Ethica §13; checked Gettier's publisher record (1963, 121–123) and indexed text. Verified the bibliographic records for Carnap (1950) and Haslanger (2000) and consulted relevant secondary literature on their methods and on experimental philosophy. Full original Carnap and Haslanger texts and every reference link not independently inspected in this increment; no extended copyrighted passages reproduced.
- **Assessment work:** 21 new explained single-answer questions; five previously active objects retired unchanged. Questions discriminate extensional, semantic, metaphysical, normative and methodological failures rather than grading agreement with a philosophical conclusion.
- **Remaining limitations:** Extended direct primary comparison of Carnap, Haslanger and the experimental literature; independent scholarly review and full release verification outstanding.
- **Technical verification:** Runtime integrity, exact preservation of other revision objects and all 60 historical objects, and synthetic restoration/mastery-exclusion checks passed. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### adv-method-03 · Reflective equilibrium and theory choice

- **Stage:** Substantive advanced rewrite; internal editorial check, not independent review.
- **Current inventory:** 4696 prose words; 22 active questions; 5 archived items.
- **Initial deficiencies:** 817 words and five active questions; administrative example dominated the treatment; limited historical and epistemological analysis.
- **Content reviewed / corrections:** Read full existing overlay and active items. Developed the distinction between method, equilibrium and warrant; Goodman on rules and instances; Rawls's original position and considered judgments (§§4 and 9); Daniels on the three levels, relative independence and wider theoretical comparison; an original extended rights/aggregate-welfare comparison; Brandt's warrant objection, circularity, coherence versus truth, modest foundationalism, bias, underdetermination, theoretical virtues, overlapping consensus, realism, constructivism and public justification. Added accessible table of levels and critical tests.
- **Primary-source verification:** Checked indexed excerpts of Rawls §§4 and 9 and the 1999 edition bibliographic record; verified Daniels's 1979 publication, DOI and pages 256–282 and consulted indexed description of the three-level account. Consulted SEP Reflective Equilibrium, Original Position, Rawls and Goodman entries and Daniels's chapter record on Brandt. Rawls publisher access and DOI full-text access were restricted; full original books and paper not independently read in this increment. No extended copyrighted passages reproduced.
- **Assessment work:** 22 new explained single-answer questions; five previously active objects retired unchanged. Questions test methodology, not adherence to a preferred moral theory.
- **Remaining limitations:** Extended direct primary comparison of Rawls, Daniels, Goodman and Brandt; further discussion of proposed formal models of equilibrium; independent scholarly review and full release verification outstanding.
- **Technical verification:** Runtime integrity, exact preservation of other revision objects and all 65 historical objects, and synthetic restoration/mastery-exclusion checks passed. Browser tests and edition regeneration not performed.
- **Independent scholarly review:** Not performed.

### adv-logic-01 · Semantic consequence and countermodels

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 661 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add a formal source reading and proof of functional completeness.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-02 · Natural deduction and conditional proof

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 3063 prose words; 19 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Extend comparative rule systems and seek independent review of the proof and rule treatments.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-03 · Quantifier scope and first-order models

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 648 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add an extended account of substitution, multiple quantifiers and identity elimination.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-epistemology-01 · Knowledge, epistemic luck and safety

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 888 prose words; 6 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare several published formulations of anti-luck conditions and expand knowledge-first objections.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-metaphysics-01 · Grounding, dependence and explanation

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 467 prose words; 4 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Expand the grounding/essence relationship and evaluate formal properties of grounding.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-kant-01 · Transcendental idealism and empirical realism

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 662 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add guided selections on time and the transition to the Analytic.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-language-01 · Meaning, implicature and contextual constraint

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 671 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Expand the grammar–pragmatics debate, projection and rival treatments of embedded implicature.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-mind-01 · Physicalism and the knowledge argument

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 732 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare phenomenal concepts with higher-order and global-workspace approaches.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-metaethics-01 · Moral realism, error theory and expressivism

- **Stage:** Substantive revision and internal academic review; remaining limits below.
- **Current inventory:** 3391 prose words; 20 active questions; 5 archived items.
- **Initial deficiencies:** 709 words; theories named with insufficient reconstruction; two questions had manifestly absurd alternatives.
- **Content reviewed / corrections:** Complete new exposition of cognitivism, subjectivism, scoped error theory, queerness, open questions, synthetic naturalism, embedding, quasi-realism, motivation, disagreement, genealogy, constructivism and supervenience. Twenty new questions and theory comparison table.
- **Primary-source verification:** Moore §§10–14 in public-domain 1922 reprint of 1903 work; Hume Treatise 3.1.1 and ¶27; Mackie 1977 chapter 1 §§8–9 bibliographical/section check, publisher link to later edition. No copyrighted text reproduced; reader needs a lawful Mackie copy.
- **Assessment work:** Entire bank replaced under new identifiers; originals preserved.
- **Remaining limitations:** Specialist comparisons of versions of expressivist semantics and constructivism remain selective. Contemporary disagreement is represented but not an exhaustive research survey; independent scholarly review outstanding.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-normative-01 · Contractualism, aggregation and individual complaints

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 725 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare more aggregation rules with cases of probabilistic harm.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-law-01 · Legal validity, obligation and interpretation

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 640 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Integrate a sustained Dworkin reading and the natural-law account of defective law.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-science-01 · Scientific realism and underdetermination

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 422 prose words; 4 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare constructive empiricism and structural realism through a historical episode.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-ai-01 · Machine understanding and epistemic responsibility

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 542 prose words; 4 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare semantic grounding, functional generalization and distributed epistemic responsibility through more cases.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-comparative-01 · No-self, personal identity and moral responsibility

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 698 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add a second Buddhist primary source and historical differences in person analysis.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-research-01 · From philosophical question to defensible thesis

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 645 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Split literature review, originality, reconstruction, interpretation and peer review into deeper lessons.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-ancient-01 · Plato: justice, psychic order and the city

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 531 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Work through the third-part argument for spirit and the transition from psychic order to just conduct.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-phenomenology-01 · Husserl: intentionality, epoché and constitution

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 640 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Extend to time consciousness, embodiment and a comparison with Merleau-Ponty.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-religion-01 · The logical and evidential problems of evil

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 749 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Connect the problem of evil to positive arguments, religious experience and evidential pluralism.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-aesthetics-01 · Art, aesthetic value and institutional theories

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 679 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add treatments of aesthetic normativity, aesthetic experience, fiction and imagination.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-education-01 · Education, indoctrination and epistemic autonomy

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 651 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add an audit of question calibration and accessible scaffolding.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-socialep-01 · Testimony, expertise and epistemic injustice

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 651 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add explicit peer disagreement, collective reliability and social roles of expertise.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-politics-01 · Rawls: the original position and justice as fairness

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 746 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add Rawls's political liberalism and contrasts with republican, feminist and libertarian positions.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-earlymodern-01 · Descartes: methodic doubt, the cogito and certainty

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 671 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add a study of the Cartesian Circle and competing readings of the cogito.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-04 · Modal logic: necessity, possibility and accessibility

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 495 prose words; 5 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add fuller correspondence proofs and contrast epistemic, deontic and metaphysical models.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-research-02 · Peer review, interpretation and methodological limits

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 500 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare real published replies, interdisciplinary methods and contrasting peer-review expectations.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-kant-02 · Hegel on consciousness and immanent critique

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 482 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Compare the Knowledge and Force transitions and contrasting readings of Sense-Certainty.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-math-01 · Mathematical truth and the problem of access

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 427 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Develop the indispensability argument, nominalist paraphrase and structuralist variants.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-05 · Nonclassical consequence and reasoning with inconsistency

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 440 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Develop the full LP truth tables, distinguish strong and weak conditionals and expand comparisons with intuitionistic and relevance logic.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-chinese-01 · Mohist inclusive care and Confucian criticism

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 332 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add parallel Mozi and Mencius passage analysis and compare rival scholarly translations.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-bioethics-01 · Informed consent, comprehension and clinical authority

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 394 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Specify the exact edition and passage for the two senses of consent, then add capacity and coercion cases.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-06 · Probability, Bayesian confirmation and dependent evidence

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 656 prose words; 4 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Extend to inference to the best explanation, causal information and alternative interpretations of probability.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-language-02 · Reference, descriptions and semantic externalism

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 631 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add speech acts, truth, vagueness and a fuller treatment of compositionality.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-law-02 · Precedent, analogy and competing accounts of interpretation

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 630 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add historical and contemporary rival accounts of constitutional interpretation.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-normative-02 · Consequences, duties and virtue in practical judgment

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 740 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add care ethics, particularism, practical reasons and moral uncertainty.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-metaphysics-02 · Persistence, time and causal dependence

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 690 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add space, counterfactual accounts of laws and a comparison with powers theories.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-ai-02 · AI governance, measurement and accountable delegation

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 633 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add extended case mapping, systemic error and independently check source materials for updated practice.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-medieval-01 · Medieval arguments about existence and dependence

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 499 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add distinct units on ethical and epistemological debates and historical context.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-indian-01 · Nyāya inference and the regulation of testimony

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 521 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add dissenting Buddhist and Mīmāṃsā accounts of inference and testimony.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-african-01 · Personhood, community and moral standing

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 454 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Expand beyond the personhood dispute with Kwasi Wiredu on conceptual decolonization and questions of consensus.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-logic-07 · Semantic tableaux and the model behind an open branch

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 659 prose words; 3 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Add universal and existential scope drills, countermodels with identity, and a fair-search completeness argument.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-ancient-02 · Aristotle, Stoicism and Epicurean value

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 499 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Extend to Presocratic context, ancient skepticism and interpretive debate about Aristotle’s function argument.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

### adv-bioethics-02 · Healthcare justice, confidentiality and disability inclusion

- **Stage:** Pending full-text scholarly editorial review.
- **Current inventory:** 513 prose words; 2 active questions; 0 archived items.
- **Initial inventory concern (not a new full review):** Extend to end-of-life, reproductive ethics and criticisms of capability measures in health allocation.
- **Content reviewed / corrections:** No full read-through under this directive yet. Previous implementation work is not being reclassified as scholarly completion.
- **Primary-source verification:** Pending passage and edition checks for this editorial pass. Existing reference links are not evidence of completed source analysis.
- **Assessment work:** Existing bank retained; pending every-option philosophical review.
- **Remaining limitations:** Read the complete current text, diagnose title–content fit and narrative coherence, then substantively revise arguments, primary literature and the assessment bank.
- **Technical verification:** Included in all-route structural/browser regressions and rebuilt volume editions; technical success does not certify academic accuracy.
- **Independent scholarly review:** Not performed.

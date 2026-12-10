# Instructional review register

Current December 10 textbook increment: 57 chapters, 489 active questions and 212 archived questions; foundations has 215 active questions. Chapter 1 has 2,256 narrative words, 18 active questions and 33 archived items, plus a separate summary and optional notes. This supersedes earlier counts below; see the leading EDITORIAL_REVIEW.md entry for the current continuation and evidence.

Updated for development edition 2026.12-editorial-1. See [scholarly editorial register](EDITORIAL_REVIEW.md) for the scope of actual full-text review; prior rewrite labels are not completion certifications. There are 466 active questions and 121 archived historical items after the foundational, Volume II, and opening-chapter scaffolding increments; previously published PDF/EPUB editions remain unchanged. Counts are whitespace-delimited instructional prose only, excluding assessments and reading lists.

This register covers the public curriculum in [curriculum.js](curriculum.js). Counts include instructional prose and keyed assessment items. The source column records the presence of a guided primary reading, and the figure column records chapter figures or the three integrated modeling experiments. Internal editorial review is distinct from independent review, which remains outstanding. See [completion inventory](COMPLETION.md) and [verification record](TEST_REPORT.md) for cross-course coverage and unresolved requirements.

“Prose rewrite” means the latest increment replaced the baseline exposition. “Prior expansion” and “Initial unit” describe other stages of development. These labels describe the work performed. Adequacy for Version 1.0 remains a separate assessment, especially where a seminar is short or its question set is sparse.

## Foundations of Philosophical Inquiry

12 chapters · 209 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [intro-01](https://noumena000.github.io/Philosophy-Mastery/#intro-01) · What Is Philosophy? | 2158 | 18 | Yes | Yes | Substantive scaffolding pass + plain-language wording pass | Browser/learner review; retain optional advanced paths. |
| [intro-02](https://noumena000.github.io/Philosophy-Mastery/#intro-02) · Philosophical Inquiry and the Examined Life | 2291 | 16 | Yes | Yes | Substantive scaffolding pass + plain-language wording pass | Browser/learner review; further ancient philosophy in later volumes. |
| [intro-03](https://noumena000.github.io/Philosophy-Mastery/#intro-03) · Philosophical Questions and Methods | 2612 | 18 | Yes | Yes | Substantive scaffolding pass + plain-language wording pass | Browser/learner review; retain optional advanced paths and develop method applications in later chapters. |
| [intro-04](https://noumena000.github.io/Philosophy-Mastery/#intro-04) · Arguments, Reasons and Justification | 2758 | 19 | Yes | Yes | Substantive revision and scaffolding pass + plain-language wording pass | Browser/learner review; defer proof-system metatheory, nonclassical logic and quantitative confirmation to advanced chapters. |
| [intro-05](https://noumena000.github.io/Philosophy-Mastery/#intro-05) · The Socratic Method | 2610 | 17 | Yes | Yes | Substantive scaffolding pass + plain-language wording pass | Browser/learner review; retain optional advanced paths and develop thought-experiment practice next. |
| [intro-06](https://noumena000.github.io/Philosophy-Mastery/#intro-06) · Philosophical Thought Experiments | 3268 | 15 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed original methodology scholarship; independent review and edition regeneration pending. |
| [intro-07](https://noumena000.github.io/Philosophy-Mastery/#intro-07) · Appearance and Reality | 3343 | 16 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed contemporary primary-paper comparison; independent review and edition regeneration pending. |
| [intro-08](https://noumena000.github.io/Philosophy-Mastery/#intro-08) · Plato's Allegory of the Cave | 3705 | 18 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed interpretive scholarship; independent review and edition regeneration pending. |
| [intro-09](https://noumena000.github.io/Philosophy-Mastery/#intro-09) · The Nature of Knowledge | 4089 | 17 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed original contemporary primary works; independent review and edition regeneration pending. |
| [intro-10](https://noumena000.github.io/Philosophy-Mastery/#intro-10) · Skepticism and Certainty | 3856 | 20 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed original contemporary primary works; independent review and edition regeneration pending. |
| [intro-11](https://noumena000.github.io/Philosophy-Mastery/#intro-11) · Rationalism and Empiricism | 3524 | 17 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed primary-source verification; independent review and edition regeneration pending. |
| [intro-12](https://noumena000.github.io/Philosophy-Mastery/#intro-12) · The Nature of Reality | 2394 | 18 | Yes | Pending | Substantive editorial revision + plain-language wording pass | Detailed original contemporary primary works; independent review and edition regeneration pending. |

### Plain-language wording pass (intro-01 to intro-12)

Scope: wording only. Every chapter keeps its section count, section order, headings, names, citations and formulas. Question stems, choices, answers, feedback and question IDs are unchanged, so no IDs were retired or reissued. The new prose and hints are an appended block at the end of [editorial.js](editorial.js); the previous text is kept in `window.PHILOSOPHY_PRE_PLAIN` and the previous hints in `window.PHILOSOPHY_PRE_PLAIN_HINTS`. The prose word counts in the table above were recomputed from the rendered chapter text after this pass, so they replace earlier figures that used a different count.

Measured reading level (Flesch–Kincaid grade, before → after): intro-07 12.9 → 9.7, intro-08 13.1 → 9.8, intro-09 12.4 → 10.2, intro-10 14.1 → 11.4, intro-11 14.5 → 11.6, intro-12 14.5 → 11.6. Chapters 01–06 were done in the earlier increment. The remaining level in 10–12 comes mostly from notation and technical terms that the chapters need.

Hints: 190 of 209 Foundations hints rewritten (average 12.8 words, longest 20) so that each defines or avoids the jargon it used. Because only hints changed, the questions were treated as not materially changed and kept their IDs. Retiring about 200 questions would have reset learners' stored answer history.

Evidence (automated and internal only):
- Structural diff of all rendered data against the previous commit: 51 chapters, 39 identical, 12 changed. Only sections (intro-07 to intro-12) and hints differ; no headings, question fields other than hints, retired items or other chapters changed.
- `node --test tests/content.test.cjs`: 10 of 13 pass; tests 11–13 fail identically before and after this pass (stale assertions that the first section heading starts with "Start here").
- Real-browser render check of intro-01 to intro-12 at desktop and phone width: every heading, all 1,098 paragraphs and all 418 hint instances (209 × 2 widths) appeared verbatim; no page errors.
- `tests/browser.py` fails identically on the previous commit and on this one (first question block sits inside a collapsed details element, so the visibility assertion fails). It therefore does not currently exercise later pages.

Gaps:
- Hints for 19 questions pinned by the `PHILOSOPHY_PRE_SCAFFOLDING` equality tests (intro-01: ed1-wonder, ed1-science; intro-02: ed1-ends, ed1-craft; intro-03: ed1-plato, ed1-forecast, ed1-control, ed1-reason, ed1-wide, ed1-interpret, ed1-scope; intro-04: ed1-roles, ed1-explain; intro-05: ed1-authority, ed1-necessity, ed1-sufficiency, ed1-repair, ed1-equivocation, ed1-transfer) were left as they were.
- Question stems and options in intro-07 to intro-12 remain technical. Simplifying them is a material change and needs new IDs.
- This was an internal editorial pass checked for meaning preservation by automated comparison of names, numbers and citations plus a read of each rewrite. No independent scholarly or learner review has taken place.
- Edition regeneration is still pending; see the release note in the pull request.

## Philosophical Method and Formal Logic

10 chapters · 108 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-method-01](https://noumena000.github.io/Philosophy-Mastery/#adv-method-01) · Argument reconstruction and interpretive charity | 4504 | 21 | Yes | Yes | Substantive editorial revision | Direct primary comparison with Davidson and Gadamer; independent review and edition regeneration pending. |
| [adv-method-02](https://noumena000.github.io/Philosophy-Mastery/#adv-method-02) · Conceptual analysis and counterexamples | 4407 | 21 | Yes | Yes | Substantive editorial revision | Direct primary comparison of Carnap and Haslanger; independent review and edition regeneration pending. |
| [adv-method-03](https://noumena000.github.io/Philosophy-Mastery/#adv-method-03) · Reflective equilibrium and theory choice | 4696 | 22 | Yes | Yes | Substantive editorial revision | Direct primary comparison and formal models of equilibrium; independent review and edition regeneration pending. |
| [adv-logic-01](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-01) · Semantic consequence and countermodels | 661 | 5 | Pending | Yes | Prior expansion | Add a formal source reading and proof of functional completeness. |
| [adv-logic-02](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-02) · Natural deduction and conditional proof | 3063 | 19 | Yes | Yes | Prior expansion | Extend comparative rule systems and seek independent review of the proof and rule treatments. |
| [adv-logic-03](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-03) · Quantifier scope and first-order models | 648 | 5 | Pending | Yes | Prior expansion | Add an extended account of substitution, multiple quantifiers and identity elimination. |
| [adv-logic-04](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-04) · Modal logic: necessity, possibility and accessibility | 495 | 5 | Yes | Yes | Prior expansion | Add fuller correspondence proofs and contrast epistemic, deontic and metaphysical models. |
| [adv-logic-05](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-05) · Nonclassical consequence and reasoning with inconsistency | 440 | 3 | Yes | Yes | Initial unit | Develop the full LP truth tables, distinguish strong and weak conditionals and expand comparisons with intuitionistic and relevance logic. |
| [adv-logic-06](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-06) · Probability, Bayesian confirmation and dependent evidence | 656 | 4 | Yes | Yes | Initial unit | Extend to inference to the best explanation, causal information and alternative interpretations of probability. |
| [adv-logic-07](https://noumena000.github.io/Philosophy-Mastery/#adv-logic-07) · Semantic tableaux and the model behind an open branch | 659 | 3 | Yes | Pending | Initial unit | Add universal and existential scope drills, countermodels with identity, and a fair-search completeness argument. |

## History and Traditions of Philosophy

11 chapters · 37 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-ancient-01](https://noumena000.github.io/Philosophy-Mastery/#adv-ancient-01) · Plato: justice, psychic order and the city | 531 | 5 | Yes | Yes | Prior expansion | Work through the third-part argument for spirit and the transition from psychic order to just conduct. |
| [adv-ancient-02](https://noumena000.github.io/Philosophy-Mastery/#adv-ancient-02) · Aristotle, Stoicism and Epicurean value | 499 | 2 | Yes | Pending | Initial unit | Extend to Presocratic context, ancient skepticism and interpretive debate about Aristotle’s function argument. |
| [adv-earlymodern-01](https://noumena000.github.io/Philosophy-Mastery/#adv-earlymodern-01) · Descartes: methodic doubt, the cogito and certainty | 671 | 5 | Yes | Pending | Prose rewrite | Add a study of the Cartesian Circle and competing readings of the cogito. |
| [adv-kant-01](https://noumena000.github.io/Philosophy-Mastery/#adv-kant-01) · Transcendental idealism and empirical realism | 662 | 5 | Yes | Pending | Prose rewrite | Add guided selections on time and the transition to the Analytic. |
| [adv-kant-02](https://noumena000.github.io/Philosophy-Mastery/#adv-kant-02) · Hegel on consciousness and immanent critique | 482 | 2 | Yes | Yes | Initial unit | Compare the Knowledge and Force transitions and contrasting readings of Sense-Certainty. |
| [adv-phenomenology-01](https://noumena000.github.io/Philosophy-Mastery/#adv-phenomenology-01) · Husserl: intentionality, epoché and constitution | 640 | 5 | Yes | Pending | Prose rewrite | Extend to time consciousness, embodiment and a comparison with Merleau-Ponty. |
| [adv-comparative-01](https://noumena000.github.io/Philosophy-Mastery/#adv-comparative-01) · No-self, personal identity and moral responsibility | 698 | 5 | Yes | Pending | Prose rewrite | Add a second Buddhist primary source and historical differences in person analysis. |
| [adv-chinese-01](https://noumena000.github.io/Philosophy-Mastery/#adv-chinese-01) · Mohist inclusive care and Confucian criticism | 332 | 2 | Yes | Pending | Initial unit | Add parallel Mozi and Mencius passage analysis and compare rival scholarly translations. |
| [adv-medieval-01](https://noumena000.github.io/Philosophy-Mastery/#adv-medieval-01) · Medieval arguments about existence and dependence | 499 | 2 | Yes | Pending | Initial unit | Add distinct units on ethical and epistemological debates and historical context. |
| [adv-indian-01](https://noumena000.github.io/Philosophy-Mastery/#adv-indian-01) · Nyāya inference and the regulation of testimony | 521 | 2 | Yes | Pending | Initial unit | Add dissenting Buddhist and Mīmāṃsā accounts of inference and testimony. |
| [adv-african-01](https://noumena000.github.io/Philosophy-Mastery/#adv-african-01) · Personhood, community and moral standing | 454 | 2 | Yes | Pending | Initial unit | Expand beyond the personhood dispute with Kwasi Wiredu on conceptual decolonization and questions of consensus. |

## Knowledge, Reality and Mind

7 chapters · 31 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-epistemology-01](https://noumena000.github.io/Philosophy-Mastery/#adv-epistemology-01) · Knowledge, epistemic luck and safety | 888 | 6 | Yes | Yes | Prior expansion | Compare several published formulations of anti-luck conditions and expand knowledge-first objections. |
| [adv-socialep-01](https://noumena000.github.io/Philosophy-Mastery/#adv-socialep-01) · Testimony, expertise and epistemic injustice | 651 | 5 | Yes | Pending | Prose rewrite | Add explicit peer disagreement, collective reliability and social roles of expertise. |
| [adv-metaphysics-01](https://noumena000.github.io/Philosophy-Mastery/#adv-metaphysics-01) · Grounding, dependence and explanation | 467 | 4 | Yes | Yes | Prior expansion | Expand the grounding/essence relationship and evaluate formal properties of grounding. |
| [adv-metaphysics-02](https://noumena000.github.io/Philosophy-Mastery/#adv-metaphysics-02) · Persistence, time and causal dependence | 690 | 3 | Yes | Pending | Initial unit | Add space, counterfactual accounts of laws and a comparison with powers theories. |
| [adv-mind-01](https://noumena000.github.io/Philosophy-Mastery/#adv-mind-01) · Physicalism and the knowledge argument | 732 | 5 | Yes | Pending | Prose rewrite | Compare phenomenal concepts with higher-order and global-workspace approaches. |
| [adv-language-01](https://noumena000.github.io/Philosophy-Mastery/#adv-language-01) · Meaning, implicature and contextual constraint | 671 | 5 | Yes | Yes | Prior expansion | Expand the grammar–pragmatics debate, projection and rival treatments of embedded implicature. |
| [adv-language-02](https://noumena000.github.io/Philosophy-Mastery/#adv-language-02) · Reference, descriptions and semantic externalism | 631 | 3 | Yes | Pending | Initial unit | Add speech acts, truth, vagueness and a fuller treatment of compositionality. |

## Ethics, Law and Political Philosophy

8 chapters · 45 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-metaethics-01](https://noumena000.github.io/Philosophy-Mastery/#adv-metaethics-01) · Moral realism, error theory and expressivism | 3391 | 20 | Yes | Yes | Substantive editorial revision | Specialist comparisons of versions of expressivist semantics and constructivism remain selective. Contemporary disagreement is represented but not an exhaustive research survey; independent scholarly review outstanding. |
| [adv-normative-01](https://noumena000.github.io/Philosophy-Mastery/#adv-normative-01) · Contractualism, aggregation and individual complaints | 725 | 5 | Yes | Pending | Prose rewrite | Compare more aggregation rules with cases of probabilistic harm. |
| [adv-normative-02](https://noumena000.github.io/Philosophy-Mastery/#adv-normative-02) · Consequences, duties and virtue in practical judgment | 740 | 3 | Yes | Pending | Initial unit | Add care ethics, particularism, practical reasons and moral uncertainty. |
| [adv-law-01](https://noumena000.github.io/Philosophy-Mastery/#adv-law-01) · Legal validity, obligation and interpretation | 640 | 5 | Yes | Yes | Prior expansion | Integrate a sustained Dworkin reading and the natural-law account of defective law. |
| [adv-law-02](https://noumena000.github.io/Philosophy-Mastery/#adv-law-02) · Precedent, analogy and competing accounts of interpretation | 630 | 3 | Yes | Pending | Initial unit | Add historical and contemporary rival accounts of constitutional interpretation. |
| [adv-politics-01](https://noumena000.github.io/Philosophy-Mastery/#adv-politics-01) · Rawls: the original position and justice as fairness | 746 | 5 | Yes | Pending | Prose rewrite | Add Rawls's political liberalism and contrasts with republican, feminist and libertarian positions. |
| [adv-bioethics-01](https://noumena000.github.io/Philosophy-Mastery/#adv-bioethics-01) · Informed consent, comprehension and clinical authority | 394 | 2 | Yes | Pending | Initial unit | Specify the exact edition and passage for the two senses of consent, then add capacity and coercion cases. |
| [adv-bioethics-02](https://noumena000.github.io/Philosophy-Mastery/#adv-bioethics-02) · Healthcare justice, confidentiality and disability inclusion | 513 | 2 | Yes | Pending | Initial unit | Extend to end-of-life, reproductive ethics and criticisms of capability measures in health allocation. |

## Special Topics in Philosophy

7 chapters · 28 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-science-01](https://noumena000.github.io/Philosophy-Mastery/#adv-science-01) · Scientific realism and underdetermination | 422 | 4 | Yes | Yes | Prior expansion | Compare constructive empiricism and structural realism through a historical episode. |
| [adv-religion-01](https://noumena000.github.io/Philosophy-Mastery/#adv-religion-01) · The logical and evidential problems of evil | 749 | 5 | Yes | Pending | Prose rewrite | Connect the problem of evil to positive arguments, religious experience and evidential pluralism. |
| [adv-aesthetics-01](https://noumena000.github.io/Philosophy-Mastery/#adv-aesthetics-01) · Art, aesthetic value and institutional theories | 679 | 5 | Yes | Pending | Prose rewrite | Add treatments of aesthetic normativity, aesthetic experience, fiction and imagination. |
| [adv-education-01](https://noumena000.github.io/Philosophy-Mastery/#adv-education-01) · Education, indoctrination and epistemic autonomy | 651 | 5 | Yes | Pending | Prose rewrite | Add an audit of question calibration and accessible scaffolding. |
| [adv-ai-01](https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01) · Machine understanding and epistemic responsibility | 542 | 4 | Yes | Yes | Prior expansion | Compare semantic grounding, functional generalization and distributed epistemic responsibility through more cases. |
| [adv-ai-02](https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02) · AI governance, measurement and accountable delegation | 633 | 3 | Yes | Pending | Initial unit | Add extended case mapping, systemic error and independently check source materials for updated practice. |
| [adv-math-01](https://noumena000.github.io/Philosophy-Mastery/#adv-math-01) · Mathematical truth and the problem of access | 427 | 2 | Yes | Yes | Initial unit | Develop the indispensability argument, nominalist paraphrase and structuralist variants. |

## Philosophical Research and Scholarship

2 chapters · 8 active questions

| Chapter | Prose words | Questions | Primary guide | Figure or lab | Editorial status | Next academic check |
|---|---:|---:|---|---|---|---|
| [adv-research-01](https://noumena000.github.io/Philosophy-Mastery/#adv-research-01) · From philosophical question to defensible thesis | 645 | 5 | Yes | Yes | Prior expansion | Split literature review, originality, reconstruction, interpretation and peer review into deeper lessons. |
| [adv-research-02](https://noumena000.github.io/Philosophy-Mastery/#adv-research-02) · Peer review, interpretation and methodological limits | 500 | 3 | Yes | Yes | Initial unit | Compare real published replies, interdisciplinary methods and contrasting peer-review expectations. |

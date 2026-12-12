# Current assembled audit · December 12, 2026

This leading section supersedes the historical inventory below. It is generated from the current assembled reader data after the Version 2.0 editorial overlay.

- 72 chapters across 8 volumes; approximately 113,223 instructional words.
- 36 chapters remain under 1,000 words; 52 remain under 1,500 words.
- 37 chapters have a chapter summary; 25 have textbook notes; all 72 have primary-reading metadata and references.
- Critical Thinking Chapters 13–15 now contain expanded translation, conditional, quantifier, assumption and countermodel prose, summaries and notes, but remain shorter than the benchmark chapters and require a second scholarly pass.
- Logic Chapters 3–7 now contain expanded explanations, worked examples, summaries and notes. Chapters 4–5 remain especially compressed and require further reconstruction.
- Foundations Chapters 8–12 now have summaries and optional notes. Their assessment banks have not yet been replaced.
- No independent scholarly review, learner study, or complete browser/device verification has been performed for this editorial overlay.

The remaining table is retained as historical evidence from the December 11 audit and should not be read as the current count.

# Historical library audit: textbook or encyclopedia? · December 11, 2026

Status: internal editorial audit, generated from the repository data by a script (not by reading every chapter in full). Not an independent review.

The directive is that Philosophy Mastery must read as a progressive textbook, not as condensed reference articles. This audit classifies all 57 chapters (90,474 prose words) by what a reader actually receives.

| Class | Chapters | Meaning |
|---|---|---|
| benchmark | 7 | Connected narrative prose, notes, summary, glossary, replaced question banks. |
| prose complete; apparatus missing | 11 | 2,000+ words of connected prose, but no notes, summary or glossary, and question banks not yet rewritten. |
| encyclopedia-length stub | 39 | Under 1,000 words, about 4 sections. These are the chapters closest to condensed reference articles. |

## What this means

- Components cannot repair a stub. A 500-word chapter with a diagram is still a short reference entry. The stubs need full reconstruction (narrative, worked examples, verified sources, new questions), and components should be designed with that rewrite and not bolted on first.
- The 12 foundations chapters (intro-01 to intro-12) are the priority sequence. At the time of this audit intro-01 to intro-07 meet the benchmark; intro-08 to intro-12 have prose but still need notes, summary, glossary and new question banks. Eighteen components now sit across intro-01 to intro-12 (see INTERACTIVES.md).
- The question banks are length-biased. By node scripts/audit_assessments.cjs (run this round), the correct option is the unique longest in 278 of 498 active questions (55.8%); about 23% would be expected by chance. In the foundations, the worst banks are now intro-07, 09, 10 and 12 (14 to 16 of 16 to 20 questions each); intro-01 to 06, 08 and 11 are at 3 to 7 of 18 to 22. Replace each bank when its chapter is reconstructed.
- Curriculum gaps noted while reading: no chapter treats prima facie duties in depth, the necessary a posteriori, or the contingent a priori (intro-11 now touches the last two in a component).

## Per-chapter table

"Components" counts teaching components now attached to the chapter. "Next" is a candidate for later work, not a commitment, and has not been checked against sources.

| Chapter | Title | Words | Notes | Summary | Glossary | Questions | Components | Class | Next |
|---|---|---:|---:|---|---:|---:|---:|---|---|
| intro-01 | What Is Philosophy? | 2,256 | 3 | yes | 22 | 18 | 2 | benchmark | Benchmark; components attached. |
| intro-02 | Philosophical Inquiry and the Examined Life | 3,722 | 4 | yes | 10 | 20 | 2 | benchmark | Benchmark; components attached. |
| intro-03 | Philosophical Questions and Methods | 3,275 | 3 | yes | 11 | 22 | 1 | benchmark | Benchmark; components attached. |
| intro-04 | Arguments, Reasons and Justification | 3,071 | 4 | yes | 16 | 20 | 3 | benchmark | Benchmark; components attached. |
| intro-05 | The Socratic Method | 2,884 | 3 | yes | 6 | 18 | 1 | benchmark | Benchmark; components attached. |
| intro-06 | Philosophical Thought Experiments | 3,629 | 3 | yes | 13 | 18 | 1 | benchmark | Benchmark; components attached. |
| intro-07 | Appearance and Reality | 3,794 | 4 | yes | 16 | 20 | 2 | benchmark | Benchmark; components attached. |
| intro-08 | Plato's Allegory of the Cave | 3,718 | 0 | no | 0 | 19 | 1 | prose complete; apparatus missing | Add notes, summary, glossary, new questions. Components done. |
| intro-09 | The Nature of Knowledge | 4,089 | 0 | no | 0 | 17 | 1 | prose complete; apparatus missing | Add notes, summary, glossary, new questions. Components done. |
| intro-10 | Skepticism and Certainty | 5,285 | 0 | no | 0 | 20 | 1 | prose complete; apparatus missing | Add notes, summary, glossary, new questions. Components done. |
| intro-11 | Rationalism and Empiricism | 3,472 | 0 | no | 0 | 18 | 1 | prose complete; apparatus missing | Add notes, summary, glossary, new questions. Components done. |
| intro-12 | The Nature of Reality | 2,394 | 0 | no | 0 | 18 | 2 | prose complete; apparatus missing | Add notes, summary, glossary, new questions. Components done. |
| adv-method-01 | Argument reconstruction and interpretive charity | 4,504 | 0 | no | 0 | 21 | 0 | prose complete; apparatus missing | Worked argument reconstruction with the argument component (charity: weaker vs stronger readings). |
| adv-method-02 | Conceptual analysis and counterexamples | 4,407 | 0 | no | 0 | 21 | 0 | prose complete; apparatus missing | Counterexample sorting grid (necessary / sufficient) on a fresh concept; layers for the analysis cycle. |
| adv-method-03 | Reflective equilibrium and theory choice | 4,696 | 0 | no | 0 | 22 | 0 | prose complete; apparatus missing | Stepper for reflective equilibrium (judgment, principle, revision). |
| adv-logic-01 | Semantic consequence and countermodels | 5,571 | 0 | no | 3 | 22 | 0 | prose complete; apparatus missing | Truth component for countermodels (the engine already supports it); existing experiments may suffice. |
| adv-logic-02 | Natural deduction and conditional proof | 3,063 | 0 | no | 1 | 19 | 0 | prose complete; apparatus missing | Proof-stepper (needs a new component; out of scope for the propositional engine). |
| adv-logic-03 | Quantifier scope and first-order models | 648 | 0 | no | 1 | 5 | 0 | encyclopedia-length stub | First-order model checker: small domain, extensions, scope reversal of forall/exists (new engine work). |
| adv-logic-04 | Modal logic: necessity, possibility and accessibility | 495 | 0 | no | 1 | 5 | 0 | encyclopedia-length stub | Kripke frame explorer: worlds, accessibility, which formulas hold where (new engine work). |
| adv-logic-05 | Nonclassical consequence and reasoning with inconsistency | 440 | 0 | no | 1 | 3 | 0 | encyclopedia-length stub | Matrix: classical / paraconsistent / relevant treatment of explosion and disjunctive syllogism. |
| adv-logic-06 | Probability, Bayesian confirmation and dependent evidence | 656 | 0 | no | 0 | 4 | 0 | encyclopedia-length stub | Natural-frequency demonstration for base rates and Bayes (new small component). |
| adv-logic-07 | Semantic tableaux and the model behind an open branch | 659 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Tableau stepper (new component). |
| adv-ancient-01 | Plato: justice, psychic order and the city | 531 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Layers or matrix for the city-soul analogy. |
| adv-ancient-02 | Aristotle, Stoicism and Epicurean value | 499 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Matrix: Aristotle / Stoics / Epicureans x cases of the good life. |
| adv-earlymodern-01 | Descartes: methodic doubt, the cogito and certainty | 671 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Dialectic or argument map of the doubt sequence and the cogito. |
| adv-kant-01 | Transcendental idealism and empirical realism | 662 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Layers (intuitive / standard / advanced) for transcendental idealism. |
| adv-kant-02 | Hegel on consciousness and immanent critique | 482 | 0 | no | 1 | 2 | 0 | encyclopedia-length stub | Dialectic stepper for immanent critique. |
| adv-phenomenology-01 | Husserl: intentionality, epoché and constitution | 640 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Layers for the epoche and intentionality. |
| adv-comparative-01 | No-self, personal identity and moral responsibility | 698 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Matrix: no-self / psychological / animalist views x fission and memory cases. |
| adv-chinese-01 | Mohist inclusive care and Confucian criticism | 332 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Dialectic of the Mohist-Confucian exchange. |
| adv-medieval-01 | Medieval arguments about existence and dependence | 499 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Argument map of an existence or dependence argument. |
| adv-indian-01 | Nyāya inference and the regulation of testimony | 521 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Matrix of the means of knowledge (pramana) x cases. |
| adv-african-01 | Personhood, community and moral standing | 454 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Matrix of conceptions of personhood x cases. |
| adv-epistemology-01 | Knowledge, epistemic luck and safety | 888 | 0 | no | 1 | 6 | 0 | encyclopedia-length stub | Extend the intro-09 analysis matrix with safety cases. |
| adv-socialep-01 | Testimony, expertise and epistemic injustice | 651 | 0 | no | 1 | 5 | 0 | encyclopedia-length stub | Matrix: reductionism / anti-reductionism about testimony x cases. |
| adv-metaphysics-01 | Grounding, dependence and explanation | 467 | 0 | no | 2 | 4 | 0 | encyclopedia-length stub | Levels diagram of grounding chains. |
| adv-metaphysics-02 | Persistence, time and causal dependence | 690 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Matrix: endurantism / perdurantism / stage theory x puzzles. |
| adv-mind-01 | Physicalism and the knowledge argument | 732 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Argument map of the knowledge argument with the replies. |
| adv-language-01 | Meaning, implicature and contextual constraint | 671 | 0 | no | 1 | 5 | 0 | encyclopedia-length stub | Worked examples of implicature (layers). |
| adv-language-02 | Reference, descriptions and semantic externalism | 631 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Matrix: descriptivism / direct reference x Frege and Russell puzzles. |
| adv-metaethics-01 | Moral realism, error theory and expressivism | 3,391 | 0 | no | 1 | 20 | 0 | prose complete; apparatus missing | Matrix: realism / error theory / expressivism x cases (moral disagreement, queerness, Frege-Geach). |
| adv-normative-01 | Contractualism, aggregation and individual complaints | 725 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Staged thought experiment on aggregation. |
| adv-normative-02 | Consequences, duties and virtue in practical judgment | 740 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Matrix: consequences / duties / virtue x cases. |
| adv-law-01 | Legal validity, obligation and interpretation | 640 | 0 | no | 2 | 5 | 0 | encyclopedia-length stub | Matrix: positivism / natural law / interpretivism x cases. |
| adv-law-02 | Precedent, analogy and competing accounts of interpretation | 630 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Dialectic on analogical reasoning in precedent. |
| adv-politics-01 | Rawls: the original position and justice as fairness | 746 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Staged walkthrough of the original position. |
| adv-bioethics-01 | Informed consent, comprehension and clinical authority | 394 | 0 | no | 1 | 2 | 0 | encyclopedia-length stub | Sorting grid for consent cases. |
| adv-bioethics-02 | Healthcare justice, confidentiality and disability inclusion | 513 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Matrix of justice principles x allocation cases. |
| adv-science-01 | Scientific realism and underdetermination | 422 | 0 | no | 2 | 4 | 0 | encyclopedia-length stub | Argument map of underdetermination with replies. |
| adv-religion-01 | The logical and evidential problems of evil | 749 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Argument map plus truth component for the logical problem of evil. |
| adv-aesthetics-01 | Art, aesthetic value and institutional theories | 679 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Matrix: institutional theory and rivals x borderline cases. |
| adv-education-01 | Education, indoctrination and epistemic autonomy | 651 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Sorting grid for indoctrination cases. |
| adv-ai-01 | Machine understanding and epistemic responsibility | 542 | 0 | no | 0 | 4 | 0 | encyclopedia-length stub | Argument map of the Chinese room. |
| adv-ai-02 | AI governance, measurement and accountable delegation | 633 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Sorting grid for accountability cases. |
| adv-math-01 | Mathematical truth and the problem of access | 427 | 0 | no | 0 | 2 | 0 | encyclopedia-length stub | Argument map of the access problem. |
| adv-research-01 | From philosophical question to defensible thesis | 645 | 0 | no | 0 | 5 | 0 | encyclopedia-length stub | Layers: a thesis refined from question to claim. |
| adv-research-02 | Peer review, interpretation and methodological limits | 500 | 0 | no | 0 | 3 | 0 | encyclopedia-length stub | Sorting grid on kinds of objection. |

## Suggested order

1. intro-07 to intro-12: add the missing apparatus and replace the length-biased question banks (components already attached).
2. adv-method-01 to 03, adv-logic-01 and 02, adv-metaethics-01: add apparatus and components.
3. Stubs, in curriculum order, each as a full reconstruction. Start where the existing foundations chapters feed forward: adv-epistemology-01, adv-logic-03 to 05, adv-mind-01, adv-normative-01 and 02.
4. Engine extensions required first: first-order models and modal frames (adv-logic-03, 04), proof and tableau steppers (adv-logic-02, 07).

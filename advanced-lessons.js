// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
window.PHILOSOPHY_ADVANCED = [
  {
    "id": "adv-method-01",
    "title": "Argument reconstruction and interpretive charity",
    "objectives": [
      "Distinguish validity from soundness",
      "Separate textual interpretation from rational reconstruction"
    ],
    "sections": [
      [
        "The methodological problem",
        "An argument in ordinary language rarely states every commitment. Reconstruction makes inferential structure explicit without silently attributing stronger claims to an author."
      ],
      [
        "Three kinds of reconstruction",
        "Exegetical reconstruction aims at the author's commitments; rational reconstruction seeks a defensible argument; revision proposes a new argument. These goals may conflict. A more valid reconstruction is not automatically a more accurate interpretation."
      ],
      [
        "Worked example",
        "AI-generated submissions undermine assessment; therefore AI should be prohibited. Adding ∀x(Ux → Px) to U(a) entails P(a), but only for the same practice a. Moving from unauthorized submissions to all AI tools changes the subject. The bridge principle itself requires defense."
      ],
      [
        "Objection and reply",
        "Charity may make interpretation too generous. Treat charity as defeasible evidence alongside usage, genre, historical context and explicit commitments rather than as permission to rewrite a position."
      ]
    ],
    "checks": [
      {
        "id": "adv-method-01-q1",
        "question": "What does adding a bridge premise establish?",
        "options": [
          "Soundness",
          "Validity if the resulting inference is valid",
          "The author's intention",
          "It establishes that every bridge with the same conclusion is equivalent."
        ],
        "feedback": [
          "No: truth of premises remains open.",
          "Correct: entailment is distinct from truth and attribution.",
          "No: textual evidence is needed.",
          "Different bridges can make different and unequivalent commitments."
        ],
        "hint": "Track the difference between making premises explicit, defending them and attributing them.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-method-01-q2",
        "question": "What is rational reconstruction primarily concerned with?",
        "options": [
          "Recovering every historical detail",
          "Making an argument defensible",
          "Proving the author correct",
          "Maximizing verbal fidelity even when the intended inference remains obscure."
        ],
        "feedback": [
          "That is closer to exegesis.",
          "Correct; label departures from the text.",
          "A defensible reconstruction may still fail.",
          "Rational reconstruction clarifies inferential commitments. Verbatim reproduction alone cannot do that."
        ],
        "hint": "Distinguish improving the argumentative structure from recovering the historical record.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Reconstruct a contested claim about academic integrity in two different ways; distinguish evidence for attribution from evidence for soundness.",
    "model": "One reconstruction may target unauthorized substitution and another all AI assistance. Compare bridge principles and explain why the narrower conclusion may be more defensible without claiming it is the author's intended view.",
    "references": [
      [
        "Philosophical Analysis — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/analysis/"
      ]
    ]
  },
  {
    "id": "adv-method-02",
    "title": "Conceptual analysis and counterexamples",
    "objectives": [
      "Distinguish necessary and sufficient conditions",
      "Evaluate a counterexample without changing the target"
    ],
    "sections": [
      [
        "Analysis",
        "A classical analysis seeks conditions jointly sufficient and individually necessary for a concept. A real definition may aim at explanatory structure rather than ordinary linguistic usage."
      ],
      [
        "Counterexample method",
        "For an analysis F iff G, find a possible case where F holds without G or G holds without F. Distinguish a counterexample to the analysis from a dispute about the case description."
      ],
      [
        "Worked example",
        "Suppose knowledge is justified true belief. A person sees a stopped clock displaying the correct time by coincidence. If the belief is justified and true but not knowledge, the proposed conditions are insufficient. Whether justification obtains depends on the theory of justification."
      ],
      [
        "Methodological limits",
        "A critic may dispute the intuition, the possibility of the case, or the universality of the analysis. Repairing a definition by adding an ad hoc exception may sacrifice explanatory power."
      ]
    ],
    "checks": [
      {
        "id": "adv-method-02-q1",
        "question": "If F holds but G does not, what fails?",
        "options": [
          "G is necessary for F",
          "G is sufficient for F",
          "Both necessarily",
          "Neither, since a biconditional can survive an exception in one direction."
        ],
        "feedback": [
          "Correct.",
          "This would require G without F.",
          "Only necessity is shown to fail.",
          "A biconditional requires both directional conditionals."
        ],
        "hint": "Write the condition expressed by ‘necessary for’ as a conditional.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-method-02-q2",
        "question": "What makes the clock case dialectically useful?",
        "options": [
          "It proves all knowledge impossible",
          "It tests the sufficiency of the proposed conditions",
          "It settles justification",
          "It demonstrates that justification is sufficient without the truth condition."
        ],
        "feedback": [
          "Too strong.",
          "Correct, conditional on the case satisfying the conditions.",
          "The case may leave justification disputed.",
          "The case suggests insufficiency even when the truth condition is satisfied."
        ],
        "hint": "Identify what the thought experiment grants and what experienced verdict it challenges.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Propose necessary and sufficient conditions for academic authorship; construct a counterexample to each direction.",
    "model": "A contribution may be original yet too minor for authorship; a substantial collaborative contribution may not be individually original. Specify whether the target is moral credit, institutional authorship or causal production.",
    "references": [
      [
        "Philosophical Analysis — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/analysis/"
      ]
    ]
  },
  {
    "id": "adv-method-03",
    "title": "Reflective equilibrium and theory choice",
    "objectives": [
      "Explain mutual adjustment",
      "Distinguish coherence from independent warrant"
    ],
    "sections": [
      [
        "Method",
        "Reflective equilibrium seeks coherence among considered judgments, principles and relevant background theories through revising any of them. Wide equilibrium includes competing theories and their supporting considerations."
      ],
      [
        "Reasoning",
        "Considered judgments are provisional inputs, not infallible axioms. A revision should be motivated by reasons such as consistency, explanatory scope or evidence of bias."
      ],
      [
        "Worked example",
        "A principle of absolute patient autonomy conflicts with a judgment about temporary incapacity. One may revise the principle to include decision-making capacity, revise the judgment, or distinguish refusal from emergency intervention. Compare the consequences across further cases."
      ],
      [
        "Objections",
        "Coherent but incompatible equilibria may exist. A theory may reflect inherited prejudice. Wider comparison and scrutiny of judgment formation can help, but coherence alone does not guarantee moral truth."
      ]
    ],
    "checks": [
      {
        "id": "adv-method-03-q1",
        "question": "What may be revised in reflective equilibrium?",
        "options": [
          "Only principles",
          "Only judgments",
          "Both",
          "Only judgments initially formed without reflection."
        ],
        "feedback": [
          "Too restrictive.",
          "Too restrictive.",
          "Correct; neither is automatically immune.",
          "Wide equilibrium can revise considered judgments when further evidence warrants it."
        ],
        "hint": "Determine whether any input is immune from revision by definition.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-method-03-q2",
        "question": "Does coherence guarantee truth?",
        "options": [
          "Yes",
          "No",
          "Only in ethics",
          "Yes, provided each proposition supports the others symmetrically."
        ],
        "feedback": [
          "Coherent false systems are possible.",
          "Correct; independent warrant remains a concern.",
          "Ethics does not remove this difficulty.",
          "Mutual support may be found in more than one incompatible system."
        ],
        "hint": "Imagine two internally consistent theories making incompatible claims.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Compare two approaches to autonomy across three contrasting cases; document each revision and its rationale.",
    "model": "A capacity-sensitive account may explain emergency intervention without rejecting ordinary informed refusal; compare against a less paternalistic account and identify remaining disagreement.",
    "references": [
      [
        "Philosophical Analysis — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/analysis/"
      ]
    ]
  },
  {
    "id": "adv-logic-01",
    "title": "Semantic consequence and countermodels",
    "objectives": [
      "Define entailment model-theoretically",
      "Construct countermodels"
    ],
    "sections": [
      [
        "Truth versus consequence",
        "A sentence can be true in the actual world without following from premises. Classical semantic consequence Γ ⊨ φ means every interpretation satisfying all sentences in Γ satisfies φ."
      ],
      [
        "Proof and semantics",
        "Γ ⊢ φ means derivability in a specified proof system. Soundness gives derivability implies entailment; completeness gives the converse for classical first-order logic with a suitable proof calculus."
      ],
      [
        "Worked example",
        "From P → Q and Q, infer P. Assign P false and Q true. Both premises are true while the conclusion is false, so this is a countermodel to affirming the consequent."
      ],
      [
        "Philosophical application",
        "If moral realism implies disagreement is possible, observing disagreement does not establish realism. A rival theory can also permit disagreement. Evidence may support a hypothesis without deductively entailing it."
      ]
    ],
    "checks": [
      {
        "id": "adv-logic-01-q1",
        "question": "Which assignment refutes P → Q, Q ⊨ P?",
        "options": [
          "P true, Q false",
          "P false, Q true",
          "Both true",
          "P false, Q false."
        ],
        "feedback": [
          "First premise false.",
          "Correct: premises true, conclusion false.",
          "Conclusion true.",
          "The second premise Q is false."
        ],
        "hint": "A countervaluation must make every premise true.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-logic-01-q2",
        "question": "What does soundness of a calculus establish?",
        "options": [
          "Every derivable conclusion is semantically entailed",
          "Every true sentence is provable from no premises",
          "Every valid argument has true premises",
          "Every countermodel determines a derivation of the argument's conclusion."
        ],
        "feedback": [
          "Correct.",
          "Contingent truths need not be theorems.",
          "Validity does not establish premise truth.",
          "A countermodel rules out derivability of that inference in a sound calculus."
        ],
        "hint": "Recall which direction runs from derivations to semantic consequence.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Give a countervaluation to P ∨ Q, P ⊨ ¬Q and explain the role of inclusive disjunction.",
    "model": "P and Q both true makes both premises true and ¬Q false. Exclusive disjunction would change the premise.",
    "references": [
      [
        "Classical Logic — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/logic-classical/"
      ]
    ]
  },
  {
    "id": "adv-logic-02",
    "title": "Natural deduction and conditional proof",
    "objectives": [
      "Use assumption discharge",
      "Distinguish a proof from a truth-table check"
    ],
    "sections": [
      [
        "Conditional introduction",
        "To derive A → B, assume A temporarily and derive B under that assumption, then discharge it. The resulting conditional no longer depends on that assumption."
      ],
      [
        "Worked proof",
        "Given P → Q and Q → R: (1) assume P; (2) infer Q by → elimination; (3) infer R by → elimination; (4) discharge P to infer P → R by → introduction."
      ],
      [
        "Worked contrast",
        "From P → Q alone, a subproof assuming Q cannot derive P by reversing → elimination. Test this with a valuation where P is false and Q true."
      ],
      [
        "Scope",
        "A statement established only under an open assumption cannot generally be exported as unconditional. Nested subproofs require careful attention to which assumptions remain open."
      ]
    ],
    "checks": [
      {
        "id": "adv-logic-02-q1",
        "question": "A proof assumes P, uses P → Q and Q → R to derive R, and closes the subproof. What licenses P → R?",
        "options": [
          "Discharging P after deriving R",
          "Assuming R",
          "Reversing a conditional",
          "Discharging Q after seeing it follow from P."
        ],
        "feedback": [
          "Correct.",
          "This does not establish the needed dependency.",
          "Not a valid rule.",
          "Q is derived inside the subproof. P, the assumption introducing it, is discharged."
        ],
        "hint": "Identify the assumption that corresponds to the final antecedent.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-logic-02-q2",
        "question": "From P → Q and Q → R, a learner assumes P in a subproof and derives R. Can that occurrence of R be cited unconditionally after closing the subproof?",
        "options": [
          "Yes",
          "No, not on this proof alone",
          "Only if R is atomic",
          "Yes, provided the last line inside the subproof followed by a valid rule."
        ],
        "feedback": [
          "R depended on P.",
          "Correct.",
          "Atomicity is irrelevant.",
          "The valid step can establish R only under the open assumption P."
        ],
        "hint": "Pay attention to which assumptions R depends on.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Derive P → (Q → P ∧ Q) with nested assumptions and state which assumption is discharged at each step.",
    "model": "Assume P; assume Q; introduce P ∧ Q; discharge Q to obtain Q → (P ∧ Q); discharge P to obtain P → (Q → (P ∧ Q)).",
    "references": [
      [
        "Classical Logic — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/logic-classical/"
      ]
    ]
  },
  {
    "id": "adv-logic-03",
    "title": "Quantifier scope and first-order models",
    "objectives": [
      "Distinguish ∀∃ from ∃∀",
      "Build a finite countermodel"
    ],
    "sections": [
      [
        "Scope",
        "∀x∃y Rxy says every object bears R to some object, potentially different for each x. ∃y∀x Rxy says a single object works for every x."
      ],
      [
        "Worked model",
        "Let the domain be {a,b} and R contain only (a,a) and (b,b). Each object bears R to itself, but neither object is related to by both objects. Thus ∀x∃y Rxy does not entail ∃y∀x Rxy."
      ],
      [
        "Worked application",
        "Every ethical dilemma has some relevant principle does not imply there is one principle relevant to every dilemma. The distinction matters in debates over pluralism."
      ],
      [
        "Inference restrictions",
        "Existential elimination uses a fresh temporary witness whose special identity cannot be assumed. Universal introduction requires generality: the arbitrary object must not depend on undischarged assumptions about that object."
      ]
    ],
    "checks": [
      {
        "id": "adv-logic-03-q1",
        "question": "Which claim is stronger in ordinary nonempty domains?",
        "options": [
          "∀x∃y Rxy",
          "∃y∀x Rxy",
          "They are equivalent",
          "They are incompatible in any domain with more than one object."
        ],
        "feedback": [
          "It permits varying witnesses.",
          "Correct: a common witness supplies each individual witness.",
          "The two-object model separates them.",
          "A single common witness makes both true even in a large domain."
        ],
        "hint": "Determine whether the same witness must work for every x.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-logic-03-q2",
        "question": "How can the weaker claim be true while the stronger is false?",
        "options": [
          "Each object has only itself as witness in a two-object domain",
          "Every pair satisfies R",
          "No pair satisfies R",
          "In a one-object domain the object bears R only to itself."
        ],
        "feedback": [
          "Correct.",
          "Both claims then hold.",
          "Both fail in a nonempty domain.",
          "The one object would be a common witness for every x."
        ],
        "hint": "Look for different local witnesses and no shared witness.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Translate 'Every student admires a philosopher' and 'There is a philosopher every student admires' using S, F and A; construct a separating model.",
    "model": "∀x(Sx → ∃y(Fy ∧ Axy)); ∃y(Fy ∧ ∀x(Sx → Axy)). Use two students and two philosophers, each student admiring only a different philosopher.",
    "references": [
      [
        "Classical Logic — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/logic-classical/"
      ]
    ]
  },
  {
    "id": "adv-epistemology-01",
    "title": "Knowledge, epistemic luck and safety",
    "objectives": [
      "Explain why justified true belief may be insufficient",
      "Compare safety and sensitivity"
    ],
    "sections": [
      [
        "The problem",
        "A teacher consults a reliable-looking gradebook that happens to display the correct score because two errors cancel. The belief is true and perhaps justified, yet its truth seems accidental. Gettier (1963) challenges the sufficiency of justified true belief, not necessarily each condition individually."
      ],
      [
        "Core distinctions",
        "Safety asks, roughly, whether in nearby worlds where a subject forms the relevant belief in the relevant way, it is true. Sensitivity asks whether, if the proposition were false, the subject would not believe it. These conditions differ, and both require choices about methods and counterfactual similarity."
      ],
      [
        "Worked analysis",
        "Suppose a person sees the only real barn in a region full of convincing fake barns. The actual perception is veridical, but nearby occasions using the same visual method yield false beliefs. The case motivates an anti-luck condition. It does not show that all perceptual belief is unsafe."
      ],
      [
        "Objection and reply",
        "Safety faces questions about necessary truths and individuation of methods; sensitivity can threaten closure under known entailment. A virtue epistemologist instead asks whether success is attributable to epistemic competence. Compare what each theory explains, not merely whether it reproduces your first intuition."
      ]
    ],
    "checks": [
      {
        "id": "adv-epistemology-01-q1",
        "question": "Which claim is directly challenged by a Gettier case?",
        "options": [
          "Justified true belief is sufficient for knowledge",
          "Truth is necessary for knowledge",
          "Knowledge is impossible",
          "Deductive validity is sufficient for logical consequence."
        ],
        "feedback": [
          "A justified true belief that is not knowledge defeats sufficiency.",
          "The case involves a true belief, so it does not challenge necessity.",
          "A counterexample to an analysis is not global skepticism.",
          "Validity and the epistemic status of a belief concern different questions."
        ],
        "hint": "The case grants belief, truth and justification.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-epistemology-01-q2",
        "question": "What does safety primarily evaluate?",
        "options": [
          "Subjective certainty",
          "Whether the belief is useful",
          "Truth across relevant nearby belief-forming situations",
          "Whether the believer can cite a cause of holding the belief."
        ],
        "feedback": [
          "Confidence can coexist with epistemic luck.",
          "Utility is a different evaluative dimension.",
          "Safety concerns nearby error possibilities under the relevant method.",
          "A causal report need not establish that nearby beliefs produced by that method would be true."
        ],
        "hint": "Consider small variations while holding the belief-forming method fixed.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Construct a case involving AI-generated citations in which a true belief is epistemically lucky; compare safety and competence.",
    "model": "A citation is guessed by a model but happens to exist. Nearby guesses are false; truth is not attributable to a reliable citation-checking process. A verified citation changes the relevant method.",
    "references": [
      [
        "Edmund Gettier, Is Justified True Belief Knowledge? (1963); SEP: The Analysis of Knowledge",
        "https://plato.stanford.edu/entries/knowledge-analysis/"
      ]
    ]
  },
  {
    "id": "adv-metaphysics-01",
    "title": "Grounding, dependence and explanation",
    "objectives": [
      "Distinguish grounding from causation",
      "Assess grounding claims and their direction"
    ],
    "sections": [
      [
        "The problem",
        "A committee exists because certain people occupy institutional roles. This may explain what constitutes the committee, not merely what event caused it to form. Metaphysical grounding is proposed as a relation of noncausal determination or explanation."
      ],
      [
        "Core distinctions",
        "Grounding claims are often represented as facts grounding facts. Many theories regard full grounding as asymmetric and irreflexive, but these properties are disputed. Supervenience is weaker: necessary covariation does not itself specify explanatory direction."
      ],
      [
        "Worked analysis",
        "If the fact that a promise was made grounds the fact that an obligation exists, the claim concerns metaphysical or normative explanation. The promise may also have caused anxiety, but that is a different relation. The grounding claim needs a theory of obligation, not just temporal priority."
      ],
      [
        "Objection and reply",
        "Some critics deny grounding is a unified relation or argue that ordinary explanations suffice. Others distinguish partial and full ground. Ask whether grounding gives new explanatory insight or merely relabels a dependency."
      ]
    ],
    "checks": [
      {
        "id": "adv-metaphysics-01-q1",
        "question": "What distinguishes grounding from ordinary causal explanation?",
        "options": [
          "It always occurs earlier in time",
          "It is identical to correlation",
          "It is proposed as constitutive or noncausal dependence",
          "It is always symmetric between levels of explanation."
        ],
        "feedback": [
          "Grounds need not precede what they ground.",
          "Correlation supplies no explanatory direction.",
          "Correct; grounding is usually understood as noncausal determination.",
          "Standard accounts distinguish what grounds from what is grounded, though formal properties are disputed."
        ],
        "hint": "Consider what it is for one fact to hold in virtue of another.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-metaphysics-01-q2",
        "question": "Does supervenience alone establish grounding direction?",
        "options": [
          "Only when both facts are necessary",
          "No",
          "Yes, always",
          "Yes, whenever all actual cases show covariance."
        ],
        "feedback": [
          "Necessity does not settle explanatory direction.",
          "Correct; covariation is not an asymmetric explanation.",
          "Direction requires further argument.",
          "Even modal covariance by itself leaves explanation and direction open."
        ],
        "hint": "Two patterns may vary together whichever is explanatorily prior.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Compare whether institutional authority grounds legal obligation or merely causes compliance.",
    "model": "Compliance can be causally explained by sanctions without grounding an obligation. A normative account requires additional premises about authority and legitimacy.",
    "references": [
      [
        "Kit Fine, Guide to Ground (2012); SEP: Metaphysical Grounding",
        "https://plato.stanford.edu/entries/grounding/"
      ]
    ]
  },
  {
    "id": "adv-kant-01",
    "title": "Transcendental idealism and empirical realism",
    "objectives": [
      "Distinguish transcendental from empirical idealism",
      "Reconstruct a transcendental argument"
    ],
    "sections": [
      [
        "The problem",
        "Kant's Critique of Pure Reason asks how objective experience and a priori cognition are possible. His question is not simply whether an external world exists, but what conditions make objects available to our cognition."
      ],
      [
        "Core distinctions",
        "Space and time are forms of sensible intuition in Kant's account; categories structure objective judgment. Transcendental idealism restricts cognition of objects to their appearance under conditions of possible experience, while empirical realism affirms the reality of experienced objects. Interpretations of things in themselves differ."
      ],
      [
        "Worked analysis",
        "A simplified transcendental argument begins with the possibility of objective experience and argues that a certain condition is necessary for it. If objective experience is possible and requires condition C, then C obtains. The hard work lies in justifying the necessity premise, not the deductive form."
      ],
      [
        "Objection and reply",
        "A skeptic may accept only that we must think in a particular way, denying that this proves the world conforms independently of our cognition. Distinguish a modest claim about conditions of thought from a stronger claim about reality. Read Kant's B Deduction carefully rather than treating this reconstruction as his entire argument."
      ]
    ],
    "checks": [
      {
        "id": "adv-kant-01-q1",
        "question": "What is the central burden of a transcendental argument?",
        "options": [
          "Finding a chronological cause",
          "Establishing that the proposed condition is necessary",
          "Proving that every belief is true",
          "Establishing what condition participants report noticing first."
        ],
        "feedback": [
          "Conditions of possibility are not simply earlier causes.",
          "Correct; the necessity premise bears the argumentative weight.",
          "The argument need not establish all beliefs.",
          "Report order does not establish a necessary condition of experience."
        ],
        "hint": "Ask whether the object of the argument could occur without the proposed condition.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-kant-01-q2",
        "question": "Does empirical realism contradict transcendental idealism for Kant?",
        "options": [
          "Not on Kant's account",
          "Yes by definition",
          "Only for mathematical objects",
          "The two are compatible only if space applies to things in themselves."
        ],
        "feedback": [
          "Correct; the claims operate at different levels.",
          "This conflates empirical and transcendental idealism.",
          "The distinction is not restricted to mathematics.",
          "Kant pairs their compatibility with limiting spatial conditions to appearances."
        ],
        "hint": "Distinguish objects as experienced from how things are independently of our mode of cognition.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Reconstruct an argument from unified experience to necessary conditions of cognition; identify where a skeptic might object.",
    "model": "The skeptic may grant the structure of our representations but question whether it establishes objective validity. State which conception of objectivity your argument uses.",
    "references": [
      [
        "Immanuel Kant, Critique of Pure Reason, B Deduction §§15–27; SEP: Kant's Transcendental Idealism",
        "https://plato.stanford.edu/entries/kant-transcendental-idealism/"
      ]
    ]
  },
  {
    "id": "adv-language-01",
    "title": "Meaning, implicature and contextual constraint",
    "objectives": [
      "Distinguish semantic content from pragmatic inference",
      "Test whether context narrows interpretations"
    ],
    "sections": [
      [
        "The problem",
        "A colleague says 'Some submissions were excellent.' The sentence is compatible with every submission being excellent on a standard existential interpretation, yet the utterance often suggests not all were excellent. The distinction motivates a theory of pragmatic inference."
      ],
      [
        "Core distinctions",
        "Gricean conversational implicature concerns what speakers communicate beyond what is said, using assumptions about conversational cooperation. A scalar implicature can be cancelled: 'Some were excellent—in fact all were.' Semantic entailment cannot be cancelled without inconsistency or a shift in meaning."
      ],
      [
        "Worked analysis",
        "Compare 'She is at the bank' in isolation, in a discussion of deposits, and in a story involving an ambiguous riverbank metaphor. Relevant context can support one interpretation, but new evidence can also introduce a previously unnoticed candidate. A shrinking set of interpretations is a hypothesis, not a universal theorem."
      ],
      [
        "Objection and reply",
        "A formal model could define a fixed hypothesis space H and filter candidates by compatibility with evidence. Intersection makes the set nonincreasing by construction; real interpretation may revise H itself. Bayesian updating changes relative plausibility without necessarily eliminating hypotheses. Distinguish these models when defending a contextual constraint principle."
      ]
    ],
    "checks": [
      {
        "id": "adv-language-01-q1",
        "question": "Which feature supports treating 'not all' as a conversational implicature?",
        "options": [
          "It can be explicitly cancelled in an ordinary context",
          "It is a logical consequence of some",
          "It is always false",
          "The stronger reading can be heard only when the word ‘some’ is stressed."
        ],
        "feedback": [
          "Correct; cancellation is a useful diagnostic, not infallible.",
          "Existential quantification permits all.",
          "The inference can be true or false.",
          "Stress can affect salience. It does not determine the standing of the inference."
        ],
        "hint": "Consider whether further speech can remove the inference while preserving the original claim.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-language-01-q2",
        "question": "Why need additional context not reduce the number of candidate interpretations?",
        "options": [
          "Context never matters",
          "All interpretations are equally good",
          "It may reveal previously unconsidered hypotheses",
          "New evidence changes interpretations only by changing dictionaries."
        ],
        "feedback": [
          "Context often provides important evidence.",
          "Evidence can discriminate among candidates.",
          "Correct; the candidate space can change.",
          "Interpretation can change when a text reveals a topic or an alternative hypothesis."
        ],
        "hint": "Separate the set of considered hypotheses from comparative support.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Develop a precise version of contextual constraint and offer a counterexample to an unrestricted formulation.",
    "model": "For fixed H and hard compatibility constraints, H intersect C cannot grow. A newly discovered pun expands H; distinguish logical filtering from actual interpretation.",
    "references": [
      [
        "H. P. Grice, Logic and Conversation (1975); SEP: Implicature",
        "https://plato.stanford.edu/entries/implicature/"
      ]
    ]
  },
  {
    "id": "adv-mind-01",
    "title": "Physicalism and the knowledge argument",
    "objectives": [
      "Reconstruct the knowledge argument",
      "Compare ability and new-fact replies"
    ],
    "sections": [
      [
        "The problem",
        "Imagine a researcher who knows all physical information about color vision but has never experienced color. When she first sees red, does she learn something new? Jackson's Mary case tests whether physical knowledge exhausts knowledge of experience."
      ],
      [
        "Core distinctions",
        "The argument requires more than the claim that Mary gains something: it requires that she learns a new fact not captured by complete physical knowledge. If that premise is true, the physical facts do not exhaust all facts. Distinguish ontological physicalism from claims about modes of access."
      ],
      [
        "Worked analysis",
        "An ability reply proposes that Mary gains capacities to recognize, remember or imagine red. An acquaintance or phenomenal-concept reply allows a new way of knowing an already known fact. These replies must explain why the new experience seems informative without introducing nonphysical facts."
      ],
      [
        "Objection and reply",
        "A critic may argue that ability alone does not capture Mary's apparent propositional discovery. A physicalist may challenge the inference from an epistemic gap to an ontological gap. Neither a vivid intuition nor a label resolves the dispute."
      ]
    ],
    "checks": [
      {
        "id": "adv-mind-01-q1",
        "question": "Which premise is crucial to the anti-physicalist conclusion?",
        "options": [
          "Mary gains a new practical skill",
          "Mary has never seen red",
          "Mary acquires a previously unknown nonphysical fact",
          "Mary finds her new experience surprising."
        ],
        "feedback": [
          "A skill gain can be consistent with physicalism.",
          "This sets up the case but does not establish the conclusion.",
          "Correct; new knowledge must establish a new fact beyond physical facts.",
          "Surprise alone does not imply that a new nonphysical fact was learned."
        ],
        "hint": "What is needed to move from cognitive change to an ontological conclusion?",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-mind-01-q2",
        "question": "What does a phenomenal-concept reply distinguish?",
        "options": [
          "Physical causes from chronological order",
          "A new way of representing a fact from a new fact",
          "Color from sound only",
          "A fact inferred deductively from a fact established by induction."
        ],
        "feedback": [
          "This misses the epistemic issue.",
          "Correct; epistemic novelty need not entail ontological novelty.",
          "This is not the central distinction.",
          "Different ways of representing a fact need not correspond to those two methods."
        ],
        "hint": "Consider new concepts that let someone identify a fact already known under another description.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Write the knowledge argument as numbered premises and defend or challenge the premise about factual novelty.",
    "model": "Separate complete physical information, Mary's learning, and the inference that what is learned is a nonphysical fact. Compare the explanatory costs of an ability reply and a new-concept reply.",
    "references": [
      [
        "Frank Jackson, Epiphenomenal Qualia (1982); SEP: Qualia: The Knowledge Argument",
        "https://plato.stanford.edu/entries/qualia-knowledge/"
      ]
    ]
  },
  {
    "id": "adv-metaethics-01",
    "title": "Moral realism, error theory and expressivism",
    "objectives": [
      "Distinguish semantic and metaphysical commitments",
      "Explain why disagreement does not settle realism"
    ],
    "sections": [
      [
        "The problem",
        "Two people disagree about whether exploitation is wrong. Are they disagreeing about a fact, expressing incompatible attitudes, or both? Metaethics asks what moral judgments mean, what makes them true, and how they could be justified."
      ],
      [
        "Core distinctions",
        "Moral realism typically affirms moral truth and some form of objectivity; formulations vary. Error theory treats ordinary moral claims as truth-apt but systematically mistaken in the relevant domain. Expressivism explains moral discourse through practical attitudes, often developing sophisticated accounts of truth talk and logical inference."
      ],
      [
        "Worked analysis",
        "Suppose a moral claim is embedded in a conditional: if exploitation is wrong, encouraging it is wrong. An expressivist must explain how the embedded clause preserves inferential role even though it is not asserted. This is a version of the Frege–Geach challenge, not a proof that every expressivist theory fails."
      ],
      [
        "Objection and reply",
        "Persistent disagreement is compatible with objective truth in other domains, so disagreement alone does not refute realism. A stronger objection would connect disagreement to an account of unreliable moral belief formation. Realists owe an epistemology; anti-realists owe an account of moral reasoning and practice."
      ]
    ],
    "checks": [
      {
        "id": "adv-metaethics-01-q1",
        "question": "Which position combines truth-aptness with systematic error?",
        "options": [
          "Moral realism",
          "Error theory",
          "Every form of expressivism",
          "Noncognitivism understood as denying that moral judgments represent facts."
        ],
        "feedback": [
          "Realism affirms at least some moral truth.",
          "Correct.",
          "Expressivist accounts differ and are not defined by systematic error.",
          "That characterization rejects the asserted truth-apt structure needed by the stated error theory."
        ],
        "hint": "Ask which view construes judgments as assertions and rejects their presupposed facts.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-metaethics-01-q2",
        "question": "Does moral disagreement alone entail anti-realism?",
        "options": [
          "No",
          "Yes",
          "Only if disagreement is sincere",
          "Yes, whenever most people cannot agree on a shared procedure."
        ],
        "feedback": [
          "Correct; additional epistemic or metaphysical premises are needed.",
          "Disagreement is possible even about objective matters.",
          "Sincerity does not establish metaphysical conclusions.",
          "Lack of consensus about method underdetermines the metaphysical thesis."
        ],
        "hint": "Disagreement can be explained under competing accounts of moral facts.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Compare the three accounts of the claim that plagiarism is wrong; explain how each handles disagreement and inference.",
    "model": "A realist treats it as potentially objectively true; an error theorist challenges its truth despite its descriptive form; an expressivist explains its practical commitments. Specify versions and avoid conflating semantics with ontology.",
    "references": [
      [
        "J. L. Mackie, Ethics: Inventing Right and Wrong (1977); SEP: Moral Realism",
        "https://plato.stanford.edu/entries/moral-realism/"
      ]
    ]
  },
  {
    "id": "adv-normative-01",
    "title": "Contractualism, aggregation and individual complaints",
    "objectives": [
      "Explain reasonable rejectability",
      "Compare aggregation and complaint-based reasoning"
    ],
    "sections": [
      [
        "The problem",
        "A policy offers tiny benefits to many people while imposing a grave burden on one. Does adding enough small benefits justify the burden? Contractualism and consequentialism can analyze this differently."
      ],
      [
        "Core distinctions",
        "Scanlonian contractualism evaluates principles in light of whether individuals could reasonably reject them, using reasons that persons have. It is not actual consent or simple majority approval. Aggregative consequentialism instead compares overall outcomes according to a value function."
      ],
      [
        "Worked analysis",
        "Consider a rescue operation: choosing one route saves one person from severe injury; another prevents mild discomfort for many. A complaint-based approach asks how burdens justify a principle to each affected person, rather than automatically summing mild discomforts. Actual contractualist treatments of numbers are nuanced and disputed."
      ],
      [
        "Objection and reply",
        "A challenge concerns equal serious claims: if one can save either one or five people from identical harm, should numbers matter? Some contractualists use numbers or tie-breaking principles without unrestricted aggregation. Compare that explanation with a consequentialist account that incorporates distribution or thresholds."
      ]
    ],
    "checks": [
      {
        "id": "adv-normative-01-q1",
        "question": "In Scanlonian contractualism, how does reasonable rejectability relate to actual consent and majority rule?",
        "options": [
          "Neither actual consent nor majority approval",
          "Unanimous voting",
          "Maximizing total welfare",
          "Whatever a person has actually rejected in a survey."
        ],
        "feedback": [
          "Correct; it evaluates reasons for rejecting principles.",
          "Actual agreement is not the criterion.",
          "This describes a different theoretical approach.",
          "Actual refusal does not establish that the person could reasonably reject the relevant principle."
        ],
        "hint": "Distinguish justificatory conditions from records of voting or consent.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-normative-01-q2",
        "question": "What is an aggregation challenge?",
        "options": [
          "Whether every person has identical beliefs",
          "Whether consequences exist",
          "Whether many small benefits can outweigh one serious burden",
          "Whether interpersonal disagreement always defeats an obligation."
        ],
        "feedback": [
          "Agreement is not the central issue.",
          "Both theories can acknowledge consequences.",
          "Correct; it tests how individual claims combine.",
          "That is a different question from how complaints are combined."
        ],
        "hint": "Consider a conflict between one large burden and many smaller benefits.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Analyze a scarce-resource case where contractualism and consequentialism might diverge; state the strongest response from each.",
    "model": "Specify individual burdens, alternatives and the value function. Avoid assuming all consequentialists ignore distribution or all contractualists disregard numbers.",
    "references": [
      [
        "T. M. Scanlon, What We Owe to Each Other (1998); SEP: Contractualism",
        "https://plato.stanford.edu/entries/contractualism/"
      ]
    ]
  },
  {
    "id": "adv-law-01",
    "title": "Legal validity, obligation and interpretation",
    "objectives": [
      "Distinguish legal validity from moral authority",
      "Compare Hart and Dworkin"
    ],
    "sections": [
      [
        "The problem",
        "Imagine a rule enacted by an authorized legislature but gravely unjust. Is it legally valid? Must citizens obey it? These are distinct questions even if some theories link the answers."
      ],
      [
        "Core distinctions",
        "Hart's legal positivism explains legal validity using socially practiced criteria of recognition. It does not imply a general moral duty to obey valid law. Dworkin's interpretive theory emphasizes principles that justify institutional practice through fit and justification; he challenges accounts that treat hard cases as merely discretionary gaps."
      ],
      [
        "Worked analysis",
        "A statute prohibits vehicles in a park. An ambulance enters to rescue someone. A textual reading, purposive reading and principle-based interpretation may diverge. The legal answer depends on jurisdiction and accepted legal materials; the example is philosophical, not legal advice."
      ],
      [
        "Objection and reply",
        "Inclusive positivism permits a system's recognition criteria to incorporate moral standards; exclusive positivism resists making legal validity depend directly on moral merits. Neither view entails mechanical adjudication. Compare competing accounts of legal authority separately from their theories of legal content."
      ]
    ],
    "checks": [
      {
        "id": "adv-law-01-q1",
        "question": "What does legal positivism generally deny?",
        "options": [
          "That unjust laws can exist",
          "That law has social sources",
          "A necessary dependence of legal validity on moral merit",
          "That adjudication can ever require giving moral reasons."
        ],
        "feedback": [
          "Positivists can recognize unjust laws as valid.",
          "Social sources are central.",
          "Correct, with qualifications across versions.",
          "Positivist accounts can acknowledge moral reasoning in judicial practice, with competing explanations of its role."
        ],
        "hint": "Ask which thesis identifies a universal ground of legal validity.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-law-01-q2",
        "question": "Does legal validity by itself establish moral obligation to obey?",
        "options": [
          "Only if a judge agrees",
          "No",
          "Yes",
          "Yes whenever enforcement would be predictable."
        ],
        "feedback": [
          "Judicial agreement is not sufficient for moral authority.",
          "Correct; a separate normative account is needed.",
          "Validity and legitimacy are distinct.",
          "A predictable sanction can give a prudential reason without establishing moral authority."
        ],
        "hint": "Distinguish consequences of disobedience from a moral duty to comply.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Analyze the park rule using two interpretive approaches and separate legal validity, legal content and moral obligation.",
    "model": "A purposive exception may be defensible without invalidating the rule. A strict reading may yield a different legal conclusion but leave a moral justification for rescue intact.",
    "references": [
      [
        "H. L. A. Hart, The Concept of Law (1961); Ronald Dworkin, Law's Empire (1986); SEP: Legal Positivism",
        "https://plato.stanford.edu/entries/legal-positivism/"
      ]
    ]
  },
  {
    "id": "adv-science-01",
    "title": "Scientific realism and underdetermination",
    "objectives": [
      "Explain empirical adequacy versus truth",
      "Evaluate the no-miracles argument"
    ],
    "sections": [
      [
        "The problem",
        "Two scientific models fit existing observations but posit different unobservable mechanisms. Does explanatory success justify belief in those mechanisms, or only confidence in observable predictions?"
      ],
      [
        "Core distinctions",
        "Scientific realism broadly recommends belief in at least some successful theories' claims about unobservables. Constructive empiricism distinguishes acceptance from belief in full truth, aiming at empirical adequacy. Underdetermination concerns the possibility that evidence supports incompatible hypotheses."
      ],
      [
        "Worked analysis",
        "The no-miracles argument reasons abductively: approximate truth helps explain sustained predictive success. A critic invokes discarded successful theories or selection effects: we study theories partly because they succeeded. These objections concern whether success discriminates between realist and rival explanations."
      ],
      [
        "Objection and reply",
        "A theory might be predictively accurate but wrong about its ontology. Selective realists restrict commitment to components responsible for success; they must explain how to identify those components without hindsight. Distinguish present evidential support from permanent immunity to revision."
      ]
    ],
    "checks": [
      {
        "id": "adv-science-01-q1",
        "question": "What is empirical adequacy?",
        "options": [
          "A theory's popularity",
          "Correctness regarding observable phenomena in the relevant sense",
          "Truth of every theoretical entity claim",
          "Successful prediction of a single observation regardless of failures elsewhere."
        ],
        "feedback": [
          "Popularity is not the criterion.",
          "Correct; it is weaker than full truth.",
          "That is a stronger commitment.",
          "Adequacy concerns the relevant observable phenomena, not an isolated predictive success."
        ],
        "hint": "Separate claims about observables from all assertions about theoretical entities.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-science-01-q2",
        "question": "What kind of inference is the no-miracles argument usually taken to be?",
        "options": [
          "Abductive",
          "Deductively valid without further premises",
          "A definition",
          "Induction by enumerating every predictive success science has had."
        ],
        "feedback": [
          "Correct; it appeals to explanatory success.",
          "Success alone does not entail truth.",
          "It is an argument, not a stipulation.",
          "The inference invokes the explanatory force of realism, rather than mere enumeration."
        ],
        "hint": "Ask what explanation of successful prediction the argument favors.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Compare two hypothetical AI-detection theories with equal accuracy but different claimed mechanisms; what evidence could discriminate?",
    "model": "Seek out-of-distribution predictions, independent measures and interventions. Equal existing performance does not imply equal causal explanation or permanent equivalence.",
    "references": [
      [
        "Bas van Fraassen, The Scientific Image (1980); SEP: Scientific Realism",
        "https://plato.stanford.edu/entries/scientific-realism/"
      ]
    ]
  },
  {
    "id": "adv-ai-01",
    "title": "Machine understanding and epistemic responsibility",
    "objectives": [
      "Distinguish behavioral evidence from constitutive criteria",
      "Separate reliability and accountability"
    ],
    "sections": [
      [
        "The problem",
        "A system produces a cogent ethical argument and accurate references. Does it understand the argument? The question concerns the nature of understanding, not just whether the output is useful."
      ],
      [
        "Core distinctions",
        "Searle's Chinese Room challenges the sufficiency of formal symbol manipulation for understanding. Systems and robot replies challenge the choice of unit of analysis or add embodied interaction. Functionalists may emphasize causal roles; other accounts emphasize intentionality or semantic grounding."
      ],
      [
        "Worked analysis",
        "Suppose an assistant explains modus ponens correctly but gives fabricated citations. Logical performance and source reliability can come apart. A user who verifies the inference and sources may acquire warranted beliefs regardless of whether the system itself understands."
      ],
      [
        "Objection and reply",
        "Neither impressive behavior nor one failure settles the metaphysics of machine understanding. For governance, distinguish causal contribution, moral agency, institutional accountability and human oversight. Responsibility can be assigned to people and institutions without resolving machine consciousness."
      ]
    ],
    "checks": [
      {
        "id": "adv-ai-01-q1",
        "question": "What does the Chinese Room target?",
        "options": [
          "The sufficiency of formal symbol manipulation for understanding",
          "The possibility of computers performing arithmetic",
          "Every use of technology in education",
          "The claim that adding sensor data can never improve discrimination."
        ],
        "feedback": [
          "Correct; the argument remains contested.",
          "Computational performance is not denied.",
          "This is unrelated to the central claim.",
          "The thought experiment targets a sufficiency thesis about formal program execution."
        ],
        "hint": "Keep the target claim narrower than a verdict about every possible computational system.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-ai-01-q2",
        "question": "Does useful output establish that a system understands it?",
        "options": [
          "Always",
          "Never, by definition",
          "Not without a defended account of understanding",
          "Yes whenever the answer is correct in one trial."
        ],
        "feedback": [
          "Usefulness alone is insufficient on many theories.",
          "This assumes a disputed conclusion.",
          "Correct; the evidential and constitutive questions differ.",
          "One successful answer leaves mechanisms and criteria for understanding open."
        ],
        "hint": "The usefulness of output and the grounds for attributing understanding are separate.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Develop an ethical policy for AI-assisted philosophical research that remains defensible under competing theories of machine understanding.",
    "model": "Require source verification, transparent attribution and accountable human judgment. These safeguards can be justified without assuming the system lacks or possesses consciousness.",
    "references": [
      [
        "John Searle, Minds, Brains, and Programs (1980); SEP: The Chinese Room Argument",
        "https://plato.stanford.edu/entries/chinese-room/"
      ]
    ]
  },
  {
    "id": "adv-comparative-01",
    "title": "No-self, personal identity and moral responsibility",
    "objectives": [
      "Distinguish denial of a permanent self from denial of persons",
      "Compare Buddhist and reductionist accounts carefully"
    ],
    "sections": [
      [
        "The problem",
        "A person changes beliefs, memories and bodily features over time. What makes them the same person? Buddhist traditions offer diverse analyses of selfhood, including critiques of a permanent independent self."
      ],
      [
        "Core distinctions",
        "In early Buddhist analyses, the five aggregates—form, feeling, perception, formations and consciousness—are examined as conditioned and impermanent. The no-self teaching challenges appropriation of these as a stable self. Interpretations differ about the precise metaphysical and practical implications."
      ],
      [
        "Worked analysis",
        "Compare a reductionist account of identity based on psychological and physical continuity. Both approaches can challenge a separately existing enduring entity, but their aims, conceptual vocabularies and soteriological contexts differ. Similarity is not identity of doctrine."
      ],
      [
        "Objection and reply",
        "If there is no permanent self, why hold anyone responsible? One response appeals to causal continuity, conventional persons and the consequences of action. The critic asks whether these suffice for desert. Avoid treating Buddhism as a single theory or assuming a Western thought experiment exhausts its concerns."
      ]
    ],
    "checks": [
      {
        "id": "adv-comparative-01-q1",
        "question": "Does rejecting a permanent independent self necessarily deny conventional persons?",
        "options": [
          "Yes",
          "Only if memory exists",
          "No",
          "Yes, if changing properties all belong to one causal sequence."
        ],
        "feedback": [
          "The distinction is important in many accounts.",
          "Memory alone does not settle the issue.",
          "Correct; conventional personhood can be distinguished from ultimate claims.",
          "Causal continuity may provide resources for conventional attribution without a permanent self."
        ],
        "hint": "Distinguish an independent self from conventional continuity.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-comparative-01-q2",
        "question": "What is a risk in comparing Buddhist no-self and modern reductionism?",
        "options": [
          "Reading primary texts",
          "Ignoring differences in aims and conceptual frameworks",
          "Recognizing any resemblance",
          "Examining how each tradition explains memory or agency."
        ],
        "feedback": [
          "Primary texts help guard against distortion.",
          "Correct; comparisons require contextual fidelity.",
          "Resemblances can be illuminating if qualified.",
          "That comparison can illuminate similarities and differences when aims stay visible."
        ],
        "hint": "Look for an assimilation that erases a relevant historical difference.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Compare causal continuity and numerical identity as possible grounds of responsibility; explain one limit of the cross-traditional comparison.",
    "model": "Continuity may explain practical attribution without a permanent substance. A comparison must address differences between liberation-oriented inquiry and contemporary metaphysical debates.",
    "references": [
      [
        "Anattalakkhaṇa Sutta (SN 22.59); SEP: Buddha",
        "https://plato.stanford.edu/entries/buddha/"
      ]
    ]
  },
  {
    "id": "adv-research-01",
    "title": "From philosophical question to defensible thesis",
    "objectives": [
      "Distinguish a topic from an original thesis",
      "Design an objection-driven research plan"
    ],
    "sections": [
      [
        "The problem",
        "A topic such as contextual interpretation is not yet a thesis. A research question identifies a problem; a thesis offers a contestable answer. Originality is not established by inventing a name for an idea."
      ],
      [
        "Core distinctions",
        "Begin with definitions, scope and a map of existing positions. Identify what your claim adds: a distinction, counterexample, revised argument or synthesis. Search literature using synonyms and competing conceptual vocabularies. Record full bibliographic details and verify primary sources."
      ],
      [
        "Worked analysis",
        "Consider the hypothesis that added context reduces ambiguity. A fixed-space filtering model makes monotonic reduction trivial; a dynamic model allows new hypotheses. A promising thesis might specify conditions for monotonic reduction and distinguish it from changing plausibility. Test whether existing pragmatics already makes that distinction."
      ],
      [
        "Objection and reply",
        "Construct the strongest objection before drafting your conclusion. For example, relevance may be theory-dependent, making the proposed criterion circular. Decide whether to restrict the thesis, revise the model or concede the objection. A paper's value may lie in clarifying a limit rather than defending an unrestricted law."
      ]
    ],
    "checks": [
      {
        "id": "adv-research-01-q1",
        "question": "Which assessment of the evidence for a paper’s originality is justified?",
        "options": [
          "A claim absent from one textbook",
          "Neither a new label nor an unsupported claim of novelty",
          "A novel title",
          "Finding a new database category for an existing distinction."
        ],
        "feedback": [
          "One textbook cannot establish the state of the literature.",
          "Correct; originality requires literature comparison and a substantive contribution.",
          "Naming is not substantive novelty.",
          "Reclassification is not by itself a new argument or distinction."
        ],
        "hint": "Try to identify what would count as originality beyond terminology.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-research-01-q2",
        "question": "What makes an objection useful?",
        "options": [
          "It targets a consequential premise or inference",
          "It misstates the thesis",
          "It merely expresses dislike",
          "It shows the conclusion could be worded more elegantly."
        ],
        "feedback": [
          "Correct; a strong objection tests the argument.",
          "A straw man gives little evidence of robustness.",
          "Disagreement without reasons is not an argument.",
          "A stylistic improvement need not address the theory's warrant."
        ],
        "hint": "Locate the substantive change an objection would force.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Write a 250-word abstract with question, thesis, argument, strongest objection and contribution; identify search terms and three candidate readings.",
    "model": "A qualified contextual constraint thesis can distinguish fixed hypothesis filtering from hypothesis expansion. Search semantic underdetermination, pragmatics, interpretation and Bayesian pragmatics; verify novelty before claiming it.",
    "references": [
      [
        "SEP: Implicature — starting point for the example research project",
        "https://plato.stanford.edu/entries/implicature/"
      ]
    ]
  },
  {
    "id": "adv-ancient-01",
    "title": "Plato: justice, psychic order and the city",
    "objectives": [
      "Reconstruct the city–soul analogy",
      "Evaluate the argument that justice benefits its possessor"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Glaucon's challenge in Republic II is not just whether justice is socially useful. He asks whether being just is good for the person even when injustice brings rewards and escapes detection. This separates prudential reasons from reputation and sanction."
      ],
      [
        "Core theory",
        "Socrates examines justice in the city before returning to the individual. In Republic IV he distinguishes reason, spirit and appetite; justice is associated with each part performing its proper function under appropriate order. The political analogy supplies a model, not an independently established identity between cities and persons."
      ],
      [
        "Worked analysis",
        "Imagine a successful deceiver whose desires conflict and whose judgments are governed by immediate appetite. A Platonic argument can claim that external success fails to establish flourishing because internal disorder impairs the person's good. But the argument needs a substantive account of flourishing and evidence that injustice entails disorder."
      ],
      [
        "Objections and replies",
        "A critic may imagine a coherent, disciplined wrongdoer. Does psychic harmony guarantee moral justice, or merely effective self-control? A defender must explain why reason properly understood is oriented toward the good rather than merely instrumental success."
      ]
    ],
    "checks": [
      {
        "id": "adv-ancient-01-q1",
        "question": "What does Glaucon's challenge isolate?",
        "options": [
          "The value of justice apart from its external rewards",
          "The historical origin of democracy",
          "The validity of every law",
          "Whether punishment can deter a publicly identified offender."
        ],
        "feedback": [
          "Correct: justice's benefit to its possessor is at issue.",
          "Not the central challenge.",
          "Legality and justice differ.",
          "The examples remove or manipulate public accountability to isolate a different issue."
        ],
        "hint": "Identify the dimension left when reputation and punishment are held apart from conduct.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-ancient-01-q2",
        "question": "What must the city–soul analogy establish?",
        "options": [
          "Literal identity between city and soul",
          "That all citizens have the same desires",
          "Relevant structural similarity",
          "That civic order always predates personal motivation."
        ],
        "feedback": [
          "Analogies need not assert identity.",
          "The analogy distinguishes functions.",
          "Correct: the explanatory analogy depends on relevant similarities.",
          "Temporal priority supplies no relevant analogy by itself."
        ],
        "hint": "Ask what similarity allows an inference from organization of the city to organization of the soul.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Construct the strongest argument for psychic justice and test it against a calculating wrongdoer.",
    "model": "Distinguish instrumental coordination from normative order. A Platonic reply can argue that genuine rational governance concerns the good, but must defend that conception rather than assume it.",
    "references": [
      [
        "Plato’s Ethics and Politics in The Republic — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/plato-ethics-politics/"
      ]
    ],
    "primaryReading": {
      "citation": "Plato, Republic II, 357a–367e; IV, 435b–444a",
      "prompt": "Mark the transition from Glaucon's challenge to Socrates' account of justice. Identify the premise that links psychic organization to flourishing.",
      "url": "https://www.gutenberg.org/ebooks/1497"
    }
  },
  {
    "id": "adv-phenomenology-01",
    "title": "Husserl: intentionality, epoché and constitution",
    "objectives": [
      "Distinguish intentionality from deliberate intention",
      "Explain the role of phenomenological bracketing"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Looking at a cube, you see only some faces but experience it as a three-dimensional object. Phenomenology asks how the object is given in experience, including horizons of possible further appearances."
      ],
      [
        "Core theory",
        "Intentionality concerns the directedness of experience toward something; it is not limited to purposeful action. Husserl's epoché suspends the ordinary unexamined commitment to the world's existence for methodological inquiry into how objects are experienced. It is not a straightforward denial that the world exists."
      ],
      [
        "Worked analysis",
        "Rotate the cube. Its visual profile changes while the object is experienced as the same. Describe the difference between the currently given profile and the anticipated unseen sides. The exercise concerns structures of experience rather than a causal theory of visual processing."
      ],
      [
        "Objections and replies",
        "A naturalist may argue that cognitive science explains the same phenomenon. The phenomenologist can distinguish empirical causal explanation from description of how meaning and objectivity are given. Whether those approaches are complementary or competing is itself a philosophical question."
      ]
    ],
    "checks": [
      {
        "id": "adv-phenomenology-01-q1",
        "question": "What does epoché require?",
        "options": [
          "Belief that no external world exists",
          "Refusal to describe experience",
          "Methodological suspension of the natural attitude",
          "Proving the natural attitude is self-contradictory."
        ],
        "feedback": [
          "This overstates the method.",
          "Description is central.",
          "Correct; suspension is not simple denial.",
          "Epoché can be practiced without a refutation of the attitude suspended."
        ],
        "hint": "A methodological attitude differs from an existential verdict.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-phenomenology-01-q2",
        "question": "What does intentionality mean here?",
        "options": [
          "Certainty of the object's existence",
          "Directedness of experience",
          "Only intentional action",
          "Correct representation of an actually present physical object."
        ],
        "feedback": [
          "Intentional experiences need not have existing objects.",
          "Correct; perception and imagination can be intentional.",
          "This is a narrower ordinary sense.",
          "Directed experience can concern absent, imaginary or misperceived objects."
        ],
        "hint": "An experience can be about something without establishing the object's existence.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Describe hearing a melody as a unified object; distinguish the current note, retained past and anticipated continuation.",
    "model": "The experienced melody is not exhausted by an isolated present sound. A description can reveal temporal structure without claiming to explain its neural causes.",
    "references": [
      [
        "Phenomenology — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/phenomenology/"
      ]
    ],
    "primaryReading": {
      "citation": "Edmund Husserl, Ideas I, §§30–32",
      "prompt": "Identify the natural attitude and what the epoché changes about inquiry. Do not equate bracketing with skepticism about existence."
    }
  },
  {
    "id": "adv-religion-01",
    "title": "The logical and evidential problems of evil",
    "objectives": [
      "Separate incompatibility from probabilistic support",
      "Evaluate defenses and theodicies"
    ],
    "sections": [
      [
        "The philosophical problem",
        "The problem of evil asks how suffering bears on belief in a perfectly good, powerful and knowledgeable God. The mere conjunction of theism and suffering is not visibly contradictory without further premises about what such a being would permit."
      ],
      [
        "Core theory",
        "A logical argument aims to establish incompatibility. An evidential argument instead claims that certain suffering lowers the probability of theism. A defense proposes a possible reconciliatory account; a theodicy attempts to identify actual justifying reasons. The latter has a greater explanatory burden."
      ],
      [
        "Worked analysis",
        "Suppose a critic argues that a good agent prevents severe harm whenever prevention is feasible and no comparable good would be lost. To apply this to divine action requires defending both the moral principle and the claim that some actual suffering lacks sufficient justification. Free-will defenses address some harms but need further work concerning natural suffering."
      ],
      [
        "Objections and replies",
        "Skeptical theism questions whether humans can reliably judge the absence of divine reasons. It faces a challenge about whether such skepticism undermines ordinary moral reasoning. Distinguish the claim that we do not know a reason from the claim that there is no reason, and from the claim that evidence favors one hypothesis over another."
      ]
    ],
    "checks": [
      {
        "id": "adv-religion-01-q1",
        "question": "What does a successful logical defense need to show?",
        "options": [
          "That suffering is unreal",
          "A genuinely possible reconciliation",
          "The actual reason for every instance of suffering",
          "That the contemplated reconciliation is more probable than its rivals."
        ],
        "feedback": [
          "The defense need not deny suffering.",
          "Correct: logical compatibility is the target.",
          "That is a stronger theodical project.",
          "A logical defense targets incompatibility. Comparative likelihood concerns evidential arguments."
        ],
        "hint": "Ask what would suffice to block a claim of contradiction.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-religion-01-q2",
        "question": "What distinguishes evidential arguments?",
        "options": [
          "They assess the evidential force of suffering rather than requiring contradiction",
          "They assume God exists",
          "They cannot be challenged",
          "They require the logical impossibility of a morally sufficient reason."
        ],
        "feedback": [
          "Correct; the claim is probabilistic or comparative.",
          "No such assumption is required.",
          "Their premises and evidence can be contested.",
          "This raises the burden to the domain of logical incompatibility."
        ],
        "hint": "Determine whether the target is consistency or support given the evidence.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Formulate an evidential argument and a skeptical-theist reply; state which premise the reply challenges.",
    "model": "Distinguish the observation of apparently unjustified suffering from the inference to genuinely gratuitous suffering. Consider whether background beliefs alter the force of the inference.",
    "references": [
      [
        "The Problem of Evil — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/evil/"
      ]
    ],
    "primaryReading": {
      "citation": "J. L. Mackie, Evil and Omnipotence (1955); William Rowe, The Problem of Evil and Some Varieties of Atheism (1979)",
      "prompt": "Compare the modal burden of Mackie's argument with Rowe's evidential strategy. Identify which premise is meant to connect suffering to theism."
    }
  },
  {
    "id": "adv-aesthetics-01",
    "title": "Art, aesthetic value and institutional theories",
    "objectives": [
      "Distinguish art status from artistic merit",
      "Compare functional and institutional definitions"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Two visually identical objects appear in a gallery and a warehouse. Could one be art while the other is not? The question suggests that perceptible properties alone may not settle art status."
      ],
      [
        "Core theory",
        "Functional approaches emphasize aesthetic or other characteristic purposes; institutional approaches appeal to practices and roles in the artworld; historical approaches invoke relations to earlier art. A definition of art is not necessarily a theory of good art."
      ],
      [
        "Worked analysis",
        "Imagine a mundane object selected for an exhibition to challenge expectations about artistic production. An aesthetic-function theory must explain whether the relevant function can be conceptual rather than beautiful. An institutional theory must explain how the relevant status is conferred and what constrains it."
      ],
      [
        "Objections and replies",
        "Institutional theories risk circularity if artworld membership is defined only by participation in art; historical theories face questions about first art. Functional theories face works whose point seems to resist aesthetic appreciation. Compare explanatory scope rather than demanding all theories give the same account of every borderline case."
      ]
    ],
    "checks": [
      {
        "id": "adv-aesthetics-01-q1",
        "question": "What follows from classifying an object as art?",
        "options": [
          "Not necessarily that it is good art",
          "That it is beautiful",
          "That its creator is famous",
          "The object has equal value in all contexts."
        ],
        "feedback": [
          "Correct: classification and evaluation differ.",
          "Beauty is not required on many theories.",
          "Fame is irrelevant to classification.",
          "Classification by itself does not settle aesthetic or contextual value."
        ],
        "hint": "Distinguish membership in a category from evaluation within it.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-aesthetics-01-q2",
        "question": "What is one challenge to institutional definitions?",
        "options": [
          "Explaining why paintings have color",
          "Proving that museums exist",
          "Explaining the artworld without vicious circularity",
          "Finding a price that all collectors accept."
        ],
        "feedback": [
          "Color is not the central challenge.",
          "Existence of museums does not establish a definition.",
          "Correct: the status-conferring institution needs an account.",
          "Agreement over price is not necessary to the definition of art."
        ],
        "hint": "Look for a problem that arises from defining art by reference to the artworld.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Compare a human-made and AI-generated conceptual artwork under two theories; separate authorship, art status and merit.",
    "model": "Institutional recognition might establish art status even if agency is disputed. A functional approach might focus on the intended experience. Neither alone settles authorship or value.",
    "references": [
      [
        "The Definition of Art — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/art-definition/"
      ]
    ],
    "primaryReading": {
      "citation": "Arthur Danto, The Artworld (1964); George Dickie, Art and the Aesthetic (1974)",
      "prompt": "Identify whether the account explains what makes an object art, how it is interpreted, or how good it is."
    }
  },
  {
    "id": "adv-education-01",
    "title": "Education, indoctrination and epistemic autonomy",
    "objectives": [
      "Distinguish persuasion from indoctrination",
      "Evaluate autonomy as an educational aim"
    ],
    "sections": [
      [
        "The philosophical problem",
        "A student accepts a true ethical conclusion solely because a professor requires agreement. The belief may be true, yet the educational process may fail to cultivate the student's ability to reason independently."
      ],
      [
        "Core theory",
        "Epistemic autonomy is not intellectual isolation: competent inquiry relies on testimony and expertise. It includes capacities to evaluate reasons, recognize uncertainty and revise beliefs. Accounts of indoctrination differ over whether problematic content, methods, intentions or effects are decisive."
      ],
      [
        "Worked analysis",
        "Compare a teacher who presents an argument for a controversial moral claim, invites objections and grades reasoning, with one who rewards the conclusion regardless of argument. Both influence belief; only the second systematically discourages independent assessment in the stipulated case."
      ],
      [
        "Objections and replies",
        "A critic may argue that all teaching begins with some unexamined trust and that complete neutrality is impossible. A response distinguishes appropriate provisional reliance from insulating claims against criticism. Autonomy also needs subject knowledge and guided practice; unrestricted choice is not sufficient."
      ]
    ],
    "checks": [
      {
        "id": "adv-education-01-q1",
        "question": "Does epistemic autonomy require rejecting all authority?",
        "options": [
          "Yes, by definition",
          "Only in ethics",
          "No; critical reliance can be rational",
          "It requires accepting expert claims without assessing any defeaters."
        ],
        "feedback": [
          "This confuses autonomy with isolation.",
          "The issue spans disciplines.",
          "Correct: expertise and independent assessment can coexist.",
          "Blind deference leaves out the critical part of rational reliance."
        ],
        "hint": "Ask whether independent judgment can involve evaluating sources.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-education-01-q2",
        "question": "Which grading practice better supports philosophical autonomy?",
        "options": [
          "Avoiding all substantive feedback",
          "Assessing arguments regardless of whether conclusions agree with the instructor",
          "Rewarding agreement regardless of reasoning",
          "Grading exclusively on use of the instructor's preferred vocabulary."
        ],
        "feedback": [
          "Feedback can support independent reasoning.",
          "Correct; disagreement can be well reasoned.",
          "This rewards conformity.",
          "Jargon alone is not evidence of autonomous reasoning."
        ],
        "hint": "Look for a criterion concerned with quality of reasoning.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Design an applied ethics assessment that protects autonomy while maintaining intellectual standards.",
    "model": "Specify evidence, inferential clarity and engagement with objections as criteria; distinguish legitimate disciplinary standards from requiring a particular controversial conclusion.",
    "references": [
      [
        "Philosophy of Education — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/education-philosophy/"
      ]
    ],
    "primaryReading": {
      "citation": "John Dewey, Democracy and Education (1916), chapters 11–12",
      "prompt": "Analyze how experience and thinking interact in inquiry. Compare Dewey's account with a purely information-transmission model.",
      "url": "https://www.gutenberg.org/ebooks/852"
    }
  },
  {
    "id": "adv-socialep-01",
    "title": "Testimony, expertise and epistemic injustice",
    "objectives": [
      "Distinguish reductionist and nonreductionist accounts of testimony",
      "Identify credibility deficits without assuming all disagreement is unjust"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Most of what we know depends on other people. A student learns a historical fact from a textbook without personally examining the archives. The question is whether testimonial justification requires independent evidence of reliability or can be a basic source of warrant."
      ],
      [
        "Core theory",
        "Reductionists require relevant support from other epistemic sources; nonreductionists allow testimonial warrant without such independent positive evidence under appropriate conditions. Both can acknowledge defeaters. Fricker's notion of testimonial injustice concerns credibility deficits associated with identity prejudice."
      ],
      [
        "Worked analysis",
        "Two equally qualified speakers provide comparable evidence; a hearer discounts one because of a prejudicial stereotype. Contrast this with withholding assent because a source has a documented record of fabrication. The first is a candidate for testimonial injustice; the second may be justified calibration."
      ],
      [
        "Objections and replies",
        "A credibility judgment can be mistaken without being unjust in the specific sense, and epistemic injustice extends beyond testimony. Hermeneutical injustice concerns structural disadvantages in making sense of social experience. A good account of trust must protect both epistemic accuracy and fair participation."
      ]
    ],
    "checks": [
      {
        "id": "adv-socialep-01-q1",
        "question": "What can both major approaches to testimony accept?",
        "options": [
          "Independent verification of every claim is mandatory",
          "Defeaters can undermine warrant",
          "Testimony is always true",
          "All differences in relative expertise are epistemically irrelevant."
        ],
        "feedback": [
          "Nonreductionists deny this general requirement.",
          "Correct; the dispute concerns the positive basis of warrant.",
          "Neither entails infallibility.",
          "Both broad approaches can recognize relevant expertise."
        ],
        "hint": "Ask what new information could defeat otherwise intelligible reliance.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-socialep-01-q2",
        "question": "What makes the stipulated credibility deficit unjust?",
        "options": [
          "It is driven by identity prejudice rather than relevant evidence",
          "The hearer disagrees",
          "The speaker feels certain",
          "The statement is complex enough to prompt a clarifying question."
        ],
        "feedback": [
          "Correct; the source of the deficit matters.",
          "Disagreement alone is insufficient.",
          "Confidence is not evidence of injustice.",
          "A request for clarity can be warranted on evidential grounds."
        ],
        "hint": "Look for an identity-based distortion of credibility.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Evaluate an academic integrity inquiry in which testimony, technical evidence and possible bias interact; distinguish fair skepticism from prejudicial discounting.",
    "model": "Specify evidence quality, comparable treatment, opportunities to respond and alternative explanations. Do not infer wrongdoing from a credibility deficit alone.",
    "references": [
      [
        "Epistemological Problems of Testimony — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/testimony-episprob/"
      ]
    ],
    "primaryReading": {
      "citation": "Miranda Fricker, Epistemic Injustice (2007), chapters 1 and 7",
      "prompt": "Distinguish testimonial injustice from hermeneutical injustice; identify the role of structural conditions."
    }
  },
  {
    "id": "adv-politics-01",
    "title": "Rawls: the original position and justice as fairness",
    "objectives": [
      "Explain the purpose of the veil of ignorance",
      "Distinguish the device of representation from actual consent"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Suppose a group designs institutions without knowing which social position each person will occupy. Rawls uses a carefully specified hypothetical choice situation to model fair terms of cooperation, not to report an historical contract."
      ],
      [
        "Core theory",
        "The original position restricts knowledge of particular identities and social circumstances while allowing relevant general information. Rawls argues for equal basic liberties, fair equality of opportunity and a difference principle governing inequalities, with priority relations among the principles."
      ],
      [
        "Worked analysis",
        "Consider two institutional schemes: one raises average wealth but leaves the least advantaged worse off; another has a lower average but improves their prospects. The difference principle evaluates inequalities by their effects on the least advantaged within the broader priority structure. It is not a general command to equalize every outcome."
      ],
      [
        "Objections and replies",
        "A utilitarian may argue that the parties should maximize expected welfare rather than adopt Rawlsian principles. Rawls's reasoning depends on the specified choice situation, the stakes of basic liberties and the conditions for stable agreement. Critique the assumptions rather than treating the veil as a proof by itself."
      ]
    ],
    "checks": [
      {
        "id": "adv-politics-01-q1",
        "question": "What is the original position?",
        "options": [
          "A hypothetical device for representing fairness",
          "A recorded historical agreement",
          "A survey of existing preferences",
          "An empirical model predicting actual election outcomes."
        ],
        "feedback": [
          "Correct; it models fair choice conditions.",
          "It is not historical.",
          "It abstracts away from certain preferences and positions.",
          "The device represents constraints on reasoning about justice."
        ],
        "hint": "Separate a model of justification from an event or prediction.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 0
      },
      {
        "id": "adv-politics-01-q2",
        "question": "Does the difference principle prohibit all inequality?",
        "options": [
          "Yes, always",
          "Only when inequality is legal",
          "No; it permits inequalities meeting its conditions",
          "It permits any inequality that raises total wealth."
        ],
        "feedback": [
          "It is not strict equality.",
          "Legality does not settle distributive justice.",
          "Correct; inequality can be justified by benefit to the least advantaged, subject to prior principles.",
          "The relevant comparison concerns the least advantaged, subject to prior principles."
        ],
        "hint": "Consider whose position supplies the comparison.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 2
      }
    ],
    "reflection": "Compare two educational funding systems under Rawlsian and utilitarian criteria; identify what additional facts are needed.",
    "model": "Specify fair opportunity, the least advantaged group's prospects and aggregate welfare. Do not infer an institutional ranking without information about outcomes and rights.",
    "references": [
      [
        "Original Position — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/original-position/"
      ]
    ],
    "primaryReading": {
      "citation": "John Rawls, A Theory of Justice, revised edition (1999), §§3–4, 11, 24–26",
      "prompt": "Trace the assumptions of the original position separately from the principles claimed to follow."
    }
  },
  {
    "id": "adv-earlymodern-01",
    "title": "Descartes: methodic doubt, the cogito and certainty",
    "objectives": [
      "Distinguish methodological from settled skepticism",
      "Evaluate the epistemic status of the cogito"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Descartes seeks a secure starting point by withholding assent from beliefs vulnerable to doubt. The project is methodological: doubting a belief for inquiry is not the same as proving it false."
      ],
      [
        "Core theory",
        "The dream argument challenges reliance on present sensory experience; the powerful deceiver scenario extends the doubt. In Meditation II, the act of thinking or doubting establishes the thinker’s existence at the time of thinking, at least in the relevant first-person sense. Interpretations differ about whether this is an inference or immediate insight."
      ],
      [
        "Worked analysis",
        "Suppose a deceiver produces every appearance you experience. The claim that you are currently thinking cannot be made false simply by deceiving you about the objects of thought. But the move from present thinking to a persisting immaterial substance requires further argument."
      ],
      [
        "Objections and replies",
        "A critic may grant that thinking occurs while questioning whether a substantial self follows. A defender must distinguish immediate self-awareness from a metaphysical theory of selfhood. Compare this with the no-self seminar without assuming the two traditions ask exactly the same question."
      ]
    ],
    "checks": [
      {
        "id": "adv-earlymodern-01-q1",
        "question": "Does methodic doubt establish that all doubted beliefs are false?",
        "options": [
          "Yes",
          "Only sensory beliefs",
          "No; it suspends assent for inquiry",
          "Yes whenever a false belief is among them."
        ],
        "feedback": [
          "This confuses epistemic status and truth.",
          "The distinction applies generally.",
          "Correct; vulnerability to doubt is not falsity.",
          "One false belief does not determine truth values of all doubted beliefs."
        ],
        "hint": "Distinguish suspension of assent from assent to negation.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 2
      },
      {
        "id": "adv-earlymodern-01-q2",
        "question": "What does the cogito not establish by itself?",
        "options": [
          "The first-person certainty of existence while thinking",
          "A complete theory of an enduring immaterial substance",
          "That thinking occurs",
          "The indubitability of existing while entertaining the doubt."
        ],
        "feedback": [
          "This is central on the standard reading.",
          "Correct; additional metaphysical reasoning is required.",
          "Thinking is central to the starting point.",
          "This is among the immediate achievements on the standard reading."
        ],
        "hint": "Identify which step would need a theory beyond the immediate act of doubting.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 1
      }
    ],
    "reflection": "Compare the cogito with a Buddhist no-self argument. Distinguish immediate experience from commitments about enduring identity.",
    "model": "One may accept the occurrence of thought without accepting a permanent independent self. Examine whether first-person reference entails substance metaphysics; do not erase differences in aims.",
    "references": [
      [
        "Descartes’ Epistemology — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/descartes-epistemology/"
      ]
    ],
    "primaryReading": {
      "citation": "René Descartes, Meditations on First Philosophy (1641), Meditations I–II",
      "prompt": "Identify exactly what survives each stage of doubt and what remains unestablished after the cogito."
    }
  },
  {
    "id": "adv-logic-04",
    "title": "Modal logic: necessity, possibility and accessibility",
    "objectives": [
      "Evaluate modal formulas in a Kripke model",
      "Distinguish reflexive from arbitrary accessibility"
    ],
    "sections": [
      [
        "The philosophical problem",
        "Classical truth tables evaluate truth-functional connectives at a valuation. Modal logic introduces operators for necessity and possibility; their semantics depend on a model containing worlds, accessibility relations and valuations."
      ],
      [
        "Core theory",
        "At world w, □P holds if P holds at every world accessible from w; ◇P holds if P holds at some accessible world. The accessibility relation represents the relevant modal structure. Under standard classical semantics, ◇P is equivalent to ¬□¬P."
      ],
      [
        "Worked analysis",
        "Let w access v but not itself. Let P be true at v and false at w. Then □P is true at w while P is false there. Thus □P → P is not valid on arbitrary frames. If accessibility is reflexive, every world accesses itself, so the implication holds at every world."
      ],
      [
        "Objections and replies",
        "The axiom T corresponds to reflexivity in standard normal modal semantics. The philosophical plausibility of T depends on the modality: metaphysical necessity ordinarily entails actuality, while what an idealized agent believes need not be true. Formal validity relative to a class of frames does not settle which modality a model captures."
      ]
    ],
    "checks": [
      {
        "id": "adv-logic-04-q1",
        "question": "World w accesses only v. P is true at v and false at w. What is true at w?",
        "options": [
          "Neither □P nor ¬P",
          "□P and ¬P",
          "□P and P",
          "¬□P and ¬P."
        ],
        "feedback": [
          "Both specified claims hold.",
          "Correct; only v is accessible and P is false at w.",
          "P is false at w.",
          "The sole accessible world makes P true, so □P holds."
        ],
        "hint": "Calculate the value at the accessible world and at the evaluation world separately.",
        "difficulty": "foundational",
        "cumulative": false,
        "section": 2,
        "answer": 1
      },
      {
        "id": "adv-logic-04-q2",
        "question": "What frame property guarantees □P → P?",
        "options": [
          "Reflexivity",
          "Symmetry alone",
          "Having exactly two worlds",
          "Transitivity alone."
        ],
        "feedback": [
          "Correct; w accesses itself.",
          "Symmetry does not ensure self-access.",
          "Size alone is insufficient.",
          "A one-way two-world relation can be transitive without any self-edge."
        ],
        "hint": "To infer P at w, ensure w appears among the worlds tested by the box.",
        "difficulty": "foundational",
        "cumulative": true,
        "section": 3,
        "answer": 0
      }
    ],
    "reflection": "Construct a two-world reflexive model where P is true at w but □P is false at w. Explain the philosophical difference between actuality and necessity.",
    "model": "Let w access itself and v, with P true at w and false at v; also give v self-access. P holds actually but fails in an accessible alternative.",
    "references": [
      [
        "Modal Logic — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/logic-modal/"
      ]
    ],
    "primaryReading": {
      "citation": "Saul Kripke, Semantical Considerations on Modal Logic (1963)",
      "prompt": "Identify the role of the accessibility relation in semantic evaluation. Distinguish frame conditions from valuations."
    }
  }
];

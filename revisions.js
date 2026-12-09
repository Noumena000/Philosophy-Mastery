(() => {
  "use strict";
  // Each option is paired with feedback. The answer is authored in the displayed order.
  function item(id, section, difficulty, concept, hint, question, answer, pairs, cumulative = false) {
    return { id, section, difficulty, concept, hint, question, answer, cumulative,
      options: pairs.map(([option]) => option), feedback: pairs.map(([, explanation]) => explanation) };
  }

  const revisions = window.PHILOSOPHY_REVISIONS = {};
  const originals = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED];
  function revise(id, material, questions) {
    const original = originals.find(c => c.id === id);
    revisions[id] = { ...material, checks: [...original.checks, ...questions] };
  }
  const olp = ["Magnus, Button, Trueman and Zach, forall x: Calgary, Parts IV–VII and IX",
    "https://forallx.openlogicproject.org/html/"];

  revise("adv-logic-02", {
    sections: [
      ["Proofs as records of dependence", [
        "Suppose a weather station publishes two rules: if the pressure falls sharply, a watch is issued; if a watch is issued, the harbor posts an alert. To establish that a sharp fall is sufficient for a harbor alert, start inside a temporary situation in which the pressure does fall. Follow the rules there. At the end of the reasoning, return to the original information with a conditional. The proof neither establishes that the pressure falls nor asserts that the harbor is actually on alert.",
        "Natural deduction expresses this distinction through dependencies. A premise remains available throughout a derivation. An assumption opens a local subproof. Within it, we can use the assumption together with available earlier lines. Once it closes, results depending on that assumption may no longer be cited as freestanding lines. A discharge rule licenses a new conclusion that accounts for that dependence. Gerhard Gentzen's systems in the 1930s made this local structure central to formal proof; contemporary Fitch-style layouts use indentation to make its boundaries visible."
      ]],
      ["Conditional introduction and elimination", [
        "Use →E, conditional elimination, when you have both A → B and A within scope. The conclusion is B. Its dependencies include whatever was needed for both cited lines. Use →I, conditional introduction, after a subproof beginning with A and ending in B. The new formula A → B belongs one indentation level outside the closed subproof. It remains dependent on anything used from the surrounding proof. Discharging A does not discharge the premises.",
        "In the table below, P means that pressure falls, Q that a watch is issued, and R that an alert is posted. Line 4 uses line 1 and the temporary assumption at line 3. Line 5 uses line 2 and the result at line 4. Line 6 records the relation proved across lines 3–5. The same template applies whenever the intermediate output of one conditional becomes the input of the next. If you have P → Q and R → Q, there is no connection from Q to R. A valuation with P and Q true and R false makes both of those premises true and the proposed conclusion P → R false."
      ]],
      ["Indirect reasoning and negation", [
        "Negation introduction begins by assuming A and ends that subproof with a contradiction ⊥. The result outside is ¬A. For example, from P → Q and ¬Q, assume P on line 3. Derive Q by →E on line 4. Derive ⊥ from Q and ¬Q on line 5. Discharge line 3 and infer ¬P on line 6. At no point has the proof asserted P globally. The temporary assumption is used to test what accepting P would require.",
        "To prove A directly by classical reductio, assume ¬A and derive ⊥. In a classical system this licenses A, either by a reductio rule or by deriving ¬¬A and eliminating double negation. In intuitionistic natural deduction the move from ¬¬A to A is unavailable in general. Consequently, a proof that a negative assumption is untenable may leave a constructive demand for a witness unmet. This distinction matters in mathematics when an existence statement is all one wants classically but a construction would be needed to find an example."
      ]],
      ["Choosing a strategy without guessing", [
        "Inspect the conclusion's principal connective. A goal A → B suggests opening a subproof with A. A goal A ∧ B suggests two goals, one for each conjunct. A goal ¬A suggests searching for a contradiction under A. Then inspect the premises for elimination moves. This pairing turns a blank page into an intermediate target: in the pressure proof, after assuming P, inspect which premise has P as its antecedent.",
        "Proof search can also expose failure. If repeated attempts to find Q from P → Q stall, switch to a semantic test: set P false and Q false. The conditional is true and Q is false, so a sound calculus has no derivation of Q from that premise. Soundness moves from derivability to entailment. Completeness moves in the other direction. Both concern a specified calculus alongside a specified semantics. A failed personal search alone establishes neither an invalid inference nor an incomplete calculus."
      ]],
      ["Nested assumptions and proof audit", [
        "From A → (B → C), derive B → (A → C). First assume B. Inside that subproof assume A. Apply →E to the premise and A to obtain B → C. Apply →E again to B → C and the still-open B to obtain C. Close the inner subproof to infer A → C while B remains open. Close the outer subproof to infer B → (A → C). Discharge order follows nesting. The line that cites the inner subproof must appear within the still-open outer one.",
        "A finished proof should survive three separate checks: whether each formula is well formed, whether each cited inference matches its rule and whether all cited lines were available. A proof with correct-looking intermediate sentences can fail solely because a citation crosses a closed boundary. Compare a countermodel in the previous logic chapter: the proof certifies consequence through local rule applications, while a countermodel refutes consequence with a single premise-preserving valuation."
      ]],
      ["Summary", [
        "A conditional proof establishes what follows within an assumption and then records the dependency as a conditional. Negation introduction similarly discharges a supposition after contradiction. Track scope independently of formula shape. The next chapter applies this discipline to arbitrary objects and existential witnesses, where freshness restrictions play a role analogous to scope restrictions."
      ]]
    ],
    visuals: [{ section: 1, caption: "A Fitch-style proof of P → R from P → Q and Q → R",
      columns: ["Line", "Formula", "Scope and justification"], rows: [
        ["1", "P → Q", "Premise"], ["2", "Q → R", "Premise"], ["3", "P", "Open subproof"],
        ["4", "Q", "Inside: →E 1, 3"], ["5", "R", "Inside: →E 2, 4"], ["6", "P → R", "Outside: →I 3–5"]],
      alternative: "Lines 4 and 5 depend on P. The concluding conditional on line 6 discharges P." }],
    primaryReading: { citation: "Gerhard Gentzen, “Untersuchungen über das logische Schließen I,” Mathematische Zeitschrift 39 (1935), 176–210. Read the opening discussion of natural deduction and the NJ/NK rules.",
      url: "https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/" },
    readingAnalysis: "Trace the treatment of assumptions discharged by a rule. Compare Gentzen's derivation layout with the Fitch-style presentation above. The systems differ in notation and rule presentation. The comparison concerns how each tracks which assumptions an inference depends on.",
    references: [olp, ["Classical Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-classical/"]]
  }, [
    item("adv-logic-02-scope", 1, "intermediate", "Availability of a line",
      "Check whether the cited line is inside a subproof that has closed.",
      "After line 6 in the harbor proof, a learner writes R by reiterating line 5. What is the precise error?", 2, [
        ["R is grammatically incomplete.", "R is a well-formed atom."],
        ["Reiteration requires two earlier lines.", "Reiteration only needs a single available line."],
        ["Line 5 is inside the discharged subproof.", "Its dependence on P bars direct citation from outside."],
        ["Conditional introduction also discharged line 2.", "Line 2 remains a premise. Only the local P assumption was discharged."]]),
    item("adv-logic-02-indirect", 2, "advanced", "Negation introduction",
      "Look for an explicit contradiction under the temporary assumption.",
      "Given H → J and ¬J, a subproof assumes H and derives J and then ⊥. Which inference closes the subproof?", 1, [
        ["Infer ¬H by →E.", "Conditional elimination inside the subproof obtained J."],
        ["Infer ¬H by negation introduction.", "The contradiction arose under H, so the rule discharges H and yields ¬H."],
        ["Infer H → ¬J by negation introduction.", "Negation introduction negates the discharged assumption."],
        ["Infer J by negation elimination.", "J depends on the discharged assumption and conflicts with the premise ¬J."]]),
    item("adv-logic-02-valuation", 3, "advanced", "Proof and countermodel",
      "The premise fails only when its antecedent is true and consequent false.",
      "Which valuation shows P → Q does not entail Q?", 3, [
        ["P true, Q false", "The premise is false."],
        ["P true, Q true", "The conclusion is true."],
        ["P false, Q true", "The conclusion is true even though P is false."],
        ["P false, Q false", "The conditional is true while Q is false."]]),
    item("adv-logic-02-nesting", 4, "advanced", "Nested subproofs",
      "The most recently opened assumption is discharged first.",
      "In the nested proof of B → (A → C), which line belongs immediately after closing the A subproof?", 0, [
        ["A → C, still within the B subproof", "This records the inner proof while preserving the outer dependency."],
        ["B → (A → C), still within the A subproof", "The outer conditional is available after the outer discharge."],
        ["C with no open assumptions", "C depends on A and B in the given proof."],
        ["B → C, now outside both subproofs", "The occurrence of B → C used in the proof depended on A."]], true),
    item("adv-logic-02-chain3", 1, "intermediate", "Extending a proof chain",
      "Look for a premise whose antecedent is the formula you just proved.",
      "Premises are P → Q, Q → R and R → S. Under P, the proof has reached R. What is the next step toward P → S?", 2, [
        ["Discharge P to obtain R → S.", "R → S is a premise. Discharging P after R would yield P → R."],
        ["Reiterate R as an unconditional conclusion.", "The established R is inside the P subproof."],
        ["Infer S by conditional elimination from R → S and R.", "This obtains the goal inside the open subproof."],
        ["Assume S and discharge that assumption immediately.", "This proves S → S locally and does not derive S from P."]]),
    item("adv-logic-02-conj", 4, "advanced", "Conditional and conjunction introduction",
      "Both conjuncts must be available inside a single subproof.",
      "Given P → Q and P → R, to prove P → (Q ∧ R), which line should precede the final discharge?", 3, [
        ["(P → Q) ∧ (P → R)", "This derivable formula is not the desired consequent."],
        ["Q ∧ R outside the assumption of P", "This would assert the conjunction without sufficient premises."],
        ["Q → R within the assumption of P", "This conditional is not needed to assemble the conjuncts."],
        ["Q ∧ R within the assumption of P", "Two applications of →E yield Q and R, which can be conjoined there."]]),
    item("adv-logic-02-double", 2, "intermediate", "Discharging an assumption",
      "Negate the formula you assumed as a whole, preserving its scope.",
      "A subproof assumes H ∧ J and derives ⊥. What does negation introduction give directly?", 0, [
        ["¬(H ∧ J)", "This negates the exact conjunction assumed."],
        ["¬H", "A conflict with both holding does not single out H."],
        ["¬J", "A conflict with both holding does not single out J."],
        ["(¬H ∧ ¬J)", "Both conjuncts can fail to hold together even if either one is true."]]),
    item("adv-logic-02-deps", 4, "advanced", "Dependency in a nested proof",
      "Ask which of A and B remains open when an inner assumption is discharged.",
      "From A → (B → C), a proof assumes B and then assumes A, eventually reaching C. After deriving A → C, which dependency remains?", 1, [
        ["A alone remains open.", "The introduction of A → C discharges A."],
        ["B remains open, along with the original premise.", "The inner discharge leaves the surrounding B subproof intact."],
        ["Both assumptions are discharged together.", "The inner rule discharges only A."],
        ["The original premise is discharged, and B is now a standing premise.", "Premises are never discharged by this use of →I."]]),
    item("adv-logic-02-affirm", 3, "advanced", "Affirming the consequent",
      "A proof step needs the antecedent and the conditional, even when the consequent is given.",
      "An editor reasons from ‘If the article was withdrawn, its page has a notice’ and ‘its page has a notice’ to ‘it was withdrawn.’ What formal defect does this exhibit?", 3, [
        ["Denying the antecedent", "That form uses ¬P to try to infer ¬Q."],
        ["Misapplication of negation introduction", "The argument uses no subproof to derive a negation."],
        ["A valid use of conditional elimination", "The given second premise is the consequent."],
        ["Affirming the consequent", "A notice could have a different cause, yielding a true-premise false-conclusion valuation."]], true),
    item("adv-logic-02-consistency", 3, "advanced", "Derivation and semantic consequence",
      "Use the result about what can be derived in a sound system.",
      "A learner displays both a purported derivation of B from Γ and a valuation making Γ true and B false. If the valuation has been verified, what follows in a sound calculus?", 1, [
        ["The conclusions are compatible since proof and semantics are distinct.", "Soundness connects them and rules out this combination."],
        ["The purported derivation has a defect.", "The countervaluation refutes entailment, which soundness requires of a genuine derivation."],
        ["The calculus is necessarily incomplete.", "Completeness concerns valid arguments that lack derivations."],
        ["Every premise in Γ is false.", "The verified valuation makes every premise true."]], true),
    item("adv-logic-02-constructive", 2, "advanced", "Positive witness and classical reductio",
      "Ask whether ruling out nonexistence supplies an example or guarantees a way to construct one.",
      "An indirect argument assumes ¬∃x Fx and derives ⊥. Which judgment fits the difference discussed in the chapter?", 2, [
        ["The argument has exhibited an object satisfying F.", "No witness is given by this proof shape alone."],
        ["Negation introduction yields ¬∃x Fx.", "Its result negates the negative assumption."],
        ["Classical double-negation elimination can yield ∃x Fx; the displayed steps alone give ¬¬∃x Fx.", "Classical logic licenses the extra step. Constructive acceptance generally needs more."],
        ["Classical logic prohibits existence claims with discharged assumptions.", "Classical reasoning can establish such claims through reductio."]], true),
    item("adv-logic-02-audit", 4, "advanced", "Proof auditing",
      "Evaluate the cited line numbers and scope before assessing the conclusion.",
      "In the harbor derivation, line 4 derives Q by citing P → Q and P. A student changes its citation to Q → R and P. Which assessment is correct?", 1, [
        ["The citation is valid because the rule is conditional elimination in both cases.", "The rule requires matching its antecedent to the second line."],
        ["The new citation fails because P does not match the antecedent Q.", "An inference rule checks the exact formulas, not just their shape."],
        ["The new citation fails because a premise cannot be cited inside a subproof.", "Standing premises remain available."],
        ["The new citation makes the conclusion of the overall argument false.", "An invalid step does not determine the truth of the argument's conclusion."]], true),
    item("adv-logic-02-classical", 2, "advanced", "Classical and intuitionistic reasoning",
      "Ask what conclusion follows simply by negating the assumption used.",
      "Assume ¬A and derive ⊥. Which statement explains what a proof with intuitionistic negation introduction alone has established?", 2, [
        ["A, since the law of excluded middle is available as a rule.", "Excluded middle is unavailable in general in intuitionistic logic."],
        ["⊥ independently of the assumption.", "The displayed contradiction remains inside its subproof."],
        ["¬¬A, since the discharged assumption was ¬A.", "The rule yields the negation of that assumption. Further work is needed for A in general."],
        ["A → ⊥, since the contradiction follows from A.", "The assumption was ¬A, so the stated dependency is reversed."]], true)
  ]);

  revise("adv-epistemology-01", {
    sections: [
      ["When evidence reaches the wrong truth", [
        "A librarian checks a catalog that has reliably recorded the status of a manuscript for years. The entry puts it in the archive, and it is indeed there. Suppose the manuscript was removed yesterday and returned this morning during the gap before any records were updated. The catalog displayed the same entry throughout. The librarian's accurate belief about the manuscript seems less secure than it would have been if the record tracked its movements. The case isolates a problem for a theory that tallies the believer's evidence and the truth value without considering the connection between them.",
        "The traditional tripartite proposal analyzes propositional knowledge in terms of belief, truth and justification. One can dispute individual necessity conditions or the joint sufficiency claim. A decisive case for the latter must grant all three conditions while displaying a credible absence of knowledge. A false belief cannot do that work. Nor can unsupported guessing. Historical accounts often use the tripartite proposal as a baseline for comparison; the precise history of pre-Gettier analyses is more complicated than the claim that philosophers all accepted a single analysis."
      ]],
      ["Gettier's second case", [
        "Gettier asks us to consider Smith, who has good evidence that Jones owns a Ford. Smith infers a disjunction: either Jones owns a Ford or Brown is in Barcelona. The rule of disjunction introduction preserves truth from a true premise, and Gettier assumes here that justification carries over when someone competently deduces and accepts a consequence. Jones actually does not own a Ford. By coincidence, Brown is in Barcelona. Smith has no evidence about Brown's location. Under the stipulated assumptions Smith believes a true disjunction with justification yet intuitively lacks knowledge.",
        "Each step has a different role. The justified false premise supplies Smith's evidence and his acceptance of the disjunction; Brown's location supplies the disjunction's truth. The inference from the Ford belief remains deductively valid. What fails is truth of the premise and the epistemic connection between Smith's route to the conclusion and the fact making it true. A critic who denies transmission of justification owes an explanation of why logical competence gives Smith no justification for the disjunction while leaving the initial evidence intact."
      ]],
      ["Safety and sensitivity", [
        "An anti-luck approach asks about counterfactual variation. In a simplified safety condition, a belief is safe when the subject would not easily believe it falsely through the same method. Hold the relevant way of forming the belief fixed and inspect nearby cases where it produces that belief. Contrast sensitivity, in a common formulation: if the proposition were false, the subject would not believe it by that method. Sensitivity begins with nearby worlds where the claim is false. Safety begins with nearby worlds where the method yields the belief. These ranges can diverge, especially when the proposition could be false only in a relatively remote set of situations.",
        "A driver sees the only real barn in a region full of facades that are indistinguishable from the road. Seeing that structure gives the driver excellent local visual evidence for a barn. A small variation of route would yield the same belief from a facade. The example puts environmental luck into view without forcing us to say that the driver inferred from a false lemma. Its evidential force depends on specifying the proposition and method. The method 'looking at this exact genuine barn under these exact actual conditions' builds the truth into the test. The method 'trusting any appearance whatsoever' is too coarse. Which specification is legitimate is a central issue for reliabilist and modal accounts."
      ]],
      ["Alternative repairs", [
        "A no-false-lemmas condition bars inference through a false premise. It directly targets Smith's Ford inference and leaves the facade case open. A causal account requires an appropriate causal connection between a fact and the belief; it must explain what 'appropriate' excludes and how to handle domains such as mathematics where ordinary causation seems inapplicable. A virtue account identifies knowledge with true belief attributable to epistemic competence. In the facade case the competence may explain recognition of the actual object while luck explains why that recognition opportunity was veridical. A virtue theorist must articulate how those explanations interact.",
        "These proposals can agree about one subject for different reasons. To test one, construct a case that meets its additional condition yet retains the relevant luck, or a case of plausible knowledge that fails the condition. A safety theorist can reply that the nearest alternatives are individuated incorrectly. That is substantive only when there is a principled way to specify closeness independent of the verdict the theory is meant to deliver."
      ]],
      ["From individual evidence to institutional warrant", [
        "Imagine a journal's citation index identifying a passage correctly because two data errors cancel. A researcher relying on it may have reasonable evidence for the reference, yet its correctness is fragile: fix either error alone and the displayed citation fails. This is a practical analogue of the anti-luck test. The example does not show index use is always irrational. It distinguishes a locally responsible route to belief from a suitably truth-connected one. Social epistemology asks who can realistically perform corroboration and what infrastructure makes it inexpensive.",
        "The takeaway is diagnostic. Separate truth from justification, identify what actually makes the claim true, and ask how easily the same method could give a false belief. Before arguing from a counterexample, identify which condition it is meant to challenge. This procedure supports comparison even when analysts disagree about the correct account of knowledge."
      ]]
    ],
    primaryReading: { citation: "Edmund L. Gettier, “Is Justified True Belief Knowledge?” Analysis 23 (1963), 121–123, Case II.",
      url: "https://doi.org/10.1093/analys/23.6.121" },
    readingAnalysis: "Read the initial statement of Gettier's two assumptions, then Case II. Separate the proposition Smith starts with, the logical consequences he generates and the independent facts that make one disjunction true. The paper argues against sufficiency. A reader should track that target before extracting any general lesson about deductive closure.",
    visuals: [{ section: 1, caption: "Two routes into Smith's true disjunction", columns: ["Route", "Role", "Status"],
      rows: [["Evidence about Jones", "Explains acceptance of the Ford claim and the inferred disjunction", "Misleading"],
        ["Brown's location", "Makes the second disjunct and hence the disjunction true", "Unknown to Smith"]],
      alternative: "The explanation of acceptance runs through Jones, while the truth of the conclusion comes from Brown." }],
    references: [["The Analysis of Knowledge — Stanford Encyclopedia of Philosophy",
      "https://plato.stanford.edu/entries/knowledge-analysis/"]]
  }, [
    item("adv-epistemology-01-transmit", 1, "intermediate", "Justification transmission",
      "Separate the role of a rule from the status of the premise it takes.",
      "In Gettier's Case II, why does Jones's lack of a Ford leave the inference to the disjunction valid?", 1, [
        ["The premise was justified, which makes it true in the model.", "Justification does not make a premise true."],
        ["Any valuation making the Ford premise true makes the disjunction true.", "Validity excludes a true-premise false-conclusion valuation even if the actual premise is false."],
        ["Brown's location was deduced independently.", "Smith has no evidence for Brown's location."],
        ["Disjunction introduction requires a true conclusion in every valuation.", "Its conclusion can be false where both disjuncts are false."]]),
    item("adv-epistemology-01-barn", 2, "advanced", "Environmental luck",
      "Keep the visual procedure fixed and slightly change the driver's route.",
      "Which feature of the barn case puts the belief under the most direct pressure from a safety condition?", 2, [
        ["The object seen in the actual case is a real barn.", "The truth of the actual belief is granted."],
        ["The driver learned the word 'barn' from a neighbor.", "The history of learning the word supplies no relevant nearby error by itself."],
        ["A small route change yields the same belief from a facade.", "A nearby false belief produced by the same method is exactly the stipulated safety threat."],
        ["The driver takes no second photograph.", "A photograph may use the same source and is not itself required by safety."]]),
    item("adv-epistemology-01-lemmas", 3, "advanced", "Scope of a repair",
      "Ask whether there is a false intermediate premise in the reasoning.",
      "Why does a no-false-lemmas condition address Smith more directly than the facade case?", 3, [
        ["Smith's belief is false while the driver's is true.", "Both target beliefs are true in the examples."],
        ["Any perceptual belief is false unless inferred.", "No general claim of that kind is assumed."],
        ["The driver's mistake is a formally invalid inference.", "A nearby possibility of visual error does not require any formal inference."],
        ["Smith's route uses a false premise; the driver's perceptual route need not.", "The condition detects the former mechanism and can miss environmental luck."]], true),
    item("adv-epistemology-01-index", 4, "advanced", "Evidence and truth connection",
      "Compare what explains trusting the index with what explains its accidental accuracy.",
      "What result would best support classifying the index case as accuracy by luck?", 0, [
        ["Correcting either source error while leaving the other fixed produces a wrong reference.", "Small independent variations reveal that correct output depends on cancellation."],
        ["The index and a genuine photograph independently agree.", "Independent corroboration strengthens the case for a truth connection."],
        ["The index maintained its accuracy across relevant changes to source records.", "That stability is evidence against the proposed fragility."],
        ["The researcher reports uncertainty despite reading a correct original.", "Subjective confidence is distinct from the mechanism producing truth."]], true)
  ]);

  revise("adv-language-01", {
    sections: [
      ["Where does the extra information come from?", [
        "At a committee meeting the chair asks whether the department approved all the proposals. The secretary says, ‘Some were approved.’ Under a standard existential reading, the sentence is true provided at least one proposal was approved. All could have passed. Yet the secretary can plainly communicate that at least one failed. Distinguish three questions: what the sentence conventionally encodes, what proposition this token expresses in its context, and what further message the speaker conveys by making that assertion.",
        "Context already matters at the second level when the speech contains expressions such as ‘today,’ ‘here’ or ‘the department.’ Fixing the relevant date is different from inferring that the secretary chose ‘some’ because ‘all’ would have overstated the outcome. Philosophy of language studies how these different sources interact and whether an apparently optional inference belongs in semantics, pragmatics, or both at different levels of explanation."
      ]],
      ["A Gricean reconstruction", [
        "Grice explains conversational implicature by treating an utterance as a contribution to a shared activity. The question matters. The speaker chose a weaker answer when a stronger relevant answer was available. If the hearer can reasonably presume that the speaker knows whether all passed, the choice of weaker wording supports the inference that the stronger claim is false. If the secretary knows only two results and has explicitly said so, the same utterance more naturally conveys that the secretary cannot yet assert ‘all.’ An assumption of epistemic access mediates the inference from lack of assertion to falsity.",
        "This is defeasible reasoning. The continuation ‘some were approved, and possibly all’ can preserve the literal commitment while cancelling the stronger inference. A continuation must be evaluated in a coherent setting, since real utterances can remain awkward even when logically consistent. Cancellability supplies evidence for a distinction between said and implied; it does not decide every case by itself."
      ]],
      ["Alternatives, embedding and prediction", [
        "Scalar theories focus on ordered alternatives such as ‘some’ and ‘all.’ A pragmatic treatment locates strengthening in reasoning over which stronger utterances were relevant and available. Some grammatical accounts instead introduce an exhaustification operator, roughly one that affirms the prejacent while excluding certain stronger alternatives. The debate concerns whether particular strengthened readings are generated in the grammar, inferred from context or derived through an interaction. An embedded occurrence, such as ‘Every reviewer approved some proposals,’ gives a test. The inference that no reviewer approved all distributes differently from a global inference denying that every reviewer approved all. A theory must predict which readings are possible and under what conditions.",
        "Presupposition calls for another test. ‘The chair stopped voting by proxy’ typically takes earlier proxy voting for granted. Its negative counterpart often preserves that background assumption. A conversational implication may disappear under negation or a new question. Projection across operators can separate phenomena, but presuppositions can be filtered and pragmatic inferences can occur inside embedders. Treat the tests as evidence patterns and examine multiple environments."
      ]],
      ["Context makes alternatives visible", [
        "Suppose a biographer reports that a philosopher was ‘free.’ In isolation, the term might suggest absence of confinement or political independence. The next page reveals a debate about agency under determinism. The added text supports an interpretation absent from the initial shortlist. Evidence can improve the ranking of interpretations while expanding the hypotheses under consideration. Counting readings before and after an update makes sense only relative to a specified hypothesis space and threshold of plausibility.",
        "This distinction transfers to legal interpretation. A statutory phrase may appear clear in isolation while parallel clauses expose an alternate way its terms could be combined. A lawyer may still favor the first reading on structural grounds. Contextual ranking and the authority to settle a legal dispute are distinct tasks. A historical interpreter similarly distinguishes the most plausible speaker intention from a later application that a text can sustain."
      ]],
      ["Synthesis", [
        "Begin by specifying the proposition under a literal interpretation, then identify relevant alternatives and speaker knowledge. Test whether the further inference survives cancellation, negation and embedding. A stable inference can remain pragmatic if the assumptions supporting it are stable. A good theory explains where competing interpretations come from and how evidence makes one preferable."
      ]]
    ],
    primaryReading: { citation: "H. P. Grice, “Logic and Conversation,” in Syntax and Semantics 3: Speech Acts (1975), 41–58. Read the initial examples and the discussion of quantity and conversational implicature.",
      url: "https://doi.org/10.1163/9789004368811_003" },
    readingAnalysis: "In Grice's example of what can be communicated by an unhelpfully narrow recommendation, identify the relevant expectation about information and the apparent departure from it. Compare that structure with a speaker who explicitly declares incomplete knowledge. The same surface brevity can support different speaker commitments.",
    visuals: [{ section: 1, caption: "Literal content and quantity inferences", columns: ["Context", "Literal commitment", "Plausible further inference"],
      rows: [["Full access to results; question asks whether all passed", "At least one passed", "The secretary takes ‘all passed’ to be false"],
        ["Partial results; question asks whether any passed", "At least one passed", "The secretary can already report a positive result"]],
      alternative: "The literal existential commitment stays fixed. The question and access to results change the pragmatic inference." }],
    references: [["Implicature — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/implicature/"]]
  }, [
    item("adv-language-01-access", 1, "advanced", "Epistemic access",
      "Compare evidence against the stronger claim with the ability to responsibly assert it.",
      "The secretary has seen only two approved files and says ‘Some passed.’ Which change most directly warrants a stronger Gricean inference that not all passed?", 2, [
        ["The files are printed on different paper.", "Paper stock does not indicate access to other results."],
        ["The chair merely needs confirmation that at least one passed.", "The stronger alternative is less relevant to that question."],
        ["The chair asks about all results and knows the secretary has checked the complete list.", "Relevance and known competence support interpreting the weaker assertion as rejection of the stronger one."],
        ["The secretary speaks from a different room.", "A location change gives no information about relevant alternatives or knowledge."]]),
    item("adv-language-01-embed", 2, "advanced", "Scope of strengthening",
      "Distinguish ‘no reviewer did’ from ‘at least one reviewer did not.’",
      "Which is the universal negative reading, stronger than merely saying that at least one reviewer did not approve all?", 0, [
        ["No reviewer approved all proposals.", "This entails that at least one reviewer did not approve all."],
        ["At least one reviewer did not approve all proposals.", "One dissenter is compatible with other reviewers approving all."],
        ["Every reviewer approved at least one proposal.", "This can hold even if every reviewer approved all."],
        ["Every reviewer approved at least one proposal, and some reviewer did not approve all.", "This adds an independent positive condition, and allows other reviewers to approve all."]], true),
    item("adv-language-01-ranking", 3, "intermediate", "Interpretive hypothesis space",
      "Treat discovering a possibility and preferring a possibility as distinct events.",
      "A newly discovered letter suggests that ‘free’ concerned compatibilist agency. The reading never occurred to the editor before and now has the strongest support. What happened?", 3, [
        ["The evidence could not have increased confidence because a reading was added.", "Comparative confidence and the inventory of hypotheses can change independently."],
        ["The editor inferred the author's intended meaning deductively.", "Stronger interpretive warrant usually remains defeasible."],
        ["The word now has an additional dictionary sense created by the letter.", "The letter yields evidence about the historical use."],
        ["The set of considered readings grew while the evidence picked out a stronger candidate.", "Discovery and ranking describe different aspects of the change."]], true)
  ]);

  revise("adv-law-01", {
    sections: [
      ["Three questions that come apart", [
        "A city council adopts an ordinance closing public parks at dusk. The rule was enacted through ordinary procedures. A resident challenges it on fairness grounds because the neighborhood has few indoor gathering places. Determine whether the rule is legally valid, how its terms apply to a community garden, and whether residents have moral reason to comply. An explanation of the source of validity can leave both the disputed application and the moral question open.",
        "Legal positivism is a family of views about the grounds of law. A prominent formulation holds that legal existence and content ultimately depend on social facts. Officials' practices, enactments and decisions are candidate grounds. This is not a ranking of how important justice or legality is. The philosophical dispute concerns what makes a norm law, including whether moral merits can be legal criteria and how they acquire that status."
      ]],
      ["Hart and the rule of recognition", [
        "H. L. A. Hart asks us to distinguish rules requiring or forbidding conduct from secondary rules governing how rules are identified, changed and applied. An ultimate rule of recognition supplies commonly accepted criteria officials use in identifying valid rules. It need not be a single written sentence. If a court treats constitutional enactment, legislative procedure and specified precedent as criteria, their legal role depends on a practice of using these criteria as standards, including criticizing official deviations.",
        "Hart distinguishes this internal point of view from prediction. A sociologist can predict a court's actions without accepting a criterion as a standard. Officials can accept and invoke a practice even when they disagree about a borderline judgment. The ultimate rule is described through the existence and character of the practice rather than validated by referring to yet another legal rule above it. This stops a regress of validation without requiring consensus about every difficult case."
      ]],
      ["Inclusive, exclusive and interpretive accounts", [
        "An inclusive positivist allows that socially accepted criteria could incorporate moral facts, for example if a constitutional rule makes a principle of equality part of a validity test. Its moral content then matters because the legal system's practices incorporate it. An exclusive positivist treats authoritative sources as identifying existing law and may construe a moral clause as directing officials to exercise judgment using standards beyond source-based law. A difficult issue is whether that description accurately captures a court's claim to be enforcing existing rights.",
        "Dworkin emphasizes principles and theoretical disagreement. If jurists disagree about what determines legal rights even when they agree about enactments and precedents, shared official practice may leave more unsettled than a theory of law can tolerate. An interpretive approach asks which interpretation best fits and justifies the institutional history. A positivist can accept disagreement about law and claim that some debates concern uncertain applications or the exercise of delegated discretion. The dispute is sharpened by finding a case where these accounts assign different legal status to the principle."
      ]],
      ["Enactment and moral obligation", [
        "For legal validity to settle moral obligation, a bridge would be needed: every legally valid rule creates a decisive moral obligation. Social contract, fair play and legitimate authority theories may support narrower bridges, but each needs independent defenses and scope conditions. An unjust or burdensome rule can remain useful evidence about institutional power even if a moral defense fails.",
        "A distinction within authority explains the stakes. A rule can supply a reason to avoid a penalty. Whether it supplies a moral reason to act because it comes from a legitimate authority is a further issue. The first reason may depend on enforcement risk. The second depends on a normative theory of authority. Normative ethics supplies arguments; descriptive knowledge of enforcement alone does not."
      ]],
      ["Synthesis", [
        "In a new case record the proposed legal source, the disputed interpretive premise and any moral bridge separately. A challenge to one premise need not undermine the others. This makes disagreements across positivist and interpretive traditions tractable even when the parties agree on the verdict in one concrete dispute."
      ]]
    ],
    primaryReading: { citation: "H. L. A. Hart, The Concept of Law, 3rd ed. (Oxford University Press, 2012), chs. V–VI.",
      url: "https://doi.org/10.1093/he/9780199644704.001.0001" },
    readingAnalysis: "Read chapter V on the union of primary and secondary rules and chapter VI on the foundations of a legal system. Trace Hart's movement from a simple community's uncertainty about its rules to secondary rules that provide criteria. Distinguish judicial compliance as observable behavior from officials treating the practice as a public standard.",
    visuals: [{ section: 2, caption: "A constitutional clause requiring equal treatment", columns: ["Account", "How morality can enter"],
      rows: [["Inclusive positivism", "A socially recognized validity criterion can incorporate moral standards"],
        ["Exclusive positivism", "A source-based directive may instruct officials to consult moral reasons"],
        ["Dworkinian interpretation", "Moral justification helps determine the best interpretation of institutional practice"]],
      alternative: "The approaches can use the same equality language yet disagree on how moral judgment figures in existing legal rights." }],
    references: [["Legal Positivism — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/legal-positivism/"]]
  }, [
    item("adv-law-01-internal", 1, "advanced", "Internal point of view",
      "Look for using a rule as a standard of criticism.",
      "Which fact is the strongest evidence that court officials take Hart's internal point of view toward an enactment criterion?", 1, [
        ["Observers use court calendars to predict case outcomes.", "This is external prediction."],
        ["Judges cite the criterion to justify validity and criticize colleagues who depart from it.", "Using the criterion normatively is evidence of internal acceptance."],
        ["The norm's full text is available online.", "Publication alone does not establish the role it plays in official practice."],
        ["The rule has independently attractive moral consequences.", "Moral attractiveness alone does not show acceptance of it as a legal standard."]]),
    item("adv-law-01-incorporate", 2, "advanced", "Contingent moral criteria",
      "Ask what explains how the moral criterion gets legal authority.",
      "On an inclusive positivist view, why can a practice of enforcing substantive equality make moral reasoning relevant to legal validity?", 3, [
        ["All moral duties are already legal duties.", "Inclusive positivism allows contingency across systems."],
        ["Equality verdicts can be mechanically read from physical facts alone.", "Incorporation does not imply moral reasoning is mechanical."],
        ["A disliked law necessarily ceases to be law.", "Disagreement or disapproval is not incorporation."],
        ["Socially recognized legal criteria can make satisfaction of a moral standard part of validity.", "The criterion's legal role can depend on its contingent incorporation."]], true),
    item("adv-law-01-bridge", 3, "advanced", "Validity versus justified authority",
      "How strong a premise would connect validity to an all-things-considered moral duty?",
      "What missing premise would complete a deduction from ‘the ordinance is legally valid’ to ‘residents have a decisive moral duty to comply’?", 0, [
        ["Residents have a decisive moral duty to comply with every legally valid ordinance in the relevant jurisdiction.", "Given the scope assumption, this bridge entails the conclusion. Its truth needs an argument."],
        ["Court decisions about ordinances are publicly available.", "Publication provides information without establishing decisive moral authority."],
        ["The council had procedural jurisdiction.", "This supports legal validity, leaving the moral step open."],
        ["Some valid ordinances create reasons to comply.", "A claim about some ordinances and some reasons is too weak to entail the conclusion."]], true)
  ]);

  revise("adv-research-01", {
    sections: [
      ["A question someone could answer differently", [
        "A proposed article begins with ‘What is legal authority?’ Several intellectual problems fit beneath that title. A more tractable question asks whether an authorization procedure confers content-independent reasons on participants in a voluntary institution. Someone can now defend a rival: authorization creates limited reasons only where the rule concerns a common good. A research question defines its dispute by indicating what would count as an opposing answer and where their reasons diverge.",
        "Question, thesis and burden do different work. The question locates disagreement. The thesis states a defended answer. The burden specifies what the argument must establish for that answer to stand. A negative thesis may require only a counterexample to a universally quantified claim. A positive account of authority needs independently defended conditions and coverage of counterexamples. A paper can be valuable with the more modest burden, provided the conclusion matches it."
      ]],
      ["Literature review as a map of disagreement", [
        "Begin with a reputable overview to find vocabulary and recurring interlocutors. Follow a central paper's bibliography backward and citations to it forward. Search under near synonyms, distinctive counterexamples and terms used by rival traditions. A single phrase can miss earlier work that made the same distinction in different terms. Journal metadata and search indexes tell you what to locate. Read the relevant passage in its original context before attributing a view.",
        "Distinguish evidence for historical, conceptual and empirical claims. An author's published chapter is strong evidence for what that chapter argues; it may be weak evidence that a psychological generalization is true. A systematic empirical review does not settle how to define authority, but can test a subsidiary premise about compliance. A responsible literature map tracks what each source contributes and whether disagreement concerns a thesis, a bridge premise or the quality of its supporting evidence."
      ]],
      ["Originality, counterexamples and revisions", [
        "Consider a paper arguing that perceived authority differs from justified authority, naming the contrast ‘recognitional authority asymmetry.’ A novelty claim based on the search term alone is fragile. Compare existing formulations using the same division of cases. If an earlier distinction coextends under ordinary applications, seek an inferential consequence, a new failure case or grounds for distinguishing the proposals. A new explanation of a familiar verdict can be a genuine contribution, even when the verdict and vocabulary already exist.",
        "When reconstructing another author's argument, preserve textual markers of scope. Suppose the author argues that a promise made knowingly and voluntarily creates a reason, other things equal. An alleged counterexample citing a coerced promise attacks an unrestricted thesis absent from the text. A case where a voluntary promise creates no pro tanto reason under the author's own assumptions would be a stronger objection. Criticism can fail through widening the quantifier, ignoring a defeasibility clause or replacing a reason with a decisive obligation."
      ]],
      ["Peer review and limits of evidence", [
        "Peer review supplies scrutiny by people positioned to assess the submission. The typical recommendation concerns publication at a venue given its aims, standards and opportunity for revision. Acceptance is fallible and does not transfer warrant to a claim on which the reviewer supplied no expertise. Rejection can turn on fit, scope or clarity even when a central inference survives. A published argument remains open to reconstruction and challenge.",
        "When comparing two interpretations, note evidence that would genuinely discriminate between them, such as an otherwise puzzling concession one reading predicts, or a later clarification that bears on a disputed technical term. Compatibility with a single sentence gives both readings little comparative support if both predict it. Counterexamples operate similarly. Hold relevant background facts fixed and vary the condition your theory presents as decisive."
      ]],
      ["Synthesis", [
        "A defensible article aligns question, thesis, burden, evidence and conclusion. Genuine originality can consist in a new argument, a significant objection, or a clearer synthesis that changes what follows. Being first to use an expression matters only when the expression tracks something intellectually new. Independent replication of a bibliographic search and independent evaluation of an argument answer distinct questions about a paper's quality."
      ]]
    ],
    primaryReading: { citation: "Edmund L. Gettier, “Is Justified True Belief Knowledge?” Analysis 23 (1963), 121–123, opening assumptions and Case II.",
      url: "https://doi.org/10.1093/analys/23.6.121" },
    readingAnalysis: "Use Case II as an example of a short paper with a precisely delimited burden. Identify the general analysis the case targets and track the argument's dependence on transmission of justification and justified false belief. Compare the ending with the much stronger claim that no analysis of knowledge can ever succeed.",
    visuals: [{ section: 2, caption: "Match claim type to scholarly burden", columns: ["Claim", "What could support it", "Common overreach"],
      rows: [["Historical attribution", "Text and contextual evidence", "Treating a rational improvement as the author's view"],
        ["Universal sufficiency", "Bridge argument and range of cases", "Inferring sufficiency from one positive instance"],
        ["Originality", "Comparison with relevant prior arguments", "Treating a newly coined phrase as a new result"]],
      alternative: "Historical, conceptual and originality claims answer to different kinds of evidence." }],
    references: [["Analysis — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/analysis/"],
      ["The Analysis of Knowledge — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/knowledge-analysis/"]]
  }, [
    item("adv-research-01-evidence", 1, "advanced", "Kinds of scholarly warrant",
      "Identify which part of the argument concerns how people actually respond.",
      "A philosopher assumes that blind grading reduces credibility assessments influenced by social identity. Which source would most directly test this empirical premise?", 2, [
        ["A dictionary's entry for ‘credibility.’", "Terminology alone supplies no evidence of the effect."],
        ["An earlier article stipulating anonymous grading as a morally relevant practice.", "A stipulation supplies a normative premise, not causal evidence."],
        ["A well-designed comparison measuring credibility ratings under identified and anonymized grading.", "The design bears on the alleged effect, subject to measurement and external validity."],
        ["A journal editorial explaining its blind refereeing process.", "The description establishes a practice without measuring the effect."]]),
    item("adv-research-01-burden", 2, "advanced", "Scope and defeasibility",
      "Check whether the author explicitly restricted the conditions or strength of the reason.",
      "Which case targets the author's claim that a knowing, voluntary promise creates a pro tanto reason to perform?", 0, [
        ["A knowing, voluntary promise that supplies no reason whatsoever to perform, under the author's other assumptions.", "This grants the antecedent and denies the stipulated strength of the consequent."],
        ["A coerced promise someone has no reason to keep.", "Coercion violates the stated antecedent."],
        ["A voluntary promise whose reason is outweighed by an emergency.", "A pro tanto reason can be outweighed."],
        ["A forecast by someone who made no commitment.", "The case lacks a promise." ]], true),
    item("adv-research-01-discriminate", 3, "advanced", "Interpretive evidence",
      "Favor evidence expected on one interpretation and genuinely puzzling on the other.",
      "Which discovery would best discriminate between two readings that both fit an author's main thesis?", 1, [
        ["A second copy of the already-known edition.", "A duplicate contributes little differential evidence."],
        ["A nearby explicit concession predicted by one reading and difficult to reconcile with the other.", "The concession bears on a point of disagreement."],
        ["A survey showing that today's students prefer the first reading.", "Contemporary preference is comparatively weak evidence of historical intent."],
        ["A biography listing the date the paper was delivered.", "Chronology matters only if it bears on the disputed reading."]], true)
  ]);

  revise("adv-ancient-01", {
    sections: [
      ["The demand to praise justice itself", [
        "In Republic II, Glaucon distinguishes goods chosen for themselves, for their consequences, and for both. Socrates places justice in the most valued class, good both in itself and in its results. Glaucon presses him to defend the first component. The Ring of Gyges imagines impunity, removing reputational and punitive incentives for just behavior. A further comparison holds reputation and actual justice apart: an unjust person enjoys the public standing of justice, and a just person appears unjust.",
        "The challenge is dialectical. Glaucon restates a view he wants Socrates to defeat, so his presentation does not establish Plato's commitment to a contract theory of justice. It distinguishes a genealogy, explaining how a practice arose, from a justification of that practice and an account of why participating benefits a person under the stipulated conditions. Even a plausible history of mutual restraint leaves the question of justice's intrinsic value open."
      ]],
      ["Three sources of psychic conflict", [
        "Republic IV moves from civic specialization to the organization of the person. The argument from opposition starts with a principle: the same thing cannot simultaneously do or undergo opposites in the same respect and in relation to the same thing. Thirst directs the person toward drinking. The same person may hold back on grounds of calculation. If the descriptions specify genuine simultaneous opposition rather than a change of mind at successive times, there must be a relevant distinction in the sources of the conflicting attitudes.",
        "The argument initially distinguishes appetite and rational calculation. The Leontius episode introduces spirit, a source of anger and indignation that may turn against an appetite. For spirit to be genuinely distinct from reason, Socrates needs evidence that spirited reactions can occur without developed rational judgment. The transition from two distinguishable sources to a tripartite account requires this additional step. A modern reconstruction may treat ‘parts’ as differentiated motivational capacities, while competing interpretations give stronger psychological status to the divisions."
      ]],
      ["Why psychic order would matter", [
        "Civic justice in the model involves each class doing its own work under the relevant order. Psychic justice analogously involves reason governing, spirit supporting it and appetite occupying its proper role. The argument aims to explain why an apparently profitable injustice can harm the agent as a person. An unjust choice can express motivational disorder when desire governs against a reasoned judgment about what is good. Socrates compares the state of the soul to health, a benefit that persists even when spectators misunderstand it.",
        "A pressure point is the passage from internal organization to ordinary other-directed justice. A disciplined tyrant may seem to deliberate coherently and restrain appetites in pursuit of exploitative ends. A Platonic reply can insist that rational governance requires understanding the actual good, so clever instrumental planning alone falls short. That reply makes the theory more substantive and increases its burden: show that genuine rational rule requires the forms of justice Socrates attributes to it."
      ]],
      ["Synthesis and comparative transfer", [
        "The Gyges experiment varies incentives, the opposition argument analyzes conflict, and the health analogy evaluates the resulting psychic order. Keep the explanatory roles separate. A modern contractualist may accept that institutions answer to reasons people could give each other while rejecting Plato's claim that political structure illuminates the tripartite soul. The comparison clarifies what is distinctive about a virtue-centered defense of justice."
      ]]
    ],
    primaryReading: { citation: "Plato, Republic II, 357a–367e and IV, 435b–444a. Benjamin Jowett translation available by book.",
      url: "https://www.gutenberg.org/ebooks/1497" },
    readingAnalysis: "In Book II, distinguish the ring story from the comparison between reputations. In Book IV, track how the passage from city to soul introduces an analogy that must be defended by independent psychological evidence. Use Stephanus ranges when citing across editions.",
    visuals: [{ section: 1, caption: "The opposition argument", columns: ["Step", "Role"],
      rows: [["A thirsty person wants to drink", "One motivational direction"],
        ["The same person simultaneously refrains on grounds of reasoning", "An opposing direction, if time and respect are held fixed"],
        ["A relevant distinction in motivational sources", "The first division. An additional argument is needed for spirit."]],
      alternative: "The case distinguishes appetite and calculation. It does not by itself yield a tripartite theory." }],
    references: [["Plato's Ethics and Politics in The Republic — Stanford Encyclopedia of Philosophy",
      "https://plato.stanford.edu/entries/plato-ethics-politics/"]]
  }, [
    item("adv-ancient-01-same", 1, "advanced", "Qualifications on opposition",
      "Check whether the allegedly opposed attitudes occur at the same time and in the same respect.",
      "Which case most directly fails to support partition by the stated opposition principle?", 1, [
        ["A thirsty person simultaneously wants water and judges that drinking this water is unsafe.", "Under the stipulated motivational interpretation, the concurrent conflict can be used in the argument."],
        ["The person wants water at noon and has no desire for it after drinking at one.", "A change over time does not satisfy the simultaneous opposition condition."],
        ["A person simultaneously feels an urge to look and angrily resents that very urge.", "The Leontius pattern is evidence for a distinction involving spirit, subject to interpretation."],
        ["Someone simultaneously seeks a drink and restrains the same movement because of a considered judgment.", "The stipulated concurrent conflict is exactly the explanatory target."]]),
    item("adv-ancient-01-tyrant", 2, "advanced", "Psychic order and other-directed conduct",
      "Distinguish internally effective planning from just action toward others.",
      "What must a reply to the disciplined tyrant objection show?", 2, [
        ["Tyrants never make long-term plans.", "Planning is granted in the case."],
        ["A city contains only one psychological part.", "The analogy does not identify the city with one part."],
        ["Genuine rule by reason demands more than efficient pursuit of exploitative aims.", "This blocks the objection by challenging the alleged instance of the relevant order."],
        ["Any ambitious aim is intrinsically just.", "That would deepen the gap between ordinary justice and the proposed analysis."]], true),
    item("adv-ancient-01-appearance", 0, "intermediate", "Intrinsic and reputational goods",
      "Notice what happens to actual justice and its public appearance independently.",
      "What variable does the contrast between the just person who appears unjust and the unjust person who appears just help control?", 0, [
        ["The benefits or harms attributable to reputation.", "Reversing appearances prevents merely reputational benefits from doing the justificatory work."],
        ["Whether either person exists in a city.", "Residence in a city is not the critical manipulation."],
        ["Whether people ever use instrumental reasoning.", "Both comparisons leave instrumental reasoning possible."],
        ["Whether the values of all agents are equal.", "The experiment is not a comparison of equal preferences."]])
  ]);

  revise("intro-04", {
    sections: [
      ["What is supposed to follow?", [
        "At a budget hearing an archivist says that damp rooms damage old paper, that the basement is damp, and that the city should move its records. The first two sentences explain a risk. The proposal concerns action. An argument is a set of claims in which at least one is offered as a reason for another. The conclusion can be a claim about what to do, what happened or what is possible. Grammatical markers help find it, but the question under dispute does more work than sentence position."
      ]],
      ["Reconstruct the support structure", [
        "Put the archivist's reasoning into two stages. The general claim about moisture and the particular claim about the basement jointly support an intermediate conclusion: the records are exposed to a risk of damage. A practical bridge says that if records face preventable damage and relocation is the best available mitigation, the city should relocate them. The archivist still owes evidence that relocation is feasible and better than remediation. Making the missing commitment explicit lets a critic target it without denying that dampness damages records."
      ]],
      ["Validity and soundness", [
        "A deductive argument is valid if every possibility allowed by its interpretation that makes its premises true also makes the conclusion true. Soundness adds actual truth of the premises. An unsound argument can have a true conclusion. For example, ‘All coastal towns have a lighthouse; this town is coastal; so it has a lighthouse’ can be valid with a false first premise, even if the particular town happens to have a lighthouse. An invalid argument can also reach a true conclusion for reasons independent of the premises."
      ]],
      ["Other kinds of support", [
        "An inductive inference projects beyond observed cases. A dozen careful measurements of humidity support a prediction about conditions next week when sampling and stability assumptions are reasonable. An abductive inference favors an explanation: a burst pipe may explain concentrated dampness around one wall better than general outdoor humidity. Both leave room for true premises and a false conclusion. Evaluate whether the sample represents the target or the explanation outperforms serious alternatives."
      ]],
      ["Linked and independent reasons", [
        "Two premises are linked if their intended support depends on combining them. A rule about wet storage and a claim that the basement is wet work together. Separate reasons converge if each can support the conclusion independently: an unrelated safety inspection might supply its own reason to relocate. A challenge to one convergent branch leaves the other available. A challenge to one linked premise can defeat the entire branch."
      ]],
      ["Synthesis", [
        "State the conclusion at its actual strength, expose the bridge and identify the intended type of support. Distinguish objections to truth, to the inferential step and to missing evidence. This separation prepares the formal treatment of validity in Volume II and the interpretation of legal reasoning in Volume V."
      ]]
    ],
    visuals: [{ section: 4, caption: "Map of reasons for relocation", columns: ["Branch", "Premises", "Role"],
      rows: [["Conservation", "Humidity threatens paper + basement is humid + moving is the best mitigation", "Linked support within the branch"],
        ["Building safety", "An independent inspection recommends vacating the building", "Convergent support for moving"]],
      alternative: "The humidity premises work together. The safety inspection supplies a separate reason." }],
    references: [olp, ["Informal Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-informal/"]]
  }, [
    item("intro-04-bridge", 1, "intermediate", "Normative bridge",
      "Look for the step from risk and available alternatives to what the city ought to do.",
      "Which addition most directly supports the conclusion that the city should move exposed records, given that moving is the best available mitigation?", 2, [
        ["Dampness has physical causes.", "That claim does not address the decision."],
        ["Some records have been moved before.", "Past movement alone supplies no prioritizing reason."],
        ["The city should use the best available mitigation of preventable damage to public records.", "This gives the factual comparison a normative role."],
        ["The city archives paper and electronic media.", "The media inventory alone leaves the policy open."]]),
    item("intro-04-branches", 4, "intermediate", "Convergent support",
      "Ask which branch still supplies a reason if the first is removed.",
      "The archivist learns that the basement humidity reading was faulty. What follows about the independent safety inspection?", 3, [
        ["Its premises are automatically false.", "A fault in one source does not imply a fault in another."],
        ["It deductively proves the humidity reading was right.", "The inspection gives an independent reason to move."],
        ["It now depends on the humidity reading.", "Defeating a competing branch does not change the dependencies of this one."],
        ["It may still support relocation on its own grounds.", "Independent support survives the specified criticism of another branch."]], true)
  ]);

  revise("adv-ai-01", {
    sections: [
      ["Performance as evidence", [
        "A model answers a historian's factual questions fluently. Later it cites an invented source with the same confidence. These observations raise separable problems. What functional capacities would warrant an attribution of understanding? What evidence does this output supply for a historical claim? Whether the tool merits an intentional description and whether a user is justified in believing a particular answer can have different verdicts. Even an expert who understands a domain can misstate a fact."
      ]],
      ["The Chinese Room and its target", [
        "Searle imagines a person who cannot understand Chinese but can manipulate characters by rules and supply appropriate Chinese responses. Suppose the external performance matches that of someone who understands. The intended contrast presses on the sufficiency of program execution for understanding. The operator's ignorance is stipulated. The disputed premise is whether implementing the program leaves every relevant candidate for understanding in the same position.",
        "The systems reply grants that the operator does not understand, then locates any understanding in the organized whole. That move rejects an inference from component to system. Searle's internalization response asks us to imagine a person who has memorized the whole procedure and still lacks understanding. A defender must say which organization or functional role could ground understanding and why the first-person stipulation leaves it open. The disagreement concerns where to look for the relevant property."
      ]],
      ["Embodiment and grounding", [
        "A robot reply gives the system perceptual and practical connections with its surroundings. A term might be connected reliably with an object kind through tracking, prediction and correction. A critic replies that adding sensors and motors can leave the same issue alive if each input is still handled as an uninterpreted token. An account of grounding owes a bridge from causal covariation to content, including ways to distinguish a system representing a tree from a system merely reacting to a correlated pattern.",
        "Behavioral evidence is graded. Generalizing a distinction to novel, adversarially chosen examples can support a competence attribution beyond memorized surface associations. It does not by itself settle phenomenal consciousness or whether that competence presupposes genuine intentionality. Those are different target concepts and require independent arguments. Compare the knowledge argument in philosophy of mind and the role of context in philosophy of language."
      ]],
      ["Reliability and responsibility", [
        "When using an answer as evidence, ask what procedure produced it and whether its provenance can be independently corroborated. A generated citation and a second system's paraphrase of that citation may have a common source, making apparent agreement weak confirmation. A reliable archival record checked against the relevant page supplies a different kind of warrant. Reliability should be assessed over a defined task and distribution. Performance on common factual questions does not directly predict accuracy on unfamiliar bibliographical details.",
        "Attribution of responsibility also branches. A user can be responsible for presenting an unverified assertion as fact. A designer may be responsible for representations about expected performance. Whether the system itself is morally responsible requires a theory of agency. Separate the claim being evaluated, the agent to whom responsibility is attributed and the role that agent occupies."
      ]],
      ["Synthesis", [
        "The room argument challenges a sufficiency thesis about programs. Replies explore whether organization or worldly interaction changes the target. Source verification is an epistemic constraint on reliance even if a theory ultimately grants some systems understanding. Treat these questions in their own terms before drawing practical conclusions."
      ]]
    ],
    primaryReading: { citation: "John R. Searle, “Minds, Brains, and Programs,” Behavioral and Brain Sciences 3 (1980), 417–424, Chinese Room case and systems and robot replies.",
      url: "https://doi.org/10.1017/S0140525X00005756" },
    readingAnalysis: "Separate the operator's lack of understanding from the argument about the implemented program. Locate the point in the systems reply where a different subject is said to understand. Then compare a challenge to the sufficiency claim with evidence bearing on the reliability of an actual information source.",
    visuals: [{ section: 1, caption: "The Chinese Room dispute", columns: ["Claim", "Status"],
      rows: [["The person follows formal directions without understanding Chinese", "Stipulated in the case"],
        ["The whole system lacks understanding", "Disputed by the systems reply"],
        ["Execution of a program alone is insufficient", "The conclusion the example is meant to support"]],
      alternative: "The dispute runs through the inference from the operator's case to an assessment of the implemented system." }],
    references: [["The Chinese Room Argument — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/chinese-room/"]]
  }, [
    item("adv-ai-01-part", 1, "advanced", "Component and system",
      "Check whether the reply grants what was stipulated about the operator.",
      "What does the systems reply most directly contest?", 1, [
        ["The operator performs any rule following.", "Rule following is part of the setup."],
        ["A lack of understanding in the operator settles whether the organized system understands.", "The reply attributes possible understanding at the system level."],
        ["External observers can evaluate answers.", "Both sides can grant that answers are observable."],
        ["The operator initially lacks knowledge of Chinese.", "The reply grants that stipulation."]]),
    item("adv-ai-01-source", 3, "advanced", "Independent corroboration",
      "Evidence is stronger when the same mistake would not easily propagate to both sources.",
      "Which evidence most directly corroborates the historian's generated citation?", 0, [
        ["An independently located scan of the claimed edition showing the passage on the cited page.", "Verifying the edition and page checks the assertion against the documented source."],
        ["The system repeats the citation on request.", "Repetition may reuse the same mistaken process."],
        ["A second site paraphrases the generated answer.", "This can carry forward the same original error."],
        ["The answer contains other citations that appear plausible.", "General fluency is weaker evidence than checking the particular claim."]], true)
  ]);

  revise("adv-logic-01", {
    sections: [
      ["Separating inference from truth", [
        "An observatory stipulates that if a sensor is offline, an alert appears. An alert appears. Can an operator infer that the sensor is offline? Another process could produce an alert while the sensor remains online. The reasoning illustrates affirming the consequent: P → Q, Q, therefore P. The premise confirms one sufficient condition for an alert. It leaves other sufficient conditions open.",
        "A valuation assigns T or F to each atomic sentence. A truth function gives a compound's value from the values of its immediate constituents. Under the material conditional, P → Q is false exactly when P is true and Q false. That convention captures an important form of constraint, the absence of a counterinstance with antecedent true and consequent false. It leaves aside causal, explanatory and relevance relationships that ordinary ‘if’ can convey. The operator's English claim may be stronger than its schematic translation."
      ]],
      ["Truth tables and model sets", [
        "A complete table over n distinct atoms has 2ⁿ rows. Build it by assigning atoms first, then evaluate compounds from the shortest subformulas outward. To test entailment Γ ⊨ A, look only at the rows where every member of Γ is true. If any such row makes A false, it is a countervaluation. If none does, Γ entails A. The relevance of an excluded row is simple: it cannot give a situation where all the premises hold and the conclusion fails.",
        "In the alert case, neither the row with P true and Q false nor the row with both false is a countervaluation. The former makes a conditional premise false; the latter makes the second premise Q false. The row P false, Q true preserves both premises and falsifies P. To test P → Q, ¬Q ⊨ ¬P, every row in which ¬Q is true has Q false. Keeping P → Q true then forces P false. This is modus tollens."
      ]],
      ["Equivalence and inconsistency", [
        "A and B are equivalent if they have the same truth value under every valuation. This is stronger than agreeing on the actual row. To derive P → Q ≡ ¬P ∨ Q, check when each is false. A disjunction is false if both disjuncts are false, which requires ¬P false and Q false. That is exactly the conditional's false row, P true and Q false. Classical contraposition follows because ¬Q → ¬P fails under that same valuation.",
        "A tautology is true on every row, a contradiction false on every row and a contingency true on some but false on others. A set of premises can be jointly inconsistent without containing any formula that is a contradiction on its own. From P → Q, P, ¬Q there is no satisfying row. The classical definition then makes every conclusion follow vacuously. The last logic chapter revisits this feature using a consequence relation where contradictory information can be represented without entailing everything."
      ]],
      ["What a truth table cannot establish", [
        "Suppose the alert premise represents a specific system that is guaranteed to post alerts only for sensor failures. That additional guarantee is Q → P and changes the result. Without it, a formal refutation tells us that a proposed conclusion is not entailed by the displayed premises. In practice, a conclusion may still be probable. If only one rare alternative could trigger the alarm, Q may substantially increase the probability of P. Deductive and evidential strength are distinct.",
        "A calculus is sound for a semantics if Γ ⊢ A implies Γ ⊨ A, and complete for it if Γ ⊨ A implies Γ ⊢ A. The symbols refer to distinct relations: existence of a derivation versus absence of a countermodel. These are metatheoretic statements about all relevant arguments in a calculus. Showing that one argument has a sound derivation differs from proving that a system's rules always preserve consequence."
      ]],
      ["Summary", [
        "Translate the intended inference, isolate the premise-preserving rows, and inspect the proposed conclusion on them. Use equivalence when substituting a truth-functional formula and a countervaluation when refuting a consequence claim. In the next chapter, compare this method with a derivation that makes intermediate reasoning explicit."
      ]]
    ],
    visuals: [{ section: 1, caption: "Truth table for P → Q, Q ⊨ P",
      columns: ["P", "Q", "P → Q", "Result for the inference"],
      rows: [["T", "T", "T", "Premises and conclusion true"], ["T", "F", "F", "Premises fail"],
        ["F", "T", "T", "Both premises true; conclusion false"], ["F", "F", "T", "Q is false"]],
      alternative: "Only the third row preserves both premises while refuting the conclusion." }],
    references: [olp, ["Classical Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-classical/"]]
  }, [
    item("adv-logic-01-converse", 2, "advanced", "Conditional equivalence",
      "Compare the unique conditions on which each conditional is false.",
      "Which formula is classically equivalent to P → Q?", 2, [
        ["Q → P", "This is the converse. When P is false and Q true, it is false while the original is true."],
        ["P ∨ ¬Q", "This is equivalent to Q → P."],
        ["¬Q → ¬P", "The contrapositive fails only when P is true and Q is false."],
        ["¬P → ¬Q", "This is the inverse, which is classically equivalent to the converse."]]),
    item("adv-logic-01-joint", 2, "advanced", "Joint unsatisfiability",
      "A set can need incompatible values even when each premise is individually satisfiable.",
      "Why does P ∨ Q, ¬P, ¬Q ⊨ R hold classically?", 0, [
        ["No row satisfies all three premises.", "If P and Q are both false their disjunction is false. No row can be a countervaluation."],
        ["R appears in the premises under a different letter.", "R is arbitrary and absent from the premises."],
        ["Each premise is contradictory in isolation.", "Each premise has some satisfying valuations."],
        ["The only row satisfying the premises makes R true.", "There is no row satisfying the premises."]], true),
    item("adv-logic-01-semantic", 3, "advanced", "Soundness and completeness",
      "Read ⊢ as derivable and ⊨ as semantically entailed.",
      "For a fixed calculus and semantics, what implication expresses completeness?", 1, [
        ["If Γ ⊢ A then Γ ⊨ A.", "This is soundness."],
        ["If Γ ⊨ A then Γ ⊢ A.", "Every semantic consequence is captured by a derivation."],
        ["If A is true under any one valuation, then ⊢ A.", "Truth on one valuation falls short of validity."],
        ["If Γ has a countermodel to A, then Γ ⊢ A.", "Soundness instead rules out that derivation." ]], true)
  ]);

  revise("adv-logic-03", {
    sections: [
      ["Why first-order syntax matters", [
        "A town office says that every address has an inspector assigned, and a tenant hears that one inspector handles every address. The statements differ in whether the witness may depend on which address we choose. Propositional letters could encode either sentence as a whole, but they hide the internal dependency. First-order logic represents individuals, predicates and quantifier scope so the inference can be tested.",
        "A structure supplies a nonempty domain D. An individual constant denotes one member of D, a unary predicate is assigned a subset of D, and a binary predicate a set of ordered pairs from D. An assignment supplies values for free variables. ∀x A holds if A holds for each choice of an x-value with the other assignments fixed. ∃x A needs at least one such value. A closed sentence has no free variables, but its truth still depends on the structure."
      ]],
      ["Scope and witnesses", [
        "Let Rxy mean that x reports to y. ∀x∃y Rxy says that for each x at least one y can be found. ∃y∀x Rxy requires a single y meeting every requirement. In a two-member domain with R = {(a,a), (b,b)}, a can use a as witness and b can use b as witness. Neither works for both, so the first sentence is true and the second false. Conversely, any single common witness can be used for every x, so the second entails the first.",
        "Distinguish a genuine quantifier alternation from a swapping of same-kind quantifiers. The order of all universal quantifiers in ∀x∀y Rxy can be swapped without changing the set of assignments that must satisfy Rxy. This does not license moving an existential past a universal. Restricting the scope compounds the issue: ‘Every researcher cites a journal’ is traditionally rendered ∀x(Researcher(x) → ∃y(Journal(y) ∧ Cites(x,y))). ∃y(Journal(y) ∧ ∀x(Researcher(x) → Cites(x,y))) still requires a journal even in a structure with no researchers."
      ]],
      ["Quantifier negation and identity", [
        "Under classical semantics, ¬∀x Fx is equivalent to ∃x ¬Fx. If a universal fails, at least one domain member fails the predicate. ¬∃x Fx is instead equivalent to ∀x ¬Fx. In a nonempty mixed domain, ‘not everyone attended’ can be true while ‘everyone failed to attend’ is false. Moving a negation inward changes the quantifier and retains the negation in its scope.",
        "Identity is interpreted as actual sameness of domain members. Different names need not name different individuals. To say exactly one object is F, use ∃x(Fx ∧ ∀y(Fy → y = x)). The first conjunct gives existence. The embedded universal says any candidate with the property is identical to that witness. This formula can be true in a large domain. It constrains the extension of F, not the size of the domain."
      ]],
      ["Generalization and freshness", [
        "From ∀x(Fx → Gx) and ∀x Fx, derive ∀x Gx. Introduce an arbitrary name a that is absent from open premises and assumptions. Instantiate the two universals to obtain Fa → Ga and Fa. Apply →E to derive Ga. Because nothing specific about a was assumed, generalize to ∀x Gx by ∀I. In contrast, if Ga was itself an open premise, a could denote an exceptional object. Freshness prevents moving from a claim about a particular to a universal claim without warrant.",
        "Existential elimination uses a different subproof. From ∃x Fx and ∀x(Fx → Hx), temporarily suppose Fa for a fresh a, instantiate the universal to Fa → Ha, derive Ha, then infer ∃x Hx by ∃I. The conclusion ∃x Hx contains no a, so it can be exported from the witness subproof using ∃E. The existential premise warrants the existence of a witness, not that it names an independently identified person or persists in conclusions outside the scope."
      ]],
      ["Summary", [
        "Translate the dependence between quantifier choices faithfully. Test claims using explicit domains and predicate extensions. In proofs distinguish arbitrary objects and temporary witnesses from objects named in standing premises. The same care about scope recurs in modal reasoning, especially when claims about an object's identity interact with necessity."
      ]]
    ],
    visuals: [{ section: 3, caption: "Proof of ∃x Hx from ∃x Fx and ∀x(Fx → Hx)",
      columns: ["Line", "Formula", "Justification"], rows: [
        ["1", "∃x Fx", "Premise"], ["2", "∀x(Fx → Hx)", "Premise"],
        ["3", "Fa", "Assume for ∃E with fresh a"], ["4", "Fa → Ha", "Inside: ∀E 2"],
        ["5", "Ha", "Inside: →E 3, 4"], ["6", "∃x Hx", "Inside: ∃I 5"],
        ["7", "∃x Hx", "Outside: ∃E 1, 3–6"]],
      alternative: "The fresh name disappears at line 6. Line 7 releases the dependency on the arbitrary witness assumption." }],
    references: [olp, ["Classical Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-classical/"]]
  }, [
    item("adv-logic-03-fresh", 3, "advanced", "Existential elimination",
      "The conclusion must be independent of which particular witness realizes the existential claim.",
      "Why may Ha at line 5 not replace the exported ∃x Hx in line 7?", 1, [
        ["Ha is not well formed.", "H is a predicate and a names an object, so the formula is well formed."],
        ["The fresh witness name would occur in the conclusion of ∃E.", "The premise gives existence without identifying a particular object named a in the conclusion."],
        ["The witness must never occur anywhere in its subproof.", "The temporary instantiation is precisely the witness assumption."],
        ["The universal premise was introduced inside the witness subproof.", "Line 2 is an original premise."]]),
    item("adv-logic-03-exact", 2, "advanced", "Existence and uniqueness",
      "Check a zero-F model and a model with two distinct Fs.",
      "Which formula holds exactly when one and only one object is F?", 3, [
        ["∀x∀y((Fx ∧ Fy) → x = y)", "This states at most one and allows there to be none."],
        ["∃x Fx", "This gives existence without uniqueness."],
        ["∃x∀y(Fy → y = x)", "In a nonempty domain with no Fs, any object satisfies the universal."],
        ["∃x(Fx ∧ ∀y(Fy → y = x))", "The witness satisfies F, and every F must be identical to it."]], true),
    item("adv-logic-03-empty-class", 1, "advanced", "Restricted quantifiers",
      "A domain may be nonempty while both of its relevant predicate extensions are empty.",
      "Every researcher cites a journal, rendered with a restricted universal as in the chapter. What makes it true while the common-journal translation is false?", 0, [
        ["One object, with neither researchers nor journals.", "Every conditional antecedent fails, but there is no journal witness."],
        ["One researcher and one journal, with the researcher citing it.", "The journal would be a common witness."],
        ["One researcher and no journals.", "The researcher makes the universal false."],
        ["No researchers and one journal.", "The journal witnesses the common-journal reading vacuously."]], true)
  ]);

  revise("adv-logic-04", {
    sections: [
      ["Evaluation shifts across worlds", [
        "A proposition can be true at the actual world without being necessary. A classical valuation alone says nothing about which alternatives are relevant. A Kripke model gives a set W of worlds, a binary accessibility relation R on W and a valuation assigning to each atom the worlds where it holds. Evaluate □A at w by checking A at every v with wRv. Evaluate ◇A by finding at least one such v. For an outer operator the point of evaluation shifts to each relevant alternative before the inner formula is evaluated.",
        "These clauses are compatible with different philosophical readings of the access relation. Metaphysically possible worlds under one interpretation of □ may form a larger set than outcomes compatible with available evidence. Deontic ideals can exclude the actual world. Formal work should state the frame constraints before an inference is used to support a claim about an actual modality."
      ]],
      ["Reflexivity and vacuity", [
        "Let w access only v, and let P hold at v but fail at w. Then □P holds at w despite the failure of P there. This is a countermodel to the T schema □A → A on arbitrary frames. Reflexivity removes precisely this failure: when wRw, a claim true at every accessible world must be true at w. Conversely, at a nonreflexive point assign P to be true at all accessible worlds and false at that point, which defeats T there.",
        "If a world has no successors, every universally quantified condition over them holds vacuously. Hence both □P and □¬P hold at a successorless point, and neither ◇P nor ◇¬P does. Seriality requires at least one successor at each point. It validates □A → ◇A because if A holds at every successor and a successor exists, it holds at some. This result is a consequence of the chosen semantics and a model constraint."
      ]],
      ["Nested operators and transitivity", [
        "Axiom 4 is □A → □□A. If R is transitive and w satisfies □A, take any successor v of w. Every successor u of v is also a successor of w, so A holds at u. Since v was arbitrary, □A holds at each successor of w. To find a failure, take wRv and vRu without wRu. Let P hold at every successor of w but fail at u. Then □P holds at w and fails at v, so □□P fails at w.",
        "The modal argument gives a comparison with quantifier scope. Box distributes over conjunction because both constituent requirements must hold at every relevant world. From ◇P and ◇Q one cannot infer ◇(P ∧ Q). Two successors can supply different witnesses, with P only at the first and Q only at the second. The pair of possible claims does not establish their joint possibility."
      ]],
      ["Summary", [
        "State the point of evaluation, list its successors and evaluate nested formulas by moving through the relation. A frame property is about edges; a valuation is about atomic truth. To refute a proposed frame-valid formula, combine a suitable graph with a valuation that exploits the missing property."
      ]]
    ],
    visuals: [{ section: 2, caption: "A three-world chain refuting axiom 4", columns: ["World", "Successors", "P"],
      rows: [["w", "v only", "False"], ["v", "u only", "True"], ["u", "None", "False"]],
      alternative: "w → v → u with no w → u edge. P at v makes □P true at w. Its failure at u makes □P false at v and □□P false at w." }],
    primaryReading: { citation: "Saul A. Kripke, “Semantical Considerations on Modal Logic,” Acta Philosophica Fennica 16 (1963), 83–94. Read the setup of model structures and truth at a point." },
    readingAnalysis: "Locate the relational component of a model structure and distinguish frame restrictions from truth assignments. Follow a nested formula through two steps, first fixing the evaluation point and then changing it as the semantics directs.",
    references: [olp, ["Modal Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-modal/"]]
  }, [
    item("adv-logic-04-vacuity", 1, "advanced", "Successorless worlds",
      "Universal and existential statements about an empty set behave differently.",
      "What holds at a world with no accessible worlds in the stipulated semantics?", 3, [
        ["◇P and ◇¬P", "Neither existential claim has a successor witness."],
        ["□P and ◇P", "□P is vacuous, but ◇P requires a witness."],
        ["Exactly one of □P and □¬P", "The actual value of P does not constrain boxes at an isolated point."],
        ["□P and □¬P", "Both universally quantified conditions are vacuously met."]]),
    item("adv-logic-04-chain", 2, "advanced", "Nesting and transitivity",
      "For □□P, check □P at v instead of checking P there again.",
      "Why does □□P fail at w in the chain shown?", 0, [
        ["Its successor v has a successor u where P is false.", "□P fails at v, so the outer □ at w fails."],
        ["P fails at w itself.", "The evaluation at w depends on its successors, not on its own atomic value."],
        ["P holds at v and therefore □P fails at v.", "P's local truth at v does not directly determine a box evaluated there."],
        ["u has no successors, so □P fails at u.", "At u, □P is vacuously true. The relevant inner box is evaluated at v."]], true),
    item("adv-logic-04-witnesses", 2, "advanced", "Joint possibility",
      "Give each diamond its own successor and try to keep their conditions from overlapping.",
      "Which successor valuation makes ◇P and ◇Q true but ◇(P ∧ Q) false?", 2, [
        ["The only successor makes P and Q true.", "This supplies a joint witness."],
        ["The only successor makes P true and Q false.", "There is no Q witness."],
        ["One successor makes only P true and the other makes only Q true.", "Each has a local witness and neither is a joint witness."],
        ["There are no successors.", "All three diamond claims are false."]], true)
  ]);

  const crossDisciplinary = new Set([
    "adv-epistemology-01-index", "adv-language-01-ranking", "adv-law-01-bridge",
    "adv-research-01-evidence", "adv-ai-01-source", "adv-logic-02-valuation"
  ]);
  for (const { checks } of Object.values(revisions)) {
    for (const q of checks) if (crossDisciplinary.has(q.id)) q.cross = true;
  }

  window.PHILOSOPHY_NEW_CHAPTERS = [
    {
      id: "adv-logic-05",
      title: "Nonclassical consequence and reasoning with inconsistency",
      objectives: ["Construct a countermodel to explosion in LP", "Distinguish paraconsistency from dialetheism"],
      sections: [
        ["Why inconsistency poses a problem", [
          "One medical archive marks a historical sample as stored, and a duplicate log marks it as not stored. The joint record is inconsistent under a literal reading. Classical consequence from an inconsistent set is explosive. If there is no classical valuation making all the premises true, every conclusion passes the test that every valuation making all premises true makes the conclusion true. Thus the inconsistency entails any unrelated claim in classical logic. This consequence relation remains useful for many domains, but it is a poor direct model of what an archivist can safely infer from an unreconciled record."
        ]],
        ["A concrete LP countermodel", [
          "In the Logic of Paradox (LP), formulas can have value true only, false only or both. A formula is designated if it has a true component. For the fragment needed here, negation swaps the true and false components; it leaves both unchanged. An inference is valid when every valuation designating all its premises also designates its conclusion. Assign P both and Q false only. Then P and ¬P are both designated, whereas Q is undesignated. This refutes P, ¬P ⊨ Q in LP.",
          "Consider the familiar classical proof of explosion. From P infer P ∨ Q. From ¬P and P ∨ Q infer Q by disjunctive syllogism. The same LP valuation designates P ∨ Q, because its true component follows from the true component of P. The false component of a disjunction requires false components in both disjuncts, and this valuation supplies them. Meanwhile ¬P is designated. Q remains undesignated. This locates the rule whose unrestricted use would reinstate explosion."
        ]],
        ["Logic and metaphysical commitment", [
          "Paraconsistency is a structural property of consequence: some contradiction fails to entail some conclusion. Dialetheism is the thesis that some contradictions are true. One can use a paraconsistent logic to model information from disagreeing sources while withholding any metaphysical claim about true contradictions. One can also accept certain true contradictions and need a theory that avoids triviality, the position that everything is true. The two motivations can share formal tools.",
          "Intuitionism revises a different aspect of inference. Its constructive semantics distinguishes having a proof of A ∨ ¬A from knowing that a search for a decision may proceed. Intuitionistic logic retains explosion from absurdity; its rejection of unrestricted excluded middle does not make it paraconsistent. Similarly, changing modal accessibility changes claims about necessity while leaving the classical propositional core intact in ordinary normal modal logic."
        ]],
        ["Synthesis", [
          "Identify the inference being revised, state the designated values and display a premise-preserving countervaluation. When a logic is motivated by an application, make the translation between data and semantic values explicit. A contradictory ledger and a genuine contradiction in reality are distinct interpretations of the formal model."
        ]]
      ],
      visuals: [{ section: 1, caption: "Countervaluation to explosion in LP", columns: ["Formula", "Value", "Designated?"],
        rows: [["P", "Both", "Yes"], ["¬P", "Both", "Yes"], ["P ∨ Q", "Both", "Yes"], ["Q", "False only", "No"]],
        alternative: "The contradictory premises are both designated, yet the unrelated conclusion Q is not." }],
      primaryReading: { citation: "Graham Priest, “The Logic of Paradox,” Journal of Philosophical Logic 8 (1979), 219–241. Compare the definition of the three-valued matrix with classical validity.",
        url: "https://doi.org/10.1007/BF00258428" },
      readingAnalysis: "Track which values count toward validity. Compare the behavior of negation on the both value with its behavior on a classical value. That change makes it possible to satisfy both contradictory premises without satisfying an arbitrary conclusion.",
      references: [["Paraconsistent Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-paraconsistent/"]],
      checks: [
        item("adv-logic-05-model", 1, "advanced", "LP countervaluation",
          "Both premises must have a true component. The conclusion must lack it.",
          "Which assignment refutes P, ¬P ⊨ Q in LP?", 2, [
            ["P true only; Q false only.", "Negating P yields false only, so a premise is undesignated."],
            ["P false only; Q false only.", "P is undesignated."],
            ["P both; Q false only.", "P and ¬P are designated and Q is not."],
            ["P both; Q both.", "All three formulas are designated."]]),
        item("adv-logic-05-rule", 1, "advanced", "Disjunctive syllogism",
          "Evaluate both premises and the proposed conclusion at the table's countervaluation.",
          "What part of the given classical derivation fails in LP?", 0, [
            ["Inferring Q from P ∨ Q and ¬P.", "Both these premises can be designated while Q is false only."],
            ["Inferring P ∨ Q from P.", "P contributes a true component to the disjunction."],
            ["Taking P as a premise.", "LP permits reasoning from designated premises even with inconsistent data."],
            ["Recognizing that P and ¬P can both be designated.", "The both value explicitly permits that."]]),
        item("adv-logic-05-metaphysics", 2, "intermediate", "Paraconsistency and dialetheism",
          "Identify which claim concerns a formal inference relation.",
          "What does choosing LP for disagreement in a ledger commit an archivist to?", 1, [
            ["There is a genuine true contradiction about the stored sample.", "That metaphysical reading is optional."],
            ["The adopted consequence relation permits some contradictory premises without entailing every formula.", "The nonexplosive relation is a formal feature regardless of its application."],
            ["Constructive logic rejects contradiction elimination in the same way.", "Intuitionistic logic retains explosion."],
            ["Any designated atom may be replaced by every other atom in deductions.", "This would trivialize the very distinction the model preserves."]], true)
      ]
    },
    {
      id: "adv-chinese-01",
      title: "Mohist inclusive care and Confucian criticism",
      objectives: ["Reconstruct the social argument for inclusive care", "Evaluate objections about differentiated relationships"],
      sections: [
        ["An argument about the reach of concern", [
          "The Mohist chapters on inclusive care ask how disorder arises when people identify their interests solely with their own family or state. A powerful state benefits itself by attacking a weak state. A household benefits itself by stealing from another. The pattern is structurally similar even though the harms differ in scale. If officials count the interests of those outside their immediate circles, an important motive for aggression is constrained.",
          "The inference requires more than diagnosing selfishness. A defender must show how broader concern changes conduct, how to coordinate changes among people who expect others to exploit them and why the proposed pattern is feasible. The Mohist texts appeal to reciprocal benefit, exemplars and practices endorsed by rulers. The reasoning has an institutional dimension alongside its appeal to individuals."
        ]],
        ["Equal concern and differentiated action", [
          "Two readings should be distinguished. One requires identical concern or assistance in every comparable context. Another requires counting outsiders' basic interests as morally relevant while allowing particular roles to affect who helps whom. Parents may have distinctive responsibilities for their children, and officials for the people assigned to their jurisdiction, while all are barred from ignoring outsiders' serious losses. The precise interpretation of Mohist texts remains contested. Translate the practical implications of each reading before inferring that the tradition abolishes family obligations."
        ]],
        ["Mencian criticism and its stakes", [
          "Mencius's criticism invokes the ethical significance of intimate relationships. A plausible reconstruction argues that obligations arise partly from the history, dependencies and practices of a particular relationship. Giving a parent additional attention can acknowledge a substantive obligation without implying that strangers have negligible value. A Mohist response might emphasize that inclusive practices prevent abuses while permitting a division of duties. The controversy then shifts to which priorities embody recognition of relationships and which license arbitrary exclusion.",
          "The debate has parallels with modern disputes about impartiality and demandingness. Treat the parallel as a tool for comparing problems. Mohist and Confucian projects have distinct historical vocabulary and aims. A comparison becomes sharper when an apparent analogue supports opposing predictions about an actual case."
        ]]
      ],
      primaryReading: { citation: "Mozi, chapters 14–16 on inclusive care, especially chapter 16. Compare Mencius 3B9 on the rival teachings of Yang Zhu and Mo Di." },
      readingAnalysis: "In the Mohist chapter, distinguish the diagnosis of conflict from the positive case that inclusive practices can be adopted. In Mencius, locate the criticism of Mo Di's position and ask what interpretation of family relations the objection assumes. Use an edition with standard chapter or passage numbering.",
      references: [["Mohism — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/mohism/"]],
      checks: [
        item("adv-chinese-01-scope", 1, "advanced", "Concern and role responsibility",
          "An agent can recognize a claim without being the person assigned to meet it.",
          "Which policy fits the role-sensitive interpretation in this chapter?", 2, [
            ["Parents must regard a stranger's grave harm as having zero moral weight.", "This rejects inclusive concern."],
            ["Any difference in practical assistance is forbidden.", "That is the stricter reading."],
            ["Parents provide routine care to their children while acknowledging duties regarding serious harm to outsiders.", "Distinct responsibilities can coexist with inclusive moral consideration."],
            ["States may invade any weak neighbor for minor advantages.", "This exhibits the pattern the argument targets."]]),
        item("adv-chinese-01-coordination", 0, "advanced", "Diagnosis and implementation",
          "Knowing a pattern would help if widely adopted does not establish a path to adoption.",
          "Which objection directly targets a practical inference in the Mohist social argument?", 0, [
            ["Unilateral adoption risks exploitation if institutions cannot coordinate reciprocal compliance.", "This challenges feasibility while allowing the diagnosis of conflict."],
            ["A large state can attack a smaller one.", "That possibility is part of the diagnosis."],
            ["The proposal concerns interstate conduct as well as households.", "Both domains are included deliberately."],
            ["A ruler sometimes approves a practice.", "Approval does not itself challenge implementation."]], true)
      ]
    },
    {
      id: "adv-bioethics-01",
      title: "Informed consent, comprehension and clinical authority",
      objectives: ["Distinguish authorization from documentation", "Evaluate consent under different constraints on choice"],
      sections: [
        ["What authorization contributes", [
          "A patient is offered two options in a hypothetical clinic: an immediate intervention with uncertain benefits or additional testing before proceeding. The clinician explains both options, but the consent screen prominently labels only the intervention and hides the alternative behind a menu. A signed screen records an event. Whether it records autonomous authorization depends on the patient's understanding, freedom from controlling interference and act of choosing."
        ]],
        ["Comprehension, capacity and voluntariness", [
          "Comprehension concerns grasp of material features of a particular decision. Decision-making capacity concerns abilities such as understanding relevant information and reasoning with it in relation to one's situation. A person can have capacity while being uninformed in this encounter. Learning a term by rote likewise need not demonstrate an ability to appreciate its significance. A voluntary decision concerns the absence of controlling interference, which can fail even when someone understands the alternatives perfectly.",
          "Distinguish advice, persuasion and coercion. The clinician can state a judgment grounded in disclosed evidence and invite the patient to challenge it. An engagement strategy can steer through selective framing, leaving facts formally available while concealing their relevance. A threat can wrongfully change the baseline options. The moral analysis depends on the severity and mechanism of the interference, not solely on whether each option remains physically possible."
        ]],
        ["Two levels of evaluation", [
          "An authorization account asks what makes an individual episode count as autonomous permission. A rule-governed institutional account asks whether a decision satisfies the institution's disclosure and documentation processes. Procedures can protect autonomy systematically yet diverge from it in an individual case. A signed form recorded after a misleading explanation can meet a narrow documentation requirement and still fail the moral test. An informed oral choice could satisfy the authorization account while falling short of a particular stipulated documentation rule.",
          "The case connects to epistemic injustice. If a clinician treats questions from a patient as evidence of incapacity without considering that the original explanation was too technical, the clinician may mistake a communication failure for a characteristic of the patient. Accessible communication helps generate the evidence needed for assessment. The example is a philosophical comparison of authorization conditions."
        ]],
        ["Synthesis", [
          "Specify whether a claim concerns institutional procedure, the quality of disclosure, the chooser's capacities, the voluntariness of the choice, or the authorization itself. Test the account by varying one element at a time. An institutional form can supply evidence about multiple elements, and its mere presence cannot establish all of them."
        ]]
      ],
      primaryReading: { citation: "Ruth R. Faden and Tom L. Beauchamp, A History and Theory of Informed Consent (Oxford University Press, 1986). Read the discussion of the two senses of informed consent." },
      readingAnalysis: "Compare autonomous authorization with effective consent governed by institutional rules. Identify what each sense would imply for a well-informed oral decision in a system that requires documented consent. Then vary the quality of understanding while holding documentation fixed.",
      references: [["Informed Consent — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/informed-consent/"]],
      checks: [
        item("adv-bioethics-01-conditions", 1, "advanced", "Capacity and disclosure",
          "Distinguish an ability the patient has from material information the patient received.",
          "A capable patient selects an option but was never told the main alternative existed. What condition is most directly in question?", 1, [
            ["Whether the patient has the general ability to deliberate.", "The case stipulates relevant capacity."],
            ["Whether the actual decision was adequately informed.", "The problem concerns access to material information in this encounter."],
            ["Whether the patient expressed a choice.", "The patient selected an option."],
            ["Whether the clinician threatened the patient.", "The scenario establishes an omission, without a stated threat."]]),
        item("adv-bioethics-01-oral", 2, "advanced", "Two senses of consent",
          "Ask which standards concern the patient's act and which concern institutional records.",
          "An informed and voluntary oral decision lacks the form required by a stipulated institutional rule. Which judgment fits the distinction?", 3, [
            ["The missing form implies the decision had no voluntariness.", "Documentation and voluntariness can come apart."],
            ["A general ethical theory of authorization makes institutions incapable of setting procedures.", "The two levels of evaluation can coexist."],
            ["The decision necessarily satisfies the stipulated rule.", "The rule explicitly requires the missing form."],
            ["Autonomous authorization is possible while the institutional documentation requirement remains unmet.", "The facts can satisfy one test while failing the other."]], true)
      ]
    }
  ];
})();

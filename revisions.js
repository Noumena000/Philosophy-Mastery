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
      ["Interim synthesis", [
        "A conditional proof establishes what follows within an assumption and then records the dependency as a conditional. Negation introduction similarly discharges a supposition after contradiction. Track scope independently of formula shape. The next chapter applies this discipline to arbitrary objects and existential witnesses, where freshness restrictions play a role analogous to scope restrictions."
      ]],
      ["Proof by cases and inclusive disjunction", [
        "A municipal clerk knows that either a proposal passed by ordinary vote or the mayor enacted it through an emergency authorization. Under either path the archive must publish a record, but the clerk does not yet know which path was taken. Let V represent passage by vote, E enactment by authorization and R a record requirement. The premises V ∨ E, V → R and E → R establish R through disjunction elimination. The method requires a branch for every disjunct, and each branch must establish the same conclusion.",
        "Use the first three lines for V ∨ E, V → R and E → R. Assume V on line 4 and infer R by →E from lines 2 and 4 on line 5. Close that branch. Assume E on line 6 and infer R by →E from lines 3 and 6 on line 7. Close the second branch. Infer R on line 8 by ∨E, citing line 1 and both branches. The outer inference depends on the original disjunction and two conditionals. There is no remaining dependence on either V or E as a free assumption.",
        "Notice the difference between independently deriving R twice and attempting to carry a branch-specific result across the branch boundary. After line 5, it is impermissible to copy V or the line-5 occurrence of R into the E branch. That would smuggle in a result whose warrant was conditional on an assumption the second branch does not make. However, both branches can cite every original premise. A proof by cases can therefore reuse a common premise or theorem in separate subproofs without transferring dependencies between them.",
        "This proof works for an inclusive disjunction. If V and E both hold, each branch's conditional reasoning still licenses its conclusion. If exactly one holds, the branch for it applies. A common mistake is to add ¬E to the V branch merely because it is called a case. That strengthens the hypothesis beyond the introduction rule, so the derivation no longer establishes R whenever V holds. Exclusivity needs its own premise or its own derivation."
      ]],
      ["Interleaving strategies in a longer proof", [
        "Derive (P ∨ Q) → R from P → (S ∧ R), Q → S and (Q ∧ S) → R. Begin with the outer goal, a conditional, so temporarily assume P ∨ Q. The working goal now is R. Neither standing premise has R alone accessible without another step. The disjunction suggests two local goals. In the P branch, apply the first premise by →E to obtain S ∧ R, then extract R by ∧E. In the Q branch, apply Q → S to obtain S. Introduce Q ∧ S using Q and S, then apply the third premise by →E to get R. Use ∨E to combine the branches within the outer subproof. Finally discharge P ∨ Q by →I, deriving the original conditional.",
        "This proof illustrates two distinct kinds of dependency. The inner R lines depend on either P or Q as well as standing premises. The combined R line can use the disjunction as its warrant after removing those case assumptions. It remains dependent on the outer disjunction assumption until the final conditional is introduced. A proof outline that lists only formulas conceals these changing dependencies. A Fitch layout or proof tree makes them auditable.",
        "Working backward also exposes why a proof might fail. Replace the third premise with R → (Q ∧ S). The Q branch still establishes Q ∧ S, but that new premise runs in the opposite direction. A failed plan could prompt a search for another derivation. Here a countervaluation settles the issue: assign P false, Q true, S true and R false. P → (S ∧ R) is true because P is false. Q → S is true since both are true. R → (Q ∧ S) is true because R is false. The proposed (P ∨ Q) → R is false because the disjunction is true and R false. This identifies a substantive missing premise rather than just a tactical failure.",
        "In practical reasoning, accidental success of one branch is similarly weak. If a museum's backup procedure guarantees safe storage during a fire but the other contemplated emergency is a flood, the authorization to claim that storage will remain safe throughout requires a separate flood argument. Applying a single successful procedure to both branches without checking its conditions repeats the same scope error outside formal notation."
      ]],
      ["Proofs of equivalence and local substitution", [
        "To prove P ↔ Q under the ordinary introduction rule, derive P → Q and Q → P, or establish the two directions in a matched pair of subproofs if the chosen rule presents them that way. A scientist might distinguish a sufficient diagnostic criterion from a necessary one. Establishing that a particular test flags every target item does not establish that every flagged item is a target. The two directions of a biconditional have different observational burdens.",
        "Consider P ∧ Q and Q ∧ P. For one direction, assume P ∧ Q, and use conjunction elimination to obtain P and Q individually. Conjoin them in the order Q ∧ P. Discharge. For the reverse direction, assume Q ∧ P, extract Q and P and introduce P ∧ Q in the order needed. Discharge. Biconditional introduction combines the results. Under classical truth-functional semantics a truth table reaches the same result because both conjunctions are true only when both atoms are true.",
        "An equivalence at the object-language level can be distinguished from an equivalence assertion in the metalanguage. The derivation of (P ∧ Q) ↔ (Q ∧ P) is a proof of a formula. The theorem that A can replace B in any truth-functional context whenever A and B agree on every valuation is a statement about formulas and their semantics. A structural argument works from the inside out: at the point of replacement the values agree, and each surrounding truth function preserves equality of the corresponding input. That argument may fail for a stronger notion of substitution in contexts where something other than truth value matters.",
        "For example, a philosopher can assent to ‘Someone wrote the Treatise of Human Nature’ without knowing an equivalently true historical claim about its author. One cannot use sameness of truth value alone to substitute propositions under ‘believes that.’ Formal validity must be relative to a semantics suited to the context. Compare the separate treatment of world shifts in modal logic and differences between meaning and use in philosophy of language."
      ]],
      ["Classical reductio, negation and constructive warrant", [
        "Start with ¬(¬P ∧ ¬Q), and aim for P ∨ Q. In a classical reductio assume ¬(P ∨ Q). To obtain ¬P, open an inner assumption P, infer P ∨ Q by ∨I and combine it with ¬(P ∨ Q) to reach ⊥. Discharge P by ¬I. To obtain ¬Q, do the parallel work under the fresh inner assumption Q, again reaching ⊥ from the disjunction and its negation. Discharge Q by ¬I. Now introduce ¬P ∧ ¬Q in the outer subproof, contradicting the original premise. Close the outer subproof and apply classical reductio. Without that last classical rule, negation introduction yields ¬¬(P ∨ Q).",
        "Each line before the final inference has a constructive reading. To show ¬P, give a procedure converting any proof of P into a contradiction under the outer assumption. The same goes for ¬Q. At the top level, the argument rules out a denial of P ∨ Q. The remaining gap concerns whether the reasoning provides a proof of a disjunct. Classical validity of the target conditional follows from the table, but a constructive derivation using only the indicated rules has not supplied the disjunction.",
        "The contrast should not be described as intuitionistic logic forbidding all arguments by contradiction. It licenses proving a negation by obtaining a contradiction from the corresponding positive assumption. In many systems of intuitionistic deduction it licenses explosion from ⊥, too. The disputed general rule goes from a contradiction under ¬A to A. If additional information settles A by a finite decision procedure, a constructive proof can use that information. The debate concerns availability in general.",
        "An instructive analogue is existence in mathematics. A proof that nonexistence is impossible can be enough for a classical theorem. A proof providing an algorithm or explicit witness communicates more information. When a practical task is to find the object rather than license a general derivation, that informational difference matters. The proof style alone gives no reason to suppose that classical results are unreliable. It tells us what type of warrant a particular argument supplies."
      ]],
      ["Historical design and rule justification", [
        "Gentzen's presentation distinguishes introduction rules, which establish a formula with a given principal connective, and elimination rules, which explain how a formula of that kind may be used. We have used a later linear notation with explicit indentation. Gentzen's branches and discharge conventions give a competing way to expose much the same kind of dependency. In both formats a rejection of a line citation can turn on availability even when the resulting sentence is logically equivalent to something provable by a different route.",
        "One approach to explaining elimination rules is to examine an immediate introduction followed by elimination. Suppose a subproof from A yields B, then →I packages it as A → B. A proof of A is available separately. Applying →E yields B. The intermediate detour through the conditional can be removed by substituting the separate proof of A for the open uses of A in the original subproof. The final result then depends on just the premises that supplied the proof of A and those the B subproof already needed. This is a simple local normalization pattern.",
        "Normalization results require a precise calculus and a definition of reductions and proof structure. Detecting one eliminable detour does not show that every derivation in every classical system normalizes. Similarly, verifying one sound rule does not prove completeness. Local harmony of introduction and elimination, global derivability, and semantic characterization of a valid argument are connected but distinct metatheoretic topics. This distinction avoids reading too much into a successful proof exercise.",
        "Try reading the printed proof twice. In the first pass follow the announced goal and ask why each new subproof is opened. In the second reconstruct, line by line, the allowed citations and changes of dependency. If a symbol or quantifier is unclear, translate it before auditing scope. These are separate diagnostic tasks. Checking them separately makes it easier to explain an error rather than merely marking a proof invalid."
      ]],
      ["Transfer: necessity, explanation and warranted assertion", [
        "From two genuine conditionals about material implication, a conclusion can follow even if there is no meaningful explanatory connection between their subjects beyond the intermediate formula. Ordinary conditionals are sometimes offered as explanations, causal rules, evidential indicators or policy directives. A successful formalization should make explicit which aspect of the ordinary argument it captures. In the harbor case an empirical challenge to whether alerts reliably follow watches attacks a premise. It does not overturn the proof from the stated conditionals.",
        "The same distinction helps organize criticism of a published argument. First ask whether the conclusion follows assuming the stated premises. If a proof is possible, ask whether the premises are true or defensible. Then consider whether the formalization preserves the intended claim. A philosopher could accept the derivation for one interpretation of ‘if’ and reject a translation that erases a causal or counterfactual element. In a seminar discussion those objections lead to different revisions of the text.",
        "The cumulative problems revisit assumption scope, truth-functional countermodels and the contrast between classical and constructive warrant. The important transfer is the ability to choose a test: try a derivation to certify support, a countermodel to defeat validity, and a separate source or argument to defend the premises. In later chapters the test expands to quantifier scope, possible-world structure and disagreement between logics.",
        "Here is a worked transfer. A committee can fund either a library exhibit or a field trip. Its bylaws require supervision for exhibits and an access plan for trips. The committee wants to conclude that whichever option it funds, it will provide supervision and an access plan. Formalize E ∨ T, E → S and T → A. From these premises the E branch gives S and the T branch gives A. Both can establish S ∨ A by disjunction introduction, so a proof by cases gives that disjunctive conclusion. To test the stronger conclusion S ∧ A, let E and S be true, T and A false. Every premise holds while the conjunction fails. A reasoner who simply pools the branch conclusions treats each branch as unconditional information.",
        "Could the practical argument be repaired? One route is to add E → A and T → S, so each branch can establish both requirements. Another is to add standing premises that every approved program satisfies A and S. Those revisions can produce the same formal verdict for different substantive reasons. They would correspond to different sentences in the bylaws and require different evidence from committee practice. This illustrates why inference repair is a matter of discovering the precise missing commitment. A stronger set of premises can trivially guarantee a result by explicitly asserting it, but that offers no independent reason to adopt it."
      ]]
    ],
    visuals: [{ section: 1, caption: "A Fitch-style proof of P → R from P → Q and Q → R",
      columns: ["Line", "Formula", "Scope and justification"], rows: [
        ["1", "P → Q", "Premise"], ["2", "Q → R", "Premise"], ["3", "P", "Open subproof"],
        ["4", "Q", "Inside: →E 1, 3"], ["5", "R", "Inside: →E 2, 4"], ["6", "P → R", "Outside: →I 3–5"]],
      alternative: "Lines 4 and 5 depend on P. The concluding conditional on line 6 discharges P." },
    { section: 6, caption: "Eliminating V ∨ E by parallel cases", columns: ["Line", "Formula", "Scope and justification"],
      rows: [["1", "V ∨ E", "Premise"], ["2", "V → R", "Premise"], ["3", "E → R", "Premise"],
        ["4", "V", "Open first case"], ["5", "R", "Inside first case: →E 2, 4"],
        ["6", "E", "Close first case; open second"], ["7", "R", "Inside second case: →E 3, 6"],
        ["8", "R", "Outside both: ∨E 1, 4–5, 6–7"]],
      alternative: "Both disjuncts independently yield R. Closing both case assumptions leaves R dependent on the starting premises." }],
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
    item("adv-logic-02-cases", 6, "advanced", "Disjunction elimination",
      "Check which conclusion was derived under each separate assumption.",
      "From V ∨ E, a learner has derived R in the V case and S in the E case. What can the learner do to finish a proof of R ∨ S by cases?", 0, [
        ["Use disjunction introduction separately on R and on S to reach R ∨ S in each case, then discharge both.", "Both case branches now establish the same formula."],
        ["Conjoin R and S outside the case subproofs.", "The two branch-specific results are not jointly available outside."],
        ["Discharge the V case and assert R alone regardless of the E case.", "The disjunction leaves both options open."],
        ["Conclude R → S by citing the last line of each branch.", "The branches do not derive S under an assumption of R."]]),
    item("adv-logic-02-major", 7, "advanced", "Branch proof search",
      "Inside the Q branch, identify exactly which premise has a conjunction as its antecedent.",
      "In the proof of (P ∨ Q) → R, why introduce Q ∧ S in the Q branch?", 2, [
        ["To claim that the other branch also establishes Q.", "The P branch has its own independent derivation of R."],
        ["To discharge Q immediately before deriving R.", "The conjunction is derived inside the Q branch. Q remains open there."],
        ["To match the antecedent of (Q ∧ S) → R and so derive R by →E.", "The new conjunction is the missing intermediate goal."],
        ["To replace P → (S ∧ R) with a stronger premise.", "The P premise remains unchanged." ]]),
    item("adv-logic-02-equivalence", 8, "intermediate", "Biconditional introduction",
      "A test can have false positives even when every target triggers it.",
      "Under the chapter's biconditional rule, what additional direction must be established after proving P → Q?", 3, [
        ["P → (P ∧ Q)", "This direction still starts from P."],
        ["¬Q → ¬P", "This is the classical contrapositive of the first direction."],
        ["(P ∧ Q) → P", "One can eliminate the conjunction, but this does not start from Q alone."],
        ["Q → P", "The biconditional also needs the converse implication."]]),
    item("adv-logic-02-normalization", 10, "advanced", "Local normalization",
      "Consider replacing a temporary assumption with an actual proof of that assumption.",
      "A → B was just obtained from a subproof deriving B under A, and a separate proof of A is available. What removes the introduction–elimination detour?", 0, [
        ["Substitute the proof of A for the open assumption uses of A in the B subproof.", "Then every use of A is warranted by its proof and B can be reached without forming and eliminating the conditional."],
        ["Erase the subproof and retain B as a new premise.", "That loses the justification of B."],
        ["Replace A with ¬A throughout the subproof.", "This changes the assumptions without supplying an equivalent warrant."],
        ["Use B to infer A by conditional elimination.", "The conditional runs from A to B and does not license that reverse use."]], true),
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

  revise("adv-method-01", {
    sections: [
      ["What the conclusion commits its author to", [
        "A speaker says at a town meeting, ‘The station is the only heated public room in winter, so closing it overnight would be a mistake.’ The explicit premise is an empirical claim about available facilities. ‘A mistake’ may express a decisive recommendation or a defeasible reason against closure. Reconstructions differ if the speaker is arguing against any closure, against the proposed hours, or against closure without providing a substitute. Consult the surrounding discussion before settling the conclusion's strength."
      ]],
      ["Three projects and three standards", [
        "Exegesis aims to recover what the speaker is committed to as a matter of textual and contextual evidence. Rational reconstruction seeks a defensible inferential route to a recognizably related conclusion. Revision proposes a successor argument, which may abandon parts of the original. Suppose meeting minutes show that the speaker accepts immediate closure when a second public room opens. That evidence favors the conditional interpretation in exegesis. Separately, a bridge about municipal duties may improve the reasoning even if the speaker never accepted it.",
        "Charity means testing a text under plausible interpretations that make sense of its argument. It is defeasible. If a letter repeatedly and explicitly says that the station must remain open regardless of alternatives, a merely conditional reconstruction sacrifices textual fidelity. Mark the conditional argument as an independent improvement. Too much charity can conceal the very commitment that makes a position distinctive."
      ]],
      ["An argument with layers of support", [
        "Let U mean that closing the station in the proposed hours would leave no heated public access. Let N mean that people need such access overnight and R that there is a public reason against closure. U and N together can support R only with a normative bridge, for example (U ∧ N) → R. After conjoining U and N, apply conditional elimination. This proves R in the reconstructed argument. To reach a decisive conclusion against closure, add a comparison of the relevant access reason and competing reasons. Things such as urgent repairs can make that comparison significant.",
        "A countermodel to U, N ⊨ R sets U and N true and R false. Such a valuation formally separates the propositions when R is treated as an independent atom. An illuminating ordinary case may involve a city with a role-based account on which a private landlord, rather than the municipality, bears all relevant duties. Whether that claim is persuasive is not the issue when testing formal validity absent a bridge. It helps identify the kind of morally substantive connection the speaker may need."
      ]],
      ["Objection, alternative and synthesis", [
        "A critic might grant that there is a public reason and object to the decisive practical conclusion. A competing critic might deny the access claim and point to an overlooked shelter. The first objection targets weighting, the second a premise. An accusation that both critics have denied the same claim misses the structure. An argument map should draw the public reason as an intermediate conclusion and show how a separate balancing premise supports the recommendation.",
        "This method travels across disciplines. In jurisprudence, identify an authority premise before inferring a duty. In textual interpretation, distinguish compatibility with a sentence from confirmation over competing readings. In logic, make the implicit bridge explicit before testing entailment. These operations produce information about different problems and warrant different kinds of criticism."
      ]]
    ],
    visuals: [{ section: 2, caption: "Station closure argument map", columns: ["Stage", "Joint support", "Result"],
      rows: [["1", "No replacement + overnight need + a normative bridge", "A public reason against closure"],
        ["2", "The public reason + independent consideration of alternatives and competing reasons", "Potential all-things-considered recommendation"]],
      alternative: "The case first establishes a reason. A separate inference is needed to make the recommendation decisive." }],
    references: [["Analysis — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/analysis/"]]
  }, [
    item("adv-method-01-layer", 2, "advanced", "Pro tanto and decisive reasons",
      "A reason can be genuine even if another reason defeats it.",
      "Which objection grants R and contests the step to ‘keep the station open overnight’?", 1, [
        ["A heated shelter already operates on the same block.", "This challenges the asserted lack of a replacement."],
        ["A structural defect requires emergency repair, and its safety reason outweighs the access reason.", "The access reason survives, while the practical verdict can change."],
        ["The city has no public responsibility for the stated need.", "This targets the normative bridge to R."],
        ["No one needs overnight access.", "This attacks N, an earlier factual premise."]], true),
    item("adv-method-01-exegesis", 1, "intermediate", "Textual warrant",
      "Choose evidence about the speaker's interpretation rather than your preference.",
      "Which fact favors an exegetical reconstruction restricted to closure without a replacement?", 2, [
        ["The restricted argument would be more persuasive to a contemporary reader.", "Persuasiveness supplies limited evidence of intention."],
        ["The restricted argument has a more recognizable logical form.", "Logical transparency alone does not attribute a commitment."],
        ["In the same meeting the speaker explicitly permitted closure if an adequate replacement opened.", "The concession is evidence for the restriction."],
        ["A modern philosopher could devise a countermodel to a broader interpretation.", "That challenges the broader argument, without directly settling what was intended."]])
  ]);

  revise("adv-metaphysics-01", {
    sections: [
      ["The dependence question", [
        "An institution has a vacancy because its bylaws specify a tenure rule and an officeholder's term has ended. Several explanations are possible. An earlier accident can causally explain a vacancy. A constitutive explanation could cite the official term limit and its expiration as what makes the office vacant under the rules. A third explanation concerns why we believe the vacancy exists and might cite a public announcement. Grounding is a proposed relation of metaphysical dependence aimed at the second style of question."
      ]],
      ["Grounding and supervenience", [
        "One way to test supervenience is to compare possible cases. If domain A supervenes on base B, there can be no A-difference without an appropriate B-difference. The relevant possibility range and comparison level must be specified. Two facts can covary necessarily without either explaining the other. For example, where P and ¬¬P are logically equivalent, their truth values do not vary independently under classical valuations. That result alone does not give a direction of metaphysical dependence.",
        "A grounding claim adds an explanatory direction. Plausibly, a drink's being worth exactly a dollar in a specified contest depends on the rules of the contest and the drink meeting their conditions. The rule-defined status normally does not ground the obtaining of those conditions. An identity claim differs as well. If A and B are literally the same fact, and if grounding is assumed irreflexive, neither grounds the other. Some grounding debates complicate the identity and irreflexivity assumptions. Make those conditions explicit before drawing the general inference."
      ]],
      ["Partial and full grounds", [
        "A partial ground contributes to what makes a fact hold. The presence of a signature might matter to a document's status without establishing the status on its own. A full ground would include the other relevant facts, such as recognized authority and a completed procedure in the stipulated case. This distinction prevents a familiar bad inference from ‘the signature helps explain the status’ to ‘any signature suffices.’ Grounding is also often contrasted with mere causal sequences since a constitutive explanation need not identify a prior event.",
        "Some theorists use grounding to formulate a layered conception of reality. Others doubt that an unrestricted, unified relation underlies the different explanations grouped under that heading. A challenge is to show where grounding has explanatory value beyond redescribing the fact that one vocabulary depends on another. An answer can offer formal principles, informative cases, links to essence, or comparative virtues of rival explanations. A case involving institutional status may illustrate dependence without proving the same account works for mathematics or minds."
      ]],
      ["Synthesis", [
        "For a proposed grounding explanation, identify the relata, state whether each contribution is partial or full, and compare causal, epistemic and constitutive directions. A modal pattern may constrain candidates but cannot by itself tell the explanatory story. The philosophy of law chapter gives a complementary example in which underlying practices constitute criteria of legal validity."
      ]]
    ],
    primaryReading: { citation: "Jonathan Schaffer, “On What Grounds What,” in Metametaphysics, ed. David Chalmers, David Manley and Ryan Wasserman (Oxford University Press, 2009), 347–383. Read the opening contrast between existence and grounding." },
    readingAnalysis: "Keep two questions distinct while reading: which entities exist, and which among the accepted entities are fundamental or derivative. Check whether a concession about existence leads to any immediate conclusion about dependence.",
    visuals: [{ section: 1, caption: "Three questions about the same vacancy", columns: ["Question", "Illustrative answer"],
      rows: [["How did it come about?", "An accident caused an early resignation"],
        ["What makes it a vacancy?", "The rules plus the absence of a duly installed holder"],
        ["How did we learn about it?", "The institution issued a verified announcement"]],
      alternative: "Causal history, constitutive grounds and evidence can point in different directions." }],
    references: [["Metaphysical Grounding — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/grounding/"]]
  }, [
    item("adv-metaphysics-01-modal", 1, "advanced", "Covariance and explanation",
      "Does the evidence single out which status explains the other?",
      "What follows from establishing that A and B always have the same truth value across the stipulated worlds?", 1, [
        ["A grounds B, because A is written first.", "The notation supplies no direction."],
        ["Their modal covariance is established, but its direction of explanation is unsettled.", "The same modal pattern is compatible with multiple explanations."],
        ["Each is a later event than the other.", "Covariance entails no timing."],
        ["Each is a partial ground for the other.", "Reciprocal grounding requires assumptions not supplied by covariance."]], true),
    item("adv-metaphysics-01-full", 2, "intermediate", "Partial ground",
      "Identify what the case grants and which accompanying conditions are still missing.",
      "The charter says a record is authoritative if it is signed by an authorized official and deposited in the registry. Which proposed full ground matches those stipulated conditions?", 3, [
        ["A signature by anyone.", "Authority and deposit remain missing."],
        ["A deposit alone.", "No valid signature is established."],
        ["A later historian's belief in the record.", "Belief is epistemic and not one of the constitutive conditions."],
        ["A duly authorized signature together with deposit in the registry.", "The conjunction supplies both stipulated grounds."]])
  ]);

  revise("adv-science-01", {
    sections: [
      ["From prediction to ontology", [
        "An astronomical model predicts a series of telescope readings and posits an otherwise undetected body. A rival fits the same readings by revising assumptions about how the telescope translates light into data. Both can be compatible with the initial evidence. Scientific realism asks what licenses commitment to the body, or more generally to the approximate truth of models about unobservables. Empirical adequacy, as used in constructive empiricism, concerns correctly representing observable phenomena. It is stronger than fitting one recorded data set and weaker than literal truth about every posited entity."
      ]],
      ["Underdetermination has scope", [
        "Temporary underdetermination occurs when available evidence fails to discriminate between rivals, although further evidence could. Use an independent telescope whose calibration differs to investigate the hypotheses about instrument error. An in-principle claim of empirical equivalence requires a stronger argument about all relevant observations or a specified idealized range. Even if all existing observations fit both models, one may predict an otherwise unexplained regularity or combine better with independent results. Compatibility with present evidence does not by itself secure equality of warrant.",
        "The role of auxiliary assumptions explains a difficult ambiguity. A prediction may follow from a main theory, calibration, initial conditions and a model of background effects. When the prediction fails, the conjunction is in trouble. The error need not lie in a unique conjunct. Independent calibration, varied experimental designs and comparative explanations can localize mistakes while leaving deductive certainty unavailable."
      ]],
      ["Two arguments and a selective response", [
        "The no-miracles argument proposes that approximate truth best explains sustained predictive and explanatory success. It is abductive. A critic can argue that the selection of surviving theories favors successful predictions regardless of underlying truth, or that only some posits contribute to novel successes. The pessimistic historical argument invokes successful theories with central commitments later abandoned. Its strength depends on what counts as relevant success, on the historical sample and on whether today's proposed commitments resemble the abandoned components in the explanatory role they play.",
        "Selective realism responds by trying to identify success-producing components or retained structure. A historical case can support this if the components were used to derive risky predictions and the successor retained identifiable relations. The response risks retrospective selectivity if it calls precisely whatever survived ‘success-producing’ only after the later theory arrives. A stronger defense supplies criteria available before the relevant successor becomes known."
      ]],
      ["Synthesis", [
        "State the evidence class, the realist commitment and the alternative explanations of success. Distinguish fitting data from predicting new patterns and from explaining why they occur. A weaker ontological commitment may handle a particular historical counterexample while requiring an independent defense of its scope."
      ]]
    ],
    primaryReading: { citation: "Larry Laudan, “A Confutation of Convergent Realism,” Philosophy of Science 48 (1981), 19–49. Compare the links claimed between approximate truth, reference and success." },
    readingAnalysis: "Look for the direction of each implication Laudan attributes to convergence arguments. For a historical case, identify which theoretical posit is alleged to have failed to refer and which success the theory enjoyed. An example can challenge a proposed link without implying that all realist conclusions fail.",
    visuals: [{ section: 1, caption: "Underdetermination diagnosis", columns: ["Evidence condition", "What follows"],
      rows: [["Rivals fit the current readings", "Present fit does not separate them"],
        ["Rivals differ on an independent calibration test", "New evidence can discriminate"],
        ["Rivals agree under every stipulated observation", "A stronger equivalence result relative to that observation class"]],
      alternative: "The stronger equivalence claim requires agreement over a larger range than the current data." }],
    references: [["Scientific Realism — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/scientific-realism/"]]
  }, [
    item("adv-science-01-aux", 1, "advanced", "Testing with auxiliaries",
      "Identify what together entails the prediction.",
      "T and calibration assumption C jointly entail prediction P. The experiment establishes ¬P. What follows deductively?", 0, [
        ["At least one of T or C is false.", "¬P refutes the conjunction that jointly entails P."],
        ["T is false while C is true.", "Additional information is needed to isolate a failed assumption."],
        ["C is false while T is true.", "The failure does not identify its own source."],
        ["T and C are both false.", "Failure of a conjunction does not entail failure of both components."]]),
    item("adv-science-01-select", 2, "advanced", "Retrospective selection",
      "Does the proposed criterion identify the responsible components before the outcome is known?",
      "What would strengthen selective realism's reply to the historical challenge?", 2, [
        ["Classifying a component as essential solely because it survived.", "That builds the favorable historical outcome into the selection method."],
        ["Denying that any unsuccessful theories ever predicted anything.", "The objection targets successful theories with rejected posits."],
        ["Showing independently that selected components did the inferential work in risky successes before those components were retained.", "This connects success to the precise commitment without relying solely on hindsight."],
        ["Counting only the number of terms the older model used.", "Vocabulary size does not identify which claims explained success."]], true)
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
      id: "adv-research-02",
      title: "Peer review, interpretation and methodological limits",
      objectives: ["Diagnose which replies address a reviewer's actual objection", "Separate interpretive evidence from conclusions that outrun it"],
      sections: [
        ["What a report is evaluating", [
          "A manuscript claims that a philosopher's three remarks show a change of mind between two books. A reviewer finds the alleged change plausible but notes that the remarks may serve different argumentative purposes. The reviewer need not already know which reading is correct to identify a defect. The evidential comparison asks which hypothesis better predicts what the passages would say and where the remarks occur. A charitable report distinguishes the manuscript's result, the evidence for it and a possible alternative explanation.",
          "Peer review typically helps an editor decide whether a manuscript is ready, needs revision or falls outside the venue's scope. A technically correct proof can warrant revision if it relies on an ambiguous interpretation that defeats the manuscript's main claim. An adverse recommendation about scope gives little evidence against the validity of the proof. Editorial decisions and judgments about particular claims therefore deserve separate interpretation."
        ]],
        ["Worked report: change or local purpose?", [
          "Suppose a philosopher attributes a duty to keep promises in a general discussion and later denies an obligation in a case shaped by coercion. A manuscript infers that the philosopher abandoned the idea that promises create obligations. Three hypotheses deserve consideration: actual rejection, consistent acceptance with a scope restriction, or use of ‘obligation’ first for a reason and later for a decisive requirement. Each predicts the later denial and so that denial alone has limited discriminatory value.",
          "Additional evidence might establish which distinction the second book recognizes. A neighboring discussion contrasts coerced and voluntary promises while reaffirming the force of the latter. That supports the scope-restriction reading over wholesale rejection. A defensible revision could narrow the thesis to the explicit treatment of the limits of obligation. The revision will be stronger if it explains both the earlier generalization and the later distinction, instead of relying on the new evidence while overlooking the initial general language."
        ]],
        ["Methodological limits and proportionate replies", [
          "A referee asks for a more precise account of the cases that supposedly disprove a necessary condition. The author might respond by identifying a direct instance of the phenomenon without the required condition, or by replacing a universal target with a more limited one and acknowledging the change in conclusion. Adding a long bibliography can clarify the context but will not repair the inferential gap if none of its sources provides the needed case.",
          "Different methods carry distinct limitations. Textual comparison can settle what is explicitly said while leaving open the truth of the claim. Thought experiments can show a logical or conceptual possibility under a description, but a respondent may challenge the description or its applicability. Empirical work can test how individuals respond without resolving which response is justified. A paper can combine methods by stating what each stage contributes and where a consequential normative bridge remains."
        ]],
        ["Synthesis", [
          "A good review identifies the claim, reconstructs a pressure point and explains what evidence could matter. A good reply aligns the scope of the conclusion with the evidence or provides a stronger argument. The reviews that matter most to a philosopher are those that make a premise or inference independently assessable."
        ]]
      ],
      primaryReading: { citation: "Edmund L. Gettier, “Is Justified True Belief Knowledge?” Analysis 23 (1963), 121–123. Compare the two cases and the precise form of the challenge." },
      readingAnalysis: "Read as a referee. Verify that the paper's target is joint sufficiency under specified assumptions. Then imagine a proposed revision claiming that no justified truth counts as knowledge. Identify the extra reasoning that conclusion would require.",
      references: [["Analysis — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/analysis/"],
        ["The Analysis of Knowledge — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/knowledge-analysis/"]],
      visuals: [{ section: 1, caption: "Comparing readings of the promises example", columns: ["Hypothesis", "Additional evidence that would favor it"],
        rows: [["Wholesale rejection", "Explicit withdrawal of even voluntary promises' force"],
          ["Restricted scope", "A contrast between coerced and voluntary undertakings"],
          ["Different strength of obligation", "Explicit contrast of pro tanto and decisive reasons"]],
        alternative: "All three can fit the isolated denial. Different nearby passages would support them differentially." }],
      checks: [
        item("adv-research-02-scope", 1, "advanced", "Alternative readings",
          "Look for a discovery predicted by the restricted-scope reading.",
          "Which discovery would most strongly support restricting the later denial to cases of coercion?", 3, [
            ["The later book appeared in a different city.", "The location gives no information about scope."],
            ["The isolated denial has been typeset accurately.", "Accuracy of the quote leaves the hypotheses open."],
            ["A contemporary reviewer praises the earlier book's prose.", "The evaluation does not discriminate between interpretations."],
            ["The next paragraph explicitly reaffirms the force of voluntary promises while denying it to coerced ones.", "The distinction accounts for the local denial without requiring a wholesale reversal."]]),
        item("adv-research-02-reply", 2, "advanced", "Counterexample burden",
          "To disprove necessity, remove the alleged requirement while retaining the target phenomenon.",
          "A referee asks whether condition C is genuinely necessary for F. Which reply establishes that it is not, assuming the proposed case is possible?", 0, [
            ["A case in which F occurs without C.", "That supplies an exception to F → C."],
            ["A case with C that lacks F.", "That challenges sufficiency of C, not necessity."],
            ["A case with both C and F.", "This behavior is compatible with C being necessary."],
            ["A systematic overview showing F is commonly discussed.", "The volume of discussion supplies no instance of F without C."]], true),
        item("adv-research-02-editor", 0, "intermediate", "Evidence from peer review",
          "Distinguish an editorial recommendation from an independent premise evaluation.",
          "A report recommends rejection for venue fit while conceding that the central counterexample works. What does the recommendation itself show about the counterexample?", 1, [
            ["The case must be false.", "Venue assessment supplies no such inference."],
            ["Very little beyond the separately stated evaluation of its merit.", "The report supplies a different reason for the proposed decision."],
            ["The principle opposed by the case is necessarily true.", "A publication decision does not entail a philosophical thesis."],
            ["The manuscript has met every possible journal's scope requirements.", "The report addresses one venue."]])
      ]
    },

    {
      id: "adv-kant-02",
      title: "Hegel on consciousness and immanent critique",
      objectives: ["Reconstruct the method of the Introduction to the Phenomenology", "Distinguish internal criticism from appeal to an external standard"],
      sections: [
        ["Why the standpoint of criticism matters", [
          "A reader judges a historical mode of inquiry by a conclusion already accepted from outside it. That can be a legitimate comparison, but it does not show why a participant in the earlier inquiry faces a reason to revise the standpoint on its own terms. Hegel's introduction to the Phenomenology of Spirit asks how consciousness can examine what it takes to be knowledge without the philosopher merely imposing a standard from outside.",
          "Consciousness distinguishes an object taken to be as it is in itself from its knowledge of that object. It can compare what it says it knows with what its own standard calls for. The distinction itself belongs to the way consciousness understands the situation. Thus a shape of consciousness can supply a standard for its own examination. The phenomenological observer follows the commitments and the difficulties they generate."
        ]],
        ["Experience and determinate negation", [
          "First, state the form of knowledge and the account of its object. Second, identify the standard implied by that account. Third, show how the standpoint's practice frustrates the standard by its own lights. Ordinarily one might treat failure as merely discarding a candidate belief. Hegel's account of experience allows the failure to transform what the standpoint understands the object to be. A new object appears through recognition of limits in the prior way of taking it.",
          "Determinate negation is a failure with content. A contradiction or insufficiency is informative when it can be traced to specific commitments that ought to be revised or differently related. One should resist describing every transition as an application of a fixed thesis–antithesis–synthesis recipe. The point of the chapter's reconstruction is to identify what this standpoint cannot sustain on its own terms and what the breakdown makes intelligible."
        ]],
        ["Sense-certainty as an application", [
          "The subsequent chapter on sense-certainty treats immediate awareness as the richest access to a singular ‘this.’ Yet when it tries to articulate a ‘now,’ that expression can be used in materially different temporal situations. In the written note example, a claim tied to what is present now fails to report the new moment when the note is later read. The dialectical issue is what the standpoint takes immediacy to warrant and what its own attempt to express that knowledge discloses about mediation.",
          "A modern semantic reply can insist that context-sensitive expressions can pick out particular times even though they are repeatable types. This objection is serious if Hegel's target is a thesis about how indexicals refer. It is less direct if the target is the self-understanding of a kind of knowledge that excludes any mediation. Distinguishing these interpretations helps prevent the commentator from substituting a modern problem for Hegel's question."
        ]],
        ["Synthesis", [
          "An immanent critique identifies a tension within a standpoint and a reason for its revision. Its force depends on fidelity to the original commitments and on the claim that the successor follows from the particular failure. Compare philosophical argument reconstruction in Volume II and contextual interpretation in Volume IV."
        ]]
      ],
      primaryReading: { citation: "G. W. F. Hegel, Phenomenology of Spirit (1807), Introduction, commonly numbered §§73–89, and “Sense-Certainty,” §§90–110. Use an edition with paragraph numbers." },
      readingAnalysis: "Follow the distinction between what consciousness takes to be the object and what it takes to be knowing. Look for the point at which a failed comparison changes the conception of the object. In Sense-Certainty, compare the test involving ‘now’ with the outcome about immediacy.",
      references: [["Georg Wilhelm Friedrich Hegel — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/hegel/"]],
      visuals: [{ section: 1, caption: "Structure of an immanent test", columns: ["Stage", "Question"],
        rows: [["Self-description", "What counts as knowledge for this standpoint?"], ["Test", "Does its own practice meet that standard?"],
          ["Revision", "What specific failure gives the next standpoint its shape?"]],
        alternative: "A revision follows from the standpoint's internal commitments and difficulties when the transition is successful." }],
      checks: [
        item("adv-kant-02-immanent", 1, "advanced", "Internal standard",
          "Locate the warrant in commitments the position itself accepts.",
          "Which move exemplifies an immanent critique in the chapter's sense?", 0, [
            ["Show that an account of immediate knowledge requires practices that its own stated criterion excludes.", "The pressure comes from the account's relation to its own practices."],
            ["Reject an account for disagreeing with a philosopher's theory introduced later.", "That imports an external standard."],
            ["Claim that any disagreement destroys all knowledge.", "This bypasses analysis of the specific standpoint."],
            ["Classify positions according to a fixed three-stage formula before reading them.", "That procedure fails to derive the transition from the commitments at issue."]]),
        item("adv-kant-02-indexical", 2, "advanced", "Interpretation and counterargument",
          "What changes when the target is self-understanding rather than reference?",
          "A theory shows how a token of ‘now’ can denote a determinate time. What follows for the two readings considered?", 2, [
            ["It refutes both readings by definition.", "The second reading concerns the place of mediation in the claimed knowledge."],
            ["It confirms that all utterances are immediately known.", "A theory of reference does not establish an epistemic claim."],
            ["It directly pressures a blanket denial of singular indexical reference, while leaving a critique of unmediated knowledge to be evaluated.", "The objection bears differently on a semantic claim and an epistemological one."],
            ["It proves that Hegel never considered expressions such as ‘now.’", "The interpretive question arises from his own example."]], true)
      ]
    },
    {
      id: "adv-math-01",
      title: "Mathematical truth and the problem of access",
      objectives: ["Distinguish ontological realism from semantic uniformity", "Reconstruct Benacerraf's epistemic challenge without treating it as a disproof"],
      sections: [
        ["Truth and subject matter", [
          "The assertion that a prime exists between 10 and 15 seems to have a straightforward witness. Under standard first-order interpretation, it is true when the mathematical domain contains an object satisfying the specified mathematical predicates. One may then ask what warrants taking the quantifier over a domain of mind-independent abstract objects, and what kind of knowledge a proof supplies if its subject matter is abstract.",
          "Semantic uniformity favors treating like grammatical and logical structures alike unless there is reason to distinguish them. In an ordinary assertion that a planet exists between two orbital paths, the quantifier is interpreted as ranging over objects. Treating mathematical quantification similarly makes mathematical discourse compositionally intelligible. That methodological advantage does not settle whether the quantification must be read platonistically or what kinds of objects, if any, the theory requires."
        ]],
        ["The epistemic challenge", [
          "Benacerraf's “Mathematical Truth” juxtaposes pressure for a satisfactory semantics with pressure for a satisfactory epistemology. A realist reading can give an apparently natural semantics. If numbers are abstract and causally inert, and knowing truths requires a suitable causal link to what makes them true, mathematical knowledge becomes hard to explain. The reasoning requires both the causal requirement and the purported insulation of the objects. A realist may reject the causal requirement for demonstrative domains. The remaining question is then how inference and concept formation track mathematical truths.",
          "Proof provides public warrant through rules and premises that can be examined. To turn this into a full answer, give an account of how justified acceptance of axioms, choice of interpretations and reliability of inference are related. A formal derivation alone does not tell which axioms describe a target domain. Conversely, denying direct causal contact does not by itself show that logical or structural knowledge is impossible."
        ]],
        ["Rivals and pressure points", [
          "A structuralist highlights positions in patterns rather than an intrinsic nature of particular numbers. Different implementations of an ordered progression can realize the same arithmetic structure. That explains why internal arithmetic can be invariant across implementations, while leaving open whether structures are abstract, instantiated or understood modally. A nominalist attempts to secure mathematical practice without commitment to abstract objects, for example through paraphrase or a theory of conservative use. The paraphrase owes preservation of mathematical and scientific inferential roles.",
          "Compare the epistemic challenge with the distinct issue about identifying numbers with particular sets. Multiple set constructions can realize arithmetic while disagreeing about irrelevant membership facts. That underdetermination motivates a structural perspective. The access challenge asks how we know mathematical truths on an apparently natural account of what makes them true. Solving one problem does not automatically solve the other."
        ]]
      ],
      primaryReading: { citation: "Paul Benacerraf, “Mathematical Truth,” Journal of Philosophy 70 (1973), 661–679. Read the introduction's paired desiderata, then the epistemological discussion." },
      readingAnalysis: "Identify the demand for a general semantics and the demand for an account of knowledge. Reconstruct the challenge as an incompatibility among premises a theorist might revise. Distinguish it from the argument in “What Numbers Could Not Be” about competing identifications of numbers.",
      references: [["Philosophy of Mathematics — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/philosophy-mathematics/"]],
      visuals: [{ section: 1, caption: "Where the access problem gets its force", columns: ["Consideration", "Role"],
        rows: [["Uniform semantics", "Treats mathematical quantification as significant"],
          ["Causal isolation of abstracta", "Concerns the nature of the posited subject matter"],
          ["Causal requirement on knowledge", "Creates the tension with mathematical knowledge"]],
        alternative: "Semantic naturalness and a demanding epistemic condition pull in different directions once causal isolation is assumed." }],
      checks: [
        item("adv-math-01-causal", 1, "advanced", "Epistemic bridge",
          "Identify the premise that makes causal isolation a problem for knowledge.",
          "Which change most directly blocks the stated access argument while leaving abstract objects in the ontology?", 1, [
            ["Accept that numbers play more roles in applied science.", "Usefulness alone does not address the causal requirement."],
            ["Reject a general requirement of causal contact with abstract truth makers and defend a different form of warrant.", "This revises the epistemic bridge causing the conflict."],
            ["Assume that no proof may use an abstract term.", "This does not explain how mathematical knowledge is possible."],
            ["Deny that abstract objects exist.", "This avoids the proposed ontology rather than preserving it."]]),
        item("adv-math-01-structural", 2, "advanced", "Structural invariance",
          "Separate features essential to the ordered positions from details of one representation.",
          "What does the existence of two set-theoretic implementations that agree arithmetically and differ on set membership most directly motivate?", 2, [
            ["The view that no mathematical inference is valid.", "Arithmetic inference can be preserved across the implementations."],
            ["Identifying arithmetic truth with every fact about either implementation.", "The example exposes incompatible extra facts after identification."],
            ["Treating the relevant arithmetic facts as invariant under the choice of implementation.", "The common structure explains why arithmetic is unaffected by those differences."],
            ["A causal theory of how abstract objects produce beliefs.", "The implementation comparison does not address causal access."]], true)
      ]
    },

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

// Critical Thinking and Rational Inquiry: initial, readable development edition.
// First and second draft items are archived; active choices use parallel, concept-based alternatives.
window.PHILOSOPHY_NEW_CHAPTERS.push(...[
  {
    "id": "critical-01",
    "title": "What Does It Mean to Think Critically?",
    "objectives": [
      "Distinguish critical thinking from habitual disagreement",
      "Explain the relationship between intellectual autonomy and rational correction",
      "Explain how Socratic examination and reflective inquiry expose assumptions",
      "Distinguish intellectual virtues from indiscriminate skepticism"
    ],
    "sections": [
      [
        "The difference between defending a belief and examining it",
        [
          "Consider two people who disagree about whether a particular educational policy is worth adopting. Both are intelligent, both have read extensively, and both can offer reasons for their positions. Yet one seeks only evidence that will strengthen a position already adopted, while the other is willing to discover that the position is mistaken. What separates these two people is not necessarily their knowledge or their intelligence. It is the purpose for which they employ their intelligence.",
          "Critical thinking is the disciplined examination of beliefs, reasons and judgments in light of standards that make them answerable to correction. The word critical does not mean hostile. A person can think critically about a proposal and ultimately conclude that it is excellent. Likewise, a person who rejects every proposed explanation is not necessarily thinking critically. Indiscriminate distrust can be as unreflective as indiscriminate acceptance.",
          "Socrates' description of his inquiry in Plato's Apology gives this distinction a historical depth. The difficulty with those who claim wisdom is not simply that they possess false beliefs. It is that they may lack awareness of the limits of their understanding. The inquiry turns toward one's own convictions as much as toward the convictions of others.",
          "Imagine that the policy in question is a requirement that every university student complete an examination without access to notes. One instructor defends the requirement because examinations should demonstrate independent knowledge; another objects that professionals routinely consult reference materials. Neither consideration settles the matter. We first need to distinguish the purpose of the examination from the means chosen to achieve it. If the purpose is to assess immediate recall, removing notes may be appropriate. If the purpose is to assess the ability to evaluate unfamiliar evidence, the same restriction may be less useful. A disagreement that initially appears to concern educational values may partly concern the meaning of competence.",
          "This is why critical thinking often begins before the evaluation of evidence. We must identify the question to which the evidence is supposed to provide an answer. A study showing that students remember more facts after closed-book examinations would bear on one question, but it would not by itself establish that those examinations produce better professional judgment. The study could be accurate and the inference drawn from it mistaken. Reasoning well requires attention to the relationship between a claim and the grounds offered for it.",
          "There is also a distinction between the origin of a belief and its justification. I might first believe a mathematical proposition because a teacher told me it was true, and later understand a proof of it. The historical explanation of how I acquired the belief differs from the reasons that now warrant it. Conversely, discovering that a belief originated in a prejudice gives us reason to investigate its grounds, but does not by itself demonstrate that the proposition is false. We must still examine what supports it.",
          "One way of recognizing inquiry is to ask what would count against a judgment. This does not mean that every philosophical claim must be refutable by a single observation. A moral principle, for example, might be challenged by a counterexample, an internal inconsistency or a conflict with another well-supported principle. Different questions call for different forms of criticism. What matters is that the thinker can distinguish a genuine difficulty from a mere expression of opposition."
        ]
      ],
      [
        "Socrates and the discovery of ignorance",
        [
          "In Plato's Apology, Socrates recounts how an oracle at Delphi declared that no one was wiser than he was. The report puzzled him because he did not regard himself as possessing wisdom. His response was not simply to accept the declaration or dismiss it. He sought to understand it by examining people reputed to be wise. In the account at 20e–23b, he describes encounters with politicians, poets and craftsmen. His treatment of the craftsmen is particularly instructive: he recognizes that they possess knowledge he lacks, while questioning the movement from competence in a particular craft to claims of wisdom in other matters.",
          "The distinction remains familiar. Someone may be an excellent engineer without possessing special insight into the moral permissibility of a technology. Likewise, a philosopher's training in argumentation does not establish competence in interpreting a medical scan. The Socratic problem is not expertise itself, but the failure to recognize its boundaries. A person may know a great deal and nevertheless misunderstand what that knowledge entitles them to conclude.",
          "Consider how a Socratic conversation might proceed when someone claims that fairness requires treating everyone identically. We could ask whether a fair examination should provide identical conditions to a student who cannot see the printed questions. If the speaker accepts a reasonable accommodation, the original formulation may require revision. Perhaps fairness requires equal consideration rather than identical treatment. The example is not a proof of a complete theory of justice. It shows how examining a particular case can reveal a distinction hidden by a familiar generalization.",
          "This practice is sometimes called the elenchus, a method of examination in which questions expose tensions among a person's commitments. It is not identical to all philosophical inquiry, and identifying an inconsistency does not tell us automatically which commitment to abandon. Its value lies in making the difficulty visible. A successful exchange can leave both participants with a better question even when neither has a final answer."
        ]
      ],
      [
        "Intellectual autonomy and the need for other people",
        [
          "It is tempting to understand intellectual autonomy as the refusal to accept anyone else's judgment. But almost everything we know about distant places, history and specialized sciences depends upon others. A person who insisted on verifying every astronomical observation personally would possess much less justified knowledge, not necessarily more.",
          "Autonomy is better understood as the responsible exercise of judgment. We can have good reasons for trusting an expert without possessing that expert's abilities. What matters is whether the trust is appropriate to the claim, whether there are relevant counterindications, and whether we remain able to revise it. An independent thinker need not be an intellectually isolated person.",
          "John Dewey's account of reflective thought emphasizes the movement from a difficulty toward inquiry into its conditions and possible resolution. A judgment is not improved simply by thinking about it for a longer time. It is improved by asking questions that bring relevant evidence and alternatives into view.",
          "Suppose a historian tells us that a manuscript was written in the seventeenth century. Most readers cannot independently date the paper or interpret every feature of the handwriting. They can nevertheless examine whether the historian works in the relevant field, whether the dating method is explained, and whether other investigators have raised substantial objections. The appropriate degree of scrutiny depends on the significance of the claim and the availability of further evidence. Intellectual autonomy does not require reproducing an entire discipline before learning from it.",
          "The opposite mistake is to treat independence as a guarantee of accuracy. A person can construct an explanation entirely alone and be wrong. Independent judgment is valuable because it makes our commitments answerable to reasons we can examine, not because a belief becomes more reliable merely by being unusual. This is especially important when we encounter communities that regard disagreement with established knowledge as evidence of intellectual courage. Courage may be required to challenge an established view, but courage is not evidence that the challenge is correct.",
          "In Democracy and Education, chapters 11 and 12, Dewey connects thinking with the difficulties encountered in experience. Consider a teacher whose students appear to understand a topic during discussion but repeatedly misunderstand it in unfamiliar cases. The teacher might initially attribute the problem to inadequate effort. Reflective inquiry begins when this explanation becomes a question rather than a settled answer. Perhaps the examples are too similar, or the assessment tests a skill that was never practiced. Trying a different example and examining the result can help distinguish these possibilities.",
          "The point is not that every inquiry follows a fixed sequence. Rather, a difficulty can transform an ordinary habit into an object of examination. Where previously we acted on an assumption, we now consider its grounds and consequences. The ability to recognize such occasions is itself an intellectual achievement."
        ]
      ],
      [
        "Rational inquiry as a way of living",
        [
          "Imagine that a carefully conducted investigation challenges a belief that has been important to your understanding of yourself. You might recognize the strength of the evidence while feeling reluctant to accept its implications. This distinction between what we have reason to believe and what we want to believe will recur throughout the volume.",
          "Intellectual humility is not the belief that one's own judgments are worthless. It is the recognition that even a well-grounded judgment may have limits. A confident conclusion can be reasonable when the evidence is strong, while a tentative conclusion can be reasonable when the evidence is incomplete. In both cases the confidence should reflect the grounds, rather than the importance of appearing certain.",
          "Intellectual humility needs to be distinguished from an indiscriminate lowering of confidence. If a student has correctly demonstrated a simple mathematical result, it would not be a virtue to treat an unsupported denial as equally credible. Humility instead concerns the relation between the strength of one's judgment and the strength of its grounds. It includes recognizing when a criticism merits attention and when a demand for further proof imposes an unreasonable standard.",
          "Other intellectual virtues help sustain inquiry. Intellectual courage can enable us to consider an unwelcome conclusion; intellectual perseverance can keep us investigating a problem after an attractive answer has failed; intellectual charity can help us understand an opposing argument in its strongest plausible form. These dispositions can also come into tension. Perseverance can become stubbornness, charity can become an excuse for ignoring a genuine defect, and courage can become a preference for controversy. Judgment is required in exercising the virtues themselves.",
          "Consider a person who has long maintained that a particular charitable program is effective. A new evaluation suggests that it produces fewer benefits than previously believed. The person has at least three distinguishable commitments: a belief about the program's effectiveness, a moral concern for its beneficiaries, and a personal attachment to the organization. Revising the first commitment does not require abandoning the second. Indeed, the moral concern may provide a reason to investigate alternative programs. Recognizing this separation can make correction less threatening without making truth subordinate to comfort.",
          "There are times when inquiry must end provisionally because action cannot wait. A committee may need to decide before all the relevant research is available. It can identify what is reasonably established, what remains disputed and what evidence would justify revisiting the decision. Such a judgment is neither a claim to certainty nor an abandonment of rational standards. It is an attempt to act responsibly under the conditions in which human beings actually live.",
          "The aim of this volume is not to teach a collection of tricks for winning arguments. It is to develop the ability to distinguish good reasons from merely attractive ones, to understand why that distinction matters, and to exercise judgment when our knowledge is incomplete. We begin with the relationship between belief, evidence and reasons."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Plato, Apology 20e–23b; John Dewey, Democracy and Education (1916), chapters 11–12.",
      "url": "https://www.gutenberg.org/ebooks/852"
    },
    "readingAnalysis": "Compare Dewey's account of reflective inquiry with Socrates' examination of purported wisdom. Why is inquiry more than either passive acceptance or automatic rejection?",
    "references": [
      [
        "Plato, Apology (primary)",
        "https://www.gutenberg.org/ebooks/1656"
      ],
      [
        "John Dewey (secondary; SEP)",
        "https://plato.stanford.edu/entries/dewey/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Beliefs, Evidence and Reasons",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-02"
      ],
      [
        "Related reading: Philosophical Inquiry and the Examined Life",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-02"
      ],
      [
        "Related reading: Education, indoctrination and epistemic autonomy",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-education-01"
      ]
    ],
    "summary": [
      "Critical thinking makes beliefs answerable to reasons and correction. Socratic examination reveals tensions and the limits of expertise; Deweyan inquiry turns difficulties into questions that can be investigated. Intellectual autonomy is compatible with justified reliance on others. Intellectual virtues support confidence calibrated to evidence and responsible provisional judgment."
    ],
    "checks": [
      {
        "id": "critical-01-v3-q1",
        "section": 0,
        "concept": "Purpose of inquiry",
        "question": "Which response best illustrates critical thinking?",
        "options": [
          "Seek evidence that might challenge one's own proposal.",
          "Reject a proposal whenever its assumptions are contested.",
          "Develop a defense of one's preferred conclusion.",
          "Accept a proposal when its advocate is articulate."
        ],
        "answer": 0,
        "feedback": [
          "Correction is an aim of critical inquiry.",
          "A challenge warrants examination, not automatic rejection.",
          "Defense alone need not expose the belief to correction.",
          "Articulation does not establish support."
        ],
        "hint": "Consider what would make a person revise a judgment.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v3-q2",
        "section": 2,
        "concept": "Autonomy",
        "question": "A non-specialist trusts a specialist after checking relevant expertise and independent evidence. What follows?",
        "options": [
          "Reliance on testimony undermines intellectual autonomy.",
          "Responsible reliance can exercise intellectual autonomy.",
          "Expertise makes checking unnecessary in this domain.",
          "The recipient gains the specialist's competence."
        ],
        "answer": 1,
        "feedback": [
          "Reasoned reliance can be consistent with autonomy.",
          "The decision to trust is itself subject to rational judgment.",
          "Expert testimony is defeasible, not infallible.",
          "Acquiring information does not transfer technical expertise."
        ],
        "hint": "Distinguish reliance from uncritical submission.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v3-q3",
        "section": 3,
        "concept": "Humility",
        "question": "A researcher has strong evidence but acknowledges an outstanding uncertainty. What is the most appropriate assessment?",
        "options": [
          "Uncertainty shows the researcher lacks good grounds.",
          "Confidence requires excluding possible errors.",
          "Strong confidence can be warranted yet revisable.",
          "Humility requires suspending the conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Strong grounds can coexist with uncertainty.",
          "Reasonable confidence need not require infallibility.",
          "Confidence may reflect evidence without becoming dogmatic.",
          "Suspension is not warranted merely by residual uncertainty."
        ],
        "hint": "Consider whether confidence and revisability can coexist.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v3-q4",
        "section": 3,
        "concept": "Transfer",
        "question": "Which habit is most consistent with the purpose of this volume?",
        "options": [
          "Evaluate disagreement by the skill of its participants.",
          "Avoid forming beliefs about personally important issues.",
          "Develop the strongest defense of one's initial view.",
          "Identify evidence that would warrant revising one's belief."
        ],
        "answer": 3,
        "feedback": [
          "Intelligence does not settle the truth of a claim.",
          "Personal significance calls for scrutiny, not abandonment.",
          "A defense is insufficient if contrary evidence is ignored.",
          "This makes the judgment answerable to potential correction."
        ],
        "hint": "Focus on the relationship between reasons and correction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-01-v4-q5",
        "section": 0,
        "concept": "Question identification",
        "question": "A study finds that closed-book exams improve factual recall compared with open-book exams. Which broader conclusion needs further evidence?",
        "options": [
          "They produced greater factual recall in the study.",
          "They outperformed open-book exams on the recall measure.",
          "They improve professional judgment in unfamiliar cases.",
          "The study can compare the two formats on its recall test."
        ],
        "answer": 2,
        "feedback": [
          "The question asks for a broader claim that goes beyond the reported recall finding.",
          "The question asks for a broader claim that goes beyond the reported recall finding.",
          "Recall is distinct from professional judgment; a transfer claim requires further evidence.",
          "The question asks for a broader claim that goes beyond the reported recall finding."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q6",
        "section": 0,
        "concept": "Origin and justification",
        "question": "A belief was initially acquired from an unreliable source but is later independently proved. Which assessment follows?",
        "options": [
          "Its current grounds can justify it.",
          "Its origin makes it permanently false.",
          "Its proof establishes the source's reliability.",
          "Its acquisition and proof are equivalent."
        ],
        "answer": 0,
        "feedback": [
          "Current warrant can differ from historical origin.",
          "An origin does not determine truth.",
          "A single true claim does not establish reliability.",
          "Acquisition and justification are distinct."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q7",
        "section": 1,
        "concept": "Socratic examination",
        "question": "A person claims fairness always requires identical treatment, but accepts accommodations for disability. What has the discussion established?",
        "options": [
          "Identical treatment is never appropriate.",
          "Every accommodation is necessarily fair.",
          "The person has abandoned concern for equality.",
          "The original principle needs clarification."
        ],
        "answer": 3,
        "feedback": [
          "The example does not exclude identical treatment in other cases.",
          "The merits of each accommodation remain open.",
          "Equal consideration may motivate the revision.",
          "The commitments reveal a tension requiring examination."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q8",
        "section": 1,
        "concept": "Limits of expertise",
        "question": "An engineer understands a device's operation but asserts that its use is morally permissible. What should a critic examine?",
        "options": [
          "Whether engineering is a genuine discipline.",
          "Whether the moral conclusion has adequate grounds.",
          "Whether the device was invented recently.",
          "Whether technical knowledge should be discarded."
        ],
        "answer": 1,
        "feedback": [
          "The issue is the scope of expertise.",
          "Technical competence alone does not establish moral permissibility.",
          "Age does not settle the ethical question.",
          "Technical facts may be relevant to the moral inquiry."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q9",
        "section": 1,
        "concept": "Elenchus",
        "question": "A conversation exposes two inconsistent commitments. What does this result establish?",
        "options": [
          "At least one commitment needs revision.",
          "The earlier commitment must be abandoned.",
          "The later commitment must be retained.",
          "The questioner has proved a rival theory."
        ],
        "answer": 0,
        "feedback": [
          "Inconsistency requires revision somewhere.",
          "Priority in time does not settle which to revise.",
          "The later claim is not automatically preferable.",
          "Exposing inconsistency does not prove a rival account."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q10",
        "section": 2,
        "concept": "Reflective inquiry",
        "question": "Students perform well on familiar examples but poorly on unfamiliar ones. Which response best reflects Dewey's approach?",
        "options": [
          "Increase the existing exercises without investigating.",
          "Treat familiar performance as decisive evidence.",
          "Investigate whether practice supports transfer.",
          "Attribute the difference to student character."
        ],
        "answer": 2,
        "feedback": [
          "Repeating practice assumes the explanation.",
          "The unfamiliar cases pose a difficulty.",
          "Inquiry tests competing explanations of the difficulty.",
          "Character is an unsupported explanation."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q11",
        "section": 2,
        "concept": "Autonomy",
        "question": "A reader accepts a historian's dating of a manuscript after examining the method and relevant objections. What does the case illustrate?",
        "options": [
          "Autonomy requires firsthand dating of manuscripts.",
          "Responsible judgment can include reliance on testimony.",
          "Agreement with a historian establishes certainty.",
          "Specialized testimony eliminates the need for criticism."
        ],
        "answer": 1,
        "feedback": [
          "Independent replication is not always necessary.",
          "The reliance is itself rationally assessed.",
          "Agreement is compatible with error.",
          "Testimony remains open to correction."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q12",
        "section": 3,
        "concept": "Intellectual virtues",
        "question": "A researcher persists with a hypothesis despite increasingly strong contrary evidence. Which distinction is most relevant?",
        "options": [
          "Courage and intellectual independence.",
          "Charity and interpretive accuracy.",
          "Confidence and public disagreement.",
          "Perseverance and stubbornness."
        ],
        "answer": 3,
        "feedback": [
          "Neither directly captures refusal to revise.",
          "The issue is not interpretation of a rival.",
          "Public disagreement does not explain the persistence.",
          "Perseverance becomes stubborn when it resists warranted correction."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q13",
        "section": 3,
        "concept": "Belief revision",
        "question": "An evaluation undermines a donor's belief that a program is effective. Which response preserves the distinction between factual and moral commitments?",
        "options": [
          "Reconsider the program while retaining concern for beneficiaries.",
          "Reject the evaluation to preserve the moral commitment.",
          "Abandon concern because the program may be ineffective.",
          "Accept effectiveness as a matter of personal preference."
        ],
        "answer": 0,
        "feedback": [
          "The factual judgment can change while the moral concern persists.",
          "Moral concern does not warrant rejecting evidence.",
          "The moral concern need not depend on this program.",
          "Effectiveness is a factual question."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v4-q14",
        "section": 3,
        "concept": "Provisional judgment",
        "question": "A committee must act before all relevant evidence is available. Which procedure is most defensible?",
        "options": [
          "Delay every decision until certainty is attained.",
          "Treat the available evidence as conclusive.",
          "State the grounds and conditions for revision.",
          "Choose the proposal with the strongest advocate."
        ],
        "answer": 2,
        "feedback": [
          "Action may be required before certainty.",
          "Incomplete evidence does not become conclusive.",
          "This makes a provisional decision accountable to reasons.",
          "Advocacy skill does not establish merit."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-01-v4-q15",
        "section": 0,
        "concept": "Standards of criticism",
        "question": "Which objection most directly challenges a general moral principle?",
        "options": [
          "Its author has an unpopular reputation.",
          "Its wording is unfamiliar to the reader.",
          "Its defenders disagree about unrelated matters.",
          "It conflicts with a defensible counterexample."
        ],
        "answer": 3,
        "feedback": [
          "Reputation is not itself a refutation.",
          "Unfamiliar wording does not show error.",
          "Unrelated disagreements do not bear on the principle.",
          "A relevant counterexample can motivate revision."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-01-v4-q16",
        "section": 3,
        "concept": "Calibrated confidence",
        "question": "A student has a valid proof and receives an unsupported denial of its conclusion. What does intellectual humility require?",
        "options": [
          "Treat both positions as equally credible.",
          "Remain open to a specific defect in the proof.",
          "Withdraw the conclusion until consensus develops.",
          "Assume the critic lacks intellectual ability."
        ],
        "answer": 1,
        "feedback": [
          "Equal credibility is not warranted by denial alone.",
          "A warranted conclusion can remain revisable.",
          "Consensus is not required for deductive warrant.",
          "The critic's ability is not at issue."
        ],
        "hint": "Identify the distinction that matters to the reasoning in this case.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-01-q1",
        "section": 0,
        "concept": "Purpose of inquiry",
        "question": "Which response best illustrates critical thinking?",
        "options": [
          "Ask whether the evidence could show one's favored proposal is mistaken.",
          "Reject the proposal because others support it.",
          "Gather persuasive evidence only for one's initial view.",
          "Accept the proposal because its advocate is articulate."
        ],
        "answer": 0,
        "feedback": [
          "The aim is truth-directed examination rather than defense.",
          "Automatic opposition need not involve examination.",
          "One-sided search can insulate a belief from correction.",
          "Articulation is not by itself evidential support."
        ],
        "hint": "Consider what would make a person revise a judgment.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-q2",
        "section": 1,
        "concept": "Autonomy",
        "question": "A non-specialist trusts a specialist after checking relevant expertise and independent evidence. What follows?",
        "options": [
          "The non-specialist has surrendered all intellectual autonomy.",
          "Reasoned reliance can be an exercise of autonomy.",
          "Expertise guarantees that the conclusion is true.",
          "The non-specialist now possesses the specialist's practical skill."
        ],
        "answer": 1,
        "feedback": [
          "Responsible trust is consistent with independence of judgment.",
          "The reliance itself is subject to rational assessment.",
          "Experts can make mistakes.",
          "Trust does not transfer technical competence."
        ],
        "hint": "Distinguish reliance from uncritical submission.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-q3",
        "section": 2,
        "concept": "Humility",
        "question": "A researcher has strong evidence but acknowledges an outstanding uncertainty. What is the most appropriate assessment?",
        "options": [
          "Acknowledging uncertainty makes the research worthless.",
          "Confidence is irrational unless error is impossible.",
          "Confidence may be justified while remaining revisable.",
          "Intellectual humility requires withholding every conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Uncertainty can be compatible with substantial evidence.",
          "Knowledge and reasonable belief need not be infallible.",
          "Confidence can be proportionate to evidence and open to correction.",
          "Humility does not require universal suspension."
        ],
        "hint": "Consider whether confidence and revisability can coexist.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-q4",
        "section": 2,
        "concept": "Transfer",
        "question": "Which habit is most consistent with the purpose of this volume?",
        "options": [
          "Treat disagreements as contests of intelligence.",
          "Avoid beliefs on questions that matter personally.",
          "Use elaborate vocabulary to make arguments impressive.",
          "Identify what evidence would count against one's conclusion."
        ],
        "answer": 3,
        "feedback": [
          "The goal is not victory over an opponent.",
          "Personal importance does not itself defeat inquiry.",
          "Technical language cannot substitute for reasons.",
          "A willingness to recognize adverse evidence supports correction."
        ],
        "hint": "Focus on the relationship between reasons and correction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-01-v2-q1",
        "section": 0,
        "concept": "Purpose of inquiry",
        "question": "Which response best illustrates critical thinking?",
        "options": [
          "Seek evidence that might challenge one's own proposal.",
          "Reject the proposal whenever its assumptions are contested.",
          "Develop the most persuasive defense of one's preferred conclusion.",
          "Accept the proposal if its advocate has carefully considered it."
        ],
        "answer": 0,
        "feedback": [
          "The aim is truth-directed examination rather than defense.",
          "Automatic opposition need not involve examination.",
          "One-sided search can insulate a belief from correction.",
          "Articulation is not by itself evidential support."
        ],
        "hint": "Consider what would make a person revise a judgment.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v2-q2",
        "section": 1,
        "concept": "Autonomy",
        "question": "A non-specialist trusts a specialist after checking relevant expertise and independent evidence. What follows?",
        "options": [
          "Reliance on another person's judgment undermines autonomy.",
          "Responsible reliance can exercise intellectual autonomy.",
          "Specialized expertise removes the possibility of error.",
          "The recipient acquires the same competence as the specialist."
        ],
        "answer": 1,
        "feedback": [
          "Responsible trust is consistent with independence of judgment.",
          "The reliance itself is subject to rational assessment.",
          "Experts can make mistakes.",
          "Trust does not transfer technical competence."
        ],
        "hint": "Distinguish reliance from uncritical submission.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v2-q3",
        "section": 2,
        "concept": "Humility",
        "question": "A researcher has strong evidence but acknowledges an outstanding uncertainty. What is the most appropriate assessment?",
        "options": [
          "Acknowledging uncertainty shows that the researcher lacks sufficient grounds.",
          "Confidence requires a method that excludes the possibility of error.",
          "Confidence can be warranted yet revisable.",
          "Humility requires suspending judgment until competing explanations are eliminated."
        ],
        "answer": 2,
        "feedback": [
          "Uncertainty can be compatible with substantial evidence.",
          "Knowledge and reasonable belief need not be infallible.",
          "Confidence can be proportionate to evidence and open to correction.",
          "Humility does not require universal suspension."
        ],
        "hint": "Consider whether confidence and revisability can coexist.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-01-v2-q4",
        "section": 2,
        "concept": "Transfer",
        "question": "Which habit is most consistent with the purpose of this volume?",
        "options": [
          "Treat disagreement as a contest between competing intellectual abilities.",
          "Avoid forming beliefs about personally significant controversies.",
          "Use sophisticated concepts to strengthen a favored interpretation.",
          "Identify evidence that would warrant revising one's belief."
        ],
        "answer": 3,
        "feedback": [
          "The goal is not victory over an opponent.",
          "Personal importance does not itself defeat inquiry.",
          "Technical language cannot substitute for reasons.",
          "A willingness to recognize adverse evidence supports correction."
        ],
        "hint": "Focus on the relationship between reasons and correction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-02",
    "title": "Beliefs, Evidence and Reasons",
    "objectives": [
      "Separate truth, belief and evidential support",
      "Distinguish epistemic reasons from reasons for action and recognize defeaters"
    ],
    "sections": [
      [
        "Being convinced and being justified",
        [
          "Someone believes that a bridge is safe because crossing it would make a journey much shorter. Another believes that it is safe because an inspection has found its structure sound. Both beliefs may turn out to be true. But the convenience of crossing a bridge is not evidence that the bridge will bear one's weight. It is a reason for wanting the bridge to be safe.",
          "An epistemic reason is a consideration that counts in favor of believing a proposition to be true. A practical reason counts in favor of performing an action. These can be related without being identical. If the bridge is safe, that fact can be a reason to cross it; wishing to cross it is not a reason to believe it is safe.",
          "The distinction helps explain why sincerity is insufficient for justification. W. K. Clifford opens The Ethics of Belief with a shipowner who suppresses doubts about the condition of a vessel. Clifford asks us to consider whether the owner's responsibility for the belief would change if the voyage happened to end safely. The example challenges the tendency to evaluate intellectual conduct solely by its outcome.",
          "The bridge example reveals a distinction between the psychological state of being convinced and the normative question of whether conviction is warranted. A belief is true if things are as the belief represents them to be. Justification concerns the grounds for holding it. We may possess one without the other: a person who guesses the correct answer has a true belief, but a lucky guess does not supply the same warrant as a calculation. Conversely, someone who consults a reliable timetable may reasonably expect a train that has just been canceled without notice. The expectation can be justified even though false.",
          "Clifford's shipowner is an especially useful case because the owner's responsibility does not depend on the outcome of the voyage. In the opening of The Ethics of Belief, the owner quiets his doubts rather than examining the ship adequately. The thought experiment invites us to distinguish an outcome from the quality of the inquiry that preceded it. A safe arrival would not retroactively improve the grounds on which he acted. The lesson is not that responsible inquiry guarantees success; it is that success does not establish responsible inquiry.",
          "There is a further distinction between having evidence available and believing on the basis of it. Imagine that an investigator possesses a reliable inspection report but believes the bridge safe solely because its designer is a friend. The investigator may have evidence that could justify the belief without actually reasoning from that evidence. Philosophers distinguish propositional justification from doxastic justification to capture this difference. The former concerns whether one has adequate grounds for believing a proposition; the latter concerns whether the belief is held in an appropriate relation to those grounds."
        ]
      ],
      [
        "What makes something evidence?",
        [
          "Suppose a person claims that a missing letter was delivered to the wrong address. A delivery photograph showing an unfamiliar entrance provides some evidence for the claim. A neighbor's report that a letter bearing the correct name arrived nearby may provide further support. The evidence matters because these observations are more readily explained if the claim is true than if it is false.",
          "Evidence can also support several competing explanations. An unfamiliar photograph could be an incorrectly attached photograph of a different delivery. The report might concern another letter. We should distinguish the question of whether an observation supports a hypothesis from the question of whether it establishes the hypothesis sufficiently for the conclusion we wish to draw.",
          "The mere absence of evidence may or may not count against a claim. If a thorough search of an expected location fails to reveal a large object, the failure matters. If nobody has searched the location, the absence of a report tells us much less. What makes missing evidence significant is a reason to expect the evidence would have appeared had the hypothesis been true.",
          "Evidence need not be conclusive in order to matter. A wet pavement supports the hypothesis that it rained, but may also be explained by a sprinkler. If the pavement is wet on every street in the neighborhood, the rain hypothesis gains relative support. If the sky is clear, that does not necessarily rule out earlier rain. Inquiry becomes more informative as we identify observations that discriminate among alternatives rather than accumulating facts that are equally compatible with all of them.",
          "Philosophers disagree about the structure of justification. Foundationalists hold that some justified beliefs do not receive their justification by inference from further beliefs; coherentists emphasize relations among beliefs in a system. Reliabilist accounts emphasize the truth-conduciveness of belief-forming processes. These are families of views, not mutually exclusive answers to every question. A coherent story may be fictional, an observation may be misinterpreted, and a reliable process may fail in a particular case. The disagreements remind us that providing a reason and explaining why it is a good reason are distinct philosophical tasks."
        ]
      ],
      [
        "Truth, justification and the responsibility to inquire",
        [
          "A person claims that a manuscript was written by a famous author. What must be established before others should accept the attribution? The burden of proof is not a permanent property of a person or a political position. It depends on what is being asserted, what evidence is already shared, and the standards appropriate to the inquiry. A challenger who asserts a rival authorship also acquires a responsibility to support that claim. One need not prove a rival attribution merely to show that the original evidence is inadequate.",
          "William James, in The Will to Believe, considers circumstances in which an option may be living, forced and momentous while the evidence cannot decide it in advance. His argument is not a license to believe whatever is comforting. The contrast with Clifford raises a difficult question: are there circumstances in which withholding belief has consequences of its own? Consider whether trust can help make a friendship possible, where evidence of the friend's future conduct is necessarily incomplete. We should distinguish the practical decision to enter the relationship from certainty about the friend's reliability.",
          "The significance of a decision can affect the level of assurance we seek before acting. A faint indication of a structural defect might justify inspecting a bridge but not declaring it unsafe. This does not mean that the probability of the defect changes with the cost of the inspection. It means that the threshold for a particular action can differ from the threshold for accepting a proposition. The distinction between epistemic and practical reasons helps prevent caution from turning into an unsupported accusation."
        ]
      ],
      [
        "When evidence changes its meaning",
        [
          "Imagine learning that the delivery photograph was drawn from a malfunctioning archive. This need not show that the letter went to the correct address. It instead undermines the connection between the photograph and the claim. An undercutting defeater attacks the support supplied by a reason. A rebutting defeater supplies evidence against the proposition itself.",
          "This distinction is important because changing one's mind does not always involve accepting the opposite conclusion. Sometimes the rational response is to suspend judgment while investigating further. If a witness proves unreliable, we may lose our reason to accept the witness's report without gaining a reason to believe the report false.",
          "Return to the delivery example. Suppose the courier provides a new photograph with a timestamp that matches another delivery. The original photograph is now suspect, but we have not established where the letter actually went. An independent record showing that the recipient signed for it would be different: it would supply evidence directly against the claim of misdelivery. These two forms of correction explain why rational revision may involve suspension rather than reversal.",
          "Consider a second complication. A witness initially appears reliable, but later evidence undermines the allegation that the witness had a poor view. The defeater may itself be defeated. Rational inquiry can therefore involve several layers of revision. We should not keep subtracting confidence simply because objections have been voiced; we must examine whether the objections are themselves well supported. The goal is neither to defend a favored conclusion indefinitely nor to change beliefs whenever challenged. It is to make the extent of our commitment answerable to the quality of the evidence.",
          "The degree of justification appropriate to a conclusion can also depend on how much the conclusion claims. Evidence that one letter was misplaced does not establish that the delivery service is generally unreliable. The stronger generalization requires broader support. The task of critical thinking is partly to match the scope of our conclusions to the scope of our reasons. In the next chapter we examine how those reasons are organized into arguments."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "W. K. Clifford, The Ethics of Belief (1877), part I, opening shipowner example.",
      "url": "https://infidels.org/library/historical/w-k-clifford-ethics-of-belief/"
    },
    "readingAnalysis": "Consider why Clifford's criticism concerns how a belief was formed, not merely whether it happens to be true. The full ethical principle he defends remains open to philosophical disagreement.",
    "references": [
      [
        "Epistemology (secondary; SEP)",
        "https://plato.stanford.edu/entries/epistemology/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: The Anatomy of an Argument",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-03"
      ],
      [
        "Related reading: The Nature of Knowledge",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-09"
      ],
      [
        "Related reading: Knowledge, epistemic luck and safety",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-epistemology-01"
      ]
    ],
    "summary": [
      "Truth, justification and the psychological force of conviction are distinct; epistemic reasons support beliefs, while practical reasons support actions.",
      "Evidence is informative when it discriminates among hypotheses. The burden of proof depends on the claim and context.",
      "Rebutting and undercutting defeaters call for different forms of belief revision; a defeater may itself be defeated."
    ],
    "checks": [
      {
        "id": "critical-02-v3-q1",
        "section": 0,
        "concept": "Epistemic reasons",
        "question": "Which consideration bears directly on whether a bridge is safe?",
        "options": [
          "A shorter crossing would benefit local residents.",
          "A recent inspection found no structural defects.",
          "The bridge is the travelers' preferred route.",
          "An alternative route is costly to maintain."
        ],
        "answer": 1,
        "feedback": [
          "Convenience concerns the desirability of crossing.",
          "Inspection bears on the physical condition of the bridge.",
          "Preference is not evidence of structural safety.",
          "Maintenance costs do not establish this bridge's safety."
        ],
        "hint": "Ask which reason bears on the truth of the proposition.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v3-q2",
        "section": 1,
        "concept": "Evidence",
        "question": "A careful search finds no large object in a small empty room. Why is this significant?",
        "options": [
          "Missing evidence generally establishes falsity.",
          "The search defines the meaning of the object.",
          "A search would likely have detected the object.",
          "Negative reports are stronger than positive ones."
        ],
        "answer": 2,
        "feedback": [
          "Non-detection matters only under appropriate conditions.",
          "The search concerns existence, not the concept's meaning.",
          "That makes the failed search evidence against presence.",
          "Evidential strength depends on the circumstances."
        ],
        "hint": "Consider expected evidence under the hypothesis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v3-q3",
        "section": 3,
        "concept": "Defeaters",
        "question": "A photograph supporting a delivery claim is found to be mislabeled. What kind of defeater is this?",
        "options": [
          "An undercutting defeater.",
          "A necessary condition.",
          "A rebutting defeater.",
          "An independent confirmation."
        ],
        "answer": 0,
        "feedback": [
          "The discovery undermines the photograph's support.",
          "It is not a requirement for the delivery event.",
          "The discovery need not directly support the opposite claim.",
          "It reduces rather than adds support."
        ],
        "hint": "Distinguish attacking a claim from attacking its evidence.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v3-q4",
        "section": 3,
        "concept": "Scope",
        "question": "One verified delivery error most directly supports which conclusion?",
        "options": [
          "The delivery industry has become unreliable.",
          "This service is less reliable than its competitors.",
          "The service is generally unreliable.",
          "At least one delivery was handled incorrectly."
        ],
        "answer": 3,
        "feedback": [
          "A single case does not establish an industry-wide trend.",
          "Comparison requires evidence about other providers.",
          "One failure does not establish a general rate.",
          "This is the limited conclusion supported directly."
        ],
        "hint": "Do not generalize further than the observation warrants.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-02-v4-q5",
        "section": 0,
        "concept": "Truth and justification",
        "question": "A commuter consults a reliable schedule, unaware that a train has just been canceled. Which judgment is warranted?",
        "options": [
          "The expectation was true but unjustified.",
          "The cancellation made the earlier evidence irrelevant.",
          "The schedule's reliability guarantees the expectation.",
          "The expectation was justified but false."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Justification and truth are distinct; reasonable evidence can mislead.",
          "Not quite. Justification and truth are distinct; reasonable evidence can mislead.",
          "Not quite. Justification and truth are distinct; reasonable evidence can mislead.",
          "Justification and truth are distinct; reasonable evidence can mislead."
        ],
        "hint": "Focus on truth and justification and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q6",
        "section": 0,
        "concept": "Doxastic justification",
        "question": "A researcher owns good evidence but believes a claim solely because a friend endorses it. What is missing?",
        "options": [
          "A source of potentially relevant evidence.",
          "A proper evidential basis for believing it.",
          "A true proposition to serve as the conclusion.",
          "A practical motive for consulting the friend."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Having grounds and actually basing a belief on them are different.",
          "Having grounds and actually basing a belief on them are different.",
          "Not quite. Having grounds and actually basing a belief on them are different.",
          "Not quite. Having grounds and actually basing a belief on them are different."
        ],
        "hint": "Focus on doxastic justification and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q7",
        "section": 1,
        "concept": "Discriminating evidence",
        "question": "Two hypotheses predict the same observation. Which additional evidence would help choose between them?",
        "options": [
          "Evidence equally expected under either hypothesis.",
          "Evidence predicted more strongly by one hypothesis.",
          "Evidence that establishes an unrelated proposition.",
          "Evidence consistent with both hypotheses' predictions."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Differential predictions help distinguish rival hypotheses.",
          "Differential predictions help distinguish rival hypotheses.",
          "Not quite. Differential predictions help distinguish rival hypotheses.",
          "Not quite. Differential predictions help distinguish rival hypotheses."
        ],
        "hint": "Focus on discriminating evidence and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q8",
        "section": 1,
        "concept": "Coherence",
        "question": "A consistent fictional account explains every event in a novel. What does this illustrate?",
        "options": [
          "An internally coherent account must be factual.",
          "A fictional account cannot have internal coherence.",
          "An account becomes true when it explains its events.",
          "A coherent account need not describe reality."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Internal consistency is not sufficient for correspondence with reality.",
          "Not quite. Internal consistency is not sufficient for correspondence with reality.",
          "Not quite. Internal consistency is not sufficient for correspondence with reality.",
          "Internal consistency is not sufficient for correspondence with reality."
        ],
        "hint": "Focus on coherence and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q9",
        "section": 2,
        "concept": "Burden of proof",
        "question": "A historian doubts an attribution because the document lacks provenance. What must the historian establish to challenge it?",
        "options": [
          "That the existing evidence fails to warrant attribution.",
          "That a particular alternative author wrote the text.",
          "That the historian's preferred account is certainly true.",
          "That the original claimant knew the attribution was false."
        ],
        "answer": 0,
        "feedback": [
          "A challenge to warrant need not prove a competing attribution.",
          "Not quite. A challenge to warrant need not prove a competing attribution.",
          "Not quite. A challenge to warrant need not prove a competing attribution.",
          "Not quite. A challenge to warrant need not prove a competing attribution."
        ],
        "hint": "Focus on burden of proof and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q10",
        "section": 2,
        "concept": "Belief and action",
        "question": "A small chance of a leak warrants inspecting a pipe. What follows about the leak?",
        "options": [
          "Inspection makes the leak more probable.",
          "Inspection warrants belief that a leak exists.",
          "Inspection is warranted even at low probability.",
          "Inspection requires a conclusive diagnosis first."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The action threshold depends on stakes as well as likelihood.",
          "Not quite. The action threshold depends on stakes as well as likelihood.",
          "The action threshold depends on stakes as well as likelihood.",
          "Not quite. The action threshold depends on stakes as well as likelihood."
        ],
        "hint": "Focus on belief and action and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v4-q11",
        "section": 3,
        "concept": "Undercutting",
        "question": "A photograph offered as evidence is found to be attached to the wrong file. What has changed?",
        "options": [
          "The photograph establishes the claim is false.",
          "The attachment error proves deliberate deception.",
          "The photograph's original support is undermined.",
          "The attachment error defeats every other source."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The defect attacks the support rather than directly establishing falsity.",
          "Not quite. The defect attacks the support rather than directly establishing falsity.",
          "The defect attacks the support rather than directly establishing falsity.",
          "Not quite. The defect attacks the support rather than directly establishing falsity."
        ],
        "hint": "Focus on undercutting and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-02-v4-q12",
        "section": 3,
        "concept": "Defeating a defeater",
        "question": "A witness is dismissed for poor visibility, but a recording establishes an unobstructed view. What is the recording's role?",
        "options": [
          "It defeats the objection concerning visibility.",
          "It establishes the truth of every reported detail.",
          "It establishes that the original criticism was dishonest.",
          "It proves recordings always outrank testimony."
        ],
        "answer": 0,
        "feedback": [
          "Evidence can remove a specific defeater without making the original claim infallible.",
          "Not quite. Evidence can remove a specific defeater without making the original claim infallible.",
          "Not quite. Evidence can remove a specific defeater without making the original claim infallible.",
          "Not quite. Evidence can remove a specific defeater without making the original claim infallible."
        ],
        "hint": "Focus on defeating a defeater and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-02-q1",
        "section": 0,
        "concept": "Epistemic reasons",
        "question": "Which consideration bears directly on whether a bridge is safe?",
        "options": [
          "Crossing would save time.",
          "A structural inspection found no relevant defects.",
          "A traveler strongly wants to cross.",
          "The alternative route is inconvenient."
        ],
        "answer": 1,
        "feedback": [
          "Convenience supports wanting to cross, not the safety belief.",
          "The inspection supplies evidence concerning the structure.",
          "Desire does not establish safety.",
          "Inconvenience is a practical consideration."
        ],
        "hint": "Ask which reason bears on the truth of the proposition.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-q2",
        "section": 1,
        "concept": "Evidence",
        "question": "A careful search finds no large object in a small empty room. Why is this significant?",
        "options": [
          "Absence of evidence always establishes falsity.",
          "A search changes the definition of the object.",
          "The object would ordinarily be detected if present.",
          "Every negative report is as reliable as observation."
        ],
        "answer": 2,
        "feedback": [
          "Missing evidence matters under appropriate detection conditions.",
          "The search concerns existence, not meaning.",
          "The search makes non-detection unlikely if the object is present.",
          "Reliability depends on how the search was conducted."
        ],
        "hint": "Consider expected evidence under the hypothesis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-q3",
        "section": 2,
        "concept": "Defeaters",
        "question": "A photograph supporting a delivery claim is found to be mislabeled. What kind of defeater is this?",
        "options": [
          "An undercutting defeater.",
          "A necessary condition.",
          "A rebutting defeater establishing the opposite claim.",
          "An independent confirmation."
        ],
        "answer": 0,
        "feedback": [
          "It attacks the evidential connection rather than directly establishing falsity.",
          "It is a challenge to support, not a condition of the event.",
          "Mislabelling alone need not show the delivery claim false.",
          "The discovery reduces the photograph's evidential force."
        ],
        "hint": "Distinguish attacking a claim from attacking its evidence.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-q4",
        "section": 2,
        "concept": "Scope",
        "question": "One verified delivery error most directly supports which conclusion?",
        "options": [
          "All delivery services are unreliable.",
          "The service is worse than every competitor.",
          "No other delivery could have gone wrong.",
          "At least one delivery was handled incorrectly."
        ],
        "answer": 3,
        "feedback": [
          "A single case cannot establish a universal comparison.",
          "Comparative reliability requires comparative evidence.",
          "One error does not exclude other errors.",
          "The conclusion matches the scope of the evidence."
        ],
        "hint": "Do not generalize further than the observation warrants.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-02-v2-q1",
        "section": 0,
        "concept": "Epistemic reasons",
        "question": "Which consideration bears directly on whether a bridge is safe?",
        "options": [
          "The alternative crossing adds forty minutes to the journey.",
          "A structural inspection found no defects.",
          "The traveler strongly prefers the shorter and more convenient route.",
          "The other route has become increasingly inconvenient for local residents."
        ],
        "answer": 1,
        "feedback": [
          "Convenience supports wanting to cross, not the safety belief.",
          "The inspection supplies evidence concerning the structure.",
          "Desire does not establish safety.",
          "Inconvenience is a practical consideration."
        ],
        "hint": "Ask which reason bears on the truth of the proposition.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v2-q2",
        "section": 1,
        "concept": "Evidence",
        "question": "A careful search finds no large object in a small empty room. Why is this significant?",
        "options": [
          "Absence of evidence is sufficient to establish the falsity of any claim.",
          "The search changes the criteria for classifying objects in the room.",
          "Detection was likely if the object was present.",
          "A negative report deserves the same weight as a direct positive observation."
        ],
        "answer": 2,
        "feedback": [
          "Missing evidence matters under appropriate detection conditions.",
          "The search concerns existence, not meaning.",
          "The search makes non-detection unlikely if the object is present.",
          "Reliability depends on how the search was conducted."
        ],
        "hint": "Consider expected evidence under the hypothesis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v2-q3",
        "section": 2,
        "concept": "Defeaters",
        "question": "A photograph supporting a delivery claim is found to be mislabeled. What kind of defeater is this?",
        "options": [
          "An undercutting defeater.",
          "A necessary condition.",
          "A rebutting defeater establishing the opposite claim.",
          "An independent confirmation."
        ],
        "answer": 0,
        "feedback": [
          "It attacks the evidential connection rather than directly establishing falsity.",
          "It is a challenge to support, not a condition of the event.",
          "Mislabelling alone need not show the delivery claim false.",
          "The discovery reduces the photograph's evidential force."
        ],
        "hint": "Distinguish attacking a claim from attacking its evidence.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-02-v2-q4",
        "section": 2,
        "concept": "Scope",
        "question": "One verified delivery error most directly supports which conclusion?",
        "options": [
          "Delivery services in general have become less reliable.",
          "The service performs worse than its principal competitors.",
          "This incident exhausts the possible errors made by the service.",
          "At least one delivery was mishandled."
        ],
        "answer": 3,
        "feedback": [
          "A single case cannot establish a universal comparison.",
          "Comparative reliability requires comparative evidence.",
          "One error does not exclude other errors.",
          "The conclusion matches the scope of the evidence."
        ],
        "hint": "Do not generalize further than the observation warrants.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-03",
    "title": "The Anatomy of an Argument",
    "objectives": [
      "Distinguish argument from assertion and explanation",
      "Reconstruct unstated premises without changing the claim"
    ],
    "sections": [
      [
        "From assertions to reasons",
        [
          "Imagine reading the statement that public libraries should remain open in the evening. It may be a reasonable proposal, but by itself it is an assertion rather than an argument. If the writer adds that evening access allows people who work during the day to use resources they could not otherwise access, we begin to see a reason for the proposal.",
          "An argument is a set of claims offered in support of a conclusion. The claims doing the supporting are premises. An argument need not be hostile or elaborate. A quiet conversation about what to do on a rainy afternoon can contain several arguments. Nor does an argument become good merely because it contains premises and a conclusion. The premises may be untrue, irrelevant or insufficient.",
          "There is an important difference between giving reasons to believe that an event occurred and explaining why it occurred. A witness's report may be a reason to believe a window broke. The collision of a branch with the glass may explain why it broke. The same facts may play both roles in different contexts, so the distinction concerns the purpose of the reasoning.",
          "Ordinary language rarely presents reasoning in the form found in a logic textbook. Conclusions may occur at the beginning, in the middle or at the end of a paragraph. Words such as therefore and because can help, but they are not infallible guides: because may introduce an explanation rather than evidence for a claim. The first question is what the author wants the reader to accept. Only then can we identify the considerations offered in support.",
          "Suppose a council member says that the town should repair its footpaths before constructing a new monument. Several paths are inaccessible to residents with limited mobility, she adds, and the monument has no pressing public function. These claims are not merely a list of facts. They are directed toward a conclusion about priorities. A reconstruction would put the proposed priority last and identify the access problem and the nonurgent character of the monument as reasons. It would also ask whether there is an implicit principle about using scarce public funds to address serious barriers before optional improvements.",
          "We should distinguish the conclusion from the topic. Public spending is the topic of the preceding discussion; the conclusion is a particular claim about the order in which projects should be undertaken. A response that lists benefits of public spending generally may miss the point entirely. Accurate identification of the conclusion is a philosophical skill because it determines which objections are relevant."
        ]
      ],
      [
        "The assumptions between premises and conclusions",
        [
          "Return to the library proposal. The premise about evening access does not deductively establish that libraries should stay open. It leaves out a normative assumption connecting access to an obligation. Perhaps public institutions should provide equitable access when they can do so at reasonable cost. This is a more informative principle than the unexplained movement from a factual observation to a policy.",
          "An enthymeme is an argument with a component left implicit in ordinary presentation. Aristotle's treatment of rhetorical argument provides a historical point of departure, though modern uses of the term often emphasize unstated premises. Making an assumption explicit does not establish its truth. It makes the claim available for examination.",
          "Several different assumptions could support a proposed conclusion. One person may value equal opportunity; another may emphasize aggregate benefits. If we insert whichever assumption we happen to endorse, we risk turning another person's argument into our own. Interpretive charity requires a plausible, fair reconstruction constrained by the text and the circumstances.",
          "An unstated premise can reveal why a seemingly persuasive argument is incomplete. Consider the claim that a product is popular, therefore it is well designed. A hidden assumption might be that popularity reliably tracks quality in the relevant market. Once that assumption is visible, we can ask whether advertising, price or lack of alternatives might also explain sales. The criticism concerns an inferential connection, not necessarily the truth of the stated premise.",
          "However, making an argument deductively valid by inserting a sufficiently strong conditional does not automatically make it a good argument. We could add the premise that if the product is popular, it must be well designed. That would make the conclusion follow, but the new premise simply concentrates the original difficulty in one sentence. A useful reconstruction makes the grounds of the inference clearer rather than shielding them from criticism.",
          "Normative arguments require particular care. The fact that a policy saves money does not by itself establish that it ought to be adopted. A further premise is required about the significance of saving money in the circumstances, including possible competing obligations. We need not resolve every debate about the relation between facts and values to notice that an evaluative conclusion often depends on evaluative commitments. Naming the commitment allows disagreement about it to become explicit."
        ]
      ],
      [
        "Reconstructing an argument charitably",
        [
          "Interpretive charity is sometimes described as reconstructing the strongest version of an argument. There is a danger in the formulation. If a reader silently replaces a weak argument with a sophisticated argument the author would reject, the result is no longer an interpretation of the original reasoning. Charity is constrained by fidelity. We should distinguish what the author says, what the context reasonably suggests and what we ourselves might add to improve the case.",
          "Imagine someone argues against a new assessment because it is difficult for students with limited internet access. A critic replies that rigorous assessments are necessary. The reply attacks a position the speaker may not hold: the objection concerns unequal access, not rigor as such. A charitable reconstruction might state that assessments should measure the intended competence rather than irrelevant differences in access. We can then ask whether the proposed assessment actually creates that problem. The exchange becomes more informative because the disagreement is located accurately.",
          "A useful distinction is between criticizing an argument internally and externally. An internal criticism reveals a tension among commitments the author accepts. An external criticism challenges the premises or standards from a standpoint the author need not share. Neither is automatically superior. If two people disagree about the value of equality itself, showing that one person's proposal fails to promote equality will matter only if that value plays a role in the reasoning under examination."
        ]
      ],
      [
        "The structure of support",
        [
          "Suppose the librarian presents two reasons for evening hours: people who work during the day need access, and the building is already staffed for unrelated purposes. These reasons might work together, since the low additional cost strengthens the case for making services available. Alternatively, the writer might present two independent grounds for a more modest conclusion. Understanding the structure requires asking what each reason is supposed to establish.",
          "A linked argument uses premises together in support of a conclusion. In a convergent argument, distinct lines of reasoning provide independent support. The distinction matters when we criticize an argument. Refuting one of two independent reasons does not establish that the conclusion is false, and it may not remove the other reason.",
          "Arguments also occur in chains. The council might reason that inaccessible paths prevent residents from reaching important services; this establishes an intermediate conclusion about barriers to access; that intermediate conclusion then supports the final claim about spending priorities. An intermediate conclusion is both the result of earlier reasoning and a premise in later reasoning. A criticism of the first inference can weaken the whole chain even if the second inference is otherwise reasonable.",
          "A practical reconstruction can be done without drawing a complicated diagram. Write the conclusion in one sentence, identify the supporting claims, and mark which claims must work together. Then ask three questions: are the premises acceptable, are they relevant, and is their combined support sufficient for the conclusion? This familiar distinction is not a mechanical test for truth. It is a way of locating the work still to be done. If a premise is inaccurate, factual investigation is needed; if the inference is weak, the structure needs attention; if a value premise is disputed, philosophical argument may be required.",
          "The purpose of reconstruction is not to force every conversation into a rigid formal structure. It is to reveal what must be defended. When a conclusion appears persuasive, we can ask which propositions provide support, whether they require additional assumptions, and what would remain if one assumption turned out to be mistaken. The next chapter considers the different kinds of support arguments can provide."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Aristotle, Rhetoric I.2, especially the discussion of rhetorical reasoning and enthymemes.",
      "url": "https://classics.mit.edu/Aristotle/rhetoric.1.i.html"
    },
    "readingAnalysis": "Compare the kind of reasoning Aristotle associates with rhetoric to the reconstruction of ordinary-language arguments. Distinguish the historical notion of an enthymeme from the modern practice of supplying implicit premises.",
    "references": [
      [
        "Aristotle, Prior Analytics I.1 (primary)",
        "https://classics.mit.edu/Aristotle/prior.1.i.html"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Deductive and Inductive Reasoning",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-04"
      ],
      [
        "Related reading: Arguments, Reasons and Justification",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-04"
      ],
      [
        "Related reading: Argument reconstruction and interpretive charity",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-method-01"
      ],
      [
        "Applied logic workshop: ordinary-language translation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-13"
      ],
      [
        "Applied logic workshop: necessary and sufficient conditions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-14"
      ],
      [
        "Applied logic workshop: quantifiers and assumptions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-15"
      ]
    ],
    "summary": [
      "An argument offers premises in support of a conclusion. Reconstruct the claim being defended rather than merely the topic.",
      "Make implicit premises explicit, including normative assumptions. Interpretive charity requires fidelity to the author's commitments.",
      "Distinguish linked, convergent and chained support; evaluate premise acceptability, relevance and sufficiency."
    ],
    "checks": [
      {
        "id": "critical-03-v3-q1",
        "section": 0,
        "concept": "Argument and explanation",
        "question": "Which statement most directly explains why a window broke, given that it broke?",
        "options": [
          "A witness reported that the window broke.",
          "The repair bill records the damage.",
          "A falling branch struck the window.",
          "Several observers confirmed the breakage."
        ],
        "answer": 2,
        "feedback": [
          "This can establish the event, not explain its cause.",
          "The bill supplies evidence that damage occurred.",
          "The impact provides a causal account of the damage.",
          "Agreement supports belief in the event."
        ],
        "hint": "Distinguish reasons for believing from reasons why.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v3-q2",
        "section": 1,
        "concept": "Hidden premises",
        "question": "The library improves access; therefore evening hours should be offered. Which assumption bridges the inference?",
        "options": [
          "Public libraries exist primarily to preserve materials.",
          "The institution is responsible for preserving its budget.",
          "Evening opening changes the existing schedule.",
          "Equitable access warrants reasonable added costs."
        ],
        "answer": 3,
        "feedback": [
          "This does not connect access to the proposed hours.",
          "Budget responsibility alone does not favor expanded access.",
          "A description of the change supplies no normative bridge.",
          "This connects the benefit to a qualified practical judgment."
        ],
        "hint": "Find a principle connecting facts to the proposed action.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v3-q3",
        "section": 3,
        "concept": "Independent support",
        "question": "Two independent arguments support a proposal. One is refuted. What follows?",
        "options": [
          "Evaluate the other argument on its own merits.",
          "Reject the proposal because its defense failed.",
          "Reject both arguments as sharing the same defect.",
          "Accept the proposal unless both arguments are refuted."
        ],
        "answer": 0,
        "feedback": [
          "Independent support may survive the failure of one argument.",
          "A single failed defense does not establish falsity.",
          "Their independence does not establish shared defects.",
          "The remaining argument must still provide adequate support."
        ],
        "hint": "Ask what happens to the other line of support.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v3-q4",
        "section": 1,
        "concept": "Charity",
        "question": "Which reconstruction is most defensible when a speaker omits an assumption?",
        "options": [
          "Supply the premise that guarantees the conclusion.",
          "Recover an assumption supported by the words and context.",
          "Assume the speaker rejects the unstated premise.",
          "Replace the conclusion with a stronger claim."
        ],
        "answer": 1,
        "feedback": [
          "Validity alone does not establish faithful attribution.",
          "A charitable reconstruction must be textually and contextually warranted.",
          "Silence does not establish rejection.",
          "Changing the claim changes the target of reconstruction."
        ],
        "hint": "Distinguish a better argument from an accurate reconstruction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-03-v4-q5",
        "section": 0,
        "concept": "Conclusion and topic",
        "question": "A paragraph discusses public transport and argues that buses should run later. What is its main conclusion?",
        "options": [
          "The town already provides a public bus service.",
          "The town ought to extend its bus operating hours.",
          "Evening travel is one topic under discussion.",
          "Public transport requires financial support."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A conclusion is the claim being supported, not merely the topic.",
          "A conclusion is the claim being supported, not merely the topic.",
          "Not quite. A conclusion is the claim being supported, not merely the topic.",
          "Not quite. A conclusion is the claim being supported, not merely the topic."
        ],
        "hint": "Focus on conclusion and topic and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q6",
        "section": 0,
        "concept": "Argument versus explanation",
        "question": "Everyone accepts that a door jammed. Which statement explains the event?",
        "options": [
          "An observer reported that the door jammed.",
          "Humidity caused the wooden door to swell.",
          "A repair request confirms the door jammed.",
          "Two residents identified the jammed door."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. An explanation gives an account of why an accepted event occurred.",
          "An explanation gives an account of why an accepted event occurred.",
          "Not quite. An explanation gives an account of why an accepted event occurred.",
          "Not quite. An explanation gives an account of why an accepted event occurred."
        ],
        "hint": "Focus on argument versus explanation and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q7",
        "section": 1,
        "concept": "Implicit premise",
        "question": "A shop is crowded, so its products must be excellent. Which assumption bridges the inference?",
        "options": [
          "Crowds indicate that the shop is currently open.",
          "The shop offers goods at an affordable price.",
          "Some customers prefer to shop during busy hours.",
          "Popularity reliably indicates product quality."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. The missing assumption connects popularity with quality.",
          "Not quite. The missing assumption connects popularity with quality.",
          "Not quite. The missing assumption connects popularity with quality.",
          "The missing assumption connects popularity with quality."
        ],
        "hint": "Focus on implicit premise and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q8",
        "section": 1,
        "concept": "Normative premise",
        "question": "A policy reduces costs, so the institution ought to adopt it. Which issue remains?",
        "options": [
          "Whether the savings warrant adopting the policy.",
          "Whether the policy has an identifiable financial effect.",
          "Whether the institution has proposed a change.",
          "Whether the conclusion concerns a future action."
        ],
        "answer": 0,
        "feedback": [
          "The factual saving requires an evaluative bridge to the recommendation.",
          "Not quite. The factual saving requires an evaluative bridge to the recommendation.",
          "Not quite. The factual saving requires an evaluative bridge to the recommendation.",
          "Not quite. The factual saving requires an evaluative bridge to the recommendation."
        ],
        "hint": "Focus on normative premise and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q9",
        "section": 2,
        "concept": "Charity",
        "question": "A critic strengthens an author's argument using a premise the author explicitly rejects. What is the concern?",
        "options": [
          "The reconstruction is logically invalid by definition.",
          "Charity prevents any reconstruction of hidden premises.",
          "The reconstruction misrepresents the author's commitments.",
          "The original argument must have no possible defense."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Interpretation should remain constrained by the author's commitments.",
          "Not quite. Interpretation should remain constrained by the author's commitments.",
          "Interpretation should remain constrained by the author's commitments.",
          "Not quite. Interpretation should remain constrained by the author's commitments."
        ],
        "hint": "Focus on charity and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q10",
        "section": 2,
        "concept": "Internal criticism",
        "question": "Which objection is internal to a position that promises equal access?",
        "options": [
          "The policy fails to maximize the critic's preferred revenue.",
          "The author is unpopular with some local residents.",
          "The policy denies access to comparable applicants.",
          "A nearby institution pursues a different goal."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The objection uses the position's own commitment.",
          "Not quite. The objection uses the position's own commitment.",
          "The objection uses the position's own commitment.",
          "Not quite. The objection uses the position's own commitment."
        ],
        "hint": "Focus on internal criticism and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v4-q11",
        "section": 3,
        "concept": "Linked reasons",
        "question": "An argument requires both that a route is accessible and that it is affordable. How do these premises function?",
        "options": [
          "They work together to provide support for the conclusion.",
          "They independently establish the conclusion on their own.",
          "They are two competing conclusions about the route.",
          "They explain why the route was originally constructed."
        ],
        "answer": 0,
        "feedback": [
          "The premises work together rather than supplying separate sufficient support.",
          "Not quite. The premises work together rather than supplying separate sufficient support.",
          "Not quite. The premises work together rather than supplying separate sufficient support.",
          "Not quite. The premises work together rather than supplying separate sufficient support."
        ],
        "hint": "Focus on linked reasons and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-03-v4-q12",
        "section": 3,
        "concept": "Intermediate conclusion",
        "question": "A report establishes that a path is inaccessible, then uses that result to argue for repairs. What role does inaccessibility play?",
        "options": [
          "It is an independent premise with no prior supporting evidence.",
          "It is the final practical recommendation in the argument.",
          "It is a background definition rather than a supported claim.",
          "It is a conclusion in one inference and a premise in another."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. It is supported by earlier evidence and supports a later claim.",
          "Not quite. It is supported by earlier evidence and supports a later claim.",
          "Not quite. It is supported by earlier evidence and supports a later claim.",
          "It is supported by earlier evidence and supports a later claim."
        ],
        "hint": "Focus on intermediate conclusion and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-03-q1",
        "section": 0,
        "concept": "Argument and explanation",
        "question": "Which statement most directly explains why a window broke, given that it broke?",
        "options": [
          "A witness reported broken glass.",
          "The repair bill confirms damage.",
          "A falling branch struck the glass.",
          "Several people believe it broke."
        ],
        "answer": 2,
        "feedback": [
          "The report can provide evidence of the event.",
          "The bill provides evidence of damage.",
          "The impact supplies a causal explanation.",
          "Agreement is evidential, not a causal explanation."
        ],
        "hint": "Distinguish reasons for believing from reasons why.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-q2",
        "section": 1,
        "concept": "Hidden premises",
        "question": "The library improves access; therefore evening hours should be offered. Which assumption bridges the inference?",
        "options": [
          "Any library has shelves.",
          "The library is already open during the day.",
          "Evening occurs after afternoon.",
          "Improving access gives a reason to offer hours when costs permit."
        ],
        "answer": 3,
        "feedback": [
          "Shelves do not connect access to obligation.",
          "The schedule alone does not justify expanding it.",
          "The temporal observation supplies no normative bridge.",
          "The premise connects the benefit to a qualified practical judgment."
        ],
        "hint": "Find a principle connecting facts to the proposed action.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-q3",
        "section": 2,
        "concept": "Independent support",
        "question": "Two independent arguments support a proposal. One is refuted. What follows?",
        "options": [
          "The remaining argument still requires evaluation.",
          "The proposal is conclusively false.",
          "Both arguments must have the same defect.",
          "The proposal is established by default."
        ],
        "answer": 0,
        "feedback": [
          "Independent support can survive the failure of another argument.",
          "Failure of one argument does not entail falsity.",
          "Independence permits different strengths and defects.",
          "Surviving support is not automatically decisive."
        ],
        "hint": "Ask what happens to the other line of support.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-q4",
        "section": 1,
        "concept": "Charity",
        "question": "Which reconstruction is most defensible when a speaker omits an assumption?",
        "options": [
          "Insert whichever premise proves the conclusion most quickly.",
          "Recover a plausible assumption supported by the speaker's words and context.",
          "Treat every omitted premise as false.",
          "Replace the conclusion with one the reader prefers."
        ],
        "answer": 1,
        "feedback": [
          "Validity alone cannot establish faithful interpretation.",
          "Charity remains constrained by attribution evidence.",
          "Implicit premises can be true or false.",
          "Changing the conclusion changes the argument's target."
        ],
        "hint": "Distinguish a better argument from an accurate reconstruction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-03-v2-q1",
        "section": 0,
        "concept": "Argument and explanation",
        "question": "Which statement most directly explains why a window broke, given that it broke?",
        "options": [
          "A witness reported that the window had broken.",
          "The repair bill records the extent of the damage.",
          "A falling branch struck the glass.",
          "Several independent observers believe it broke."
        ],
        "answer": 2,
        "feedback": [
          "The report can provide evidence of the event.",
          "The bill provides evidence of damage.",
          "The impact supplies a causal explanation.",
          "Agreement is evidential, not a causal explanation."
        ],
        "hint": "Distinguish reasons for believing from reasons why.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v2-q2",
        "section": 1,
        "concept": "Hidden premises",
        "question": "The library improves access; therefore evening hours should be offered. Which assumption bridges the inference?",
        "options": [
          "Public libraries generally contain materials relevant to many interests.",
          "The library has established opening hours during the daytime.",
          "Evening opening would take place after the existing afternoon sessions.",
          "Improved access warrants additional hours at reasonable cost."
        ],
        "answer": 3,
        "feedback": [
          "Shelves do not connect access to obligation.",
          "The schedule alone does not justify expanding it.",
          "The temporal observation supplies no normative bridge.",
          "The premise connects the benefit to a qualified practical judgment."
        ],
        "hint": "Find a principle connecting facts to the proposed action.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v2-q3",
        "section": 2,
        "concept": "Independent support",
        "question": "Two independent arguments support a proposal. One is refuted. What follows?",
        "options": [
          "Evaluate the other argument independently.",
          "The proposal is false because one supporting argument failed.",
          "The remaining argument probably shares the same inferential defect.",
          "The proposal is established unless its remaining argument is disproved."
        ],
        "answer": 0,
        "feedback": [
          "Independent support can survive the failure of another argument.",
          "Failure of one argument does not entail falsity.",
          "Independence permits different strengths and defects.",
          "Surviving support is not automatically decisive."
        ],
        "hint": "Ask what happens to the other line of support.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-03-v2-q4",
        "section": 1,
        "concept": "Charity",
        "question": "Which reconstruction is most defensible when a speaker omits an assumption?",
        "options": [
          "Insert whichever assumption makes the conclusion easiest to establish.",
          "Recover an assumption supported by the words and context.",
          "Treat the omission as evidence that the speaker rejects the premise.",
          "Replace the conclusion with a more defensible position."
        ],
        "answer": 1,
        "feedback": [
          "Validity alone cannot establish faithful interpretation.",
          "Charity remains constrained by attribution evidence.",
          "Implicit premises can be true or false.",
          "Changing the conclusion changes the argument's target."
        ],
        "hint": "Distinguish a better argument from an accurate reconstruction.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-04",
    "title": "Deductive and Inductive Reasoning",
    "objectives": [
      "Explain validity, soundness and inductive strength",
      "Evaluate explanatory inferences without treating them as proof"
    ],
    "sections": [
      [
        "What a conclusion can owe to its premises",
        [
          "Some arguments make a remarkable promise. If their premises are true, their conclusions cannot be false. Consider the claim that every member of an archive committee has access to a catalogue, together with the claim that Maya is a member. It follows that Maya has access. We do not need to discover anything else about Maya to establish the connection.",
          "Deductive validity concerns that connection rather than the actual truth of the premises. An argument is valid when there is no possible situation in which its premises are all true and its conclusion false. A sound argument is a valid argument with true premises. An argument can be valid while relying upon false assumptions, and a conclusion can be true even when the argument offered for it is invalid.",
          "Aristotle's investigations of deduction in the Prior Analytics helped make this distinction central to philosophy. In contemporary reasoning we can test it with a countermodel: a situation in which the premises hold while the conclusion fails. Such a situation exposes invalidity, even if the argument's actual conclusion happens to be true.",
          "Validity can be surprising because the test is deliberately indifferent to whether the premises are actually true. Consider the argument that all planets are made of ice, Earth is a planet, therefore Earth is made of ice. The first premise is false, and so is the conclusion, yet the argument is valid. Now consider the claim that all planets orbit stars, Earth orbits a star, therefore Earth is a planet. The conclusion is true, but the stated grounds do not exclude an object that orbits a star without being a planet. Truth and validity must be evaluated separately.",
          "Conditional reasoning provides a particularly useful illustration. If the library is open, its entrance lights are on. The library is open; therefore the lights are on. This pattern is modus ponens. If the conditional is accepted and the lights are not on, it follows that the library is not open: modus tollens. Both are valid patterns. But seeing the lights on does not establish that the library is open; perhaps maintenance is underway. That mistake is affirming the consequent. Nor does the library's being closed establish that its lights are off: denying the antecedent is invalid for the same reason. The counterexample does the work of criticism without requiring us to memorize a label.",
          "A condition can be necessary without being sufficient. Being registered may be necessary to enter an examination but insufficient if identification is also required. A condition is sufficient when its satisfaction guarantees the specified outcome. Everyday language frequently obscures the distinction, especially in policy statements. Asking which direction the implication runs can prevent a plausible but invalid inference."
        ]
      ],
      [
        "The uncertainty of ordinary experience",
        [
          "Most decisions about the world cannot be justified through deduction from established general truths. Suppose every bus you have taken along a particular route has arrived within ten minutes of its announced time. You might reasonably expect the next bus to do the same, although the past observations do not make a late arrival impossible.",
          "Induction extends our judgments beyond the cases observed. Its strength depends partly on the quality, number and representativeness of those observations. Ten journeys on the same quiet morning may provide less useful evidence about an entire route than observations across many different conditions.",
          "Hume's Enquiry asks what justifies the movement from past experience to expectations about unobserved events. Reasoning from the premise that past regularities will continue raises a question about our grounds for accepting that premise. The problem of induction is not simply the observation that forecasts sometimes fail. It concerns the philosophical justification of the pattern of inference itself. It remains possible to regard inductive reasoning as indispensable and rational without having solved that deeper problem.",
          "An inductive generalization extends from a sample to a broader population. If we ask ten people in the university library whether it should remain open later, a unanimous answer tells us something about those people. It may tell us much less about the whole university. People currently using the library may be more likely to value extended hours than people who never visit it. A large sample gathered in the same biased way does not automatically solve the problem.",
          "We can also reason by analogy. Two cases share certain features, and we infer that they are alike in a further respect. A city considers extending a service because a neighboring city successfully did so. The analogy depends on relevant similarities: demand, funding, staffing and the definition of success. Mere geographic proximity may matter less than these features. A relevant disanalogy need not destroy the analogy altogether; it may limit the conclusion we can responsibly draw.",
          "Hume's problem of induction is more fundamental than the question of choosing a representative sample. An appeal to the past success of induction appears to use the very form of inference whose justification is in question. This does not establish that we should cease making predictions. It shows why the philosophical defense of our ordinary expectations is not straightforward. One can accept the practical indispensability of inductive reasoning while recognizing the limits of a proposed justification for it."
        ]
      ],
      [
        "Conditional reasoning and countermodels",
        [
          "It is useful to distinguish the prediction a hypothesis makes from the inference that the hypothesis is true. Suppose a hypothesis about a defective switch predicts that a lamp will fail. The lamp does fail. We have observed something the hypothesis predicts, but other defects could predict the same observation. To conclude that the hypothesis must be true would be to affirm the consequent. Scientific reasoning can nevertheless treat the observation as evidence if it is more expected under that hypothesis than under plausible rivals.",
          "Now suppose the hypothesis entails that the lamp will work when the switch is replaced, provided the bulb and power supply are functioning. The replacement does not restore the light. The failed prediction challenges the conjunction of the hypothesis and the auxiliary assumptions. It does not logically tell us which member of that conjunction is false. This is one reason the evaluation of theories involves both logic and substantive investigation.",
          "A countermodel is not necessarily a likely situation. To establish deductive invalidity, it is enough to describe a logically possible case in which the premises are true and the conclusion false. To criticize an inductive inference, by contrast, pointing out a remote possibility is often insufficient. We need to ask whether the possibility has enough evidential weight to weaken the claimed degree of support. The distinction guards against using standards of certainty in contexts where reasonable probability is the appropriate aim."
        ]
      ],
      [
        "Reasoning toward the best explanation",
        [
          "Imagine discovering that a previously functioning lamp has stopped working. The bulb may have burned out; the electrical supply may have failed; the switch may be defective. If other lamps in the room remain lit, a general power failure becomes less attractive. If a replacement bulb restores the light, the burnt-out bulb gains support as an explanation.",
          "Abduction, often understood as inference to the best explanation, compares explanations in light of their fit with evidence, scope, simplicity and other considerations. A successful explanation may still be wrong. The best member of a poorly chosen set of alternatives may be inferior to a possibility nobody considered.",
          "Abductive reasoning is more demanding than choosing the first explanation that fits. A good explanation may account for several observations with few additional assumptions, make successful novel predictions, and cohere with independently established knowledge. These considerations can conflict. A simple explanation may omit an important mechanism; a more elaborate explanation may be justified if it accounts for otherwise puzzling evidence. Simplicity is a defeasible consideration, not an absolute requirement.",
          "Imagine discovering a puddle beneath a refrigerator. A leaking water line, condensation and a spilled drink could all explain it. Inspecting the connection, observing when the water appears and checking whether the appliance has a water line can discriminate among the alternatives. We use deduction to work out what each explanation predicts, induction to judge how much repeated observations support it, and abduction to compare the resulting accounts. The chapter's three forms of reasoning thus describe complementary roles within an inquiry rather than three isolated procedures.",
          "Deduction, induction and abduction are not rival names for the same intellectual activity. Deduction can establish consequences of a hypothesis, induction can support expectations, and abduction can help select a hypothesis to investigate. In practice the three often cooperate. A scientist may infer a prediction deductively from a proposed explanation, compare it with observations, and then revise the relative support of competing hypotheses. In the following chapter we examine what happens when such patterns of reasoning are used poorly."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "David Hume, An Enquiry concerning Human Understanding, section IV, part II; compare Aristotle, Prior Analytics I.1.",
      "url": "https://davidhume.org/texts/e/4"
    },
    "readingAnalysis": "Ask what Hume thinks deductive reasoning cannot establish about future experience, and why appealing to past success would itself rely on the kind of inference under examination.",
    "references": [
      [
        "Aristotle, Prior Analytics I (primary)",
        "https://classics.mit.edu/Aristotle/prior.1.i.html"
      ],
      [
        "The Problem of Induction (secondary; SEP)",
        "https://plato.stanford.edu/entries/induction-problem/"
      ],
      [
        "Abduction (secondary; SEP)",
        "https://plato.stanford.edu/entries/abduction/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Fallacies and Misleading Arguments",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-05"
      ],
      [
        "Related reading: Arguments, Reasons and Justification",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-04"
      ],
      [
        "Related reading: Semantic consequence and countermodels",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-logic-01"
      ],
      [
        "Related reading: Probability, Bayesian confirmation and dependent evidence",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-logic-06"
      ],
      [
        "Applied logic workshop: ordinary-language translation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-13"
      ],
      [
        "Applied logic workshop: necessary and sufficient conditions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-14"
      ],
      [
        "Applied logic workshop: quantifiers and assumptions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-15"
      ]
    ],
    "summary": [
      "Deductive validity guarantees that true premises cannot have a false conclusion; soundness additionally requires true premises.",
      "Inductive reasoning supplies defeasible support; analogy depends on relevant similarities, and Hume's problem concerns the justification of induction.",
      "Abduction compares explanations. Deduction, induction and abduction cooperate in testing hypotheses, and countermodels expose deductive invalidity."
    ],
    "checks": [
      {
        "id": "critical-04-v3-q1",
        "section": 0,
        "concept": "Validity",
        "question": "Every committee member has access. Maya is a member. Therefore Maya has access. What makes the inference valid?",
        "options": [
          "The conclusion is likely given typical committee practices.",
          "If the premises are true, the conclusion cannot be false.",
          "Maya's membership is independently verified.",
          "The policy is reasonable and consistently applied."
        ],
        "answer": 1,
        "feedback": [
          "Likelihood is not the standard of deductive validity.",
          "This is the defining consequence relation.",
          "Premise truth matters for soundness, not validity itself.",
          "Policy merit does not determine the argument's logical form."
        ],
        "hint": "Imagine both premises true and test whether the conclusion could fail.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v3-q2",
        "section": 0,
        "concept": "Soundness",
        "question": "A valid argument relies on a false premise. Which assessment is correct?",
        "options": [
          "It is invalid because the premise is false.",
          "It must have a false conclusion.",
          "It is not sound.",
          "It cannot contain a true conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Validity is distinct from premise truth.",
          "False premises do not force a false conclusion.",
          "Soundness requires validity and true premises.",
          "A valid argument with false premises may conclude truly."
        ],
        "hint": "Separate the structure from the truth of its starting points.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v3-q3",
        "section": 1,
        "concept": "Induction",
        "question": "Which observation best supports an expectation about buses throughout the week?",
        "options": [
          "One carefully observed journey on a weekday.",
          "Ten recorded journeys on one holiday morning.",
          "A rule requiring buses to operate punctually.",
          "Observations across different days and conditions."
        ],
        "answer": 3,
        "feedback": [
          "One trip provides limited coverage.",
          "The observations are concentrated in a narrow context.",
          "The rule does not establish compliance.",
          "The observations better represent the intended range."
        ],
        "hint": "Consider the population about which the conclusion generalizes.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v3-q4",
        "section": 3,
        "concept": "Abduction",
        "question": "Replacing a bulb restores a lamp's operation. What does this establish?",
        "options": [
          "The faulty-bulb explanation gains provisional support.",
          "The observation establishes that every competing cause was absent.",
          "The observation supports a rule about all lamp failures.",
          "The observation establishes deductive validity."
        ],
        "answer": 0,
        "feedback": [
          "The intervention favors that explanation without excluding every rival.",
          "Other circumstances or coincidences remain possible.",
          "One case cannot establish such a generalization.",
          "Explanatory support is not deductive validity."
        ],
        "hint": "Think about which hypothesis best accounts for the observation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-04-v4-q5",
        "section": 0,
        "concept": "Validity",
        "question": "All birds are mammals; robins are birds; therefore robins are mammals. How should the inference be classified?",
        "options": [
          "The inference is invalid and the argument is unsound.",
          "The inference is valid, but the argument is unsound.",
          "The inference is valid and the argument is sound.",
          "The inference is inductively strong rather than deductive."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Validity concerns consequence; soundness additionally requires true premises.",
          "Validity concerns consequence; soundness additionally requires true premises.",
          "Not quite. Validity concerns consequence; soundness additionally requires true premises.",
          "Not quite. Validity concerns consequence; soundness additionally requires true premises."
        ],
        "hint": "Focus on validity and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q6",
        "section": 0,
        "concept": "Modus tollens",
        "question": "If a device has power, its indicator is lit. The indicator is not lit. Assuming the conditional, what follows?",
        "options": [
          "The device has power despite the unlit indicator.",
          "The indicator's failure independently proves a defect.",
          "The conditional gives no grounds for judging power.",
          "The device does not have power, given the conditional."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. A true conditional and denial of its consequent entail denial of its antecedent.",
          "Not quite. A true conditional and denial of its consequent entail denial of its antecedent.",
          "Not quite. A true conditional and denial of its consequent entail denial of its antecedent.",
          "A true conditional and denial of its consequent entail denial of its antecedent."
        ],
        "hint": "Focus on modus tollens and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q7",
        "section": 1,
        "concept": "Sampling",
        "question": "A university surveys only library visitors about extending library hours. What threatens the generalization?",
        "options": [
          "The sample may not represent the university population.",
          "The survey contains observations rather than deductions.",
          "The result cannot have any relevance to library users.",
          "The survey's conclusion contradicts all of its premises."
        ],
        "answer": 0,
        "feedback": [
          "The sample may systematically differ from the wider population.",
          "Not quite. The sample may systematically differ from the wider population.",
          "Not quite. The sample may systematically differ from the wider population.",
          "Not quite. The sample may systematically differ from the wider population."
        ],
        "hint": "Focus on sampling and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q8",
        "section": 1,
        "concept": "Analogy",
        "question": "A policy worked in a city with ample funding. What most weakens the analogy to a city with limited resources?",
        "options": [
          "Both cities have a similar administrative structure.",
          "Both cities have heard about the original policy.",
          "Funding differences may affect the policy's implementation.",
          "The policy has the same name in both locations."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. A disanalogy matters when it bears on the predicted outcome.",
          "Not quite. A disanalogy matters when it bears on the predicted outcome.",
          "A disanalogy matters when it bears on the predicted outcome.",
          "Not quite. A disanalogy matters when it bears on the predicted outcome."
        ],
        "hint": "Focus on analogy and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q9",
        "section": 2,
        "concept": "Affirming the consequent",
        "question": "If a pipe leaks, the floor gets wet. The floor is wet. What is the logical difficulty in concluding that the pipe leaks?",
        "options": [
          "The conclusion directly contradicts the conditional.",
          "A wet floor rules out the possibility of a leak.",
          "The floor could be wet without the pipe leaking.",
          "The conditional asserts that only leaking pipes wet floors."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The consequent may be true even when the antecedent is false.",
          "Not quite. The consequent may be true even when the antecedent is false.",
          "The consequent may be true even when the antecedent is false.",
          "Not quite. The consequent may be true even when the antecedent is false."
        ],
        "hint": "Focus on affirming the consequent and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q10",
        "section": 2,
        "concept": "Auxiliary assumptions",
        "question": "A prediction follows from a theory together with a measurement assumption. The prediction fails. What follows deductively?",
        "options": [
          "At least one member of the conjunction must be false.",
          "The theory itself must be false regardless of the assumption.",
          "The measurement assumption alone must be false.",
          "The failed prediction establishes that both claims are false."
        ],
        "answer": 0,
        "feedback": [
          "The conjunction is challenged, but the failing component is not identified.",
          "Not quite. The conjunction is challenged, but the failing component is not identified.",
          "Not quite. The conjunction is challenged, but the failing component is not identified.",
          "Not quite. The conjunction is challenged, but the failing component is not identified."
        ],
        "hint": "Focus on auxiliary assumptions and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v4-q11",
        "section": 3,
        "concept": "Abduction",
        "question": "Three explanations fit an observation. What is the most useful next step?",
        "options": [
          "Prefer the explanation that was initially proposed.",
          "Combine all three explanations into one hypothesis.",
          "Reject the explanations because they lack certainty.",
          "Investigate observations that distinguish their predictions."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Discriminating evidence improves comparison of explanatory rivals.",
          "Not quite. Discriminating evidence improves comparison of explanatory rivals.",
          "Not quite. Discriminating evidence improves comparison of explanatory rivals.",
          "Discriminating evidence improves comparison of explanatory rivals."
        ],
        "hint": "Focus on abduction and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-04-v4-q12",
        "section": 3,
        "concept": "Standards of inference",
        "question": "A critic describes a possible but extremely unlikely exception to a strong statistical generalization. What follows?",
        "options": [
          "The inference must be deductively invalid and inductively weak.",
          "The inference may remain strong despite the possible exception.",
          "The exception establishes that the data are unrepresentative.",
          "The statistical generalization becomes deductively valid."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A mere possible exception establishes lack of entailment, not necessarily weak inductive support.",
          "A mere possible exception establishes lack of entailment, not necessarily weak inductive support.",
          "Not quite. A mere possible exception establishes lack of entailment, not necessarily weak inductive support.",
          "Not quite. A mere possible exception establishes lack of entailment, not necessarily weak inductive support."
        ],
        "hint": "Focus on standards of inference and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-04-q1",
        "section": 0,
        "concept": "Validity",
        "question": "Every committee member has access. Maya is a member. Therefore Maya has access. What makes the inference valid?",
        "options": [
          "The conclusion sounds likely.",
          "The premises could not both be true while the conclusion is false.",
          "Maya's identity is known independently.",
          "All committee policies are reasonable."
        ],
        "answer": 1,
        "feedback": [
          "Probability alone is not deductive validity.",
          "The stated consequence holds in every case with true premises.",
          "The structure does not require independent knowledge of Maya.",
          "The policy's reasonableness is not part of the validity test."
        ],
        "hint": "Imagine both premises true and test whether the conclusion could fail.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-q2",
        "section": 0,
        "concept": "Soundness",
        "question": "A valid argument relies on a false premise. Which assessment is correct?",
        "options": [
          "It is invalid because the premise is false.",
          "It must have a false conclusion.",
          "It is not sound.",
          "It cannot contain a true conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Premise truth is distinct from validity.",
          "A valid argument with false premises may conclude truly.",
          "Soundness requires valid form and true premises.",
          "A true conclusion can be reached from false premises."
        ],
        "hint": "Separate the structure from the truth of its starting points.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-q3",
        "section": 1,
        "concept": "Induction",
        "question": "Which observation best supports an expectation about buses throughout the week?",
        "options": [
          "A single journey that arrived on time.",
          "Ten journeys on one holiday morning.",
          "A belief that buses ought to be punctual.",
          "Observations across weekdays, weekends and different conditions."
        ],
        "answer": 3,
        "feedback": [
          "One observation supplies limited evidence.",
          "The cases are concentrated in a narrow context.",
          "A normative judgment does not establish punctuality.",
          "Varied observations better represent the intended range."
        ],
        "hint": "Consider the population about which the conclusion generalizes.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-q4",
        "section": 2,
        "concept": "Abduction",
        "question": "Replacing a bulb restores a lamp's operation. What does this establish?",
        "options": [
          "It supports the faulty-bulb explanation without making every rival impossible.",
          "It proves no other fault could have existed.",
          "It shows all lamps fail for the same reason.",
          "It establishes that the original explanation was deductively valid."
        ],
        "answer": 0,
        "feedback": [
          "The observation discriminates among explanations without guaranteeing one.",
          "Other circumstances or coincidental changes remain possible.",
          "The evidence concerns the particular lamp.",
          "An explanatory preference is not a verdict about deductive form."
        ],
        "hint": "Think about which hypothesis best accounts for the observation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-04-v2-q1",
        "section": 0,
        "concept": "Validity",
        "question": "Every committee member has access. Maya is a member. Therefore Maya has access. What makes the inference valid?",
        "options": [
          "The conclusion has a high probability given what we know about committees.",
          "True premises rule out a false conclusion.",
          "Maya's identity and membership are independently established by evidence.",
          "The rules governing the committee are reasonable and consistently applied."
        ],
        "answer": 1,
        "feedback": [
          "Probability alone is not deductive validity.",
          "The stated consequence holds in every case with true premises.",
          "The structure does not require independent knowledge of Maya.",
          "The policy's reasonableness is not part of the validity test."
        ],
        "hint": "Imagine both premises true and test whether the conclusion could fail.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v2-q2",
        "section": 0,
        "concept": "Soundness",
        "question": "A valid argument relies on a false premise. Which assessment is correct?",
        "options": [
          "It is invalid because the premise is false.",
          "It must have a false conclusion.",
          "It is not sound.",
          "It cannot contain a true conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Premise truth is distinct from validity.",
          "A valid argument with false premises may conclude truly.",
          "Soundness requires valid form and true premises.",
          "A true conclusion can be reached from false premises."
        ],
        "hint": "Separate the structure from the truth of its starting points.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v2-q3",
        "section": 1,
        "concept": "Induction",
        "question": "Which observation best supports an expectation about buses throughout the week?",
        "options": [
          "One carefully observed journey that arrived exactly on time.",
          "Ten recorded journeys during the same holiday morning.",
          "An established policy requiring buses to operate punctually.",
          "Observations across different days and conditions."
        ],
        "answer": 3,
        "feedback": [
          "One observation supplies limited evidence.",
          "The cases are concentrated in a narrow context.",
          "A normative judgment does not establish punctuality.",
          "Varied observations better represent the intended range."
        ],
        "hint": "Consider the population about which the conclusion generalizes.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-04-v2-q4",
        "section": 2,
        "concept": "Abduction",
        "question": "Replacing a bulb restores a lamp's operation. What does this establish?",
        "options": [
          "The faulty-bulb explanation gains support.",
          "The observation establishes that every competing cause was absent.",
          "The observation supports a general rule about the causes of lamp failures.",
          "It turns the original explanatory inference into a deductively valid proof."
        ],
        "answer": 0,
        "feedback": [
          "The observation discriminates among explanations without guaranteeing one.",
          "Other circumstances or coincidental changes remain possible.",
          "The evidence concerns the particular lamp.",
          "An explanatory preference is not a verdict about deductive form."
        ],
        "hint": "Think about which hypothesis best accounts for the observation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-05",
    "title": "Fallacies and Misleading Arguments",
    "objectives": [
      "Diagnose specific failures of support rather than label opponents",
      "Distinguish fallacious uses of authority, character and alternatives from legitimate reasoning"
    ],
    "sections": [
      [
        "When persuasion exceeds support",
        [
          "A fallacy is a defect in reasoning, often one that makes an argument appear more compelling than its support warrants. Learning their names is useful only if we understand the underlying failure. A person who announces that an argument contains an ad hominem but never explains why the disputed consideration is irrelevant has not yet offered a criticism of the argument.",
          "Consider a proposal to redesign a dangerous intersection. A critic replies that the person who proposed the change is unpleasant. The critic's observation might be true, but it does not ordinarily show that the design will fail to reduce collisions. This is a familiar ad hominem move: an attack on the person is substituted for an assessment of the claim.",
          "The relevance of personal characteristics is not always absent. If the only evidence for a claim is a witness's report, reliable evidence that the witness had no opportunity to observe the event may matter. The mistake is not discussing a person; it is treating a consideration as bearing on a conclusion when it does not have the required connection.",
          "The appearance of persuasion is not the same as the presence of support. Consider a proposal to extend a bus route. A critic observes that the proposal comes from someone who would benefit personally. This observation is not irrelevant in every respect: the person's interests might explain why particular costs were omitted from the report. Yet an interest in the outcome does not establish that the route would be wasteful. The appropriate response is to examine the report's evidence, especially where there is reason to suspect selective presentation. A conflict of interest is a reason for scrutiny, not a substitute for it.",
          "The genetic fallacy consists in evaluating a claim on the basis of its origin when that origin does not warrant the evaluation. Someone may discover a valid mathematical proof in a work containing many errors. The origin of the proof may give a reader reason to check it carefully, but if the proof is valid, its validity does not disappear because of the author. In arguments involving testimony, however, origin can be relevant. A report produced by a witness who was not present has a different evidential basis from an account by someone who observed the event. The task is to determine how the origin bears on this particular claim.",
          "Another form of irrelevant support occurs when someone argues that a belief must be true because the consequences of its falsity would be unpleasant. A town's budget might depend on a factory remaining open, but that need does not establish that the factory will remain open. The consequences of closure can be reasons to prepare for it or try to prevent it. They cannot by themselves settle the prediction. We encountered the distinction between epistemic and practical reasons in Chapter 2; many apparent fallacies are best understood by returning to that distinction."
        ]
      ],
      [
        "Misrepresenting the alternatives",
        [
          "A colleague proposes regulating the use of a new technology in examinations. Someone replies that prohibiting technology everywhere would prevent useful learning. The objection might be reasonable against a universal prohibition, but it does not address the narrower proposal. A straw man argument replaces an actual position with a different and more easily defeated one.",
          "A false dilemma presents a restricted set of alternatives as exhaustive without adequate grounds. Consider the claim that an institution must either permit every possible use of technology or prohibit it completely. Distinguishing uses according to their purposes, contexts and effects is another possible approach. If the alternatives are not exhaustive, eliminating one does not establish the other.",
          "Some alternatives really are exhaustive under a specified description. A proposition either has a given classical truth value or does not, and some formal proofs legitimately proceed by exhaustive cases. The problem with a false dilemma is not the use of two alternatives; it is the unsupported claim that no relevant alternative exists.",
          "A false dilemma can be particularly persuasive when the alternatives are expressed in emotionally charged language. An institution either embraces innovation or remains trapped in the past, we are told. Yet the institution could adopt some innovations, reject others, or postpone a decision until an appropriate evaluation is complete. These possibilities are not merely compromises between two positions. They may reflect a different understanding of the problem. Before choosing between alternatives, ask whether the proposed classification exhausts the relevant possibilities.",
          "Consider the slippery slope. Someone objects to a minor policy change on the grounds that it will eventually lead to an unacceptable practice. The reasoning is not automatically defective. A precedent can alter incentives, and one decision can make another more likely. The argument becomes weak when it assumes a chain of consequences without establishing the relevant links. We should ask what mechanism would produce the next step, whether there are barriers to further change and whether similar decisions have actually led to the predicted outcome. A remote possibility does not establish inevitability.",
          "The straw man is related to a failure of interpretive charity. To understand why a criticism is misdirected, we should state the original claim and the claim actually attacked. A proposal to reduce the number of examinations is not necessarily a proposal to eliminate standards. The latter can be criticized successfully without the former receiving any serious examination. The strength of a rebuttal depends in part on whether it reaches its intended target."
        ]
      ],
      [
        "The illusion of evidence",
        [
          "A hasty generalization extends a conclusion beyond what the sample warrants. If two deliveries arrive late, we have evidence about two deliveries. Whether we have evidence of a generally unreliable service depends on the number, circumstances and representativeness of the observations. Even a true generalization can be poorly supported by the evidence offered for it. To repair the argument, we might gather a broader sample or narrow the conclusion.",
          "The fallacy of composition occurs when a feature of individual parts is transferred without adequate grounds to the whole. Every component of a machine might be light enough to carry separately, while the assembled machine is too heavy to lift. Division reverses the direction: a wealthy institution need not have wealthy members. In each case the error arises because the property does not distribute in the assumed manner. Some properties do distribute, so the mere movement between whole and part is not sufficient to diagnose a fallacy.",
          "An appeal to ignorance takes a lack of proof as sufficient grounds for an opposing conclusion. No one has established that a certain document is authentic; therefore it is forged. That inference overlooks suspension of judgment. But absence of evidence can matter if a reliable search would have detected the evidence were the claim true. The principle from Chapter 2 applies here: we need to know why the evidence should be expected. A failed search of an indexed archive is not the same thing as never having looked."
        ]
      ],
      [
        "A label is the beginning of the analysis",
        [
          "Arguments from authority, analogy and consequences can all be legitimate. An appropriately qualified expert's report may supply strong testimony. An analogy can reveal a morally relevant similarity between two cases. Consequences may matter to evaluating an action. None is automatically fallacious simply because its form resembles a textbook category.",
          "Circular reasoning presents a different difficulty. Suppose someone argues that a report is reliable because everything it says is trustworthy, and explains that everything it says is trustworthy because the report is reliable. The reasons do not give independent grounds for the conclusion. A logically valid inference can nevertheless fail to advance the inquiry if it merely assumes what is at issue.",
          "Fallacies are often classified as formal or informal. A formal fallacy can be identified through an invalid inferential pattern, such as affirming the consequent. Informal fallacies depend on features such as meaning, relevance, evidence or context. The distinction does not imply that informal reasoning is inherently defective. Most practical and ethical arguments require attention to the meaning of premises, not merely their symbolic form.",
          "One final danger is the fallacy fallacy: assuming that because an argument for a conclusion is defective, the conclusion itself is false. A person might give a poor reason for a sound recommendation. If we reject the recommendation merely because we have identified the error, we make the same mistake in reverse. The proper conclusion is narrower: this particular argument does not provide the support claimed for it. Other arguments may succeed. Aristotle's concern with apparent refutations is valuable precisely because it directs us toward the difference between exposing an error and establishing a rival position.",
          "Aristotle's investigation of apparent refutations reminds us that the appearance of an argument and its actual inferential force can differ. The most useful response to a suspicious argument is to reconstruct it, identify the precise claim or inferential step that fails, and explain what would repair it. This requires more patience than attaching a label, but it also gives us a reason to change our view. In the next chapter we turn to failures that may arise even before an argument is presented."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Aristotle, On Sophistical Refutations, sections 1 and 4, on apparent refutation and ambiguities in language; compare Rhetoric I.2.",
      "url": "https://classics.mit.edu/Aristotle/sophist_refut.html"
    },
    "readingAnalysis": "Distinguish an apparent proof from an actual refutation. Consider which failures concern the words used and which concern the structure or relevance of the reasoning.",
    "references": [
      [
        "Aristotle, Rhetoric I (primary)",
        "https://classics.mit.edu/Aristotle/rhetoric.1.i.html"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Cognitive Biases and Intellectual Limitations",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-06"
      ],
      [
        "Related reading: Argument reconstruction and interpretive charity",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-method-01"
      ],
      [
        "Related reading: The Socratic Method",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-05"
      ]
    ],
    "summary": [
      "Fallacies undermine the support offered by an argument; their names do not substitute for explaining the defect.",
      "Evaluate relevance, alternatives, assumptions, causal links and the scope of generalizations rather than labeling by surface form.",
      "A defective argument does not establish that its conclusion is false. Repair the inference or seek independent grounds."
    ],
    "checks": [
      {
        "id": "critical-05-v3-q1",
        "section": 0,
        "concept": "Relevance",
        "question": "A road-safety proposal is dismissed because its author is rude. Which criticism is most appropriate?",
        "options": [
          "The attack establishes that the proposal is correct.",
          "Personal conduct is irrelevant to any claim.",
          "The author's rudeness has not been linked to road safety.",
          "The attack supplies a competing causal explanation."
        ],
        "answer": 2,
        "feedback": [
          "An irrelevant objection does not prove a proposal sound.",
          "Character can matter when assessing relevant testimony.",
          "The criticism supplies no relevant support for the conclusion.",
          "No causal mechanism has been offered."
        ],
        "hint": "Ask whether the observation bears on the conclusion.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v3-q2",
        "section": 1,
        "concept": "Straw man",
        "question": "A limited examination policy is criticized as if it prohibited technology in all classrooms. What has happened?",
        "options": [
          "The critic has exposed an internal contradiction.",
          "The critic has challenged the speaker's expertise.",
          "The critic has evaluated the limited policy's consequences.",
          "The critic has misrepresented the policy's scope."
        ],
        "answer": 3,
        "feedback": [
          "The original proposal has not been shown inconsistent.",
          "The issue is the substitution of a different target.",
          "The response concerns a broader policy.",
          "The objection attacks a stronger proposal than was made."
        ],
        "hint": "Compare the original and criticized claims.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v3-q3",
        "section": 1,
        "concept": "False dilemma",
        "question": "Which response best challenges the choice between allowing every technology use and banning all uses?",
        "options": [
          "Identify a feasible policy distinguishing uses.",
          "Show that the two policies use different terminology.",
          "Question the author's motives for proposing a restriction.",
          "Show that the two policies have similar effects."
        ],
        "answer": 0,
        "feedback": [
          "A feasible third alternative challenges exhaustiveness.",
          "Different wording does not establish a third option.",
          "Motive does not settle the range of available policies.",
          "Similar effects do not establish whether other policies exist."
        ],
        "hint": "Look for an omitted alternative.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v3-q4",
        "section": 3,
        "concept": "Circularity",
        "question": "A person says a report is reliable because it is trustworthy, offering no further grounds. What is missing?",
        "options": [
          "A more explicit formulation of the conclusion.",
          "Independent grounds for trusting the report.",
          "A synonym for the term reliable.",
          "Evidence that rival reports contain mistakes."
        ],
        "answer": 1,
        "feedback": [
          "Repetition does not add independent grounds.",
          "The premise currently depends on accepting what is at issue.",
          "Changing the vocabulary leaves the reasoning circular.",
          "Rival errors alone do not establish this report's reliability."
        ],
        "hint": "Ask what would justify the belief without already accepting it.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-05-v4-q5",
        "section": 0,
        "concept": "Genetic reasoning",
        "question": "A proof appears in a book containing many factual errors. What best determines the proof's validity?",
        "options": [
          "Whether the author's other factual claims are accurate.",
          "Whether the book is published by a reputable institution.",
          "Whether its conclusions agree with the author's prior work.",
          "Whether the proof's premises logically entail its conclusion."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Validity depends on whether the premises entail the conclusion.",
          "Not quite. Validity depends on whether the premises entail the conclusion.",
          "Not quite. Validity depends on whether the premises entail the conclusion.",
          "Validity depends on whether the premises entail the conclusion."
        ],
        "hint": "Focus on genetic reasoning and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q6",
        "section": 0,
        "concept": "Appeal to consequences",
        "question": "A community needs a factory to remain open; a speaker concludes it will remain open. What is missing?",
        "options": [
          "Evidence about the actual prospects of factory closure.",
          "A reason that residents value their current employment.",
          "A description of the practical costs of losing jobs.",
          "A judgment that protecting employment is desirable."
        ],
        "answer": 0,
        "feedback": [
          "A desirable outcome is not evidence that the outcome will occur.",
          "Not quite. A desirable outcome is not evidence that the outcome will occur.",
          "Not quite. A desirable outcome is not evidence that the outcome will occur.",
          "Not quite. A desirable outcome is not evidence that the outcome will occur."
        ],
        "hint": "Focus on appeal to consequences and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q7",
        "section": 1,
        "concept": "Slippery slope",
        "question": "A policy is opposed because it might trigger three further changes. What would strengthen the objection?",
        "options": [
          "Evidence that the final change would have bad consequences.",
          "Evidence that the initial policy is unpopular with critics.",
          "Evidence that each change would make the next more likely.",
          "Evidence that opponents regard the policy as a precedent."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. A slope argument needs support for the successive links.",
          "Not quite. A slope argument needs support for the successive links.",
          "A slope argument needs support for the successive links.",
          "Not quite. A slope argument needs support for the successive links."
        ],
        "hint": "Focus on slippery slope and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q8",
        "section": 1,
        "concept": "False dilemma",
        "question": "A school must either use every AI tool or forbid all of them. Which response exposes the problem?",
        "options": [
          "Both unrestricted use and total prohibition have disadvantages.",
          "The decision may attract criticism whichever option is chosen.",
          "The school could permit some uses while restricting others.",
          "Schools have previously disagreed about educational technology."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The alternatives omit relevant intermediate and differentiated policies.",
          "Not quite. The alternatives omit relevant intermediate and differentiated policies.",
          "The alternatives omit relevant intermediate and differentiated policies.",
          "Not quite. The alternatives omit relevant intermediate and differentiated policies."
        ],
        "hint": "Focus on false dilemma and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q9",
        "section": 2,
        "concept": "Composition",
        "question": "Every member of a team is talented; therefore the team works well together. What must be established?",
        "options": [
          "Whether individual talents contribute to effective coordination.",
          "Whether each individual has some identifiable personal talent.",
          "Whether the members are more talented than other individuals.",
          "Whether personal talent is generally a desirable quality."
        ],
        "answer": 0,
        "feedback": [
          "Individual qualities do not automatically transfer to group performance.",
          "Not quite. Individual qualities do not automatically transfer to group performance.",
          "Not quite. Individual qualities do not automatically transfer to group performance.",
          "Not quite. Individual qualities do not automatically transfer to group performance."
        ],
        "hint": "Focus on composition and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q10",
        "section": 2,
        "concept": "Appeal to ignorance",
        "question": "A document has not been authenticated. What follows from that fact alone?",
        "options": [
          "The evidence establishes that the document is a forgery.",
          "The document must be presumed authentic beyond challenge.",
          "The absence of authentication proves an alternative attribution.",
          "The evidence has not established the document's authenticity."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Failure to establish one claim does not establish its contrary.",
          "Not quite. Failure to establish one claim does not establish its contrary.",
          "Not quite. Failure to establish one claim does not establish its contrary.",
          "Failure to establish one claim does not establish its contrary."
        ],
        "hint": "Focus on appeal to ignorance and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v4-q11",
        "section": 3,
        "concept": "Fallacy fallacy",
        "question": "A weak argument supports a proposal. What does identifying the weakness establish?",
        "options": [
          "The conclusion has therefore been established as false.",
          "The particular argument fails to establish its conclusion.",
          "Every argument for that conclusion is similarly defective.",
          "The opposite proposal has thereby received adequate support."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A defective argument does not by itself refute its conclusion.",
          "A defective argument does not by itself refute its conclusion.",
          "Not quite. A defective argument does not by itself refute its conclusion.",
          "Not quite. A defective argument does not by itself refute its conclusion."
        ],
        "hint": "Focus on fallacy fallacy and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-05-v4-q12",
        "section": 3,
        "concept": "Repairing reasoning",
        "question": "A service is declared unreliable after two late deliveries. Which revision improves the argument?",
        "options": [
          "Explain the inconvenience caused by the two late deliveries.",
          "Qualify the conclusion or examine a representative sample.",
          "State the generalization more explicitly and confidently.",
          "Compare the two deliveries with unrelated customer complaints."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. The remedy is to match the conclusion to representative evidence.",
          "The remedy is to match the conclusion to representative evidence.",
          "Not quite. The remedy is to match the conclusion to representative evidence.",
          "Not quite. The remedy is to match the conclusion to representative evidence."
        ],
        "hint": "Focus on repairing reasoning and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-05-q1",
        "section": 0,
        "concept": "Relevance",
        "question": "A road-safety proposal is dismissed because its author is rude. Which criticism is most appropriate?",
        "options": [
          "The proposal must be accepted because the author was attacked.",
          "Personal conduct can never be evidence.",
          "The objection has not connected the author's behavior to the proposal's effectiveness.",
          "The objection is a strong causal explanation."
        ],
        "answer": 2,
        "feedback": [
          "An irrelevant objection does not prove the proposal correct.",
          "Character can matter to relevant testimony or conduct.",
          "The defect is the unsupported connection to the target claim.",
          "The reply supplies no causal evidence about traffic safety."
        ],
        "hint": "Ask whether the observation bears on the conclusion.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-q2",
        "section": 1,
        "concept": "Straw man",
        "question": "A limited examination policy is criticized as if it prohibited technology in all classrooms. What has happened?",
        "options": [
          "The proposal has been proved inconsistent.",
          "The speaker's authority has been established.",
          "A causal mechanism has been discovered.",
          "The objection targets a stronger policy than the one proposed."
        ],
        "answer": 3,
        "feedback": [
          "The actual proposal has not been tested for inconsistency.",
          "Authority is unrelated to the change in target.",
          "No causal claim is established.",
          "The criticism misrepresents the scope of the original position."
        ],
        "hint": "Compare the original and criticized claims.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-q3",
        "section": 1,
        "concept": "False dilemma",
        "question": "Which response best challenges the choice between allowing every technology use and banning all uses?",
        "options": [
          "Identify a feasible policy distinguishing relevant uses.",
          "Assert that both proposals have the same wording.",
          "Question whether the author is sincere.",
          "Prove that every use has the same effect."
        ],
        "answer": 0,
        "feedback": [
          "A viable third option challenges exhaustiveness.",
          "The policies are not equivalent.",
          "Sincerity does not settle the range of options.",
          "Identical effects would require evidence and would not by itself establish the dilemma."
        ],
        "hint": "Look for an omitted alternative.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-q4",
        "section": 2,
        "concept": "Circularity",
        "question": "A person says a report is reliable because it is trustworthy, offering no further grounds. What is missing?",
        "options": [
          "A more confident statement of the conclusion.",
          "Independent support for the report's reliability.",
          "A second word with the same meaning.",
          "Proof that every report is false."
        ],
        "answer": 1,
        "feedback": [
          "Confidence does not supply independent evidence.",
          "The argument restates its starting assumption rather than supporting it.",
          "Synonyms cannot provide a new reason.",
          "The objection is limited to the unsupported claim."
        ],
        "hint": "Ask what would justify the belief without already accepting it.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-05-v2-q1",
        "section": 0,
        "concept": "Relevance",
        "question": "A road-safety proposal is dismissed because its author is rude. Which criticism is most appropriate?",
        "options": [
          "The personal attack establishes that the proposal deserves to be accepted.",
          "The author's personal conduct is irrelevant to any claim they might make.",
          "The author's rudeness has not been linked to road safety.",
          "The criticism supplies an alternative causal account of the intersection's problems."
        ],
        "answer": 2,
        "feedback": [
          "An irrelevant objection does not prove the proposal correct.",
          "Character can matter to relevant testimony or conduct.",
          "The defect is the unsupported connection to the target claim.",
          "The reply supplies no causal evidence about traffic safety."
        ],
        "hint": "Ask whether the observation bears on the conclusion.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v2-q2",
        "section": 1,
        "concept": "Straw man",
        "question": "A limited examination policy is criticized as if it prohibited technology in all classrooms. What has happened?",
        "options": [
          "The critic has derived an inconsistency from the proposal's stated assumptions.",
          "The criticism establishes the speaker's authority to resolve the question.",
          "The critic identifies the causal consequences of the limited regulation.",
          "The criticism misrepresents the policy's scope."
        ],
        "answer": 3,
        "feedback": [
          "The actual proposal has not been tested for inconsistency.",
          "Authority is unrelated to the change in target.",
          "No causal claim is established.",
          "The criticism misrepresents the scope of the original position."
        ],
        "hint": "Compare the original and criticized claims.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v2-q3",
        "section": 1,
        "concept": "False dilemma",
        "question": "Which response best challenges the choice between allowing every technology use and banning all uses?",
        "options": [
          "Identify a feasible policy distinguishing uses.",
          "Show that permission and prohibition are equivalent under a different description.",
          "Question whether the author sincerely intends to promote educational benefits.",
          "Establish that the effects of technology are similar across relevant uses."
        ],
        "answer": 0,
        "feedback": [
          "A viable third option challenges exhaustiveness.",
          "The policies are not equivalent.",
          "Sincerity does not settle the range of options.",
          "Identical effects would require evidence and would not by itself establish the dilemma."
        ],
        "hint": "Look for an omitted alternative.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-05-v2-q4",
        "section": 2,
        "concept": "Circularity",
        "question": "A person says a report is reliable because it is trustworthy, offering no further grounds. What is missing?",
        "options": [
          "A more explicit and confident formulation of the conclusion.",
          "Independent grounds for trusting the report.",
          "An alternative expression with the same meaning as reliable.",
          "Evidence that competing reports have also been shown to contain errors."
        ],
        "answer": 1,
        "feedback": [
          "Confidence does not supply independent evidence.",
          "The argument restates its starting assumption rather than supporting it.",
          "Synonyms cannot provide a new reason.",
          "The objection is limited to the unsupported claim."
        ],
        "hint": "Ask what would justify the belief without already accepting it.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-06",
    "title": "Cognitive Biases and Intellectual Limitations",
    "objectives": [
      "Recognize mechanisms that can distort evidence gathering",
      "Explain why bias labels do not establish that a conclusion is false"
    ],
    "sections": [
      [
        "Intelligence and the desire to be right",
        [
          "One of the more uncomfortable discoveries we make when studying philosophy is that intelligence does not necessarily make us rational. A highly intelligent person may be remarkably skilled at defending a belief without ever seriously considering whether that belief is true. Intelligence can be used to uncover difficulties in one's own thinking, but it can also be used to construct elaborate defenses against correction.",
          "Confirmation bias is a tendency to seek, interpret or remember information in ways that favor an existing belief. Imagine comparing two proposed explanations for an event. You search carefully for evidence supporting your preferred account while dismissing similar evidence for the rival. The resulting evidence collection may be impressive in size and still fail to represent the evidence fairly.",
          "Motivated reasoning emphasizes how interests, desires or commitments can influence the processes through which we reach conclusions. The fact that someone benefits from a belief does not establish that it is false. It does give us a reason to ask whether their method of inquiry would have been equally demanding had they preferred the opposite result.",
          "Confirmation bias can arise at different stages of an inquiry. A person might select only favorable sources, interpret ambiguous information in a favorable way, or recall supportive observations more readily afterward. These are different failures with different remedies. A search strategy that includes contrary material will not help much if all contrary material is subsequently evaluated by a harsher standard. We need to examine both the information we encounter and the standards by which we judge it.",
          "Suppose two instructors disagree about a new teaching method. Each receives a report showing that it helped some students and hindered others. One emphasizes the improvements while the other emphasizes the failures. Their preferences alone do not establish which interpretation is mistaken. The relevant questions concern the distribution of outcomes, the objectives of the instruction and whether the same standards would be applied to a different method. Motivated reasoning becomes visible when the method of evaluating evidence changes with the desired result.",
          "Beliefs can also become entangled with social identities. Revising a factual judgment may feel like disloyalty to a community. This helps explain why an argument that is logically adequate may be psychologically ineffective. It does not show that the belief in question is false, nor does it mean that group membership is necessarily a barrier to knowledge. Communities can preserve expertise and encourage correction. The epistemic question is whether belonging makes certain conclusions immune to examination."
        ]
      ],
      [
        "Heuristics and the limits of attention",
        [
          "Human beings cannot deliberate about every possibility before forming an ordinary judgment. We rely upon heuristics: comparatively economical strategies that often work well but can produce errors in particular circumstances. Tversky and Kahneman's influential 1974 study discusses availability, representativeness and anchoring as examples.",
          "The availability heuristic can influence estimates of frequency when examples are especially easy to remember. A striking event may be easier to recall than hundreds of unremarkable ones. Its memorability alone does not establish how common it is. Anchoring describes the influence of a starting value on a subsequent numerical estimate. A starting value can be relevant information, but it can also be arbitrary or misleading.",
          "These distinctions do not establish that every intuitive judgment is suspect or that deliberate reasoning is always superior. The question is whether a particular method is suited to its task. An experienced professional may recognize a familiar pattern rapidly because extensive experience has made the relevant distinctions accessible. We should investigate whether the environment provides useful opportunities for learning and correction rather than treating speed alone as evidence of error.",
          "Consider the representativeness heuristic. A description portrays a person as quiet, precise and interested in books. A reader concludes that the person is more likely to be a librarian than a sales representative. The description resembles a stereotype of a librarian, but we have not considered the relative number of people in the occupations or the frequency of those traits within each group. Resemblance can supply information; it cannot replace the relevant probability judgments.",
          "Anchoring can affect estimates even when the initial figure is not a reliable guide. Imagine pricing a used bicycle after seeing a much higher asking price on another listing. The initial figure may shape subsequent judgments even if the other bicycle differs in age and condition. The corrective strategy is not to ignore all prices, but to seek independent comparisons and examine whether the anchor is relevant. An informed starting point can be useful; an arbitrary starting point deserves less weight.",
          "Fast judgment is not necessarily irrational. A skilled musician recognizes an incorrect note without consciously analyzing its frequency. Experience in a regular environment with meaningful feedback can support accurate intuition. But confidence gained through experience in one environment may not transfer to another. A person who reliably predicts familiar events may become overconfident when the circumstances change. We should ask what experience actually supports the judgment rather than assuming that deliberation always beats intuition."
        ]
      ],
      [
        "Why good thinkers need good environments",
        [
          "Imagine an investigator who announces a hypothesis before examining the data. She then specifies which outcomes would count as support and which would count against it. This does not prevent every error, but it makes it harder to redefine success once results arrive. A colleague who does not know which outcome the investigator prefers can examine the data independently. A later replication can reveal whether the initial result depended on unusual circumstances.",
          "This illustrates a philosophical point: rationality is not exclusively a property of isolated minds. A group can establish procedures that reveal errors individuals would otherwise overlook. Peer criticism, transparency about assumptions and independent evaluation are valuable because they create opportunities for correction. Yet a group can also reinforce shared mistakes. Ten reviewers trained in the same method may share a blind spot. The quality of collective inquiry depends on how criticism enters the process, not merely on the number of participants.",
          "A useful everyday procedure is to imagine that the evidence supports the opposite conclusion. Would the same sample, source or method still seem persuasive? If the answer changes, identify the reason for the difference. There may be a legitimate asymmetry, such as stronger prior evidence for one hypothesis. The exercise is not a demand to give every possibility equal weight; it is a way of distinguishing evidential asymmetries from preferences."
        ]
      ],
      [
        "Designing inquiry to withstand our preferences",
        [
          "Suppose two investigators disagree about the effectiveness of an intervention. Before examining the outcomes, they agree on what would count as an improvement, which comparisons matter and what would count against either hypothesis. This arrangement helps reduce the opportunity to adjust the standard merely because a result is inconvenient.",
          "A less formal version is available in everyday life. Ask what would make you reconsider an important belief. Then consider whether you would accept equivalent evidence if it favored the opposite conclusion. Seek independent sources and distinguish the strength of a reason from the emotional comfort of accepting it.",
          "Bias terminology itself can tempt us into bad reasoning. Calling someone biased may feel like a complete answer to their argument. But the accusation needs a connection to the evidence: were relevant cases omitted, were comparison criteria changed, or was a rival explanation dismissed without examination? Even a person with a strong motivation to believe something can have excellent grounds for it.",
          "The same applies to our own discomfort. Feeling threatened by a criticism does not establish that the criticism is sound. It does provide an occasion to examine whether we are rejecting it for evidential reasons or because accepting it would be costly. Intellectual self-knowledge can improve inquiry, but it is not a substitute for checking the inference. The most useful account of cognitive bias is therefore not a catalogue of human irrationality. It is an explanation of how reasoning can be made more accountable through methods and institutions that help us notice our errors.",
          "It is easy to recognize bias in another person's argument and much harder to examine one's own. Yet a bias diagnosis itself can become a way of avoiding an argument. We should explain how a suspected mechanism affects the evidence or inference instead of substituting a psychological explanation for philosophical criticism. Critical thinking is not simply thinking about other people's limitations; it is establishing conditions under which our own judgments can be corrected."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Amos Tversky and Daniel Kahneman, Judgment under Uncertainty: Heuristics and Biases, Science 185 (1974), 1124–1131.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17835457/"
    },
    "readingAnalysis": "Compare the three heuristics in the article. Its historical influence does not establish that every reported effect is uniform across contexts; distinguish empirical findings from the philosophical lesson about evidence.",
    "references": [
      [
        "John Dewey, Democracy and Education, chapters 11–12 (primary)",
        "https://www.gutenberg.org/ebooks/852"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Causation and Correlation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-07"
      ],
      [
        "Related reading: Philosophical Questions and Methods",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-03"
      ],
      [
        "Related reading: Peer review, interpretation and methodological limits",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-research-02"
      ]
    ],
    "summary": [
      "Cognitive biases can influence the selection, interpretation and memory of evidence. A motivation does not establish falsity.",
      "Heuristics can be useful but may mislead when familiarity, resemblance or arbitrary anchors substitute for relevant evidence.",
      "Advance criteria, independent evaluation and symmetric scrutiny help make individual and collective inquiry corrigible."
    ],
    "checks": [
      {
        "id": "critical-06-v3-q1",
        "section": 0,
        "concept": "Confirmation bias",
        "question": "Which search strategy most directly risks confirmation bias?",
        "options": [
          "Apply the same criteria to favorable and unfavorable reports.",
          "Ask a critic what observations matter.",
          "Specify comparison criteria before collecting outcomes.",
          "Search primarily for reports that favor the existing belief."
        ],
        "answer": 3,
        "feedback": [
          "Symmetric criteria mitigate selective evaluation.",
          "Criticism can reveal neglected evidence.",
          "Advance specification constrains selective judgment.",
          "This selects evidence according to its agreement with the belief."
        ],
        "hint": "Consider whether opposing evidence has a fair chance to enter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v3-q2",
        "section": 1,
        "concept": "Availability",
        "question": "A vivid news story leads someone to infer that an event is common. What evidence would best improve the estimate?",
        "options": [
          "Representative data about event frequency.",
          "More detailed descriptions of the same event.",
          "Evidence about readers' reactions to the report.",
          "Another memorable example of the event."
        ],
        "answer": 0,
        "feedback": [
          "Such data address the actual frequency.",
          "Detail does not establish how often it happens.",
          "Emotional reaction is not a measure of incidence.",
          "A second salient example may remain unrepresentative."
        ],
        "hint": "Distinguish ease of recall from observed frequency.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v3-q3",
        "section": 3,
        "concept": "Corrective inquiry",
        "question": "Why agree on outcome measures before examining results?",
        "options": [
          "It makes the hypothesis more likely to be true.",
          "It reduces opportunities to redefine success after seeing the results.",
          "It prevents measurement errors during the study.",
          "It establishes the independence of the evidence."
        ],
        "answer": 1,
        "feedback": [
          "The hypothesis's truth does not depend on the procedure.",
          "Advance criteria constrain opportunistic interpretation.",
          "Measurement errors can still occur.",
          "Dependence requires separate evaluation."
        ],
        "hint": "Think about how preferences might influence standards.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v3-q4",
        "section": 0,
        "concept": "Bias and truth",
        "question": "Evidence suggests an investigator wanted a particular conclusion. What follows?",
        "options": [
          "The preference establishes that the hypothesis is false.",
          "The preference defeats all the investigator's evidence.",
          "Examine whether the preference distorted the inquiry.",
          "The preference establishes the competing hypothesis."
        ],
        "answer": 2,
        "feedback": [
          "Motivation does not entail falsity.",
          "The actual methods and evidence must be assessed.",
          "Motivation matters through its possible effect on evidential evaluation.",
          "A preference is not evidence of the rival's truth."
        ],
        "hint": "Separate the causes of belief from its truth.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-06-v4-q5",
        "section": 0,
        "concept": "Selective evaluation",
        "question": "A reviewer demands stronger evidence for a rival theory than for a favored one. What is the central concern?",
        "options": [
          "The reviewer applies unequal standards without justification.",
          "The reviewer compares the merits of competing theories.",
          "The reviewer acknowledges that there are alternative explanations.",
          "The reviewer considers the source of the published evidence."
        ],
        "answer": 0,
        "feedback": [
          "The problem is unequal scrutiny without an adequate justification.",
          "Not quite. The problem is unequal scrutiny without an adequate justification.",
          "Not quite. The problem is unequal scrutiny without an adequate justification.",
          "Not quite. The problem is unequal scrutiny without an adequate justification."
        ],
        "hint": "Focus on selective evaluation and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q6",
        "section": 0,
        "concept": "Identity and warrant",
        "question": "A claim is accepted within a close-knit community. What does that fact establish by itself?",
        "options": [
          "Community acceptance guarantees that a claim has been tested.",
          "Community acceptance establishes that the claim is false.",
          "Community acceptance alone settles neither truth nor falsity.",
          "Community acceptance eliminates individual responsibility."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Social origin is not enough to settle a proposition's warrant.",
          "Not quite. Social origin is not enough to settle a proposition's warrant.",
          "Social origin is not enough to settle a proposition's warrant.",
          "Not quite. Social origin is not enough to settle a proposition's warrant."
        ],
        "hint": "Focus on identity and warrant and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q7",
        "section": 1,
        "concept": "Representativeness",
        "question": "A description resembles an occupational stereotype. What else matters to an occupational probability?",
        "options": [
          "The vividness of the description to an individual reader.",
          "The popularity of the stereotype in public discussion.",
          "The relative prevalence of the relevant occupations.",
          "The degree of confidence expressed by the description's author."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Resemblance must be assessed alongside prevalence and diagnostic evidence.",
          "Not quite. Resemblance must be assessed alongside prevalence and diagnostic evidence.",
          "Resemblance must be assessed alongside prevalence and diagnostic evidence.",
          "Not quite. Resemblance must be assessed alongside prevalence and diagnostic evidence."
        ],
        "hint": "Focus on representativeness and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q8",
        "section": 1,
        "concept": "Anchoring",
        "question": "A buyer's estimate is shaped by an unrelated expensive listing. What would improve the estimate?",
        "options": [
          "Independent prices for bicycles of comparable condition and age.",
          "The seller's initial estimate repeated several times.",
          "The buyer's reaction to the unrelated expensive bicycle.",
          "The highest advertised price in the broader bicycle market."
        ],
        "answer": 0,
        "feedback": [
          "Independent relevant comparisons reduce reliance on an inappropriate anchor.",
          "Not quite. Independent relevant comparisons reduce reliance on an inappropriate anchor.",
          "Not quite. Independent relevant comparisons reduce reliance on an inappropriate anchor.",
          "Not quite. Independent relevant comparisons reduce reliance on an inappropriate anchor."
        ],
        "hint": "Focus on anchoring and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q9",
        "section": 2,
        "concept": "Advance criteria",
        "question": "Researchers specify success measures before looking at outcomes. Which problem does this address?",
        "options": [
          "Making inaccurate measurements of the selected outcomes.",
          "Generalizing a result to an unrepresentative population.",
          "Misreporting whether participants completed the intervention.",
          "Changing the success criterion to fit the observed results."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Advance criteria constrain outcome-dependent changes in evaluation.",
          "Not quite. Advance criteria constrain outcome-dependent changes in evaluation.",
          "Not quite. Advance criteria constrain outcome-dependent changes in evaluation.",
          "Advance criteria constrain outcome-dependent changes in evaluation."
        ],
        "hint": "Focus on advance criteria and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q10",
        "section": 2,
        "concept": "Collective inquiry",
        "question": "Reviewers share the same training and agree about a result. What could still threaten their judgment?",
        "options": [
          "Common terminology prevents meaningful peer evaluation.",
          "A common methodological assumption may be mistaken.",
          "Agreement itself establishes that their methods differ.",
          "Shared training rules out any relevant disagreement."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Agreement need not be independent when the same error mechanism is shared.",
          "Agreement need not be independent when the same error mechanism is shared.",
          "Not quite. Agreement need not be independent when the same error mechanism is shared.",
          "Not quite. Agreement need not be independent when the same error mechanism is shared."
        ],
        "hint": "Focus on collective inquiry and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v4-q11",
        "section": 3,
        "concept": "Bias and inference",
        "question": "A researcher hopes a theory is true but publishes strong reproducible evidence for it. How should the evidence be assessed?",
        "options": [
          "Reject the evidence because the researcher has a preference.",
          "Evaluate the evidence's method, strength and reproducibility.",
          "Accept the claim because the researcher was strongly motivated.",
          "Treat the researcher's hope as evidence of fabrication."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Motivation may warrant scrutiny but does not determine truth.",
          "Motivation may warrant scrutiny but does not determine truth.",
          "Not quite. Motivation may warrant scrutiny but does not determine truth.",
          "Not quite. Motivation may warrant scrutiny but does not determine truth."
        ],
        "hint": "Focus on bias and inference and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-06-v4-q12",
        "section": 3,
        "concept": "Symmetric scrutiny",
        "question": "A reviewer would reject the same method if its results favored a rival theory. What could this reveal?",
        "options": [
          "It establishes the opposite conclusion as true.",
          "It eliminates legitimate differences in prior evidence.",
          "It requires equal confidence in all competing hypotheses.",
          "It may expose a difference in evidential standards."
        ],
        "answer": 3,
        "feedback": [
          "The reversal test concerns inconsistent standards; it does not establish a rival conclusion or require equal prior probabilities.",
          "The reversal test concerns inconsistent standards; it does not establish a rival conclusion or require equal prior probabilities.",
          "The reversal test concerns inconsistent standards; it does not establish a rival conclusion or require equal prior probabilities.",
          "Changing evidential standards with the preferred outcome can reveal motivated reasoning; legitimate prior differences still need to be considered."
        ],
        "hint": "Focus on symmetric scrutiny and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-06-q1",
        "section": 0,
        "concept": "Confirmation bias",
        "question": "Which search strategy most directly risks confirmation bias?",
        "options": [
          "Collect favorable and unfavorable evidence by the same criteria.",
          "Ask a critic what evidence matters.",
          "Specify a comparison before looking at outcomes.",
          "Collect only reports supporting a favored view."
        ],
        "answer": 3,
        "feedback": [
          "Symmetric criteria help mitigate selective search.",
          "Criticism can reveal neglected evidence.",
          "Advance specification constrains selective evaluation.",
          "The search selects evidence based on its agreement with a belief."
        ],
        "hint": "Consider whether opposing evidence has a fair chance to enter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-q2",
        "section": 1,
        "concept": "Availability",
        "question": "A vivid news story leads someone to infer that an event is common. What evidence would best improve the estimate?",
        "options": [
          "Representative frequency data over a relevant period.",
          "More vivid descriptions of the same event.",
          "The person's emotional reaction to the story.",
          "A memorable example of a different event."
        ],
        "answer": 0,
        "feedback": [
          "Representative observations bear on actual frequency.",
          "Repeating a salient case does not establish prevalence.",
          "Emotion is not a frequency measure.",
          "A different memorable case may be similarly unrepresentative."
        ],
        "hint": "Distinguish ease of recall from observed frequency.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-q3",
        "section": 2,
        "concept": "Corrective inquiry",
        "question": "Why agree on outcome measures before examining results?",
        "options": [
          "It makes the hypothesis true.",
          "It reduces opportunities to redefine success after seeing the results.",
          "It prevents every possible research error.",
          "It removes the need to examine evidence."
        ],
        "answer": 1,
        "feedback": [
          "A procedure cannot establish a hypothesis in advance.",
          "The agreement constrains opportunistic changes to criteria.",
          "Other methodological problems may remain.",
          "The evidence is still needed to evaluate outcomes."
        ],
        "hint": "Think about how preferences might influence standards.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-q4",
        "section": 0,
        "concept": "Bias and truth",
        "question": "Evidence suggests an investigator wanted a particular conclusion. What follows?",
        "options": [
          "The conclusion is necessarily false.",
          "All the investigator's evidence is worthless.",
          "The method merits scrutiny; the conclusion still needs evaluation.",
          "The investigator's motive proves the opposite conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Motivation alone does not entail falsity.",
          "Evidence must be assessed on its merits and provenance.",
          "The concern is whether motivation distorted the inquiry.",
          "A psychological explanation is not a refutation."
        ],
        "hint": "Separate the causes of belief from its truth.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-06-v2-q1",
        "section": 0,
        "concept": "Confirmation bias",
        "question": "Which search strategy most directly risks confirmation bias?",
        "options": [
          "Assess favorable and unfavorable reports using identical evidential standards.",
          "Ask someone who disagrees which observations are relevant to the hypothesis.",
          "Specify a comparison and the criteria for evaluating it before collecting outcomes.",
          "Seek reports that favor the existing belief."
        ],
        "answer": 3,
        "feedback": [
          "Symmetric criteria help mitigate selective search.",
          "Criticism can reveal neglected evidence.",
          "Advance specification constrains selective evaluation.",
          "The search selects evidence based on its agreement with a belief."
        ],
        "hint": "Consider whether opposing evidence has a fair chance to enter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v2-q2",
        "section": 1,
        "concept": "Availability",
        "question": "A vivid news story leads someone to infer that an event is common. What evidence would best improve the estimate?",
        "options": [
          "Representative frequency data.",
          "Additional detailed descriptions of the event that appeared in the news.",
          "Evidence of how strongly readers reacted to the original report.",
          "A similarly memorable instance of an event occurring in another setting."
        ],
        "answer": 0,
        "feedback": [
          "Representative observations bear on actual frequency.",
          "Repeating a salient case does not establish prevalence.",
          "Emotion is not a frequency measure.",
          "A different memorable case may be similarly unrepresentative."
        ],
        "hint": "Distinguish ease of recall from observed frequency.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v2-q3",
        "section": 2,
        "concept": "Corrective inquiry",
        "question": "Why agree on outcome measures before examining results?",
        "options": [
          "It establishes the truth of the hypothesis before data collection begins.",
          "It constrains opportunistic changes to the criteria.",
          "It rules out all methodological errors arising during the investigation.",
          "It makes examining the collected evidence unnecessary for evaluating success."
        ],
        "answer": 1,
        "feedback": [
          "A procedure cannot establish a hypothesis in advance.",
          "The agreement constrains opportunistic changes to criteria.",
          "Other methodological problems may remain.",
          "The evidence is still needed to evaluate outcomes."
        ],
        "hint": "Think about how preferences might influence standards.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-06-v2-q4",
        "section": 0,
        "concept": "Bias and truth",
        "question": "Evidence suggests an investigator wanted a particular conclusion. What follows?",
        "options": [
          "The hypothesis is false because the investigator had a preference.",
          "The investigator's evidence loses its warrant regardless of how it was collected.",
          "Scrutinize the method and evaluate the claim.",
          "The preference supplies positive evidence for the opposing conclusion."
        ],
        "answer": 2,
        "feedback": [
          "Motivation alone does not entail falsity.",
          "Evidence must be assessed on its merits and provenance.",
          "The concern is whether motivation distorted the inquiry.",
          "A psychological explanation is not a refutation."
        ],
        "hint": "Separate the causes of belief from its truth.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-07",
    "title": "Causation and Correlation",
    "objectives": [
      "Distinguish association from causal dependence",
      "Evaluate alternative causal explanations and appropriate comparisons"
    ],
    "sections": [
      [
        "A pattern is not yet a cause",
        [
          "Suppose a town finds that sales of cold drinks and visits to public swimming pools rise during the same weeks. It would be strange to conclude from this observation alone that purchasing a cold drink causes people to visit a pool. A more plausible explanation is that warm weather influences both activities.",
          "Correlation describes an association between variables. Causation concerns whether one factor helps bring about another. The distinction is important because very different causal structures can produce the same observed association. One factor may influence the other, both may be influenced by a third factor, or the association may arise through selection or coincidence.",
          "A confounder is a factor associated with both a proposed cause and an outcome that can distort an attempt to estimate the causal relationship. Warm weather plays this role in the example if our aim is to estimate the effect of drink purchasing on swimming. Recognizing a possible confounder does not show there is no causal effect; it shows that the observed association alone does not identify it.",
          "Reverse causation occurs when the direction of influence differs from the one proposed. Imagine a survey finding that people who use an online support forum report more difficulty with a subject. Perhaps the forum creates confusion; perhaps students who already struggle are more likely to seek assistance. The correlation is compatible with both stories. The second account need not imply that the forum is ineffective. It means that the observed comparison may partly reflect the conditions that lead people to use it.",
          "Selection can produce surprising associations. Suppose a tutoring program accepts students on the basis of either excellent prior grades or strong recommendations. Within the selected group, students with lower grades may disproportionately have stronger recommendations, even if the two features are unrelated in the full applicant population. The admission process creates the pattern. This example illustrates why a sample defined by an outcome influenced by two factors can produce an association that does not represent their ordinary relationship.",
          "A causal question must specify both the proposed change and the outcome. Does offering tutoring improve performance, or does actually attending tutoring improve it? Does the outcome mean a final grade, retention of knowledge or success on an unfamiliar problem? Different versions of a seemingly identical question can require different comparisons. Precision about the causal claim prevents a study from being treated as an answer to a question it never investigated."
        ]
      ],
      [
        "Hume and the idea of causal connection",
        [
          "David Hume's discussion of necessary connection begins from a difficulty in ordinary experience. We observe events occurring in succession, but what do we observe that establishes a necessary connection between them? Repeated conjunction gives rise to expectations, yet those expectations are not simply the perception of an invisible bond between events.",
          "Contemporary causal inquiry often asks what would have happened had a particular factor been different while relevant background conditions were suitably held fixed. This is a counterfactual comparison. If a plant would not have wilted had it received sufficient water, that comparison can support a causal account of its wilting. The challenge is to determine what the relevant alternative circumstances are.",
          "Counterfactual reasoning becomes difficult when several causes can produce the same result. If two independent failures are sufficient to stop a machine, correcting one may not have prevented the outcome, even if that failure played a genuine causal role. A theory of causation must accommodate such complications rather than identify every cause with a simple necessary condition.",
          "In section VII of the Enquiry, Hume turns from the observation of successive events to the idea of necessary connection. Seeing one billiard ball move after being struck by another does not give us a sensory impression of necessity separate from the observed motion. Repetition produces an expectation of the customary sequence. Hume's account raises a difficulty about what our causal concepts add to descriptions of regularity.",
          "John Stuart Mill's System of Logic later describes methods for investigating causal connections. The method of difference compares cases that differ in a relevant factor while otherwise resembling one another; the method of agreement looks for common circumstances across cases sharing an outcome. These methods are useful ideals, but their success depends on whether the comparisons truly isolate the relevant factor. Unknown differences and multiple causal pathways can complicate the inference.",
          "Counterfactual comparisons make this difficulty especially clear. We cannot observe the very same student both taking and not taking a course during the same period under identical conditions. The missing outcome is counterfactual. Study designs attempt to approximate the comparison through other students, other periods or models. Each approach has assumptions. Causal confidence depends on whether those assumptions are credible, not simply on whether a mathematical estimate is available."
        ]
      ],
      [
        "Prediction, intervention and causal mechanisms",
        [
          "A factor can be useful for prediction without being useful as a target for intervention. An umbrella predicts rain on a street because people respond to the weather. Removing umbrellas would not stop the rain. In the same way, an institution might find that requests for additional help predict poor performance. Preventing students from requesting help would not thereby improve their understanding. The predictor may be an effect of an underlying problem rather than a cause of it.",
          "Mechanisms can supply a further kind of support. If changing a tutoring schedule improves attendance, and improved attendance creates more opportunities for practice, this offers a plausible pathway from the intervention to learning. But a plausible mechanism is not conclusive by itself. We need evidence that the relevant intermediate changes occurred and that alternatives are less convincing. A mechanism complements informative comparisons; it does not make them unnecessary.",
          "Multiple causes can interact. A plant may tolerate a short period of dryness in cool weather but wilt in heat. Neither the lack of water nor the temperature alone need be sufficient under ordinary conditions. A causal explanation may therefore depend on an interaction among factors. The question is not always which single thing caused the outcome. Sometimes the more illuminating question is how several conditions combined."
        ]
      ],
      [
        "Comparisons that illuminate causal questions",
        [
          "Suppose students who voluntarily use a study resource perform better than students who do not. It may be that the resource improves their understanding. It may also be that students who already have greater preparation, more time or stronger motivation are more likely to use it. A useful comparison must address these differences.",
          "Random assignment, where appropriate and ethically feasible, can help distribute pre-existing factors between groups. It does not automatically solve problems of measurement, small samples, differences in participation or applicability to another population. Observational studies can also support causal judgments through careful designs and converging evidence; the important question is what assumptions make the comparison informative.",
          "Imagine that a school introduces a study resource and observes that average examination scores rise from 70 to 76. The increase is a fact about the two groups of scores, assuming the measurements are accurate. It is not yet a six-point causal effect. Examination difficulty, the students' preparation or other changes in instruction might differ. A comparison group undergoing the same broader changes could make the inference stronger, provided the groups would otherwise have followed reasonably similar trends.",
          "Random assignment can reduce systematic differences at the beginning of a study. However, if many participants assigned to one group leave, or if the outcome is measured differently across groups, the resulting comparison may be distorted. Even a well-conducted experiment may not generalize to another setting. We should distinguish internal validity, which concerns the credibility of the causal inference within the study, from external validity, which concerns its applicability elsewhere. The distinction makes it possible to appreciate the strength of an experiment without claiming more than it supports.",
          "The practical lesson is to distinguish three questions. What pattern was observed? What causal explanation has been proposed? And what evidence would discriminate that explanation from its rivals? We often need to act before the last question is fully resolved, which brings us to the role of probability, uncertainty and risk."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "David Hume, An Enquiry concerning Human Understanding, section VII, Of the Idea of Necessary Connexion.",
      "url": "https://davidhume.org/texts/e/7"
    },
    "readingAnalysis": "Consider the difference between observing a succession of events and understanding a causal connection. Compare Hume's philosophical concern with the practical task of evaluating competing causal explanations.",
    "references": [
      [
        "Scientific Realism (secondary; SEP)",
        "https://plato.stanford.edu/entries/scientific-realism/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Probability, Risk and Uncertainty",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-08"
      ],
      [
        "Related reading: Rationalism and Empiricism",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-11"
      ],
      [
        "Related reading: Persistence, time and causal dependence",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-metaphysics-02"
      ],
      [
        "Related reading: Scientific realism and underdetermination",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-science-01"
      ]
    ],
    "summary": [
      "An association may reflect direct influence, reverse causation, common causes, selection or other processes.",
      "Counterfactual comparison clarifies causal questions; mechanisms and study designs provide complementary evidence.",
      "Prediction differs from intervention. Internal validity and external validity address distinct limits on causal conclusions."
    ],
    "checks": [
      {
        "id": "critical-07-v3-q1",
        "section": 0,
        "concept": "Confounding",
        "question": "Cold-drink sales and pool visits rise together during hot weather. Which hypothesis is a plausible rival to drinks causing swimming?",
        "options": [
          "Pool attendance necessarily entails a drink purchase.",
          "Warm weather increases both purchases and swimming.",
          "The measurements cannot represent both activities accurately.",
          "The association must be a statistical coincidence."
        ],
        "answer": 1,
        "feedback": [
          "The observations do not establish this necessary relationship.",
          "A shared cause explains the association without the proposed causal path.",
          "The observations are mutually compatible.",
          "Association need not be accidental; the pattern suggests a common factor."
        ],
        "hint": "Consider a third variable.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v3-q2",
        "section": 1,
        "concept": "Counterfactuals",
        "question": "Which question most directly examines whether lack of water caused a plant to wilt?",
        "options": [
          "Did the plant receive less water than other plants?",
          "Was the plant healthy before the period in question?",
          "Would adequate water have prevented wilting under comparable conditions?",
          "Are plants of this kind usually watered frequently?"
        ],
        "answer": 2,
        "feedback": [
          "This may supply evidence, but is not the direct counterfactual test.",
          "Prior health matters but does not alone identify the effect of water.",
          "This varies the proposed cause while retaining relevant circumstances.",
          "General practice does not settle the cause of this plant's outcome."
        ],
        "hint": "Vary the proposed cause.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v3-q3",
        "section": 3,
        "concept": "Selection",
        "question": "Students choosing a resource score higher. Which concern should be examined?",
        "options": [
          "Whether the scores were reported in comparable units.",
          "Whether the resource covered material included on the test.",
          "Whether participants used the resource for similar periods.",
          "Whether prior preparation influenced both resource use and scores."
        ],
        "answer": 3,
        "feedback": [
          "Measurement matters but does not directly address self-selection.",
          "This concerns the potential mechanism, not baseline differences.",
          "Exposure variation matters but does not directly address initial selection.",
          "This identifies a factor that could produce the association."
        ],
        "hint": "Consider how the groups were formed.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v3-q4",
        "section": 3,
        "concept": "Evidence",
        "question": "Which claim is warranted by the association alone?",
        "options": [
          "Resource users scored higher in the observed comparison.",
          "The resource produced the entire performance difference.",
          "Selection explains the difference rather than the resource.",
          "Future resource users will obtain higher scores."
        ],
        "answer": 0,
        "feedback": [
          "This restates the descriptive finding without a causal leap.",
          "Causal alternatives have not been excluded.",
          "The association alone cannot establish that explanation.",
          "Generalization requires further evidence."
        ],
        "hint": "Keep the descriptive finding separate from causal interpretation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-07-v4-q5",
        "section": 0,
        "concept": "Reverse causation",
        "question": "Students receiving more tutoring initially have lower grades. Which explanation reverses the proposed effect of tutoring on grades?",
        "options": [
          "Tutoring reduces students' time for independent work.",
          "Tutors select material that differs from examination content.",
          "Students seek tutoring because their grades are low.",
          "Tutoring has a greater effect on grades in some courses."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. The outcome may influence exposure rather than the reverse.",
          "Not quite. The outcome may influence exposure rather than the reverse.",
          "The outcome may influence exposure rather than the reverse.",
          "Not quite. The outcome may influence exposure rather than the reverse."
        ],
        "hint": "Focus on reverse causation and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q6",
        "section": 0,
        "concept": "Selection",
        "question": "Admission depends on either high grades or strong recommendations. Why might these variables appear negatively associated among admitted students?",
        "options": [
          "Recommendations directly reduce applicants' prior grades.",
          "High grades cause applicants to receive weak recommendations.",
          "Admission conditions create an association within the sample.",
          "Grades and recommendations must be associated in every population."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Conditioning on a shared selection criterion can induce an association.",
          "Not quite. Conditioning on a shared selection criterion can induce an association.",
          "Conditioning on a shared selection criterion can induce an association.",
          "Not quite. Conditioning on a shared selection criterion can induce an association."
        ],
        "hint": "Focus on selection and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q7",
        "section": 1,
        "concept": "Counterfactual comparison",
        "question": "To estimate the effect of attending a class on one student, which outcome is unavailable directly?",
        "options": [
          "The student's outcome had they not attended the class.",
          "The student's recorded outcome after attending the class.",
          "The average outcome of comparable students in another class.",
          "The student's performance in an earlier instructional period."
        ],
        "answer": 0,
        "feedback": [
          "The alternative outcome for the same unit under another condition is unobserved.",
          "Not quite. The alternative outcome for the same unit under another condition is unobserved.",
          "Not quite. The alternative outcome for the same unit under another condition is unobserved.",
          "Not quite. The alternative outcome for the same unit under another condition is unobserved."
        ],
        "hint": "Focus on counterfactual comparison and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q8",
        "section": 1,
        "concept": "Method of difference",
        "question": "Two otherwise comparable conditions differ in one proposed causal factor. What is the main advantage?",
        "options": [
          "It establishes that the factor has the same effect everywhere.",
          "It proves that the factor is necessary for the outcome.",
          "It eliminates every possibility of unmeasured differences.",
          "It can help isolate the effect of the differing factor."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Comparable cases can reduce rival explanations, subject to assumptions.",
          "Not quite. Comparable cases can reduce rival explanations, subject to assumptions.",
          "Not quite. Comparable cases can reduce rival explanations, subject to assumptions.",
          "Comparable cases can reduce rival explanations, subject to assumptions."
        ],
        "hint": "Focus on method of difference and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q9",
        "section": 2,
        "concept": "Prediction and intervention",
        "question": "Umbrella use predicts rain. Which inference is unwarranted?",
        "options": [
          "Umbrella use can provide evidence of rainy weather.",
          "Removing umbrellas would reduce the occurrence of rain.",
          "Rain may influence whether people carry umbrellas.",
          "A predictor need not cause the event it predicts."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A predictor may be a consequence rather than a cause of the predicted event.",
          "A predictor may be a consequence rather than a cause of the predicted event.",
          "Not quite. A predictor may be a consequence rather than a cause of the predicted event.",
          "Not quite. A predictor may be a consequence rather than a cause of the predicted event."
        ],
        "hint": "Focus on prediction and intervention and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q10",
        "section": 2,
        "concept": "Interaction",
        "question": "Dryness harms plants primarily during hot weather. What does this suggest?",
        "options": [
          "Dryness is unrelated to wilting in every environment.",
          "Dryness has different effects in different temperatures.",
          "Temperature must be the sole cause of the plants' condition.",
          "The observed pattern rules out multiple contributing causes."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Causal effects can vary with other factors.",
          "Causal effects can vary with other factors.",
          "Not quite. Causal effects can vary with other factors.",
          "Not quite. Causal effects can vary with other factors."
        ],
        "hint": "Focus on interaction and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v4-q11",
        "section": 3,
        "concept": "Before-after comparison",
        "question": "Scores rise after a new resource is introduced. What makes a comparison group useful?",
        "options": [
          "It guarantees that the scores were accurately measured.",
          "It establishes the causal effect on each individual student.",
          "It eliminates the need to examine changes in examination difficulty.",
          "It can help estimate how scores would have changed otherwise."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. A comparison can estimate the relevant alternative trend.",
          "Not quite. A comparison can estimate the relevant alternative trend.",
          "Not quite. A comparison can estimate the relevant alternative trend.",
          "A comparison can estimate the relevant alternative trend."
        ],
        "hint": "Focus on before-after comparison and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-07-v4-q12",
        "section": 3,
        "concept": "External validity",
        "question": "An intervention works in a small supervised study. What remains uncertain about a different institution?",
        "options": [
          "Whether the effect generalizes to the new institution.",
          "Whether the original study produced any measured results.",
          "Whether the intervention was implemented in the original setting.",
          "Whether the researchers calculated the original comparison."
        ],
        "answer": 0,
        "feedback": [
          "Evidence within one context does not guarantee transportability.",
          "Not quite. Evidence within one context does not guarantee transportability.",
          "Not quite. Evidence within one context does not guarantee transportability.",
          "Not quite. Evidence within one context does not guarantee transportability."
        ],
        "hint": "Focus on external validity and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-07-q1",
        "section": 0,
        "concept": "Confounding",
        "question": "Cold-drink sales and pool visits rise together during hot weather. Which hypothesis is a plausible rival to drinks causing swimming?",
        "options": [
          "Pool attendance logically entails purchases.",
          "Temperature influences both activities.",
          "The measurements cannot both be correct.",
          "Every association must be accidental."
        ],
        "answer": 1,
        "feedback": [
          "No such logical entailment is given.",
          "A shared cause can produce the observed association.",
          "The observations are consistent.",
          "Association may have a causal explanation without the proposed direction."
        ],
        "hint": "Consider a third variable.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-q2",
        "section": 1,
        "concept": "Counterfactuals",
        "question": "Which question most directly examines whether lack of water caused a plant to wilt?",
        "options": [
          "What color is its pot?",
          "Did the plant have a name?",
          "Would it have wilted with adequate water under comparable conditions?",
          "Do people prefer green plants?"
        ],
        "answer": 2,
        "feedback": [
          "The pot's color is not specified as a relevant causal factor.",
          "Naming does not test the proposed cause.",
          "The alternative varies the suspected cause while holding relevant conditions comparable.",
          "Preference is unrelated to the causal mechanism."
        ],
        "hint": "Vary the proposed cause.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-q3",
        "section": 2,
        "concept": "Selection",
        "question": "Students choosing a resource score higher. Which concern should be examined?",
        "options": [
          "Whether higher scores are numerically larger.",
          "Whether studying is definitionally identical to success.",
          "Whether every student attends the same institution.",
          "Whether prior preparation influenced resource use and scores."
        ],
        "answer": 3,
        "feedback": [
          "The observation already establishes the comparison of scores.",
          "The causal question is not settled by a definition.",
          "Institutional similarity alone does not address selection.",
          "Preparation could explain both participation and outcomes."
        ],
        "hint": "Consider how the groups were formed.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-q4",
        "section": 2,
        "concept": "Evidence",
        "question": "Which claim is warranted by the association alone?",
        "options": [
          "Resource users scored higher in the observed comparison.",
          "The resource caused the entire score difference.",
          "The resource had no effect.",
          "Every future user will score higher."
        ],
        "answer": 0,
        "feedback": [
          "This reports the observation without a causal leap.",
          "Other explanations have not been excluded.",
          "Uncertainty about an effect does not establish its absence.",
          "The observation does not guarantee individual future results."
        ],
        "hint": "Keep the descriptive finding separate from causal interpretation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-07-v2-q1",
        "section": 0,
        "concept": "Confounding",
        "question": "Cold-drink sales and pool visits rise together during hot weather. Which hypothesis is a plausible rival to drinks causing swimming?",
        "options": [
          "Swimming attendance necessarily produces an increase in purchases.",
          "Warm weather influences both activities.",
          "The measurements are inconsistent because they concern different activities.",
          "The pattern is best understood as accidental because association is not causation."
        ],
        "answer": 1,
        "feedback": [
          "No such logical entailment is given.",
          "A shared cause can produce the observed association.",
          "The observations are consistent.",
          "Association may have a causal explanation without the proposed direction."
        ],
        "hint": "Consider a third variable.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v2-q2",
        "section": 1,
        "concept": "Counterfactuals",
        "question": "Which question most directly examines whether lack of water caused a plant to wilt?",
        "options": [
          "How does the appearance of the pot compare with other plants' containers?",
          "What was the plant's general condition before the period being studied?",
          "Would adequate water have prevented the wilting, other things equal?",
          "What kinds of plants are most commonly selected for indoor cultivation?"
        ],
        "answer": 2,
        "feedback": [
          "The pot's color is not specified as a relevant causal factor.",
          "Naming does not test the proposed cause.",
          "The alternative varies the suspected cause while holding relevant conditions comparable.",
          "Preference is unrelated to the causal mechanism."
        ],
        "hint": "Vary the proposed cause.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v2-q3",
        "section": 2,
        "concept": "Selection",
        "question": "Students choosing a resource score higher. Which concern should be examined?",
        "options": [
          "Whether the recorded scores distinguish the students according to performance.",
          "Whether successful students can be characterized by their study behavior.",
          "Whether the groups were recruited from comparable educational institutions.",
          "Whether preparation influenced both use and scores."
        ],
        "answer": 3,
        "feedback": [
          "The observation already establishes the comparison of scores.",
          "The causal question is not settled by a definition.",
          "Institutional similarity alone does not address selection.",
          "Preparation could explain both participation and outcomes."
        ],
        "hint": "Consider how the groups were formed.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-07-v2-q4",
        "section": 2,
        "concept": "Evidence",
        "question": "Which claim is warranted by the association alone?",
        "options": [
          "Users scored higher in this sample.",
          "The resource accounts for the observed difference in academic performance.",
          "The difference must reflect selection rather than any benefit of the resource.",
          "The observed difference will generalize to future students who use the resource."
        ],
        "answer": 0,
        "feedback": [
          "This reports the observation without a causal leap.",
          "Other explanations have not been excluded.",
          "Uncertainty about an effect does not establish its absence.",
          "The observation does not guarantee individual future results."
        ],
        "hint": "Keep the descriptive finding separate from causal interpretation.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-08",
    "title": "Probability, Risk and Uncertainty",
    "objectives": [
      "Use base rates and conditional probabilities in ordinary reasoning",
      "Distinguish likelihood of an outcome from the value or severity of that outcome"
    ],
    "sections": [
      [
        "Rational judgment without certainty",
        [
          "Suppose two people must decide whether to carry an umbrella. Both judge the chance of rain to be modest. One will be outside for a long period and would be badly inconvenienced by a downpour; the other will be inside most of the day. Their evidence about rain may be identical while their decisions are different.",
          "Probability concerns how likely an event is under a specified interpretation or model. Risk concerns the possible consequences and their likelihoods. A low-probability event with grave consequences may deserve more attention than a frequent event with trivial consequences. This is not a reason to ignore probability, but a reason to distinguish factual estimates from judgments about what matters.",
          "Philosophers disagree about how probabilities should be understood, whether in terms of frequencies, rational degrees of belief or other notions. For practical reasoning we often need only a clear account of the quantity being estimated and of the assumptions under which it is meaningful.",
          "Probability statements require an account of what the numbers concern. A fair coin has probability one half of landing heads on a specified toss under the model. That does not mean every pair of tosses contains one head and one tail. Nor does a long run of tails imply that the next independent toss is more likely to be heads. The gambler's fallacy arises when we expect a sequence to correct its previous imbalance as though the next outcome had a memory of the earlier ones.",
          "The assumption of independence matters. If two events influence one another, we cannot multiply their probabilities as though they were independent. Drawing two cards without replacement differs from drawing with replacement, because the first draw changes the composition of the deck. A probability calculation is only as appropriate as its model of the circumstances. Precise arithmetic does not repair an inappropriate assumption about how events are related.",
          "There is also a distinction between the frequency of an event and our uncertainty about a particular proposition. We might ask how frequently a certain defect occurs in manufactured parts, or how confident we should be that the part before us is defective. Frequencies can inform the latter judgment, especially when the part comes from a relevant population, but we may have additional information about this particular part. Philosophical interpretations of probability differ partly because these uses are not obviously identical."
        ]
      ],
      [
        "Why base rates matter",
        [
          "Imagine a hypothetical document screening tool. Out of 1,000 documents, 10 contain a particular error. The tool flags 9 of those 10. It also flags 99 of the 990 error-free documents. Its sensitivity is 90 percent, but a flagged document is not thereby 90 percent likely to contain the error.",
          "Among the 108 flagged documents, 9 contain the error. The proportion is about 8.3 percent. The distinction is between the probability of a flag given an error and the probability of an error given a flag. Confusing these conditional probabilities neglects the base rate: the underlying prevalence of the event in the population under consideration.",
          "Bayesian reasoning provides a way of updating an initial probability in light of new evidence. If an observation is much more likely under one hypothesis than another, it can increase the relative support of the first. But its final probability also depends on the initial probabilities. The example uses stipulated numbers to illustrate the arithmetic; it makes no empirical claim about any real screening system.",
          "Return to the screening example. The tool detects 9 of 10 erroneous documents, and wrongly flags 99 of 990 error-free documents. Its false-positive rate is 10 percent among error-free documents. But the probability that a flagged document is erroneous is 9 divided by 108, not 90 percent. Both calculations are correct because their denominators refer to different populations. In ordinary reasoning, identifying the denominator is often more important than memorizing a formula.",
          "Consider a second hypothetical population of 1,000 documents in which 100 contain an error. Keep sensitivity at 90 percent and the false-positive rate at 10 percent. There will be 90 true flags and 90 false flags. Now half the flagged documents contain errors. The tool has not become technically more accurate on either conditional rate; the prevalence has changed. This is why a screening result cannot be interpreted without considering the population in which the tool is used.",
          "Bayesian updating combines a prior probability with the likelihood of evidence under competing hypotheses. In the second example, the evidence is nine times as probable when an error is present as when it is absent. The prior odds are one to nine, so the posterior odds are one to one. The arithmetic expresses a familiar philosophical idea: evidence changes the relative credibility of hypotheses, but its effect depends on what was reasonable to believe before observing it."
        ]
      ],
      [
        "Reading numbers without being misled",
        [
          "Suppose a news report announces that a problem has increased by 100 percent. If the count rose from one event to two, the relative increase is indeed 100 percent. If it rose from 100 events to 200, the relative increase is the same but the practical implications may be quite different. Relative change should therefore be considered alongside absolute change, the population at risk and the period being compared.",
          "Averages can also conceal differences. The mean of five values, 10, 10, 10, 10 and 60, is 20. The median is 10. Neither figure is inherently deceptive; each answers a different question about the distribution. If the values represent waiting times, the mean describes the arithmetic average while the median describes the middle observation. A policy designed around the typical experience might require one measure, while estimating total waiting time might require another.",
          "Statistical significance must be distinguished from practical importance. A very large study can detect a small difference with considerable precision, even if the difference is too small to matter for a particular decision. Conversely, an imprecisely estimated effect may be important enough to justify further investigation. A p-value, under its statistical assumptions, concerns how unusual the observed or more extreme test statistic would be if the null hypothesis held; it is not the probability that the null hypothesis is true. Interpretation requires the size and uncertainty of the effect as well as the design of the study."
        ]
      ],
      [
        "Expected outcomes and the limits of calculation",
        [
          "Suppose one option offers a 50 percent chance of gaining ten units of value and a 50 percent chance of gaining nothing. Its expected value under that simple measure is five units. Another option guarantees four. The first has a higher expected value, although a person may reasonably prefer the certain option if the units represent something whose value is nonlinear or if losses matter in a way the simple measure omits.",
          "Expected value weights possible outcomes by their probabilities. Expected utility theories use a representation of the decision-maker's preferences or evaluations rather than assuming that each numerical unit has equal value. Neither calculation decides by itself what should count as a benefit, whether certain risks are permissible, or whose interests should receive priority.",
          "Expected value describes a weighted average over possible outcomes. Suppose a reversible trial has a 70 percent chance of yielding a benefit valued at ten units and a 30 percent chance of incurring a cost valued at five units. The expected net value on that simplified scale is 0.7 times ten minus 0.3 times five, or 5.5 units. Yet this calculation leaves open whether the probabilities are credible, whether the units capture all relevant interests, and whether the risks fall on the same people who receive the benefits.",
          "A decision may also depend on sensitivity to assumptions. If a modest change in the estimated probability reverses the preferred option, the decision is fragile. It may be worth obtaining further information before committing resources. If an option remains reasonable across a wide range of plausible estimates, the decision is more robust. These judgments do not remove uncertainty, but they make its practical significance visible. The aim of quantitative reasoning is not to replace philosophical judgment with numbers. It is to clarify what follows from stated assumptions and what still requires judgment.",
          "There is also a difference between risk represented by a reasonably established probability and uncertainty for which the probability itself is poorly known. Assigning an exact number to a poorly understood possibility can conceal ignorance rather than reduce it. A responsible conclusion may be conditional, expressed as a range or accompanied by a plan for obtaining better information. In the next chapter we examine how language can obscure precisely these distinctions."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Thomas Bayes and Richard Price, An Essay towards Solving a Problem in the Doctrine of Chances (1763), the inverse probability problem.",
      "url": "https://doi.org/10.1098/rstl.1763.0053"
    },
    "readingAnalysis": "Use the historical paper as context for updating beliefs in light of evidence. The worked document example is original and uses a natural-frequency representation.",
    "references": [
      [
        "Bayesian Epistemology (secondary; SEP)",
        "https://plato.stanford.edu/entries/epistemology-bayesian/"
      ],
      [
        "Probability Interpretations (secondary; SEP)",
        "https://plato.stanford.edu/entries/probability-interpret/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Language, Rhetoric and Persuasion",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-09"
      ],
      [
        "Related reading: Probability, Bayesian confirmation and dependent evidence",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-logic-06"
      ],
      [
        "Related reading: Contractualism, aggregation and individual complaints",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-normative-01"
      ]
    ],
    "summary": [
      "Probability concerns likelihood, while practical decisions also depend on consequences and the reliability of estimates.",
      "Conditional probabilities depend on the relevant denominator and base rate; Bayesian updating combines prior odds and evidence.",
      "Absolute and relative changes, distributions, statistical significance and practical importance answer different questions. Expected value and sensitivity analysis clarify decisions without settling ethical priorities."
    ],
    "checks": [
      {
        "id": "critical-08-v3-q1",
        "section": 0,
        "concept": "Risk",
        "question": "Two people estimate the same rain probability but choose differently about umbrellas. Why might both choices be reasonable?",
        "options": [
          "At least one estimate of rain probability is inaccurate.",
          "The two people face different probabilities of rain.",
          "Both people attach the same value to avoiding rain.",
          "The consequences of rain differ for the two people."
        ],
        "answer": 3,
        "feedback": [
          "Different actions need not reflect different probabilities.",
          "The case stipulates equal probability judgments.",
          "Equal stakes alone do not explain their different choices.",
          "Different stakes can justify different actions despite shared evidence."
        ],
        "hint": "Separate likelihood from what is at stake.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v3-q2",
        "section": 1,
        "concept": "Base rates",
        "question": "In the screening example, 9 documents with errors and 99 error-free documents are flagged. What fraction of flags contain errors?",
        "options": [
          "9 out of 108.",
          "9 out of 10.",
          "99 out of 990.",
          "108 out of 1,000."
        ],
        "answer": 0,
        "feedback": [
          "There are 108 flags, including nine true positives.",
          "This conditions on erroneous documents rather than flags.",
          "This conditions on error-free documents.",
          "This is the overall flag rate."
        ],
        "hint": "Identify the group on which the probability is conditioned.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v3-q3",
        "section": 3,
        "concept": "Expected value",
        "question": "An option offers a 50 percent chance of 10 units and otherwise zero. What is its expected value under that measure?",
        "options": [
          "Ten units.",
          "Five units.",
          "Four units.",
          "Zero units."
        ],
        "answer": 1,
        "feedback": [
          "This is the favorable outcome, not the weighted average.",
          "Half of ten plus half of zero equals five.",
          "This is the guaranteed alternative.",
          "This is the unfavorable outcome."
        ],
        "hint": "Weight each outcome by its probability.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v3-q4",
        "section": 3,
        "concept": "Uncertainty",
        "question": "A precise probability is reported despite poorly understood assumptions. What is the best next step?",
        "options": [
          "Accept the estimate because it is precise.",
          "Replace the estimate with a qualitative judgment.",
          "Check the assumptions and acknowledge uncertainty.",
          "Adjust the estimate toward the intuitively likely result."
        ],
        "answer": 2,
        "feedback": [
          "Numerical precision does not establish warrant.",
          "A quantitative model may be useful if properly qualified.",
          "The quality of the estimate depends on its evidential basis.",
          "Intuition needs a defensible relation to the evidence."
        ],
        "hint": "Ask what supports the number rather than how exact it looks.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-08-v4-q5",
        "section": 0,
        "concept": "Independence",
        "question": "A fair coin lands tails five times in independent tosses. What is the chance of heads next?",
        "options": [
          "More than one half, because heads is overdue.",
          "Less than one half, because tails is on a streak.",
          "One half, because the next toss is independent.",
          "Unknown until heads and tails balance in the sequence."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Independence means the earlier outcomes do not alter the next probability.",
          "Not quite. Independence means the earlier outcomes do not alter the next probability.",
          "Independence means the earlier outcomes do not alter the next probability.",
          "Not quite. Independence means the earlier outcomes do not alter the next probability."
        ],
        "hint": "Focus on independence and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q6",
        "section": 0,
        "concept": "Conditional models",
        "question": "Two cards are drawn without replacement. Why can independence not be assumed?",
        "options": [
          "The first draw alters the distribution of remaining cards.",
          "Both draws are made from cards with the same original ranks.",
          "The deck has a limited number of different suits.",
          "The second card is selected later than the first card."
        ],
        "answer": 0,
        "feedback": [
          "Removal changes the distribution for the second draw.",
          "Not quite. Removal changes the distribution for the second draw.",
          "Not quite. Removal changes the distribution for the second draw.",
          "Not quite. Removal changes the distribution for the second draw."
        ],
        "hint": "Focus on conditional models and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q7",
        "section": 1,
        "concept": "Base rates",
        "question": "100 of 1,000 documents contain errors; 90 true and 90 false flags occur. What fraction of flags contain errors?",
        "options": [
          "90 out of 100.",
          "90 out of 900.",
          "180 out of 1,000.",
          "90 out of 180."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. The denominator is all flags, 180.",
          "Not quite. The denominator is all flags, 180.",
          "Not quite. The denominator is all flags, 180.",
          "The denominator is all flags, 180."
        ],
        "hint": "Focus on base rates and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q8",
        "section": 1,
        "concept": "Bayesian updating",
        "question": "A finding is equally likely whether a hypothesis is true or false. What does this finding alone do to the prior odds?",
        "options": [
          "The evidence doubles the prior odds in favor.",
          "The evidence leaves the prior odds unchanged.",
          "The evidence makes the hypotheses equally probable.",
          "The evidence reverses the prior ordering of probabilities."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A likelihood ratio of one leaves the odds unchanged.",
          "A likelihood ratio of one leaves the odds unchanged.",
          "Not quite. A likelihood ratio of one leaves the odds unchanged.",
          "Not quite. A likelihood ratio of one leaves the odds unchanged."
        ],
        "hint": "Focus on bayesian updating and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q9",
        "section": 2,
        "concept": "Relative versus absolute change",
        "question": "Incidents rise from two to four in comparable periods. Which description is correct?",
        "options": [
          "An absolute increase of four; a relative increase of 50%.",
          "An absolute increase of two; a relative increase of 100%.",
          "An absolute increase of two; a relative increase of 50%.",
          "An absolute increase of four; a relative increase of 200%."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Relative change is two divided by the original count of two.",
          "Relative change is two divided by the original count of two.",
          "Not quite. Relative change is two divided by the original count of two.",
          "Not quite. Relative change is two divided by the original count of two."
        ],
        "hint": "Focus on relative versus absolute change and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q10",
        "section": 2,
        "concept": "Mean and median",
        "question": "Values are 10, 10, 10, 10 and 60. Which pair is correct?",
        "options": [
          "Mean 10; median 20.",
          "Mean 20; median 20.",
          "Mean 10; median 10.",
          "Mean 20; median 10."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. The total is 100; the middle ordered value is 10.",
          "Not quite. The total is 100; the middle ordered value is 10.",
          "Not quite. The total is 100; the middle ordered value is 10.",
          "The total is 100; the middle ordered value is 10."
        ],
        "hint": "Focus on mean and median and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v4-q11",
        "section": 3,
        "concept": "Expected value",
        "question": "An option gives a 70% chance of +10 and 30% chance of −5. What is its expected value?",
        "options": [
          "5.5 units.",
          "7.0 units.",
          "1.5 units.",
          "8.5 units."
        ],
        "answer": 0,
        "feedback": [
          "The weighted net value is 7 minus 1.5.",
          "Not quite. The weighted net value is 7 minus 1.5.",
          "Not quite. The weighted net value is 7 minus 1.5.",
          "Not quite. The weighted net value is 7 minus 1.5."
        ],
        "hint": "Focus on expected value and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-08-v4-q12",
        "section": 3,
        "concept": "Decision robustness",
        "question": "A preferred option changes when an uncertain probability estimate shifts slightly. What does this indicate?",
        "options": [
          "The probability model is internally inconsistent.",
          "The original option is necessarily morally unacceptable.",
          "The decision is sensitive to that uncertain estimate.",
          "Additional evidence cannot affect the preferred option."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. A fragile choice may warrant further investigation of the uncertain input.",
          "Not quite. A fragile choice may warrant further investigation of the uncertain input.",
          "A fragile choice may warrant further investigation of the uncertain input.",
          "Not quite. A fragile choice may warrant further investigation of the uncertain input."
        ],
        "hint": "Focus on decision robustness and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-08-q1",
        "section": 0,
        "concept": "Risk",
        "question": "Two people estimate the same rain probability but choose differently about umbrellas. Why might both choices be reasonable?",
        "options": [
          "One must have miscalculated the probability.",
          "The weather cannot have one probability for both.",
          "Risk assessment never depends on consequences.",
          "The consequences of rain differ for the two people."
        ],
        "answer": 3,
        "feedback": [
          "Different actions need not reflect different factual estimates.",
          "The example stipulates equal probability judgments.",
          "Consequences are central to evaluating risk.",
          "Different stakes can justify different actions despite shared evidence."
        ],
        "hint": "Separate likelihood from what is at stake.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-q2",
        "section": 1,
        "concept": "Base rates",
        "question": "In the screening example, 9 documents with errors and 99 error-free documents are flagged. What fraction of flags contain errors?",
        "options": [
          "9 out of 108.",
          "9 out of 10.",
          "99 out of 990.",
          "108 out of 1,000."
        ],
        "answer": 0,
        "feedback": [
          "The denominator is all flagged documents.",
          "This is the fraction of erroneous documents flagged.",
          "This is the false-positive fraction among error-free documents.",
          "This is the overall flag rate."
        ],
        "hint": "Identify the group on which the probability is conditioned.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-q3",
        "section": 2,
        "concept": "Expected value",
        "question": "An option offers a 50 percent chance of 10 units and otherwise zero. What is its expected value under that measure?",
        "options": [
          "Ten units.",
          "Five units.",
          "Four units.",
          "Zero units."
        ],
        "answer": 1,
        "feedback": [
          "Ten is the favorable outcome, not the probability-weighted value.",
          "One half times ten plus one half times zero equals five.",
          "Four is the alternative described in the chapter.",
          "Zero is one possible outcome rather than the expected value."
        ],
        "hint": "Weight each outcome by its probability.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-q4",
        "section": 2,
        "concept": "Uncertainty",
        "question": "A precise probability is reported despite poorly understood assumptions. What is the best next step?",
        "options": [
          "Treat precision as proof of reliability.",
          "Reject every quantitative analysis.",
          "Examine the assumptions and acknowledge uncertainty in the estimate.",
          "Replace the estimate with whichever number is reassuring."
        ],
        "answer": 2,
        "feedback": [
          "Precision and accuracy can diverge.",
          "Quantitative reasoning can remain useful under stated assumptions.",
          "The estimate's warrant depends on the model and evidence.",
          "Reassurance does not justify changing a probability."
        ],
        "hint": "Ask what supports the number rather than how exact it looks.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-08-v2-q1",
        "section": 0,
        "concept": "Risk",
        "question": "Two people estimate the same rain probability but choose differently about umbrellas. Why might both choices be reasonable?",
        "options": [
          "At least one person's estimate of the probability of rain must be mistaken.",
          "Each person must face a different objective probability of the same event.",
          "The decisions are rational only if the expected consequences are identical.",
          "They face different consequences if it rains."
        ],
        "answer": 3,
        "feedback": [
          "Different actions need not reflect different factual estimates.",
          "The example stipulates equal probability judgments.",
          "Consequences are central to evaluating risk.",
          "Different stakes can justify different actions despite shared evidence."
        ],
        "hint": "Separate likelihood from what is at stake.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v2-q2",
        "section": 1,
        "concept": "Base rates",
        "question": "In the screening example, 9 documents with errors and 99 error-free documents are flagged. What fraction of flags contain errors?",
        "options": [
          "9 out of 108.",
          "9 out of 10.",
          "99 out of 990.",
          "108 out of 1,000."
        ],
        "answer": 0,
        "feedback": [
          "The denominator is all flagged documents.",
          "This is the fraction of erroneous documents flagged.",
          "This is the false-positive fraction among error-free documents.",
          "This is the overall flag rate."
        ],
        "hint": "Identify the group on which the probability is conditioned.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v2-q3",
        "section": 2,
        "concept": "Expected value",
        "question": "An option offers a 50 percent chance of 10 units and otherwise zero. What is its expected value under that measure?",
        "options": [
          "Ten units.",
          "Five units.",
          "Four units.",
          "Zero units."
        ],
        "answer": 1,
        "feedback": [
          "Ten is the favorable outcome, not the probability-weighted value.",
          "One half times ten plus one half times zero equals five.",
          "Four is the alternative described in the chapter.",
          "Zero is one possible outcome rather than the expected value."
        ],
        "hint": "Weight each outcome by its probability.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-08-v2-q4",
        "section": 2,
        "concept": "Uncertainty",
        "question": "A precise probability is reported despite poorly understood assumptions. What is the best next step?",
        "options": [
          "Accept the number because a precise estimate reflects careful measurement.",
          "Abandon numerical models in favor of judgments expressed in ordinary language.",
          "Examine the assumptions and qualify the estimate.",
          "Adjust the estimate toward the outcome that seems most plausible intuitively."
        ],
        "answer": 2,
        "feedback": [
          "Precision and accuracy can diverge.",
          "Quantitative reasoning can remain useful under stated assumptions.",
          "The estimate's warrant depends on the model and evidence.",
          "Reassurance does not justify changing a probability."
        ],
        "hint": "Ask what supports the number rather than how exact it looks.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-09",
    "title": "Language, Rhetoric and Persuasion",
    "objectives": [
      "Distinguish meaning, implication and persuasive framing",
      "Identify ambiguity without treating rhetoric as intrinsically deceptive"
    ],
    "sections": [
      [
        "What is said and what is communicated",
        [
          "Imagine asking a colleague whether a candidate is well qualified for a position. The colleague replies that the candidate is always punctual. The statement may be true, yet it communicates something beyond its literal content. In context we may infer that the colleague has little else favorable to say.",
          "H. P. Grice's account of conversational implicature helps explain this phenomenon. Speakers ordinarily rely on shared expectations about relevance and informativeness. A listener can draw inferences from the fact that a speaker chose one statement rather than another. Such an inference can be reasonable without being logically entailed by the words spoken.",
          "The distinction matters in critical inquiry because our reaction to a statement may concern an implication rather than an assertion. We should ask what the speaker actually committed to, which further message was reasonably conveyed, and whether the context supports that interpretation. These questions are different, especially when an apparent accusation is later denied on the ground that it was never literally stated.",
          "The distinction between what is said and what is conveyed becomes especially important when we interpret a disputed statement. Suppose a report says that an instructor has completed some of the required training. Readers may infer that the instructor has not completed all of it. Yet the ordinary use of some does not logically exclude all. The inference depends on an expectation that the author would have mentioned completion if it were relevant and known. Further information can cancel the implication: the instructor completed some of the training in September, and in fact completed all of it by October.",
          "Grice's account of conversation helps explain why communication can be efficient without making every relevant claim explicit. Speakers generally expect listeners to infer connections and recognize context. But implicatures are defeasible. A listener should distinguish an interpretation that the context reasonably supports from one that merely fits the listener's suspicions. A speaker's denial of a literal accusation may not settle whether an accusation was conveyed; equally, the listener's feeling of having been accused does not establish that the speaker intended such a message.",
          "A presupposition is a further feature worth distinguishing from an assertion. A question asking when a committee stopped ignoring a problem treats the earlier neglect as already established. The appropriate response may be to challenge the assumption rather than supply the requested date. This is the difficulty with a loaded question. It presents a disputed proposition as background that the respondent seems to accept merely by answering. In philosophical dialogue, bringing such assumptions into view can be more productive than arguing over the answers."
        ]
      ],
      [
        "Framing and ambiguity",
        [
          "Suppose two descriptions of a hypothetical procedure say that 90 of 100 participants succeed and that 10 of 100 do not succeed. Assuming the same definition of success and a complete set of outcomes, the descriptions convey equivalent numerical information. Yet emphasizing success and emphasizing failure may direct attention toward different aspects of the decision.",
          "Framing refers to presenting a matter in a way that makes certain features salient. Some framing is unavoidable. A responsible presentation of risk may need to make both favorable and unfavorable outcomes visible, especially when one description would systematically obscure a relevant consideration.",
          "Ambiguity is different. A word or expression may have more than one meaning. If an argument relies on moving between meanings without justification, it equivocates. The term freedom might refer to absence of coercion in one premise and to possession of the resources needed to act in another. Both are philosophically interesting conceptions, but an argument cannot simply slide between them as if they were identical.",
          "Consider the difference between ambiguity and vagueness. A word is ambiguous when it has distinguishable meanings; it is vague when there are borderline cases of its application. A person can be clearly tall or clearly not tall, while the boundary between the two descriptions remains uncertain. This is not necessarily a failure of ordinary language. Many useful concepts do not require exact boundaries for every purpose.",
          "The sorites paradox illustrates the difficulty. Removing one grain from a large heap of sand does not appear to turn it into a nonheap. If we apply that judgment repeatedly, we seem forced to conclude that a single grain is a heap. Philosophers disagree about how to resolve the problem. Some theories posit sharp but unknowable boundaries, while others revise how we understand truth or the application of vague predicates. For critical thinking, the example reveals why apparently reasonable judgments about individual cases may generate an unexpected consequence when combined.",
          "An operational definition specifies how a concept will be identified or measured for a particular investigation. A researcher might measure academic achievement using examination scores. The measure can be useful without exhausting the meaning of achievement. If a reader interprets a finding about scores as a finding about every dimension of education, the conclusion has changed its scope. The distinction between a concept and its operational measure is central to evaluating institutional claims."
        ]
      ],
      [
        "The philosophical work of defining our terms",
        [
          "Conceptual analysis examines the meaning, application and relationships of our concepts. In Plato's Euthyphro, the discussion of piety repeatedly returns to the question of what makes a proposed definition adequate. Giving an example of a pious action does not yet explain what all pious actions have in common. A list of instances may guide inquiry, but a philosophical account ordinarily seeks a more general understanding.",
          "Consider the concept of knowledge. The proposal that knowledge is simply true belief faces the problem of lucky guesses. The proposal that knowledge is justified true belief faces the further challenge associated with Gettier cases, in which a person appears to have justified true belief but reaches the truth through an epistemically significant coincidence. A counterexample reveals pressure on a definition. It does not automatically establish a replacement.",
          "Definitions can be descriptive, aiming to explain established usage, or stipulative, assigning a meaning for a particular discussion. A stipulation can make a technical conversation more precise, but it does not by itself settle a substantive philosophical dispute. Defining fairness as whatever maximizes total benefit would not establish that this is the morally correct conception of fairness. The definition may simply build one contested view into the terminology."
        ]
      ],
      [
        "The legitimate place of persuasion",
        [
          "Aristotle's Rhetoric recognizes that persuasion can depend upon reasoning, the character conveyed by a speaker and the emotional orientation of an audience. It would be a mistake to treat every emotional appeal as a logical fallacy. The suffering of a person may be directly relevant to a moral decision. A vivid account can make an overlooked feature of a situation intelligible.",
          "An emotional appeal becomes problematic when the response it elicits is treated as sufficient evidence for a claim it does not support. Anger at an outcome is not by itself proof that a particular person caused it. Compassion for an individual is a reason to take that individual's interests seriously, but may not establish that every proposed response is effective or just.",
          "Aristotle's distinction among logos, ethos and pathos offers a way to examine persuasion without assuming that good argument must be devoid of emotion or character. The reliability of a speaker can be relevant when we depend on testimony. Emotional understanding can help us recognize harms that a numerical description leaves obscure. The danger is not persuasion as such but the substitution of these considerations for the particular evidence a conclusion requires.",
          "A euphemism can obscure consequences by replacing a direct description with a more comfortable one. Conversely, an inflammatory expression can encourage condemnation before a relevant distinction is understood. Neither the mildness nor the severity of a description establishes its accuracy. A useful discipline is to restate a claim in less evaluatively charged language and then ask what the available reasons actually support. This need not eliminate moral judgment; it can make the grounds of that judgment clearer.",
          "The ability to read charitably and precisely is therefore also an ethical responsibility. We should not attribute a stronger claim to another person simply because it is easier to refute. Nor should we conceal the practical implication of our own words behind a narrow literal reading. Philosophical clarity is a shared achievement, requiring attention both to the content of an argument and to the conditions under which it is communicated.",
          "Clear philosophical writing therefore does not require eliminating all persuasive language. It requires making the relation between the language and the reasons visible. We may choose a memorable example because it illuminates a principle, while remaining prepared to consider whether the principle also applies to less vivid cases. The next chapter extends this discipline to the evaluation of testimony and expertise."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "H. P. Grice, Logic and Conversation (1975), 41–58, discussion of conversational implicature and quantity.",
      "url": "https://doi.org/10.1163/9789004368811_003"
    },
    "readingAnalysis": "Identify cases where a listener reasonably infers something beyond the sentence's literal meaning. Explain why the implication can be cancelled by further information.",
    "references": [
      [
        "Implicature (secondary; SEP)",
        "https://plato.stanford.edu/entries/implicature/"
      ],
      [
        "Aristotle, Rhetoric I.2 (primary)",
        "https://classics.mit.edu/Aristotle/rhetoric.1.i.html"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Expertise, Testimony and Misinformation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-10"
      ],
      [
        "Related reading: Meaning, implicature and contextual constraint",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-language-01"
      ],
      [
        "Related reading: Reference, descriptions and semantic externalism",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-language-02"
      ],
      [
        "Applied logic workshop: ordinary-language translation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-13"
      ],
      [
        "Applied logic workshop: necessary and sufficient conditions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-14"
      ],
      [
        "Applied logic workshop: quantifiers and assumptions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-15"
      ]
    ],
    "summary": [
      "Assertion, implicature and presupposition are distinct; an interpretation must be supported by context.",
      "Ambiguity, vagueness, operationalization and framing can change what a claim appears to establish.",
      "Conceptual analysis uses definitions and counterexamples; rhetoric can clarify relevant considerations or obscure the need for evidence."
    ],
    "checks": [
      {
        "id": "critical-09-v3-q1",
        "section": 0,
        "concept": "Implicature",
        "question": "A reference says a candidate is punctual when asked about qualifications. What is a reasonable interpretation?",
        "options": [
          "The reply entails that the candidate is unqualified.",
          "It may convey a reservation without asserting one.",
          "The word punctual has become ambiguous.",
          "The reply establishes that punctuality is the relevant criterion."
        ],
        "answer": 1,
        "feedback": [
          "The literal statement does not entail a lack of competence.",
          "Context may support a pragmatic inference beyond the words.",
          "The example does not require ambiguity of literal meaning.",
          "The statement does not establish a standard for qualifications."
        ],
        "hint": "Distinguish what is asserted from what is suggested.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v3-q2",
        "section": 1,
        "concept": "Framing",
        "question": "The same procedure has 90 successes and 10 failures in 100 cases. What differs between emphasizing successes and failures?",
        "options": [
          "The population to which the numbers refer.",
          "The number of participants who succeeded.",
          "The aspect of the outcome made salient.",
          "The numerical relation between success and failure."
        ],
        "answer": 2,
        "feedback": [
          "The population is unchanged.",
          "The numerical facts remain identical.",
          "Presentation directs attention toward different aspects.",
          "Both descriptions express the same arithmetic relationship."
        ],
        "hint": "Distinguish informational content from emphasis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v3-q3",
        "section": 1,
        "concept": "Equivocation",
        "question": "An argument switches between freedom from coercion and freedom as effective capacity. What must be established?",
        "options": [
          "That the two meanings are individually precise.",
          "That one conception is more politically popular.",
          "That the speaker sincerely endorses both conceptions.",
          "That the inference can connect the two meanings."
        ],
        "answer": 3,
        "feedback": [
          "Precision alone does not license a shift between meanings.",
          "Popularity does not repair the inference.",
          "Sincerity is not inferential support.",
          "The argument must justify the transition rather than assume equivalence."
        ],
        "hint": "Track the term's meaning at each step.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v3-q4",
        "section": 3,
        "concept": "Rhetoric",
        "question": "A description of suffering is used in a moral argument. When is it relevant?",
        "options": [
          "When the suffering bears on the interests or obligations under evaluation.",
          "When the description elicits the strongest reaction.",
          "When the description guarantees the moral conclusion.",
          "When the audience has no prior emotional response."
        ],
        "answer": 0,
        "feedback": [
          "The experience can be a morally relevant consideration.",
          "Intensity of feeling alone is not support.",
          "Moral arguments may involve relevant but nondecisive reasons.",
          "Prior emotion does not determine the relevance of the suffering."
        ],
        "hint": "Consider whether the emotion directs attention to a relevant fact.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-09-v4-q5",
        "section": 0,
        "concept": "Implicature",
        "question": "A report says that a student completed some assignments. What does the wording alone establish about completing all of them?",
        "options": [
          "The statement is compatible with completing every assignment.",
          "The statement entails that at least one assignment remains.",
          "The statement establishes that the student's performance was poor.",
          "The statement entails that most assignments were completed."
        ],
        "answer": 0,
        "feedback": [
          "A conversational implication is distinguishable from a logical entailment.",
          "Not quite. A conversational implication is distinguishable from a logical entailment.",
          "Not quite. A conversational implication is distinguishable from a logical entailment.",
          "Not quite. A conversational implication is distinguishable from a logical entailment."
        ],
        "hint": "Focus on implicature and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q6",
        "section": 0,
        "concept": "Presupposition",
        "question": "A question asks when a supervisor stopped concealing errors. What should a respondent examine first?",
        "options": [
          "Whether the supervisor remembers the date accurately.",
          "Whether the question concerns a recent or distant event.",
          "Whether the supervisor intends to respond in writing.",
          "Whether the alleged concealment actually occurred."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. The question treats an unestablished allegation as background.",
          "Not quite. The question treats an unestablished allegation as background.",
          "Not quite. The question treats an unestablished allegation as background.",
          "The question treats an unestablished allegation as background."
        ],
        "hint": "Focus on presupposition and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q7",
        "section": 1,
        "concept": "Vagueness",
        "question": "A term has clear examples and borderline cases but no obvious cutoff. What is the central feature?",
        "options": [
          "Ambiguity between two unrelated meanings.",
          "Vagueness in the boundaries of its application.",
          "Equivocation within a particular argument.",
          "Contradiction between the term's clear examples."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Borderline application is characteristic of vagueness.",
          "Borderline application is characteristic of vagueness.",
          "Not quite. Borderline application is characteristic of vagueness.",
          "Not quite. Borderline application is characteristic of vagueness."
        ],
        "hint": "Focus on vagueness and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q8",
        "section": 1,
        "concept": "Operationalization",
        "question": "A study measures learning with one short recall test. Which conclusion needs further support?",
        "options": [
          "That the examination generated recorded test scores.",
          "That recall measures all relevant aspects of learning.",
          "That the study used recall as a measure of achievement.",
          "That a particular operational definition was selected."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. A measure may represent only part of the underlying concept.",
          "A measure may represent only part of the underlying concept.",
          "Not quite. A measure may represent only part of the underlying concept.",
          "Not quite. A measure may represent only part of the underlying concept."
        ],
        "hint": "Focus on operationalization and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q9",
        "section": 2,
        "concept": "Conceptual analysis",
        "question": "A person correctly guesses a fact. Why is this a challenge to defining knowledge as true belief?",
        "options": [
          "A true belief always requires a deductive proof to support it.",
          "The person must have inferred the belief from a false premise.",
          "The example shows that knowledge cannot be analyzed at all.",
          "A person may have a true belief without possessing knowledge."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. A lucky true belief is a plausible counterexample to the proposed definition.",
          "Not quite. A lucky true belief is a plausible counterexample to the proposed definition.",
          "Not quite. A lucky true belief is a plausible counterexample to the proposed definition.",
          "A lucky true belief is a plausible counterexample to the proposed definition."
        ],
        "hint": "Focus on conceptual analysis and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q10",
        "section": 2,
        "concept": "Stipulation",
        "question": "An author defines justice as maximizing total benefit. What does the definition alone establish?",
        "options": [
          "The meaning assigned to justice within the author's discussion.",
          "The moral superiority of maximizing total benefit over alternatives.",
          "The inconsistency of all competing conceptions of justice.",
          "The ordinary meaning of justice in every practical context."
        ],
        "answer": 0,
        "feedback": [
          "A stipulated usage does not establish a contested normative principle.",
          "Not quite. A stipulated usage does not establish a contested normative principle.",
          "Not quite. A stipulated usage does not establish a contested normative principle.",
          "Not quite. A stipulated usage does not establish a contested normative principle."
        ],
        "hint": "Focus on stipulation and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v4-q11",
        "section": 3,
        "concept": "Emotional appeal",
        "question": "A vivid description reveals suffering that a policy assessment omitted. When is the appeal relevant?",
        "options": [
          "When the narrative generates the strongest emotional reaction.",
          "When the account is more memorable than other evidence.",
          "When the described suffering is a relevant consideration.",
          "When the description settles every question about the policy."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Emotion can direct attention to morally relevant evidence without replacing inference.",
          "Not quite. Emotion can direct attention to morally relevant evidence without replacing inference.",
          "Emotion can direct attention to morally relevant evidence without replacing inference.",
          "Not quite. Emotion can direct attention to morally relevant evidence without replacing inference."
        ],
        "hint": "Focus on emotional appeal and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-09-v4-q12",
        "section": 3,
        "concept": "Framing",
        "question": "A report calls a reduction in services an efficiency improvement. What is the most useful critical response?",
        "options": [
          "Reject the report because it contains favorable language.",
          "Accept the report because efficiency is a desirable goal.",
          "Identify the actual service changes and assess their effects.",
          "Infer that the changes reduce the institution's operating costs."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. A frame should be checked against the substantive facts and values.",
          "Not quite. A frame should be checked against the substantive facts and values.",
          "A frame should be checked against the substantive facts and values.",
          "Not quite. A frame should be checked against the substantive facts and values."
        ],
        "hint": "Focus on framing and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-09-q1",
        "section": 0,
        "concept": "Implicature",
        "question": "A reference says a candidate is punctual when asked about qualifications. What is a reasonable interpretation?",
        "options": [
          "The statement logically entails incompetence.",
          "It may convey a reservation without explicitly asserting one.",
          "Punctuality has no literal meaning.",
          "The candidate has no qualifications by definition."
        ],
        "answer": 1,
        "feedback": [
          "The literal statement does not entail a lack of competence.",
          "Context may support a further pragmatic inference.",
          "The statement has ordinary literal content.",
          "A conversational inference is not a definition."
        ],
        "hint": "Distinguish what is asserted from what is suggested.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-q2",
        "section": 1,
        "concept": "Framing",
        "question": "The same procedure has 90 successes and 10 failures in 100 cases. What differs between emphasizing successes and failures?",
        "options": [
          "The total number of participants.",
          "The actual number of successes.",
          "The aspect of the outcome made salient.",
          "The arithmetic under the stipulated conditions."
        ],
        "answer": 2,
        "feedback": [
          "The population is unchanged.",
          "The numerical facts remain the same.",
          "The presentation directs attention toward different aspects.",
          "Both descriptions express equivalent information."
        ],
        "hint": "Distinguish informational content from emphasis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-q3",
        "section": 1,
        "concept": "Equivocation",
        "question": "An argument switches between freedom from coercion and freedom as effective capacity. What must be established?",
        "options": [
          "That freedom is a meaningless term.",
          "That the argument's conclusion is politically popular.",
          "That the speaker sincerely values freedom.",
          "A justified connection between the two meanings in the inference."
        ],
        "answer": 3,
        "feedback": [
          "Multiple meanings do not make an expression meaningless.",
          "Popularity does not repair the shift.",
          "Sincerity does not establish the inference.",
          "The argument must justify the transition rather than quietly assume equivalence."
        ],
        "hint": "Track the term's meaning at each step.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-q4",
        "section": 2,
        "concept": "Rhetoric",
        "question": "A description of suffering is used in a moral argument. When is it relevant?",
        "options": [
          "When the suffering bears on the interests or obligations under evaluation.",
          "Whenever it produces the strongest emotional reaction.",
          "Only if it establishes a deductively certain conclusion.",
          "Never, because emotions cannot coexist with reasons."
        ],
        "answer": 0,
        "feedback": [
          "The experience can be a morally relevant consideration.",
          "Intensity of feeling alone is not support.",
          "Moral arguments may involve relevant but nondecisive reasons.",
          "Emotional attention can illuminate genuine reasons."
        ],
        "hint": "Consider whether the emotion directs attention to a relevant fact.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-09-v2-q1",
        "section": 0,
        "concept": "Implicature",
        "question": "A reference says a candidate is punctual when asked about qualifications. What is a reasonable interpretation?",
        "options": [
          "The literal meaning of the reply establishes that the candidate is unqualified.",
          "It may convey a reservation without asserting it.",
          "The word punctual has no determinate meaning in an employment context.",
          "The reply logically excludes every other qualification the candidate might possess."
        ],
        "answer": 1,
        "feedback": [
          "The literal statement does not entail a lack of competence.",
          "Context may support a further pragmatic inference.",
          "The statement has ordinary literal content.",
          "A conversational inference is not a definition."
        ],
        "hint": "Distinguish what is asserted from what is suggested.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v2-q2",
        "section": 1,
        "concept": "Framing",
        "question": "The same procedure has 90 successes and 10 failures in 100 cases. What differs between emphasizing successes and failures?",
        "options": [
          "The population to which the numerical information refers.",
          "The number of participants meeting the stipulated definition of success.",
          "Which outcome is emphasized.",
          "The arithmetic relationship between the two descriptions of the results."
        ],
        "answer": 2,
        "feedback": [
          "The population is unchanged.",
          "The numerical facts remain the same.",
          "The presentation directs attention toward different aspects.",
          "Both descriptions express equivalent information."
        ],
        "hint": "Distinguish informational content from emphasis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v2-q3",
        "section": 1,
        "concept": "Equivocation",
        "question": "An argument switches between freedom from coercion and freedom as effective capacity. What must be established?",
        "options": [
          "That both uses of freedom lack any sufficiently precise meaning.",
          "That the conclusion follows from a widely accepted political conception of freedom.",
          "That the speaker sincerely endorses both conceptions as worthwhile ideals.",
          "A warranted connection between the meanings."
        ],
        "answer": 3,
        "feedback": [
          "Multiple meanings do not make an expression meaningless.",
          "Popularity does not repair the shift.",
          "Sincerity does not establish the inference.",
          "The argument must justify the transition rather than quietly assume equivalence."
        ],
        "hint": "Track the term's meaning at each step.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-09-v2-q4",
        "section": 2,
        "concept": "Rhetoric",
        "question": "A description of suffering is used in a moral argument. When is it relevant?",
        "options": [
          "When the suffering bears on the moral issue.",
          "Whenever the description produces a sufficiently powerful emotional response.",
          "Only when the description makes the moral conclusion deductively certain.",
          "Never, because emotional responses cannot coexist with philosophical reasons."
        ],
        "answer": 0,
        "feedback": [
          "The experience can be a morally relevant consideration.",
          "Intensity of feeling alone is not support.",
          "Moral arguments may involve relevant but nondecisive reasons.",
          "Emotional attention can illuminate genuine reasons."
        ],
        "hint": "Consider whether the emotion directs attention to a relevant fact.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-10",
    "title": "Expertise, Testimony and Misinformation",
    "objectives": [
      "Assess testimony in light of expertise, access and independent support",
      "Recognize the limits of consensus, apparent corroboration and generated citations"
    ],
    "sections": [
      [
        "Knowledge through the words of others",
        [
          "A traveler asks a resident where the railway station is. The resident has made the journey many times and explains the route accurately. The traveler need not investigate the entire town independently before acquiring knowledge through the resident's testimony.",
          "Testimony is a central source of knowledge. The philosophical question is not simply whether we should trust people, but what makes reliance on a report justified. A speaker may possess firsthand access, specialized competence or reliable records. The recipient may have reasons to trust the speaker and may lack reasons to doubt this particular report.",
          "Expertise is domain-specific. An accomplished astronomer may deserve special trust concerning stellar evolution while having no particular authority concerning a disputed legal rule. Conversely, a person without academic qualifications may be the best witness to an event they observed. Credentials, access and the claim's subject matter should be examined together.",
          "A surprising amount of ordinary knowledge is acquired through testimony. Philosophers disagree about whether testimony is justified only when the recipient has independent reasons to regard the speaker as reliable, or whether accepting testimony is sometimes a basic entitlement in the absence of defeaters. Reductionist approaches emphasize the evidence that supports trust; nonreductionist approaches resist requiring a separate inductive argument for every ordinary exchange. The disagreement matters because complete verification of every report would make social knowledge nearly impossible, while indiscriminate acceptance would expose us to serious error.",
          "The traveler asking for directions can reasonably accept an ordinary answer without conducting an extensive background investigation. But a surprising claim about a historical event may demand more substantial corroboration. The standards should be sensitive to both the nature of the claim and the quality of the source. When consequences are significant, the practical cost of checking may also matter. Intellectual autonomy consists partly in judging when reliance is appropriate rather than regarding every act of trust as surrender.",
          "Hume's discussion of testimony in section X of the Enquiry draws attention to the relation between reports and experience. A report should be assessed alongside the plausibility of the reported event and the circumstances under which the testimony was produced. One need not accept every conclusion of Hume's discussion of miracles to recognize the wider lesson: the mere existence of a report does not determine the strength of the evidence it provides."
        ]
      ],
      [
        "Agreement and independent evidence",
        [
          "Suppose three articles report the same surprising result. At first this appears to provide three sources of confirmation. On closer inspection, all three refer to one earlier article that itself quotes an anonymous claim. The apparent agreement is not equivalent to three independent investigations.",
          "Source independence matters because shared errors can produce agreement. A consensus formed through independent investigations, different methods and scrutiny of competing explanations has a different evidential significance from repetition of the same assertion. We should not infer, however, that agreement is worthless whenever sources share some information. A source may independently evaluate a shared dataset or check a claim by a different method.",
          "Misinformation is inaccurate or misleading information; disinformation ordinarily involves deliberate deception. The distinction concerns the intent behind the transmission, not simply whether the content is false. Establishing that an assertion is mistaken does not necessarily establish that its author intended to mislead.",
          "Expert consensus is not simply a vote among people with prestigious qualifications. The significance of agreement depends on the domain, the methods of inquiry and the extent to which relevant objections have been considered. A scientific consensus can be strong even when individual researchers disagree about details. Conversely, several experts can agree because they depend upon the same untested assumption. We should neither count every contrary statement as equally authoritative nor treat consensus as an infallible substitute for evidence.",
          "Distinguish a primary source, such as a study reporting original observations, from a secondary source interpreting or synthesizing those observations. Primary sources are not inherently more reliable for every purpose. A systematic synthesis may provide a better basis for a broad conclusion than one individual study. But when checking whether a report accurately represents a particular finding, returning to the original publication can reveal qualifications that disappeared in later accounts.",
          "Imagine a headline announcing that a new instructional method doubles student success. The original study may define success as completing a particular short exercise. It may concern a small group of volunteers rather than all students. A reader who checks only whether the article quotes a real study has not yet checked whether its conclusion faithfully represents that study. Provenance and inferential scope are different dimensions of source evaluation."
        ]
      ],
      [
        "Tracing a claim to its source",
        [
          "A useful technique for evaluating unfamiliar sources is lateral reading. Rather than remaining on a website and relying exclusively on its own claims about its reliability, consult independent accounts of who operates it, what its methods are and how its claims have been evaluated. The purpose is to investigate the source's relation to the wider information environment. A polished presentation and an impressive list of credentials can be reproduced without establishing credibility.",
          "The same technique applies to a striking photograph or short video. Establishing that the material is authentic is distinct from establishing that its caption is accurate. A genuine photograph can be taken from an unrelated event or cropped to obscure relevant context. A clip may accurately depict part of a discussion while leaving out qualifications that change its significance. Checking the date, original context and completeness of the material can be as important as determining whether it has been digitally altered.",
          "When evaluating a research claim, identify the exact proposition first. Locate the underlying source, inspect the relevant passage and determine whether the cited evidence warrants that proposition. Then examine independent evidence or criticism. This sequence is not necessary for every trivial assertion, but it is especially valuable when a claim will influence a decision, a publication or another person's reputation. It prevents the existence of a citation from being mistaken for the adequacy of a citation."
        ]
      ],
      [
        "Evaluating sources in an age of generated text",
        [
          "Imagine receiving a fluent explanation that includes several scholarly references. The prose is convincing, and the references appear precise. But a citation can have the form of a legitimate scholarly reference while referring to a publication that does not exist. Even a genuine publication may not support the claim attached to it.",
          "The relevant inquiry concerns provenance: where the claim came from, what evidence it rests upon and whether the source actually supports the proposition at issue. Checking a reference includes locating the work and examining its relation to the specific claim. A second generated answer repeating the same reference may supply little independent evidence.",
          "Generated text introduces a particularly clear version of the distinction between fluency and warrant. A language model can produce a plausible explanation even when its citations are inaccurate. Its output may help identify questions, organize material or suggest possible sources, but the appearance of an answer does not establish that the underlying information has been checked. A responsible reader should distinguish a generated suggestion from independently verified evidence.",
          "This standard also applies to the present textbook. A development draft can be useful while containing claims or references that require further review. A disclosure of AI assistance is not proof of unreliability, just as a disclosure of human authorship is not proof of reliability. What matters is the editorial process, the accessibility of the evidence and the ability to identify and correct errors. Critical thinking requires applying the same standards to resources we appreciate as to resources we distrust.",
          "Fricker's account of testimonial injustice adds a moral dimension to source evaluation. Credibility can be unfairly reduced by prejudice against a speaker's social identity. Correcting such injustice does not require accepting every claim without scrutiny. It requires distinguishing relevant evidence about a speaker's access or reliability from assumptions that unfairly discount the person's capacity to know. The challenge is to cultivate warranted trust rather than either credulity or indiscriminate suspicion.",
          "A person's ability to recognize reliable testimony should also be distinguished from their willingness to hear it. Miranda Fricker's discussion of epistemic injustice raises the concern that prejudice can lead people to assign unfairly low credibility to speakers. Sound evaluation requires attention both to grounds for trust and to whether the standards are applied consistently. In the next chapter we consider what rational inquiry requires when apparently reasonable people disagree."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Miranda Fricker, Epistemic Injustice (2007), chapter 1, testimonial injustice. Compare David Hume, Enquiry concerning Human Understanding, section X, part I, on testimony.",
      "url": "https://davidhume.org/texts/e/10"
    },
    "readingAnalysis": "Compare Hume's concern with the evidential force of testimony to Fricker's concern with unjust credibility judgments. The two questions should not be collapsed into one.",
    "references": [
      [
        "Epistemological Problems of Testimony (secondary; SEP)",
        "https://plato.stanford.edu/entries/testimony-episprob/"
      ],
      [
        "Social Epistemology (secondary; SEP)",
        "https://plato.stanford.edu/entries/epistemology-social/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Disagreement and Intellectual Humility",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-11"
      ],
      [
        "Related reading: Testimony, expertise and epistemic injustice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-socialep-01"
      ],
      [
        "Related reading: Machine understanding and epistemic responsibility",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01"
      ]
    ],
    "summary": [
      "Testimony enables social knowledge, but warranted reliance depends on the claim, evidence and possible defeaters.",
      "Trace claims to their origins and distinguish independent corroboration from repeated reporting. Check whether a source supports the particular inference.",
      "Evaluate generated content and media through provenance and context; avoid unjust credibility deficits while maintaining appropriate scrutiny."
    ],
    "checks": [
      {
        "id": "critical-10-v3-q1",
        "section": 0,
        "concept": "Expertise",
        "question": "Which consideration best supports trusting a person's report about an event?",
        "options": [
          "The speaker's reputation in another profession.",
          "The speaker's confidence and expressive fluency.",
          "The speaker's relevant access and grounds for the claim.",
          "The speaker's agreement with the recipient's expectations."
        ],
        "answer": 2,
        "feedback": [
          "Prestige outside the domain is not sufficient.",
          "Confidence and fluency can accompany error.",
          "These bear directly on the warrant of the testimony.",
          "Agreement with expectations is not itself reliability."
        ],
        "hint": "Ask why the speaker is well placed to know.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v3-q2",
        "section": 1,
        "concept": "Independence",
        "question": "Three reports all copy the same unverified claim. How should the apparent corroboration be evaluated?",
        "options": [
          "As three independent observations of the event.",
          "As evidence that the underlying claim is false.",
          "As evidence that the original author acted dishonestly.",
          "As repetition of one unverified source."
        ],
        "answer": 3,
        "feedback": [
          "Copying does not create independent observations.",
          "Dependence does not establish falsity.",
          "The author's intention is not established.",
          "Shared provenance limits corroborative force."
        ],
        "hint": "Trace each report to its original basis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v3-q3",
        "section": 1,
        "concept": "Misinformation",
        "question": "A person unknowingly shares a false report. Which description best fits the stated facts?",
        "options": [
          "Misinformation.",
          "Disinformation.",
          "Reliable testimony.",
          "Independent corroboration."
        ],
        "answer": 0,
        "feedback": [
          "The report is false, and deception is not intended.",
          "Deliberate deceptive intent is not established.",
          "Sincerity does not make a false report reliable.",
          "Sharing a report does not independently verify it."
        ],
        "hint": "Separate falsity from intention.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v3-q4",
        "section": 3,
        "concept": "Citations",
        "question": "A generated explanation cites an apparently scholarly article. What is the strongest next check?",
        "options": [
          "Ask a second system to reproduce the reference.",
          "Locate the article and assess its support for the claim.",
          "Count references across the explanation.",
          "Assess the text against typical academic writing."
        ],
        "answer": 1,
        "feedback": [
          "A second answer may repeat the same source error.",
          "Existence and relevance are directly checked.",
          "Reference count does not establish accuracy.",
          "Style is not evidence of citation validity."
        ],
        "hint": "Distinguish citation format from genuine support.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-10-v4-q5",
        "section": 0,
        "concept": "Testimonial justification",
        "question": "Which consideration distinguishes ordinary justified trust from indiscriminate acceptance?",
        "options": [
          "Trust requires reproducing the speaker's entire investigation.",
          "Trust extends only to people the recipient knows personally.",
          "Trust excludes dependence on the judgments of other people.",
          "Trust is responsive to evidence that could defeat it."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Justified reliance remains responsive to evidence that could undermine it.",
          "Not quite. Justified reliance remains responsive to evidence that could undermine it.",
          "Not quite. Justified reliance remains responsive to evidence that could undermine it.",
          "Justified reliance remains responsive to evidence that could undermine it."
        ],
        "hint": "Focus on testimonial justification and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q6",
        "section": 0,
        "concept": "Scope of trust",
        "question": "A specialist reports on a subject outside their field. What is most relevant?",
        "options": [
          "The overall number of qualifications the speaker has obtained.",
          "The speaker's relevant grounds and competence in that field.",
          "The speaker's level of confidence in the asserted proposition.",
          "The success of the speaker's work in an unrelated profession."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Expertise is specific to the question being evaluated.",
          "Expertise is specific to the question being evaluated.",
          "Not quite. Expertise is specific to the question being evaluated.",
          "Not quite. Expertise is specific to the question being evaluated."
        ],
        "hint": "Focus on scope of trust and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q7",
        "section": 1,
        "concept": "Primary and secondary evidence",
        "question": "A reader wants to know whether a news report accurately describes one study's results. What should be checked?",
        "options": [
          "The number of websites that repeated the news report.",
          "The original study's findings and the reported interpretation.",
          "The news organization's record of covering scientific topics.",
          "The professional reputation of people sharing the headline."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. The original finding permits comparison with the later interpretation.",
          "The original finding permits comparison with the later interpretation.",
          "Not quite. The original finding permits comparison with the later interpretation.",
          "Not quite. The original finding permits comparison with the later interpretation."
        ],
        "hint": "Focus on primary and secondary evidence and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q8",
        "section": 1,
        "concept": "Consensus",
        "question": "Several reports agree because all reproduce one untested assertion. What limitation follows?",
        "options": [
          "The shared assertion has been established as false.",
          "The reporters must have intended to deceive their readers.",
          "The repeated claim has no possible evidential value.",
          "The reports do not supply independent corroboration."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Dependence means repetition does not provide several independent observations.",
          "Not quite. Dependence means repetition does not provide several independent observations.",
          "Not quite. Dependence means repetition does not provide several independent observations.",
          "Dependence means repetition does not provide several independent observations."
        ],
        "hint": "Focus on consensus and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q9",
        "section": 2,
        "concept": "Lateral reading",
        "question": "An unfamiliar organization makes a surprising claim. Which step exemplifies lateral reading?",
        "options": [
          "Consult independent accounts of the organization's methods.",
          "Read the organization's own descriptions more thoroughly.",
          "Evaluate the visual quality of the organization's website.",
          "Count the references to other pages on the same website."
        ],
        "answer": 0,
        "feedback": [
          "Independent investigation helps evaluate the source's wider credibility.",
          "Not quite. Independent investigation helps evaluate the source's wider credibility.",
          "Not quite. Independent investigation helps evaluate the source's wider credibility.",
          "Not quite. Independent investigation helps evaluate the source's wider credibility."
        ],
        "hint": "Focus on lateral reading and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q10",
        "section": 2,
        "concept": "Context",
        "question": "A real video is captioned as footage of a recent incident. Which issue remains open?",
        "options": [
          "Whether the genuine recording contains visual information.",
          "Whether the recording was originally created using a camera.",
          "Whether the caption accurately identifies the event depicted.",
          "Whether the video can be viewed using ordinary software."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Authenticity of the material does not establish accuracy of its context.",
          "Not quite. Authenticity of the material does not establish accuracy of its context.",
          "Authenticity of the material does not establish accuracy of its context.",
          "Not quite. Authenticity of the material does not establish accuracy of its context."
        ],
        "hint": "Focus on context and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v4-q11",
        "section": 3,
        "concept": "Generated citations",
        "question": "An AI answer cites a real article, but its summary goes beyond the article's findings. What is the defect?",
        "options": [
          "The article's authenticity is undermined by the AI's use of it.",
          "The existence of a reference establishes adequate support.",
          "The article fails to support the particular claim attributed to it.",
          "The error establishes that all generated claims are false."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Source existence and claim-level support are distinct.",
          "Not quite. Source existence and claim-level support are distinct.",
          "Source existence and claim-level support are distinct.",
          "Not quite. Source existence and claim-level support are distinct."
        ],
        "hint": "Focus on generated citations and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-10-v4-q12",
        "section": 3,
        "concept": "Testimonial injustice",
        "question": "A witness is discounted because of a stereotype unrelated to their opportunity to observe. What is the concern?",
        "options": [
          "The witness has received an unjustified credibility deficit.",
          "The witness's report has been established as accurate.",
          "The stereotype provides an appropriate source of evidence.",
          "The witness has been shown to lack firsthand access."
        ],
        "answer": 0,
        "feedback": [
          "Prejudicial credibility assessment can be unjust without settling the report's truth.",
          "Not quite. Prejudicial credibility assessment can be unjust without settling the report's truth.",
          "Not quite. Prejudicial credibility assessment can be unjust without settling the report's truth.",
          "Not quite. Prejudicial credibility assessment can be unjust without settling the report's truth."
        ],
        "hint": "Focus on testimonial injustice and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-10-q1",
        "section": 0,
        "concept": "Expertise",
        "question": "Which consideration best supports trusting a person's report about an event?",
        "options": [
          "They are well known in an unrelated profession.",
          "They speak with confidence.",
          "They had relevant access and a credible basis for the report.",
          "They agree with the recipient's preferences."
        ],
        "answer": 2,
        "feedback": [
          "Prestige outside the relevant domain is insufficient.",
          "Confidence can be mistaken.",
          "Access and a credible basis are relevant to testimony.",
          "Agreement with preferences does not establish reliability."
        ],
        "hint": "Ask why the speaker is well placed to know.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-q2",
        "section": 1,
        "concept": "Independence",
        "question": "Three reports all copy the same unverified claim. How should the apparent corroboration be evaluated?",
        "options": [
          "As three independent observations.",
          "As proof that the claim is false.",
          "As proof that the original author acted dishonestly.",
          "As repetition of a common source rather than three independent checks."
        ],
        "answer": 3,
        "feedback": [
          "Copying does not create independent observations.",
          "Dependence does not itself show falsity.",
          "The source's intent has not been established.",
          "Shared provenance limits the additional evidential support."
        ],
        "hint": "Trace each report to its original basis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-q3",
        "section": 1,
        "concept": "Misinformation",
        "question": "A person unknowingly shares a false report. Which description best fits the stated facts?",
        "options": [
          "Misinformation without established deceptive intent.",
          "Disinformation necessarily.",
          "Reliable expert testimony.",
          "An independently verified correction."
        ],
        "answer": 0,
        "feedback": [
          "The content is false and the stated intent is not deceptive.",
          "Intentional deception is not established.",
          "The report is false and the person's expertise is unspecified.",
          "No verification or correction occurred."
        ],
        "hint": "Separate falsity from intention.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-q4",
        "section": 2,
        "concept": "Citations",
        "question": "A generated explanation cites an apparently scholarly article. What is the strongest next check?",
        "options": [
          "Ask another system to repeat the citation.",
          "Locate the article and check whether it supports the specific claim.",
          "Count the number of references.",
          "Assess the sophistication of the prose."
        ],
        "answer": 1,
        "feedback": [
          "Another generated response may repeat the same error.",
          "Checking existence and relevance verifies the citation's evidential role.",
          "Quantity does not establish accuracy.",
          "Fluency is not evidence of source validity."
        ],
        "hint": "Distinguish citation format from genuine support.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-10-v2-q1",
        "section": 0,
        "concept": "Expertise",
        "question": "Which consideration best supports trusting a person's report about an event?",
        "options": [
          "The speaker has an impressive professional reputation outside the relevant field.",
          "The speaker communicates the details with great fluency and confidence.",
          "The speaker has access and a credible basis.",
          "The speaker's assessment agrees closely with the recipient's expectations."
        ],
        "answer": 2,
        "feedback": [
          "Prestige outside the relevant domain is insufficient.",
          "Confidence can be mistaken.",
          "Access and a credible basis are relevant to testimony.",
          "Agreement with preferences does not establish reliability."
        ],
        "hint": "Ask why the speaker is well placed to know.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v2-q2",
        "section": 1,
        "concept": "Independence",
        "question": "Three reports all copy the same unverified claim. How should the apparent corroboration be evaluated?",
        "options": [
          "As three observations independently confirming the same factual proposition.",
          "As strong evidence that the original claim is factually incorrect.",
          "As evidence that the original author knowingly fabricated the account.",
          "As repetition of one unverified source."
        ],
        "answer": 3,
        "feedback": [
          "Copying does not create independent observations.",
          "Dependence does not itself show falsity.",
          "The source's intent has not been established.",
          "Shared provenance limits the additional evidential support."
        ],
        "hint": "Trace each report to its original basis.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v2-q3",
        "section": 1,
        "concept": "Misinformation",
        "question": "A person unknowingly shares a false report. Which description best fits the stated facts?",
        "options": [
          "Misinformation.",
          "Disinformation established by the report's falsity.",
          "Reliable testimony on the basis of the person's sincere belief.",
          "An independent corroboration of the original report."
        ],
        "answer": 0,
        "feedback": [
          "The content is false and the stated intent is not deceptive.",
          "Intentional deception is not established.",
          "The report is false and the person's expertise is unspecified.",
          "No verification or correction occurred."
        ],
        "hint": "Separate falsity from intention.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-10-v2-q4",
        "section": 2,
        "concept": "Citations",
        "question": "A generated explanation cites an apparently scholarly article. What is the strongest next check?",
        "options": [
          "Ask a second system whether the same reference can be reproduced.",
          "Locate the article and check its actual support.",
          "Count the references to assess the breadth of the apparent research.",
          "Evaluate whether the prose resembles specialist academic writing."
        ],
        "answer": 1,
        "feedback": [
          "Another generated response may repeat the same error.",
          "Checking existence and relevance verifies the citation's evidential role.",
          "Quantity does not establish accuracy.",
          "Fluency is not evidence of source validity."
        ],
        "hint": "Distinguish citation format from genuine support.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-11",
    "title": "Disagreement and Intellectual Humility",
    "objectives": [
      "Distinguish first-order evidence from evidence about one's evaluation",
      "Explain why rational disagreement need not require either stubbornness or automatic compromise"
    ],
    "sections": [
      [
        "When another reasonable person disagrees",
        [
          "Suppose you and a colleague independently calculate the same bill and arrive at different totals. You have good reason to regard each other as competent, and neither of you initially detects a mistake. Learning of the disagreement changes the situation. You still possess your original calculation, but you now have reason to question whether you have evaluated it correctly.",
          "Philosophers sometimes distinguish first-order evidence, which bears directly on a proposition, from higher-order evidence, which bears on our handling of that evidence. The colleague's disagreement may be higher-order evidence that your calculation deserves another look, even before you know which step went wrong.",
          "The force of this consideration depends on the circumstances. If the colleague has used a different bill, the apparent disagreement may concern a different question. If one person has clear evidence that the other lacks, equal confidence need not be appropriate. The mere fact that two people disagree tells us very little without understanding their access to evidence and relevant abilities.",
          "The idea of higher-order evidence becomes clearer if we distinguish the evidence a person possesses from evidence about the quality of their response to it. Suppose two accountants inspect the same records independently and arrive at different totals. Each has evidence about the total, but each also learns that someone comparably competent reached a contrary result. That fact provides a reason to consider the possibility of a mistake in the original calculation. It need not reveal which result is correct.",
          "The example depends on the independence of their assessments. If the second accountant merely repeats the first person's calculation with a typographical change, the disagreement has a different significance. If one accountant has access to a missing receipt, their evidential situations are unequal. Peerhood concerns the particular question and the relevant conditions, rather than a general judgment of the worth or intelligence of the people involved.",
          "Disagreement can itself be misleading evidence when the circumstances explaining it are poorly understood. Imagine that an experienced navigator disagrees with a visitor about a local route. The visitor has reason to attend to that judgment, although the two are not peers on the issue. Conversely, a person's authority in one field does not confer authority on every disputed proposition. Identifying the relative epistemic positions of participants precedes the question of how far disagreement should affect confidence."
        ]
      ],
      [
        "What it means to take a rival seriously",
        [
          "An epistemic peer is someone who is comparably well positioned with respect to the particular question, given relevant evidence and competence. Philosophers disagree about how far peer disagreement should lead us to reduce confidence. Conciliationist views emphasize the rational importance of another competent person's contrary judgment. More steadfast views allow that one's original reasons can sometimes justify retaining confidence despite disagreement.",
          "Neither approach licenses treating every opposing opinion as equally credible. Nor does the rational value of compromise follow from the fact that there are two sides. If one person concludes that a mathematical sum is ten and another concludes that it is twenty, averaging their conclusions produces no independent reason for believing it is fifteen.",
          "The productive response is to understand what each person takes the evidence to establish, where their assessments diverge and whether there is an independent way to resolve the disagreement. We may discover a genuine uncertainty, a difference in starting assumptions or a mistake that neither person initially recognized.",
          "Conciliationists argue that recognition of an epistemic peer's disagreement can require a significant adjustment of confidence. Some equal-weight approaches emphasize the symmetry of the situation: without independent grounds for favoring one's own reasoning, why should one's judgment carry more weight merely because it is one's own? The difficulty is to explain how much revision is appropriate when disagreements concern complex bodies of evidence rather than a single calculation.",
          "Steadfast approaches emphasize that the original reasons may themselves justify retaining a judgment. A person should not automatically abandon a carefully demonstrated conclusion whenever another capable thinker dissents. The challenge for such views is to distinguish legitimate reliance on one's reasoning from a self-serving assumption of superiority. Both families of views confront the tension between giving appropriate weight to first-order evidence and recognizing the fallibility of one's assessment of it.",
          "Neither approach implies that truth is whatever people agree upon. An arithmetic sum does not become a matter of preference because competent people disagree. Nor does an ethical disagreement establish that no moral judgment can be justified. The presence of disagreement creates a further epistemological question about how we should respond; it does not by itself resolve the first-order question."
        ]
      ],
      [
        "Disagreement about facts, standards and values",
        [
          "Many persistent disagreements become clearer when we separate their components. Consider two people debating whether a town should close a public facility. They may disagree about the amount of money the closure would save, about whether alternative facilities are accessible, or about whether saving money justifies reducing access. The first is largely a factual issue, the second may involve empirical and causal considerations, and the third involves normative commitments. Evidence that resolves one component may leave the others unsettled.",
          "Conceptual disagreement is another possibility. Two people may use the word freedom differently, one emphasizing absence of interference and the other emphasizing effective opportunities to act. Clarifying their meanings does not necessarily eliminate the disagreement. They may still differ over which conception ought to guide policy. But it prevents the conversation from moving between meanings without noticing the change.",
          "Sometimes participants disagree about standards of evidence themselves. One person accepts an observational study as sufficient for a modest causal claim; another demands a controlled experiment. Their disagreement may concern what risks of error are acceptable in the circumstances. Rather than treating every evidential threshold as arbitrary, we can ask why a particular standard is appropriate given the claim, available methods and consequences of error. This makes the disagreement more precise without pretending that one procedure can settle every inquiry."
        ]
      ],
      [
        "Mill and the importance of hearing objections",
        [
          "In chapter II of On Liberty, John Stuart Mill argues that freedom of discussion matters not only because suppressed opinions may be true, but because even a true opinion may be held without adequate understanding of its grounds. Encountering a serious objection can deepen our understanding of a belief we ultimately retain.",
          "This is a demanding conception of intellectual humility. It asks us to distinguish acknowledging a possible defect from conceding that a conclusion is false. A person can defend a claim vigorously while remaining open to a well-supported objection. Indeed, the willingness to make one's reasons explicit is part of what distinguishes a defensible conviction from a merely inherited one.",
          "Mill's defense of discussion is particularly demanding when the opposing argument is unfamiliar or uncomfortable. To understand an objection is not to endorse it. A person may reconstruct an argument accurately, acknowledge its strongest consideration and ultimately reject its conclusion. Indeed, a response is more informative when it can explain why an attractive consideration does not carry the weight its defender assigns to it.",
          "Intellectual charity should not require us to overlook harmful conduct or devote unlimited attention to insincere objections. A discussion can cease to be worthwhile when participants refuse to acknowledge established evidence or continually change the issue. Ending that discussion does not establish that one's own conclusion is true. It can be a reasonable allocation of limited attention. The epistemic value of openness does not require a perpetual obligation to debate.",
          "A more useful ideal is accountable conviction. We should be able to explain why we hold a judgment, identify its limits and describe what would justify revising it. Where another person's objection reveals an actual weakness, revision is an intellectual achievement rather than a defeat. Where an objection fails, understanding its failure can deepen the grounds of a belief we retain. This is the philosophical value of disagreement that Mill's discussion helps illuminate.",
          "There are practical limits. Not every conversation is conducted in good faith, and no person can investigate every alternative. The question is how to allocate attention in a way proportionate to the significance of the issue and the evidential strength of the objection. The value of disagreement is not that every disagreement must continue indefinitely. It is that other minds can reveal limits in our understanding that we could not easily discover alone."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "John Stuart Mill, On Liberty (1859), chapter II, especially the discussion of true beliefs held without understanding their grounds.",
      "url": "https://www.gutenberg.org/files/34901/34901-h/34901-h.htm"
    },
    "readingAnalysis": "Consider why Mill regards objections as valuable even when the accepted opinion is true. Distinguish his argument for discussion from the epistemological claim that every disagreement demands equal confidence.",
    "references": [
      [
        "Epistemology (secondary; SEP)",
        "https://plato.stanford.edu/entries/epistemology/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Critical Thinking in Everyday Life",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-12"
      ],
      [
        "Related reading: Philosophical Inquiry and the Examined Life",
        "https://noumena000.github.io/Philosophy-Mastery/#intro-02"
      ],
      [
        "Related reading: Reflective equilibrium and theory choice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-method-03"
      ],
      [
        "Related reading: Testimony, expertise and epistemic injustice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-socialep-01"
      ]
    ],
    "summary": [
      "Disagreement can supply higher-order evidence about our reasoning without deciding the underlying issue.",
      "Conciliationist and steadfast views differ on how peer disagreement should affect confidence.",
      "Separate factual, conceptual, evidential and normative disagreements. Serious objections can improve our understanding even when we retain a belief."
    ],
    "checks": [
      {
        "id": "critical-11-v3-q1",
        "section": 0,
        "concept": "Higher-order evidence",
        "question": "A competent colleague reaches a different total using the same bill. What does the disagreement immediately give you reason to do?",
        "options": [
          "Treat both totals as equally correct.",
          "Conclude that your original total is false.",
          "Average the two totals to resolve the issue.",
          "Reexamine whether you evaluated the bill correctly."
        ],
        "answer": 3,
        "feedback": [
          "Different totals cannot both be correct for the same bill.",
          "The disagreement does not establish who erred.",
          "A midpoint does not establish the arithmetic.",
          "Disagreement is a reason to check one's handling of the evidence."
        ],
        "hint": "Consider what the disagreement shows before the error is located.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v3-q2",
        "section": 1,
        "concept": "Peerhood",
        "question": "Which circumstance matters most to whether a person is an epistemic peer on a specific question?",
        "options": [
          "Comparable evidence and relevant competence.",
          "Affiliation with the same institution.",
          "Equal confidence in competing judgments.",
          "Shared interests in a particular outcome."
        ],
        "answer": 0,
        "feedback": [
          "Peerhood concerns the person's epistemic position on the question.",
          "Shared affiliation need not imply comparable competence.",
          "Confidence does not establish equal grounds.",
          "Shared interests do not establish relevant access."
        ],
        "hint": "Focus on the person's position to assess this question.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v3-q3",
        "section": 1,
        "concept": "Compromise",
        "question": "One person calculates ten and another twenty. Is fifteen established by the disagreement alone?",
        "options": [
          "Yes, because choosing a midpoint is impartial.",
          "No, a midpoint supplies no evidence for the sum.",
          "Yes, because both people sincerely believe their results.",
          "No, because disagreement cannot matter to calculation."
        ],
        "answer": 1,
        "feedback": [
          "Impartiality does not determine a mathematical sum.",
          "The correct result depends on the calculation.",
          "Sincerity does not establish either total.",
          "Disagreement can reveal possible mistakes."
        ],
        "hint": "Ask what grounds the proposed third answer.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v3-q4",
        "section": 3,
        "concept": "Mill",
        "question": "Why might confronting objections matter even if one's belief is true?",
        "options": [
          "It makes competing positions equally credible.",
          "It removes the need to examine evidence.",
          "It clarifies the grounds of the true belief.",
          "It demonstrates that the original belief was false."
        ],
        "answer": 2,
        "feedback": [
          "Competing positions need not deserve equal confidence.",
          "Objections invite closer examination.",
          "A true belief can be held without understanding its reasons.",
          "Improved understanding is compatible with prior truth."
        ],
        "hint": "Distinguish holding a true opinion from understanding its reasons.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-11-v4-q5",
        "section": 0,
        "concept": "Higher-order evidence",
        "question": "Two competent readers independently interpret a calculation differently. What does the disagreement immediately support?",
        "options": [
          "It establishes that both original totals are incorrect.",
          "It gives each reason to reexamine their original calculation.",
          "It provides grounds for averaging the two disputed results.",
          "It shows that the records cannot support a correct answer."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Disagreement is evidence about possible error in evaluation.",
          "Disagreement is evidence about possible error in evaluation.",
          "Not quite. Disagreement is evidence about possible error in evaluation.",
          "Not quite. Disagreement is evidence about possible error in evaluation."
        ],
        "hint": "Focus on higher-order evidence and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q6",
        "section": 0,
        "concept": "Peerhood",
        "question": "Two experts disagree, but one has a decisive record unavailable to the other. What is weakened?",
        "options": [
          "The possibility that both have professional competence.",
          "The assumption that both possess comparable relevant evidence.",
          "The claim that one of them possesses an additional record.",
          "The requirement that both provide grounds for their judgments."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Unequal access can undermine the assumption that the participants are peers on this question.",
          "Unequal access can undermine the assumption that the participants are peers on this question.",
          "Not quite. Unequal access can undermine the assumption that the participants are peers on this question.",
          "Not quite. Unequal access can undermine the assumption that the participants are peers on this question."
        ],
        "hint": "Focus on peerhood and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q7",
        "section": 1,
        "concept": "Conciliationism",
        "question": "Which concern motivates an equal-weight approach to peer disagreement?",
        "options": [
          "Giving equal credibility to every opinion on every question.",
          "Replacing individual reasoning with a numerical majority vote.",
          "Assuming that the correct result lies between disputed answers.",
          "Avoiding an arbitrary preference for one's own assessment."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Recognized symmetry can give reason to adjust confidence.",
          "Not quite. Recognized symmetry can give reason to adjust confidence.",
          "Not quite. Recognized symmetry can give reason to adjust confidence.",
          "Recognized symmetry can give reason to adjust confidence."
        ],
        "hint": "Focus on conciliationism and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q8",
        "section": 1,
        "concept": "Steadfastness",
        "question": "What challenge does a steadfast view face?",
        "options": [
          "Explaining when retained confidence is evidentially warranted.",
          "Showing that peer disagreement never has any evidential force.",
          "Demonstrating that competent people always agree on conclusions.",
          "Proving that original reasons cannot justify a person's judgment."
        ],
        "answer": 0,
        "feedback": [
          "Retaining confidence requires a defensible account of why one's grounds remain adequate.",
          "Not quite. Retaining confidence requires a defensible account of why one's grounds remain adequate.",
          "Not quite. Retaining confidence requires a defensible account of why one's grounds remain adequate.",
          "Not quite. Retaining confidence requires a defensible account of why one's grounds remain adequate."
        ],
        "hint": "Focus on steadfastness and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q9",
        "section": 2,
        "concept": "Normative disagreement",
        "question": "Two officials agree a closure saves money but disagree over whether it is justified. What remains disputed?",
        "options": [
          "The numerical amount of money the closure is projected to save.",
          "The existence of the particular facility being considered.",
          "The normative weight of savings relative to competing concerns.",
          "The accuracy of the arithmetic underlying the agreed estimate."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Agreement on facts does not settle competing normative priorities.",
          "Not quite. Agreement on facts does not settle competing normative priorities.",
          "Agreement on facts does not settle competing normative priorities.",
          "Not quite. Agreement on facts does not settle competing normative priorities."
        ],
        "hint": "Focus on normative disagreement and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q10",
        "section": 2,
        "concept": "Conceptual disagreement",
        "question": "Two participants clarify that they use freedom in different senses. What may remain?",
        "options": [
          "Whether the participants can give definitions of their terms.",
          "Whether the term freedom has different meanings in discussion.",
          "Which conception of freedom should guide their shared policy.",
          "Whether the initial misunderstanding has been identified."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Semantic clarification can reveal rather than eliminate substantive disagreement.",
          "Not quite. Semantic clarification can reveal rather than eliminate substantive disagreement.",
          "Semantic clarification can reveal rather than eliminate substantive disagreement.",
          "Not quite. Semantic clarification can reveal rather than eliminate substantive disagreement."
        ],
        "hint": "Focus on conceptual disagreement and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v4-q11",
        "section": 3,
        "concept": "Mill and discussion",
        "question": "A serious objection is understood and successfully answered. How can this benefit a true belief?",
        "options": [
          "It can improve one's understanding of the belief's grounds.",
          "It establishes the truth of the belief for the first time.",
          "It proves that no subsequent objection can be relevant.",
          "It demonstrates that the person raising the objection lacks competence."
        ],
        "answer": 0,
        "feedback": [
          "Understanding why an objection fails can improve one's grasp of a belief.",
          "Not quite. Understanding why an objection fails can improve one's grasp of a belief.",
          "Not quite. Understanding why an objection fails can improve one's grasp of a belief.",
          "Not quite. Understanding why an objection fails can improve one's grasp of a belief."
        ],
        "hint": "Focus on mill and discussion and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-11-v4-q12",
        "section": 3,
        "concept": "Limits of dialogue",
        "question": "A discussion repeatedly shifts away from the original question. What does ending it establish?",
        "options": [
          "Ending the discussion establishes that one's conclusion is correct.",
          "Ending the discussion rules out further relevant evidence.",
          "Ending the discussion proves the opponent has no defensible grounds.",
          "Ending the discussion does not settle the truth of the claim."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Ending an unproductive exchange is distinct from resolving its proposition.",
          "Not quite. Ending an unproductive exchange is distinct from resolving its proposition.",
          "Not quite. Ending an unproductive exchange is distinct from resolving its proposition.",
          "Ending an unproductive exchange is distinct from resolving its proposition."
        ],
        "hint": "Focus on limits of dialogue and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-11-q1",
        "section": 0,
        "concept": "Higher-order evidence",
        "question": "A competent colleague reaches a different total using the same bill. What does the disagreement immediately give you reason to do?",
        "options": [
          "Assume both totals are correct.",
          "Assume your own total is false.",
          "Ignore the calculation and average the totals.",
          "Reexamine whether you evaluated the bill correctly."
        ],
        "answer": 3,
        "feedback": [
          "The differing totals cannot both be correct for the same bill.",
          "The disagreement does not yet identify which person erred.",
          "Averaging does not resolve a calculation error.",
          "The contrary judgment can bear on the reliability of one's assessment."
        ],
        "hint": "Consider what the disagreement shows before the error is located.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-q2",
        "section": 1,
        "concept": "Peerhood",
        "question": "Which circumstance matters most to whether a person is an epistemic peer on a specific question?",
        "options": [
          "Comparable evidence and relevant competence.",
          "Membership in the same organization.",
          "Equal confidence in different conclusions.",
          "Similar personal interests."
        ],
        "answer": 0,
        "feedback": [
          "Peerhood concerns the person's epistemic position on the issue.",
          "Shared affiliation need not imply comparable competence.",
          "Confidence does not establish equal grounds.",
          "Shared interests do not establish access to evidence."
        ],
        "hint": "Focus on the person's position to assess this question.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-q3",
        "section": 1,
        "concept": "Compromise",
        "question": "One person calculates ten and another twenty. Is fifteen established by the disagreement alone?",
        "options": [
          "Yes, because the midpoint is impartial.",
          "No, because compromise does not supply evidence for the sum.",
          "Yes, because both people are sincere.",
          "No, because arithmetic cannot be discussed."
        ],
        "answer": 1,
        "feedback": [
          "An impartial procedure is not a calculation.",
          "The correct result depends on the arithmetic, not averaging judgments.",
          "Sincerity does not validate the result.",
          "Discussion can reveal where the calculation failed."
        ],
        "hint": "Ask what grounds the proposed third answer.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-q4",
        "section": 2,
        "concept": "Mill",
        "question": "Why might confronting objections matter even if one's belief is true?",
        "options": [
          "It makes every opposing belief equally true.",
          "It removes the need for evidence.",
          "It can develop understanding of the belief's grounds.",
          "It proves that the belief was previously false."
        ],
        "answer": 2,
        "feedback": [
          "Competing propositions need not both be true.",
          "Objections invite closer examination of evidence.",
          "A true belief can be held without understanding why it is true.",
          "Improved understanding is compatible with the original belief being true."
        ],
        "hint": "Distinguish holding a true opinion from understanding its reasons.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-11-v2-q1",
        "section": 0,
        "concept": "Higher-order evidence",
        "question": "A competent colleague reaches a different total using the same bill. What does the disagreement immediately give you reason to do?",
        "options": [
          "Conclude that both totals are equally correct interpretations of the bill.",
          "Assume your original calculation is false because someone disagrees with it.",
          "Treat the midpoint between the totals as the most reliable conclusion.",
          "Recheck how you evaluated the bill."
        ],
        "answer": 3,
        "feedback": [
          "The differing totals cannot both be correct for the same bill.",
          "The disagreement does not yet identify which person erred.",
          "Averaging does not resolve a calculation error.",
          "The contrary judgment can bear on the reliability of one's assessment."
        ],
        "hint": "Consider what the disagreement shows before the error is located.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v2-q2",
        "section": 1,
        "concept": "Peerhood",
        "question": "Which circumstance matters most to whether a person is an epistemic peer on a specific question?",
        "options": [
          "Comparable evidence and competence.",
          "Affiliation with the same professional or academic organization.",
          "Similar levels of confidence in the competing judgments.",
          "A shared interest in arriving at a particular practical outcome."
        ],
        "answer": 0,
        "feedback": [
          "Peerhood concerns the person's epistemic position on the issue.",
          "Shared affiliation need not imply comparable competence.",
          "Confidence does not establish equal grounds.",
          "Shared interests do not establish access to evidence."
        ],
        "hint": "Focus on the person's position to assess this question.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v2-q3",
        "section": 1,
        "concept": "Compromise",
        "question": "One person calculates ten and another twenty. Is fifteen established by the disagreement alone?",
        "options": [
          "Yes, because choosing a midpoint gives equal weight to both judgments.",
          "No, averaging does not establish the sum.",
          "Yes, because both people sincerely believe their calculations are accurate.",
          "No, because even a competent disagreement is irrelevant to calculation."
        ],
        "answer": 1,
        "feedback": [
          "An impartial procedure is not a calculation.",
          "The correct result depends on the arithmetic, not averaging judgments.",
          "Sincerity does not validate the result.",
          "Discussion can reveal where the calculation failed."
        ],
        "hint": "Ask what grounds the proposed third answer.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-11-v2-q4",
        "section": 2,
        "concept": "Mill",
        "question": "Why might confronting objections matter even if one's belief is true?",
        "options": [
          "It establishes that every opposing position deserves equal confidence.",
          "It makes further examination of the evidence unnecessary.",
          "It can clarify the belief's grounds.",
          "It demonstrates that the original belief was false before the objection."
        ],
        "answer": 2,
        "feedback": [
          "Competing propositions need not both be true.",
          "Objections invite closer examination of evidence.",
          "A true belief can be held without understanding why it is true.",
          "Improved understanding is compatible with the original belief being true."
        ],
        "hint": "Distinguish holding a true opinion from understanding its reasons.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-12",
    "title": "Critical Thinking in Everyday Life",
    "objectives": [
      "Integrate evidential, inferential and ethical evaluation in practical cases",
      "Distinguish justified action under uncertainty from certainty about outcomes"
    ],
    "sections": [
      [
        "The relationship between judgment and action",
        [
          "Imagine that a city is considering a new policy intended to improve access to public services. A report predicts substantial benefits. Another report raises concerns about unintended burdens. Residents disagree about which consequences matter most. The decision involves several kinds of question at once.",
          "There is a descriptive question about what the current conditions are. There is a causal question about what the proposed change would do. There is an epistemological question about the quality of the evidence. And there is a normative question about which benefits and burdens should matter in the decision. A persuasive argument that answers one of these questions may leave the others untouched.",
          "This is why philosophical reasoning is valuable outside the classroom. We often encounter disagreements in which people appear to be arguing about a single proposition while actually addressing different questions. Identifying the question precisely can change the quality of the conversation before anyone changes their conclusion.",
          "Philosophical reasoning becomes particularly valuable when a decision contains several questions that cannot be answered by a single kind of expertise. Suppose a city considers whether to introduce a new transport service. Engineers may estimate technical feasibility, economists may estimate costs, and residents may describe needs that existing measures overlook. None of these contributions alone establishes what the city ought to do. The decision requires an account of which considerations matter and how they should be weighed.",
          "A practical judgment should distinguish ends from means. Improving access is an end; introducing a particular service is a proposed means. If the proposal is criticized, it does not follow that the critic opposes improved access. Alternative methods may serve the same purpose more effectively or more fairly. This distinction can prevent a disagreement about implementation from becoming an unnecessary disagreement about values.",
          "We should also distinguish a forecast from a decision rule. A forecast may estimate how many residents would use a service. A decision rule determines whether that projected use justifies the cost, given the availability of alternatives and competing obligations. Two people can accept the same forecast while reasonably disputing the decision rule. Identifying the normative premise makes the dispute available for philosophical examination rather than concealing it behind competing numerical claims."
        ]
      ],
      [
        "A worked decision under uncertainty",
        [
          "Consider a hypothetical public library evaluating an automated tool that predicts which patrons might benefit from additional assistance. One argument in favor of the tool appeals to accurate predictions. A critic points out that the predictions may systematically miss people whose difficulties are poorly represented in the available records.",
          "The first task is evidential. We would want to know what the prediction measures, how accuracy was evaluated, whether the test population resembles the intended users and which errors occur. The next task is causal: does introducing the tool actually improve access, or does it merely change who receives attention? An accurate prediction of an existing pattern is not necessarily an intervention that improves that pattern.",
          "Finally there is an ethical question. Even if the system increases total benefit, it may distribute errors in ways that raise concerns about fairness or dignity. A claim that accuracy alone settles the decision would require a normative premise establishing that nothing else matters. Someone who rejects that premise need not deny the accuracy data.",
          "A defensible decision might be to conduct a limited, reversible trial under clear safeguards and evaluate whether access improves without imposing unjust burdens. This is one possible response to the stipulated uncertainty, not a recommendation for every real institution. The suitability of such a trial depends on the seriousness of possible harms, the availability of alternatives and the ability to detect and correct errors.",
          "Return to the hypothetical library's automated assistance tool. Suppose its designers report that it correctly identifies 90 percent of patrons who were previously recorded as needing help. Before treating this as evidence that the tool will improve access, we must ask how the earlier need was identified. Patrons who never obtained assistance may be absent from the records. The target variable might therefore represent recorded requests rather than actual unmet need. This is an issue of measurement, not necessarily a defect in the mathematical prediction.",
          "Consider also two possible errors. The system might offer extra help to someone who does not need it, or fail to offer help to someone who does. The significance of these errors depends on the proposed intervention. A polite optional offer of assistance has different consequences from a decision that denies someone access to a service. An aggregate accuracy figure cannot establish the ethical acceptability of either design without an account of the errors and their effects.",
          "A defensible evaluation would compare the proposed tool with realistic alternatives, including a change in staffing or a simpler voluntary assistance procedure. It would also ask whether affected patrons can decline unwanted assistance or correct mistaken records. The point is not to assume that automation is good or bad. It is to reconstruct the causal and normative arguments for using it and identify which claims still require evidence. A carefully designed trial may provide information, but a trial is itself an intervention whose risks and safeguards require justification."
        ]
      ],
      [
        "A second case: evidence, responsibility and public judgment",
        [
          "Imagine an educational institution announces that a new assessment system detects unauthorized assistance with 95 percent accuracy. A report cites this figure as grounds for automatically penalizing students identified by the system. There are several separate inferences here. The first concerns what the reported accuracy measures. Was the system tested on representative submissions? Does the figure refer to overall classification accuracy, sensitivity, or the probability that a flagged submission actually involved unauthorized assistance?",
          "The second inference concerns the individual case. Even if the system performs well on a relevant population, it can misclassify particular submissions. The base rate of unauthorized assistance, the false-positive rate and independent evidence about the particular work all matter. A prediction should not be transformed into a finding of misconduct simply because the prediction is expressed numerically. This is a practical application of the distinction between conditional probabilities developed in Chapter 8.",
          "The third inference is normative. What standard should be required before imposing a serious penalty? The relevant considerations may include fairness, consistency, opportunities to respond and the cost of erroneous accusations. A lower threshold might be appropriate for initiating a confidential review than for reaching a final adverse determination. This difference need not express contradictory beliefs about the probability of misconduct. It reflects the different consequences and purposes of the two decisions.",
          "A critic of automatic penalties need not deny the potential usefulness of the assessment tool. Equally, a defender of using the tool need not endorse every possible use of its outputs. The strongest discussion identifies the precise decision, the evidence bearing on it and the standards appropriate to the stakes. The example is hypothetical, not a judgment about a particular institution or system."
        ]
      ],
      [
        "The examined judgment",
        [
          "The pattern of reasoning we have developed through this volume is not a formula that can guarantee a correct answer. It is a collection of connected intellectual practices. We distinguish a belief from its grounds, reconstruct reasons into arguments, identify the strength of the inference, evaluate the sources and ask whether the conclusion survives relevant objections.",
          "Sometimes we must act before we can settle the factual questions. The decision to take a precaution does not establish that the feared outcome is probable. The decision to proceed does not establish that no risk exists. Rational action can be proportionate to the evidence and the stakes without requiring a final resolution of every uncertainty.",
          "Rawls' discussion of reflective equilibrium supplies a further philosophical connection. We may revise general principles in light of considered judgments, and revise judgments in light of better principles and relevant background theories. The relationship between the general and the particular is part of the inquiry rather than a mechanical application of rules.",
          "Rawls's reflective equilibrium describes a movement among considered judgments, principles and, in a wider conception, relevant background theories. Consider our judgments that institutions should treat comparable cases similarly and that serious penalties require adequate evidence. A proposed general principle may initially seem attractive but yield an unacceptable result in a difficult case. We might revise the principle, reconsider the case judgment, or discover that an overlooked factual distinction reconciles them. Neither the particular judgment nor the general principle is automatically immune from revision.",
          "Reflective equilibrium is not merely the pursuit of consistency. An internally coherent set of commitments can still rest on false assumptions or unfairly narrow experience. Wide reflective equilibrium encourages attention to competing accounts and relevant background knowledge. Its aspiration is a more defensible relationship among judgments and principles, not a guarantee that every inquiry converges on a unique conclusion.",
          "Practical wisdom adds another dimension. Aristotle's Nicomachean Ethics treats phronesis as concerned with reasoning well about action in particular circumstances. A rule can orient judgment without anticipating every relevant feature of a situation. This does not make judgment arbitrary. It makes the ability to recognize ethically salient circumstances part of rational action. At times the responsible choice is to proceed provisionally, at other times to seek more information, and at still others to reject an option because its risks cannot be adequately justified.",
          "The enduring lesson of the examined life is not that every ordinary decision demands a philosophical treatise. It is that familiar beliefs and practices should remain open to examination when important questions arise. The critical thinker understands the difference between a reason and a rationalization, an argument and an assertion, a prediction and a causal explanation, and confidence and certainty. Those distinctions are valuable because they enable us to live with convictions that can survive criticism without becoming immune to it.",
          "The value of critical thinking is ultimately not confined to recognizing defective arguments. It is the ability to develop judgments for which we can offer reasons, understand the limits of those reasons and recognize what would warrant changing our minds. This returns us to the Socratic concern for the examined life. Philosophy begins in the discovery that familiar things deserve examination. Critical thinking is one way of sustaining that examination in the world we inhabit."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "John Rawls, A Theory of Justice, revised edition (1999), §§4 and 9; Norman Daniels, Wide Reflective Equilibrium and Theory Acceptance in Ethics (1979).",
      "url": "https://doi.org/10.2307/2025881"
    },
    "readingAnalysis": "Consider the interaction of considered judgments, principles and background theories. Distinguish achieving coherence from establishing that every coherent judgment is true or justified.",
    "references": [
      [
        "Reflective Equilibrium (secondary; SEP)",
        "https://plato.stanford.edu/entries/reflective-equilibrium/"
      ]
    ],
    "navigation": [
      [
        "Continue to formal logic",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-logic-01"
      ],
      [
        "Related reading: Reflective equilibrium and theory choice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-method-03"
      ],
      [
        "Related reading: AI governance, measurement and accountable delegation",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02"
      ],
      [
        "Related reading: Consequences, duties and virtue in practical judgment",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-normative-02"
      ]
    ],
    "summary": [
      "Practical decisions combine descriptive, causal, epistemological and normative questions; separate ends from means.",
      "Evaluate measurements, individual evidence, error consequences and the threshold appropriate to each decision.",
      "Reflective equilibrium and practical wisdom connect general principles with particular judgments. Rational action can be provisional and revisable without being arbitrary."
    ],
    "checks": [
      {
        "id": "critical-12-v3-q1",
        "section": 0,
        "concept": "Kinds of question",
        "question": "Which question is primarily normative in evaluating a public-service policy?",
        "options": [
          "How many residents currently use the service?",
          "Which distribution of benefits and burdens is just?",
          "What was the measured effect last year?",
          "Which data were omitted from the report?"
        ],
        "answer": 1,
        "feedback": [
          "This requests a descriptive count.",
          "This asks for a normative standard.",
          "This asks for an empirical result.",
          "This concerns evidence and method."
        ],
        "hint": "Identify the question about what ought to matter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v3-q2",
        "section": 1,
        "concept": "Prediction and intervention",
        "question": "A tool predicts which patrons currently receive help. What further evidence is needed to show the tool improves access?",
        "options": [
          "More predictions about patrons already receiving help.",
          "A demonstration of the model's technical efficiency.",
          "Evidence about deployment effects compared with alternatives.",
          "A consistent numerical scale for all model outputs."
        ],
        "answer": 2,
        "feedback": [
          "Predictions do not establish the intervention's effect.",
          "Efficiency is not evidence of improved access.",
          "The comparison addresses the causal claim.",
          "Numerical consistency is not evidence of beneficial effects."
        ],
        "hint": "Separate predicting a pattern from changing the pattern.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v3-q3",
        "section": 1,
        "concept": "Ethical judgment",
        "question": "An intervention increases total benefit but concentrates avoidable burdens on one group. What remains open?",
        "options": [
          "Whether total benefit can be measured numerically.",
          "Whether the intervention provides any benefit.",
          "Whether the burdens were part of the observed outcome.",
          "Whether the distribution of benefits and burdens is morally acceptable."
        ],
        "answer": 3,
        "feedback": [
          "The question concerns moral evaluation, not only measurement.",
          "Increased benefit is stipulated.",
          "The example stipulates their concentration.",
          "This requires a further normative assessment."
        ],
        "hint": "Distinguish aggregate benefit from its distribution.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v3-q4",
        "section": 3,
        "concept": "Action under uncertainty",
        "question": "A limited reversible trial is chosen because evidence is promising but incomplete. What does the choice establish?",
        "options": [
          "A decision can be justified without certainty of the outcome.",
          "The anticipated benefits are guaranteed to occur.",
          "Reversibility establishes that potential harms are insignificant.",
          "Further evaluation is unnecessary once a trial is chosen."
        ],
        "answer": 0,
        "feedback": [
          "The decision may reflect evidence, stakes and safeguards without guaranteeing success.",
          "Promising evidence leaves room for error.",
          "Some harms may persist despite reversing the policy.",
          "The trial is intended to enable further evaluation."
        ],
        "hint": "Separate the justification of an action from knowledge of its outcome.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-12-v4-q5",
        "section": 0,
        "concept": "Ends and means",
        "question": "A critic rejects one transport proposal but endorses improved access. What distinction matters?",
        "options": [
          "An observed outcome versus a forecast of future demand.",
          "The intended goal versus the particular way of achieving it.",
          "The relevant empirical measure versus its population average.",
          "A descriptive proposition versus a logical counterexample."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Rejecting one means does not establish opposition to its goal.",
          "Rejecting one means does not establish opposition to its goal.",
          "Not quite. Rejecting one means does not establish opposition to its goal.",
          "Not quite. Rejecting one means does not establish opposition to its goal."
        ],
        "hint": "Focus on ends and means and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q6",
        "section": 0,
        "concept": "Decision rules",
        "question": "Two officials accept identical usage forecasts but favor different policies. What could explain this?",
        "options": [
          "Different empirical forecasts of future ridership and demand.",
          "Different numerical estimates of the service's projected usage.",
          "Different interpretations of which forecast was actually provided.",
          "Different normative judgments about how to weigh the consequences."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. A forecast does not determine how consequences ought to be weighed.",
          "Not quite. A forecast does not determine how consequences ought to be weighed.",
          "Not quite. A forecast does not determine how consequences ought to be weighed.",
          "A forecast does not determine how consequences ought to be weighed."
        ],
        "hint": "Focus on decision rules and the precise claim being evaluated.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q7",
        "section": 1,
        "concept": "Measurement",
        "question": "A model predicts recorded requests for help. Why may this differ from predicting unmet need?",
        "options": [
          "Unmet needs may exist without ever being recorded as requests.",
          "Recorded requests cannot be represented in a measurable variable.",
          "The prediction establishes which patrons definitely need assistance.",
          "The model's target is identical to every relevant form of need."
        ],
        "answer": 0,
        "feedback": [
          "The recorded measure may omit important cases of the underlying concept.",
          "Not quite. The recorded measure may omit important cases of the underlying concept.",
          "Not quite. The recorded measure may omit important cases of the underlying concept.",
          "Not quite. The recorded measure may omit important cases of the underlying concept."
        ],
        "hint": "Focus on measurement and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q8",
        "section": 1,
        "concept": "Error costs",
        "question": "Two systems have equal accuracy, but one wrongly denies service more often. What follows?",
        "options": [
          "Equal accuracy entails equal rates of each type of classification error.",
          "The system that denies service must have lower aggregate accuracy.",
          "The distribution and consequences of errors may differ substantially.",
          "The shared accuracy figure establishes equivalent ethical acceptability."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. Aggregate performance can conceal differently distributed harms.",
          "Not quite. Aggregate performance can conceal differently distributed harms.",
          "Aggregate performance can conceal differently distributed harms.",
          "Not quite. Aggregate performance can conceal differently distributed harms."
        ],
        "hint": "Focus on error costs and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q9",
        "section": 2,
        "concept": "Classification",
        "question": "A detector flags an assignment. What would strengthen an individual misconduct finding?",
        "options": [
          "Repeated flags generated from the same assessment process.",
          "A published overall accuracy figure for the detection system.",
          "Independent evidence that bears on the specific submission.",
          "General evidence that unauthorized assistance occurs in institutions."
        ],
        "answer": 2,
        "feedback": [
          "Not quite. An individual inference requires appropriate evidence beyond a bare prediction.",
          "Not quite. An individual inference requires appropriate evidence beyond a bare prediction.",
          "An individual inference requires appropriate evidence beyond a bare prediction.",
          "Not quite. An individual inference requires appropriate evidence beyond a bare prediction."
        ],
        "hint": "Focus on classification and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q10",
        "section": 2,
        "concept": "Decision thresholds",
        "question": "Why might evidence justify a review but not a serious penalty?",
        "options": [
          "The different purposes and consequences warrant different thresholds.",
          "The estimated probability necessarily changes when the decision changes.",
          "Initiating a review establishes the suspected behavior occurred.",
          "A serious penalty is justified whenever the evidence is uncertain."
        ],
        "answer": 0,
        "feedback": [
          "Different actions can appropriately require different levels of assurance.",
          "Not quite. Different actions can appropriately require different levels of assurance.",
          "Not quite. Different actions can appropriately require different levels of assurance.",
          "Not quite. Different actions can appropriately require different levels of assurance."
        ],
        "hint": "Focus on decision thresholds and the precise claim being evaluated.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v4-q11",
        "section": 3,
        "concept": "Reflective equilibrium",
        "question": "A general principle conflicts with a considered judgment about a case. What response fits reflective equilibrium?",
        "options": [
          "Preserve the general principle regardless of the troubling example.",
          "Treat the particular judgment as exempt from any further scrutiny.",
          "Abandon general principles in favor of all spontaneous judgments.",
          "Reconsider either the principle or the judgment in light of reasons."
        ],
        "answer": 3,
        "feedback": [
          "Not quite. Reflection moves between principles, judgments and relevant background considerations.",
          "Not quite. Reflection moves between principles, judgments and relevant background considerations.",
          "Not quite. Reflection moves between principles, judgments and relevant background considerations.",
          "Reflection moves between principles, judgments and relevant background considerations."
        ],
        "hint": "Focus on reflective equilibrium and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-12-v4-q12",
        "section": 3,
        "concept": "Practical wisdom",
        "question": "An otherwise useful rule produces a troubling result in an unusual case. What should a responsible reasoner do?",
        "options": [
          "Abandon the rule because the case differs from familiar examples.",
          "Examine the circumstances and the reasons that justify the rule.",
          "Apply the rule without considering its purpose or consequences.",
          "Assume that any exception is better than consistent treatment."
        ],
        "answer": 1,
        "feedback": [
          "Not quite. Practical judgment considers the purpose of rules and salient particulars.",
          "Practical judgment considers the purpose of rules and salient particulars.",
          "Not quite. Practical judgment considers the purpose of rules and salient particulars.",
          "Not quite. Practical judgment considers the purpose of rules and salient particulars."
        ],
        "hint": "Focus on practical wisdom and the precise claim being evaluated.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [
      {
        "id": "critical-12-q1",
        "section": 0,
        "concept": "Kinds of question",
        "question": "Which question is primarily normative in evaluating a public-service policy?",
        "options": [
          "How many people currently use it?",
          "Which distribution of benefits and burdens is just?",
          "What was the measured effect last year?",
          "Which data were omitted from the report?"
        ],
        "answer": 1,
        "feedback": [
          "This asks for a descriptive count.",
          "The question concerns the standards of justice.",
          "This asks for a historical empirical result.",
          "This asks about evidence and method."
        ],
        "hint": "Identify the question about what ought to matter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-q2",
        "section": 1,
        "concept": "Prediction and intervention",
        "question": "A tool predicts which patrons currently receive help. What further evidence is needed to show the tool improves access?",
        "options": [
          "A longer list of predicted probabilities.",
          "Proof that the model has an elegant design.",
          "Evidence about the effects of deploying it compared with relevant alternatives.",
          "Confirmation that its output is numerical."
        ],
        "answer": 2,
        "feedback": [
          "Additional predictions do not establish an intervention's effect.",
          "Design elegance is not evidence of improved access.",
          "A relevant comparison can address the causal claim.",
          "Numerical output is not evidence of beneficial consequences."
        ],
        "hint": "Separate predicting a pattern from changing the pattern.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-q3",
        "section": 1,
        "concept": "Ethical judgment",
        "question": "An intervention increases total benefit but concentrates avoidable burdens on one group. What remains open?",
        "options": [
          "Whether arithmetic can represent the benefit.",
          "Whether any person could have a reason to value benefits.",
          "Whether the descriptive finding exists by definition.",
          "Whether the distribution is morally acceptable under the relevant principles."
        ],
        "answer": 3,
        "feedback": [
          "The issue is not merely the ability to calculate a total.",
          "Benefits can matter even when distribution is disputed.",
          "The distribution is stipulated in the case.",
          "A normative judgment requires considering fairness as well as total benefit."
        ],
        "hint": "Distinguish aggregate benefit from its distribution.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-q4",
        "section": 2,
        "concept": "Action under uncertainty",
        "question": "A limited reversible trial is chosen because evidence is promising but incomplete. What does the choice establish?",
        "options": [
          "A decision may be justified without certainty of the outcome.",
          "The anticipated benefits are guaranteed.",
          "Every possible harm is insignificant.",
          "Further evaluation is unnecessary."
        ],
        "answer": 0,
        "feedback": [
          "The decision can reflect evidence, stakes and safeguards without guaranteeing success.",
          "Promising evidence leaves room for error.",
          "The case requires evaluating harms rather than dismissing them.",
          "The trial is intended to enable further evaluation."
        ],
        "hint": "Separate the justification of an action from knowledge of its outcome.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-12-v2-q1",
        "section": 0,
        "concept": "Kinds of question",
        "question": "Which question is primarily normative in evaluating a public-service policy?",
        "options": [
          "How many residents have accessed the service during the current year?",
          "Which distribution of benefits and burdens is just?",
          "What was the observed effect of the policy in the preceding year?",
          "Which data did the authors omit from their published report?"
        ],
        "answer": 1,
        "feedback": [
          "This asks for a descriptive count.",
          "The question concerns the standards of justice.",
          "This asks for a historical empirical result.",
          "This asks about evidence and method."
        ],
        "hint": "Identify the question about what ought to matter.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v2-q2",
        "section": 1,
        "concept": "Prediction and intervention",
        "question": "A tool predicts which patrons currently receive help. What further evidence is needed to show the tool improves access?",
        "options": [
          "A larger collection of predictions about which patrons currently receive assistance.",
          "Evidence that the model has a sophisticated and computationally efficient design.",
          "Evidence of deployment effects against alternatives.",
          "Confirmation that the model expresses its predictions using consistent numerical scores."
        ],
        "answer": 2,
        "feedback": [
          "Additional predictions do not establish an intervention's effect.",
          "Design elegance is not evidence of improved access.",
          "A relevant comparison can address the causal claim.",
          "Numerical output is not evidence of beneficial consequences."
        ],
        "hint": "Separate predicting a pattern from changing the pattern.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v2-q3",
        "section": 1,
        "concept": "Ethical judgment",
        "question": "An intervention increases total benefit but concentrates avoidable burdens on one group. What remains open?",
        "options": [
          "Whether the magnitude of the total benefit can be represented numerically.",
          "Whether the benefits would give anyone a reason to consider the policy desirable.",
          "Whether the reported distribution is part of the description of the outcome.",
          "Whether the distribution is morally acceptable."
        ],
        "answer": 3,
        "feedback": [
          "The issue is not merely the ability to calculate a total.",
          "Benefits can matter even when distribution is disputed.",
          "The distribution is stipulated in the case.",
          "A normative judgment requires considering fairness as well as total benefit."
        ],
        "hint": "Distinguish aggregate benefit from its distribution.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-12-v2-q4",
        "section": 2,
        "concept": "Action under uncertainty",
        "question": "A limited reversible trial is chosen because evidence is promising but incomplete. What does the choice establish?",
        "options": [
          "A decision can be justified without certainty.",
          "The favorable outcomes predicted before the trial are guaranteed to occur.",
          "The reversibility of the trial makes every possible harm insignificant.",
          "Choosing the trial settles the question and removes the need for further evaluation."
        ],
        "answer": 0,
        "feedback": [
          "The decision can reflect evidence, stakes and safeguards without guaranteeing success.",
          "Promising evidence leaves room for error.",
          "The case requires evaluating harms rather than dismissing them.",
          "The trial is intended to enable further evaluation."
        ],
        "hint": "Separate the justification of an action from knowledge of its outcome.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      }
    ],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-13",
    "title": "Translating Ordinary Language into Formal Logic",
    "objectives": [
      "Construct a symbolization key and translate compound statements",
      "Distinguish scope, inclusive and exclusive disjunction, and material implication",
      "Use truth conditions to test competing translations"
    ],
    "sections": [
      [
        "Why translate an argument?",
        [
          "Suppose a university claims that an assessment is fair only if it is accessible. Another person claims that an accessible assessment is fair. These sentences use nearly the same vocabulary, yet they make different commitments. The first leaves room for an accessible but unfair assessment; the second does not. Logical translation makes this difference visible before we decide whether either claim is true.",
          "Propositional logic treats a complete claim as an atomic sentence for a particular analysis. A symbolization key assigns a letter to each claim: F = the assessment is fair; A = the assessment is accessible. We can then represent the first claim as F → A and the second as A → F. Letters must retain the same meaning throughout the argument. They do not stand for individual words or objects.",
          "Formalization is an interpretation, not a mechanical substitution exercise. Ask what the speaker has asserted, what would make it false, and whether the symbols preserve that commitment. If an interpretation depends on context, state the assumption rather than hiding it in the notation."
        ]
      ],
      [
        "Negation, conjunction and disjunction",
        [
          "Negation, ¬P, says that P is false. Conjunction, P ∧ Q, says that both P and Q are true. Inclusive disjunction, P ∨ Q, says that at least one is true, allowing both. Exclusive disjunction adds a restriction against both: (P ∨ Q) ∧ ¬(P ∧ Q). Ordinary 'or' is sometimes inclusive and sometimes exclusive; context determines which interpretation is defensible.",
          "Let R mean that a proposal is reliable and T mean that it is transparent. 'The proposal is neither reliable nor transparent' becomes ¬R ∧ ¬T, equivalently ¬(R ∨ T). 'The proposal is not both reliable and transparent' becomes ¬(R ∧ T), equivalently ¬R ∨ ¬T. A reliable but opaque proposal satisfies the second statement but not the first. The difference matters when a philosopher denies a conjunction rather than denying every component.",
          "Parentheses determine scope. P ∧ (Q ∨ R) requires P in every permitted case. (P ∧ Q) ∨ R permits R alone. Imagine P is false, Q is true and R is true: the first formula is false and the second true. A single such assignment demonstrates that the formulas are not equivalent."
        ]
      ],
      [
        "Conditional statements and their truth conditions",
        [
          "A material conditional P → Q is false exactly when P is true and Q is false. P is the antecedent and Q the consequent. If P is false, the material conditional is true regardless of Q; if both are true it is also true. This is a deliberately limited model of ordinary conditional statements. It does not by itself express causation, relevance, explanation or a counterfactual dependence.",
          "Consider 'If the experiment is reproducible and the measurement is calibrated, then the finding is credible.' Let R, C and F represent those three claims. The translation is (R ∧ C) → F. Neither R → F nor C → F follows from this conditional alone. The requirement concerns their combination.",
          "A biconditional P ↔ Q asserts both P → Q and Q → P. It is true when the two claims have the same truth value. 'A person is eligible if and only if the person satisfies the stated criteria' may be represented as E ↔ C, assuming the criteria are taken together and the rule is intended to be exhaustive."
        ]
      ],
      [
        "A worked philosophical reconstruction",
        [
          "Consider this hypothetical argument: If a belief amounts to knowledge, then it is true. The belief is not true. Therefore it does not amount to knowledge. With K for knowledge and T for truth, the argument is K → T; ¬T; therefore ¬K. A countermodel would have to make K true while T is false, contradicting the conditional premise. The pattern is valid.",
          "Now reverse the first premise: if a belief is true, then it is knowledge. This is T → K. It does not follow from the first claim, and it faces familiar philosophical objections: a lucky guess can be true without being knowledge. Logical analysis does not settle epistemology, but it isolates which thesis needs defending.",
          "Try translating an unfamiliar sentence by writing a key, locating the main connective, grouping embedded claims, and testing at least one case that should make the sentence false. Reverse the process: read the formula back into English. If the result says something stronger or weaker than the original, revise it. For ambiguous natural language, preserve multiple plausible translations until context resolves the issue."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
      "url": "https://forallx.openlogicproject.org/html/"
    },
    "readingAnalysis": "Read the introductory treatment of truth-functional connectives in the open textbook. Compare its formal definitions with the limitations of translating ordinary-language conditionals.",
    "references": [
      [
        "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
        "https://forallx.openlogicproject.org/html/"
      ]
    ],
    "navigation": [
      [
        "Next: Necessary and Sufficient Conditions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-14"
      ],
      [
        "Review: Deductive and Inductive Reasoning",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-04"
      ],
      [
        "Optional parallel study: Law School Mastery, Logical Translation",
        "https://noumena000.github.io/Law-School-Mastery/#ch5"
      ]
    ],
    "summary": [
      "A symbolization key fixes the meanings of atomic sentences.",
      "Negation and grouping affect truth conditions; inclusive and exclusive disjunction are distinct.",
      "Material implication is false exactly in the true-antecedent, false-consequent case. A good translation preserves the intended commitments."
    ],
    "checks": [
      {
        "id": "critical-13-v1-q1",
        "section": 0,
        "concept": "Symbolization key",
        "question": "What should a propositional letter represent in a translation?",
        "answer": 1,
        "options": [
          "A word occurring in the sentence.",
          "A fixed truth-evaluable claim.",
          "A term naming an individual.",
          "A connective governing two claims."
        ],
        "feedback": [
          "A word need not express a proposition.",
          "Correct: the letter abbreviates a complete claim.",
          "An individual is not a proposition.",
          "Connectives combine or modify propositions."
        ],
        "hint": "Ask what can be true or false.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q2",
        "section": 1,
        "concept": "Negation",
        "question": "Which formula means neither P nor Q?",
        "answer": 2,
        "options": [
          "¬(P ∧ Q)",
          "¬P ∨ Q",
          "¬P ∧ ¬Q",
          "¬P ∨ ¬Q"
        ],
        "feedback": [
          "This permits one to be true.",
          "This does not deny Q.",
          "Correct: both claims are denied.",
          "This denies at least one, not necessarily both."
        ],
        "hint": "Both claims must be false.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q3",
        "section": 1,
        "concept": "Disjunction",
        "question": "Which formula expresses exactly one of P and Q?",
        "answer": 0,
        "options": [
          "(P ∨ Q) ∧ ¬(P ∧ Q)",
          "(P ∧ Q) ∨ ¬(P ∧ Q)",
          "(P ∨ Q) ∧ (P ∧ Q)",
          "(P ∨ Q) ∨ ¬(P ∧ Q)"
        ],
        "feedback": [
          "Correct: at least one and not both.",
          "This is a tautology.",
          "This requires both.",
          "This is a tautology."
        ],
        "hint": "Combine at least one with not both.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q4",
        "section": 1,
        "concept": "Scope",
        "question": "When P is false and Q and R are true, which formula is true?",
        "answer": 3,
        "options": [
          "P ∧ (Q ∨ R)",
          "P ∧ Q ∧ R",
          "¬(Q ∨ R)",
          "(P ∧ Q) ∨ R"
        ],
        "feedback": [
          "P is required.",
          "P is false.",
          "Q and R are true.",
          "Correct: R suffices for the disjunction."
        ],
        "hint": "Evaluate the innermost grouping first.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q5",
        "section": 2,
        "concept": "Joint antecedent",
        "question": "If consent is informed and voluntary, it meets two specified requirements. Which is the translation (I, V, M)?",
        "answer": 2,
        "options": [
          "I → (V ∧ M)",
          "(I ∨ V) → M",
          "(I ∧ V) → M",
          "M → (I ∧ V)"
        ],
        "feedback": [
          "This says I alone entails V and M.",
          "This permits either condition alone.",
          "Correct: the conjunction is the antecedent.",
          "This reverses the conditional."
        ],
        "hint": "Identify what the if-clause contains.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q6",
        "section": 2,
        "concept": "Material conditional",
        "question": "When is P → Q false?",
        "answer": 0,
        "options": [
          "P true, Q false.",
          "P false, Q true.",
          "P true, Q true.",
          "P false, Q false."
        ],
        "feedback": [
          "Correct: the promised consequent fails.",
          "A false antecedent does not falsify it.",
          "Both being true satisfies it.",
          "A false antecedent does not falsify it."
        ],
        "hint": "Look for the case the rule excludes.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-13-v1-q7",
        "section": 3,
        "concept": "Biconditional",
        "question": "Which is equivalent to P ↔ Q?",
        "answer": 3,
        "options": [
          "(P → Q) ∨ (Q → P)",
          "(P → Q) ∧ ¬(Q → P)",
          "¬(P → Q) ∧ (Q → P)",
          "(P → Q) ∧ (Q → P)"
        ],
        "feedback": [
          "One direction does not require the other.",
          "This denies one direction.",
          "This denies one direction.",
          "Correct: both directions hold."
        ],
        "hint": "The expression says if and only if.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-13-v1-q8",
        "section": 3,
        "concept": "Limits of formalization",
        "question": "A translation of 'if' as → preserves a stated truth condition. What remains to be examined?",
        "answer": 1,
        "options": [
          "Whether the arrow has an antecedent.",
          "Whether the context also asserts causation.",
          "Whether the formula contains symbols.",
          "Whether the conditional has a consequent."
        ],
        "feedback": [
          "That is part of the notation already.",
          "Correct: causal commitments are not captured automatically.",
          "Symbol use is not the substantive issue.",
          "That is already specified."
        ],
        "hint": "Distinguish truth conditions from explanation.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-14",
    "title": "Necessary and Sufficient Conditions",
    "objectives": [
      "Distinguish necessary, sufficient and jointly sufficient conditions",
      "Translate only if, unless, requires, and if and only if",
      "Apply contraposition and distinguish converse and inverse errors",
      "Use conditions to evaluate philosophical definitions"
    ],
    "sections": [
      [
        "What must be true, and what guarantees it?",
        [
          "Suppose someone proposes that an action is morally right if it maximizes overall well-being. Someone else proposes that an action is morally right only if it maximizes overall well-being. These are different ethical theses. The first says that maximizing well-being guarantees rightness. The second says that rightness requires maximizing well-being. Neither thesis alone is a complete definition.",
          "For any conditional P → Q, P is a sufficient condition for Q, and Q is a necessary condition for P, relative to that conditional. Being a square is sufficient for being a rectangle; being a rectangle is necessary for being a square. A rectangle with unequal adjacent sides shows why the reverse does not follow. Necessity and sufficiency are relations between specified conditions, not intrinsic properties of an isolated claim.",
          "Use two questions when the language is difficult. Could P be true while Q is false? If the rule excludes that case, P → Q is a candidate translation. Could Q be true while P is false? If the rule permits that case, do not add the converse."
        ]
      ],
      [
        "Translating the language of requirements",
        [
          "'P if Q' means Q → P. 'P only if Q' means P → Q. 'P requires Q' means P → Q. 'Q is enough for P' means Q → P. 'P if and only if Q' means P ↔ Q. These translations apply to the intended ordinary readings of the phrases; ambiguous rules may require clarification.",
          "Consider the rule 'A paper is accepted only if it passes peer review.' Let A mean acceptance and R mean passing review. A → R. Passing review is necessary for acceptance, but the rule does not establish that it is sufficient. The journal might also require originality or compliance with formatting rules. If the rule instead says that passing review guarantees acceptance, its direction changes to R → A.",
          "'P unless Q' is commonly translated in classical propositional logic as ¬Q → P, equivalent to P ∨ Q. 'The seminar will proceed unless the building closes' becomes ¬C → S. It leaves open whether the seminar could proceed remotely even if the building closes. Only if the context rules that out should we add C → ¬S."
        ]
      ],
      [
        "Contraposition, inference and common errors",
        [
          "Classically, P → Q is equivalent to its contrapositive ¬Q → ¬P. If acceptance requires review, failure to pass review rules out acceptance under the stipulated rule. This is not the converse Q → P or the inverse ¬P → ¬Q. Both converse and inverse may be false when the original conditional is true.",
          "Modus ponens moves from P → Q and P to Q. Modus tollens moves from P → Q and ¬Q to ¬P. Affirming the consequent moves from P → Q and Q to P; denying the antecedent moves from P → Q and ¬P to ¬Q. The latter two are invalid in classical logic. Set P false and Q true: the original rule holds but the mistaken conclusion fails.",
          "Chains require matching directions. If every accepted paper is reviewed and every reviewed paper is recorded, then acceptance implies a record. If two independent conditions are each required for acceptance, A → R and A → O yield A → (R ∧ O). They do not yield (R ∧ O) → A. Conversely, if the conjunction is sufficient, it need not follow that either member alone suffices."
        ]
      ],
      [
        "Conditions as philosophical tests",
        [
          "A conceptual analysis often proposes necessary and sufficient conditions. Consider the proposal that knowledge is true belief. Necessity asks whether there can be knowledge without true belief. Sufficiency asks whether there can be true belief without knowledge. A lucky guess challenges the second direction without showing that knowledge can be false.",
          "To refute a proposed necessary condition for a concept, construct a case of the concept without the condition. To refute a proposed sufficient condition, construct a case meeting the condition but not the concept. This method helps philosophers diagnose counterexamples precisely instead of merely announcing disagreement.",
          "Conditions may be constitutive, causal, evidential or procedural. A passport may be evidence of citizenship without constituting citizenship; a rule may require a document to exercise a right without making the document a necessary condition for possessing the right. Always specify which relation is asserted. Logical validity cannot repair a mistaken interpretation of what the rule concerns."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
      "url": "https://forallx.openlogicproject.org/html/"
    },
    "readingAnalysis": "Review conditionals and valid inference patterns in the open logic textbook. Then compare a philosophical definition with the two conditionals it would require.",
    "references": [
      [
        "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
        "https://forallx.openlogicproject.org/html/"
      ]
    ],
    "navigation": [
      [
        "Next: Quantifiers, Assumptions and Argument Evaluation",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-15"
      ],
      [
        "Previous: Translating Ordinary Language",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-13"
      ],
      [
        "Optional parallel study: Law School Mastery, Necessary and Sufficient Conditions",
        "https://noumena000.github.io/Law-School-Mastery/#ch7"
      ]
    ],
    "summary": [
      "For P → Q, P is sufficient for Q and Q is necessary for P.",
      "Only if marks a requirement; if marks a sufficient antecedent. Unless does not ordinarily exclude both disjuncts.",
      "The contrapositive is equivalent in classical logic; the converse and inverse are not generally equivalent.",
      "Counterexamples to necessity and sufficiency test opposite directions of a proposed definition."
    ],
    "checks": [
      {
        "id": "critical-14-v1-q1",
        "section": 0,
        "concept": "Necessary condition",
        "question": "Certification requires training. What is training relative to certification?",
        "answer": 2,
        "options": [
          "Sufficient but not necessary.",
          "Both necessary and sufficient.",
          "Necessary; sufficiency is unstated.",
          "Neither necessary nor sufficient."
        ],
        "feedback": [
          "The rule specifies a requirement.",
          "The reverse direction is not given.",
          "Correct: certification implies training.",
          "A requirement is stated."
        ],
        "hint": "Start with certification.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q2",
        "section": 0,
        "concept": "Sufficiency",
        "question": "All squares are rectangles. Which inference is warranted?",
        "answer": 0,
        "options": [
          "Square implies rectangle.",
          "Rectangle implies square.",
          "Not square implies not rectangle.",
          "Square and rectangle are equivalent."
        ],
        "feedback": [
          "Correct: the class inclusion gives this direction.",
          "A nonsquare rectangle is possible.",
          "A nonsquare rectangle is possible.",
          "The reverse is unsupported."
        ],
        "hint": "Identify the broader class.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q3",
        "section": 1,
        "concept": "Only if",
        "question": "A policy is legitimate only if it respects rights. Which formula is correct (L, R)?",
        "answer": 3,
        "options": [
          "R → L",
          "¬R → L",
          "L ↔ R",
          "L → R"
        ],
        "feedback": [
          "This reverses the requirement.",
          "This says lack of respect guarantees legitimacy.",
          "This adds the reverse direction.",
          "Correct: legitimacy requires respect."
        ],
        "hint": "Only if introduces the consequent.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q4",
        "section": 1,
        "concept": "Unless",
        "question": "The event proceeds unless the hall closes. Which is warranted (P, C)?",
        "answer": 1,
        "options": [
          "C → ¬P",
          "¬C → P",
          "P → ¬C",
          "P ↔ ¬C"
        ],
        "feedback": [
          "Remote proceedings might be possible.",
          "Correct: no closure guarantees proceeding.",
          "This adds a requirement.",
          "This adds an unsupported direction."
        ],
        "hint": "Negate the unless-clause.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q5",
        "section": 2,
        "concept": "Contraposition",
        "question": "Which is equivalent to A → B?",
        "answer": 0,
        "options": [
          "¬B → ¬A",
          "B → A",
          "¬A → ¬B",
          "¬B → A"
        ],
        "feedback": [
          "Correct: reverse and negate both.",
          "This is the converse.",
          "This is the inverse.",
          "This is not equivalent."
        ],
        "hint": "Find the direction that excludes the same counterexample.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q6",
        "section": 2,
        "concept": "Joint requirements",
        "question": "E → T and E → S. What follows?",
        "answer": 2,
        "options": [
          "T → E",
          "S → E",
          "E → (T ∧ S)",
          "(T ∧ S) → E"
        ],
        "feedback": [
          "T is only established as necessary.",
          "S is only established as necessary.",
          "Correct: both conditions are required.",
          "Their joint sufficiency is unstated."
        ],
        "hint": "Combine the two consequences.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-14-v1-q7",
        "section": 3,
        "concept": "Counterexample to sufficiency",
        "question": "A theory claims that every true belief is knowledge. Which case challenges it?",
        "answer": 1,
        "options": [
          "Knowledge that is true.",
          "A true belief that is not knowledge.",
          "A false belief that is not knowledge.",
          "A belief whose truth is undetermined."
        ],
        "feedback": [
          "This is consistent with the theory.",
          "Correct: the condition holds but the concept fails.",
          "The antecedent is false.",
          "The relevant truth value is not established."
        ],
        "hint": "Find true belief without knowledge.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-14-v1-q8",
        "section": 3,
        "concept": "Counterexample to necessity",
        "question": "A definition claims that moral responsibility requires alternative possibilities. Which case would refute the requirement if established?",
        "answer": 3,
        "options": [
          "A responsible person with alternatives.",
          "An irresponsible person with alternatives.",
          "An irresponsible person without alternatives.",
          "A responsible person without alternatives."
        ],
        "feedback": [
          "This supports no counterexample.",
          "The claim does not say alternatives suffice.",
          "The claim permits this case.",
          "Correct: responsibility occurs without the stated requirement."
        ],
        "hint": "Find the concept without its alleged necessary condition.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  },
  {
    "id": "critical-15",
    "title": "Quantifiers, Assumptions and Argument Evaluation",
    "objectives": [
      "Translate universal, existential and negative quantified claims",
      "Distinguish a required assumption from a sufficient bridge premise",
      "Use countermodels, the negation test and evidence to evaluate arguments"
    ],
    "sections": [
      [
        "All, some, none and not all",
        [
          "Philosophical arguments frequently move between claims about individuals and claims about entire classes. 'All witnesses are reliable' differs from 'some witnesses are reliable', and 'not all witnesses are reliable' differs from 'no witnesses are reliable'. These distinctions determine which objections can succeed.",
          "Let W(x) mean x is a witness and R(x) mean x is reliable. In first-order logic, all witnesses are reliable becomes ∀x(W(x) → R(x)). Some witnesses are reliable becomes ∃x(W(x) ∧ R(x)). No witnesses are reliable becomes ∀x(W(x) → ¬R(x)). Not all witnesses are reliable becomes ∃x(W(x) ∧ ¬R(x)), which asserts a counterexample to the universal statement.",
          "Classical universal claims do not by themselves establish that members of the relevant class exist. 'All unicorns have horns' is true in a model containing no unicorns. Existential claims do require a witness. In ordinary conversation, 'some' may suggest 'not all'; that suggestion is not part of the formal existential quantifier. This difference between asserted content and implicature is important for careful argument evaluation."
        ]
      ],
      [
        "Testing generalizations and quantifier scope",
        [
          "Suppose every researcher has consulted some source. This does not entail that there is a source that every researcher has consulted. The first reading allows different sources for different researchers. The second requires a common source. In notation, ∀x∃y C(x,y) and ∃y∀x C(x,y) differ in quantifier order, assuming the variables range over researchers and sources respectively.",
          "Negating a universal claim changes it to an existential counterexample; negating an existential claim changes it to a universal denial. The negation of 'all policies are fair' is 'at least one policy is not fair', not 'no policy is fair'. A single established counterexample is sufficient to refute a universal generalization, whereas examples that fit a generalization do not deductively prove it.",
          "Consider the claim that everyone who holds a certain moral belief acts accordingly. Finding someone who acts accordingly without holding the belief does not refute this claim. Finding someone who holds the belief but does not act accordingly does. The counterexample must target the direction actually asserted."
        ]
      ],
      [
        "Necessary assumptions and sufficient bridges",
        [
          "Consider a student who argues that a textbook is trustworthy because an expert recommends it. The reasoning depends on more than the bare fact of recommendation. If the expert has no relevant competence and no other reliable basis for the recommendation, the appeal loses its intended evidential force. A necessary assumption is a commitment on which that particular support depends. Negating it tests the argument, not whether the conclusion happens to be true.",
          "A sufficient assumption is an additional premise that, together with the stated premises, makes the conclusion follow. Suppose every responsibly conducted study is transparent, and the conclusion is that this study is transparent. The bridge 'this study was responsibly conducted' is sufficient with the stated rule. The conclusion could still be true for other reasons if that bridge were false.",
          "Do not confuse an assumption necessary for an intended argument with a necessary condition for the conclusion itself. Nor should a useful premise be called sufficient merely because it increases the probability of the conclusion. For deductive sufficiency, seek a proof or try to construct a countermodel with the added premise true and the conclusion false."
        ]
      ],
      [
        "Strengthening, weakening and evaluating arguments",
        [
          "An author argues that a new teaching method improves reasoning because students receiving it perform better on a test. Evidence that the groups were comparable at the beginning and received the same test strengthens the inference by addressing alternative explanations. Evidence that one group started with substantially more experience weakens the inference by introducing a plausible rival explanation. Neither type of evidence automatically proves or disproves the conclusion.",
          "For deductive arguments, ask whether the premises entail the conclusion and whether the premises are acceptable. For inductive arguments, ask how strongly they support the conclusion relative to the background evidence. A useful objection targets the inferential gap rather than attacking an unrelated claim or the person presenting it.",
          "A practical sequence is to identify the conclusion, reconstruct the premises, translate crucial terms or conditionals, distinguish what is asserted from what is assumed, and test the connection. When the reasoning is deductive, try a countermodel. When it is evidential, compare competing explanations and ask what further observations would change your judgment. The point is not to win an argument but to determine what the available reasons warrant."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
      "url": "https://forallx.openlogicproject.org/html/"
    },
    "readingAnalysis": "Compare the open textbook's quantifier translations with the preceding philosophical examples. For every universal claim, identify what would count as a counterexample.",
    "references": [
      [
        "Magnus, Button, Trueman and Zach, forall x: Calgary (open logic textbook)",
        "https://forallx.openlogicproject.org/html/"
      ]
    ],
    "navigation": [
      [
        "Previous: Necessary and Sufficient Conditions",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-14"
      ],
      [
        "Review: The Anatomy of an Argument",
        "https://noumena000.github.io/Philosophy-Mastery/#critical-03"
      ],
      [
        "Optional parallel study: Law School Mastery, Quantifiers",
        "https://noumena000.github.io/Law-School-Mastery/#ch10"
      ],
      [
        "Optional parallel study: Necessary Assumptions",
        "https://noumena000.github.io/Law-School-Mastery/#ch22"
      ],
      [
        "Optional parallel study: Sufficient Assumptions",
        "https://noumena000.github.io/Law-School-Mastery/#ch23"
      ]
    ],
    "summary": [
      "All A are B uses a universal conditional; some A are B uses an existential conjunction.",
      "Not all is not the same as none; quantifier order can change a claim.",
      "The negation test concerns a line of support, while a sufficient bridge establishes a deductive conclusion with the other premises.",
      "Strengthening and weakening evidence changes support, not necessarily truth."
    ],
    "checks": [
      {
        "id": "critical-15-v1-q1",
        "section": 0,
        "concept": "Universal translation",
        "question": "All philosophers ask questions. Which formula is correct (P, Q)?",
        "answer": 1,
        "options": [
          "∃x(P(x) ∧ Q(x))",
          "∀x(P(x) → Q(x))",
          "∀x(Q(x) → P(x))",
          "∀x(P(x) ∧ Q(x))"
        ],
        "feedback": [
          "This says at least one.",
          "Correct: philosopher implies questioner.",
          "This reverses the inclusion.",
          "This says everything is both."
        ],
        "hint": "Restrict the universal claim to philosophers.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q2",
        "section": 0,
        "concept": "Existential translation",
        "question": "Some arguments are sound. Which formula is correct (A, S)?",
        "answer": 3,
        "options": [
          "∀x(A(x) → S(x))",
          "∃x(A(x) → S(x))",
          "∀x(A(x) ∧ S(x))",
          "∃x(A(x) ∧ S(x))"
        ],
        "feedback": [
          "This says all arguments are sound.",
          "A false antecedent could satisfy it.",
          "This says everything is both.",
          "Correct: there exists a sound argument."
        ],
        "hint": "The witness must satisfy both predicates.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q3",
        "section": 1,
        "concept": "Quantifier negation",
        "question": "What is the logical denial of 'all reports are accurate'?",
        "answer": 0,
        "options": [
          "At least one report is inaccurate.",
          "No reports are accurate.",
          "At least one report is accurate.",
          "All reports are inaccurate."
        ],
        "feedback": [
          "Correct: a single counterexample denies the universal.",
          "This is stronger than the denial.",
          "This may coexist with the original.",
          "This is stronger than the denial."
        ],
        "hint": "Negate all with at least one.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q4",
        "section": 1,
        "concept": "Quantifier scope",
        "question": "Every student read a book. Which claim is not guaranteed by this statement?",
        "answer": 2,
        "options": [
          "Each student read at least one book.",
          "No student read zero books.",
          "One book was read by every student.",
          "Any student who exists read a book."
        ],
        "feedback": [
          "This restates the claim.",
          "This follows from the claim.",
          "Correct: a common book is not guaranteed.",
          "This follows by applying the universal statement."
        ],
        "hint": "Distinguish individual choices from a shared object.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q5",
        "section": 2,
        "concept": "Sufficient assumption",
        "question": "All transparent studies are auditable. Which added premise suffices to derive the conclusion that this study is auditable?",
        "answer": 3,
        "options": [
          "Some auditable studies are transparent.",
          "The study uses a widely discussed method.",
          "All auditable studies are transparent.",
          "This study is transparent."
        ],
        "feedback": [
          "This need not concern this study.",
          "Public discussion does not imply transparency.",
          "This reverses the stated rule.",
          "Correct: the antecedent is established."
        ],
        "hint": "Establish the antecedent of the rule for this study.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q6",
        "section": 2,
        "concept": "Necessary assumption",
        "question": "An argument depends on a required assumption. What does its denial establish?",
        "answer": 1,
        "options": [
          "The conclusion is necessarily false.",
          "That line of support is undermined.",
          "All other premises are necessarily false.",
          "The conclusion is necessarily meaningless."
        ],
        "feedback": [
          "The conclusion might be true independently.",
          "Correct: the specific reasoning loses required support.",
          "Other premises can remain true.",
          "The meaning is unaffected."
        ],
        "hint": "Distinguish truth from justification.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "critical-15-v1-q7",
        "section": 3,
        "concept": "Weakening evidence",
        "question": "A test group scores higher after a course. Which finding most directly weakens the claim that the course caused the difference?",
        "answer": 2,
        "options": [
          "Both groups took the same assessment.",
          "Both groups studied for similar durations.",
          "The test group had higher baseline scores.",
          "The test group reported similar satisfaction."
        ],
        "feedback": [
          "This improves comparability.",
          "This reduces one alternative explanation.",
          "Correct: a preexisting difference provides a rival explanation.",
          "Satisfaction does not directly explain the score difference."
        ],
        "hint": "Look for an alternative account of the difference.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "critical-15-v1-q8",
        "section": 3,
        "concept": "Countermodel",
        "question": "To refute a deductive argument with an added bridge premise, what is required?",
        "answer": 0,
        "options": [
          "All premises true and conclusion false.",
          "All premises false and conclusion true.",
          "One premise false and conclusion false.",
          "All premises true and conclusion true."
        ],
        "feedback": [
          "Correct: include the added bridge among the premises.",
          "This does not violate validity.",
          "Validity only requires preservation of truth from all premises.",
          "This is compatible with validity."
        ],
        "hint": "Validity excludes one specific pattern.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Expanded textbook draft; independent review and learner testing pending."
  }
]);
window.PHILOSOPHY_PRE_CRITICAL = Object.fromEntries(window.PHILOSOPHY_NEW_CHAPTERS.filter(c => c.id.startsWith('critical-')).map(c => [c.id, { checks: c.retiredChecks }]));

// Applied AI ethics: dedicated Volume VI part.
window.PHILOSOPHY_NEW_CHAPTERS.push(...[
  {
    "id": "adv-aiethics-01",
    "title": "Ethical foundations of artificial intelligence",
    "objectives": [
      "Distinguish ethical evaluation from technical performance",
      "Apply consequentialist, deontological, virtue-ethical and contractualist reasoning to AI",
      "Reconstruct and assess normative arguments about deployment"
    ],
    "sections": [
      [
        "The ethical question",
        [
          "Imagine a university introducing an AI system that recommends which students should receive additional academic support. Its predictions are more accurate than the previous procedure, but students cannot discover why they have been classified as at risk. Administrators may celebrate improved performance; students may reasonably worry about how the classification affects their opportunities. Neither reaction alone settles the ethical question. We must ask which outcomes matter, what obligations the university has, and which arrangements affected people could reasonably accept.",
          "An AI system is a sociotechnical arrangement: its effects depend on the technology, the people who design and use it, the data it receives, and the institution that grants it authority. Ethical evaluation therefore concerns more than whether an output is accurate. An accurate prediction may be used for an unjust purpose, while a useful purpose may be pursued through a poorly validated system. Distinguish the objective, the means, the distribution of effects and the accountability structure."
        ]
      ],
      [
        "Competing moral theories",
        [
          "A consequentialist evaluates deployment by its expected effects on well-being, including benefits, errors, opportunity costs and harms to different people. In the university example, earlier support might improve retention. But a false classification might stigmatize a student or direct resources away from someone else. The comparison must include plausible alternatives, such as a less intrusive support program, rather than treating deployment and doing nothing as the only choices.",
          "A deontological approach asks what duties and rights constrain the pursuit of those benefits. Even substantial gains may not justify deceptive communication or treating individuals merely as instruments for institutional goals. A Kantian concern with respect for persons directs attention toward whether students can understand and respond to decisions affecting them. Rights and duties may conflict, so a defender must explain the scope and weight of the relevant obligations.",
          "Virtue ethics considers the character of human agents and institutions. An educator who delegates all difficult judgments to a model might weaken practical wisdom and habits of attentiveness. An educator who uses a tool to uncover overlooked possibilities, while examining its limitations, might instead exercise intellectual humility and care. The same technology can support different practices. Contractualism asks whether the rules governing those practices can be justified to each affected person; a benefit to many does not automatically answer a serious complaint from someone who bears a disproportionate burden."
        ]
      ],
      [
        "Worked philosophical argument",
        [
          "Consider this argument: the system increases the number of students receiving timely assistance; therefore the university ought to deploy it. The premise describes a benefit, but the conclusion is normative. A possible sufficient bridge is that any system increasing timely assistance ought to be deployed. That bridge is implausibly broad: a system could improve assistance while violating confidentiality or imposing avoidable disadvantages. A more defensible principle would explicitly consider harms, rights and alternative procedures. A critical reader should evaluate that principle rather than merely celebrating the factual premise.",
          "The dispute need not divide people who favor AI from people who oppose AI. Two proponents might agree about the benefits while disagreeing about whether disclosure is mandatory. Two critics might disagree about whether a particular risk is remediable. A well-reconstructed debate identifies precisely which empirical claim or moral principle is at issue."
        ]
      ],
      [
        "Judgment under uncertainty",
        [
          "Suppose a pilot study suggests modest improvement, but the consequences for a small group of students remain uncertain. A proportional response might restrict the pilot to voluntary assistance, evaluate errors for different groups, provide a human appeal and set a clear stopping rule. These safeguards are not justified simply because they sound responsible. Their rationale is to reduce uncertain harms while preserving an opportunity to learn whether the claimed benefits materialize.",
          "Ethical pluralism does not mean that every judgment is equally defensible. It means that a decision may require more than one kind of reason. Identify competing values, determine which empirical evidence would matter, and specify who can challenge a decision. A conclusion should remain revisable when its factual basis changes. The practical task is not to label AI good or bad but to justify particular uses under particular conditions."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
      "url": "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
    },
    "readingAnalysis": "Read the recommendation's values and principles. Identify two principles that could conflict in the university example, and compare how different moral theories would resolve that conflict.",
    "references": [
      [
        "Ethics of Artificial Intelligence and Robotics — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/ethics-ai/"
      ],
      [
        "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
        "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
      ],
      [
        "NIST, AI Risk Management Framework 1.0 (2023), Core",
        "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      ]
    ],
    "navigation": [
      [
        "Next chapter: Algorithmic bias, fairness and justice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-02"
      ],
      [
        "Related: Machine understanding",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01"
      ],
      [
        "Related: AI governance",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02"
      ]
    ],
    "summary": [
      "Technical performance does not by itself establish moral permissibility.",
      "Consequentialism, duties, virtues and justifiability illuminate different features of AI deployment.",
      "Normative conclusions need defended normative premises; uncertainty calls for proportionate safeguards."
    ],
    "checks": [
      {
        "id": "adv-aiethics-01-q1",
        "section": 0,
        "concept": "Ethical evaluation",
        "question": "An AI recommendation is accurate. What follows about its moral permissibility?",
        "options": [
          "Accuracy establishes permissibility.",
          "Its use still requires moral evaluation.",
          "Its use is necessarily impermissible.",
          "Accuracy is irrelevant to any ethical assessment."
        ],
        "answer": 1,
        "feedback": [
          "Accuracy does not settle rights or purposes.",
          "Performance is one consideration among others.",
          "Accuracy does not establish wrongdoing either.",
          "Accuracy can matter to welfare and reliability."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q2",
        "section": 1,
        "concept": "Consequentialism",
        "question": "Which consideration most directly concerns consequentialist evaluation?",
        "options": [
          "Whether a rule is written in advance.",
          "Whether a developer intended to follow a duty.",
          "Whether a decision is classified as automated.",
          "How alternative procedures affect overall well-being."
        ],
        "answer": 3,
        "feedback": [
          "Advance notice may matter through its effects, but is not itself the central criterion.",
          "Intentions may affect outcomes but are not the direct criterion.",
          "The automated label alone tells us little about consequences.",
          "Consequentialism evaluates outcomes, including alternative courses of action."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q3",
        "section": 1,
        "concept": "Duties",
        "question": "An efficient system obtains sensitive data through deception. Which objection focuses on a duty rather than aggregate benefits?",
        "options": [
          "Deception fails to respect informed choice.",
          "The tool takes longer to run.",
          "The system improves aggregate accuracy.",
          "The cost of storage has increased."
        ],
        "answer": 0,
        "feedback": [
          "This concerns respect for persons even if the consequences are favorable.",
          "This is a performance consideration.",
          "This describes a benefit.",
          "This concerns resource costs."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q4",
        "section": 1,
        "concept": "Virtue ethics",
        "question": "Which question best reflects virtue ethics in education?",
        "options": [
          "Does the algorithm have a higher accuracy score?",
          "Does the policy reduce the price of software?",
          "Does reliance on the tool cultivate attentive judgment?",
          "Does the institution own the training data?"
        ],
        "answer": 2,
        "feedback": [
          "This is a performance question.",
          "This concerns cost.",
          "Virtue ethics examines habits and practical wisdom.",
          "This concerns ownership and governance."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q5",
        "section": 2,
        "concept": "Sufficient assumption",
        "question": "A tool reduces waiting time; therefore it ought to be adopted. Which added premise would make the inference valid, although it requires defense?",
        "options": [
          "Some tools reduce waiting time.",
          "Every tool that reduces waiting time ought to be adopted.",
          "Every adopted tool reduces waiting time.",
          "Waiting time is one important measure."
        ],
        "answer": 1,
        "feedback": [
          "This adds no normative link.",
          "This bridges the stated benefit and the conclusion.",
          "This reverses the conditional.",
          "Importance alone does not establish an obligation."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q6",
        "section": 2,
        "concept": "Counterexample",
        "question": "Which case challenges the principle that every accurate classification system ought to be deployed?",
        "options": [
          "An inaccurate system is rejected.",
          "An accurate system is accepted.",
          "An inaccurate system is used for testing.",
          "An accurate system imposes unjustified privacy harms and ought not be used."
        ],
        "answer": 3,
        "feedback": [
          "The proposed sufficient condition is absent.",
          "This fits the principle.",
          "The condition is absent.",
          "Accuracy holds while the proposed normative consequence fails."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-01-q7",
        "section": 3,
        "concept": "Uncertainty",
        "question": "A pilot has uncertain benefits and potential severe errors. Which response best supports revisable ethical judgment?",
        "options": [
          "Set limits, monitor errors and establish stopping criteria.",
          "Treat initial accuracy as proof of safety.",
          "Ignore errors until the study ends.",
          "Reject every alternative without comparison."
        ],
        "answer": 0,
        "feedback": [
          "This supports learning while limiting foreseeable harms.",
          "Accuracy alone cannot prove safety.",
          "Monitoring is especially important during a pilot.",
          "Ethical comparison requires examining alternatives."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "adv-aiethics-01-q8",
        "section": 3,
        "concept": "Contractualism",
        "question": "Which question most directly tests justifiability to affected individuals?",
        "options": [
          "How many users are registered?",
          "Which model is fastest?",
          "Can the rule be defended to those who bear its burdens?",
          "Which vendor offers the lowest price?"
        ],
        "answer": 2,
        "feedback": [
          "Registration is not a justification.",
          "Speed is a technical feature.",
          "Contractualist reasoning attends to individual complaints.",
          "Price alone does not answer affected people's objections."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Initial expanded textbook draft; independent scholarly review and learner testing pending."
  },
  {
    "id": "adv-aiethics-02",
    "title": "Algorithmic bias, fairness and justice",
    "objectives": [
      "Distinguish measurement error, unequal outcomes and unjust discrimination",
      "Compare fairness criteria and their limitations",
      "Evaluate institutional remedies using theories of justice"
    ],
    "sections": [
      [
        "A prediction is not a moral verdict",
        [
          "A hiring system predicts whether applicants will remain with an employer for two years. The organization treats predicted retention as a measure of merit. But retention may reflect workplace conditions, caregiving responsibilities, or unequal opportunities rather than competence. A model can predict its chosen label well while the label itself measures the wrong thing. This is a problem of construct validity: does a measure adequately represent the concept it is used to assess?",
          "Historical records are not neutral simply because they are numerical. If previous hiring practices excluded capable people, training on those choices may reproduce their patterns. Removing a sensitive attribute does not necessarily remove information correlated with it. Postal codes or employment gaps can function as proxies. Whether using a proxy is justified depends on its purpose, reliability, available alternatives and consequences; correlation alone is neither a complete explanation nor a moral defense."
        ]
      ],
      [
        "Competing meanings of fairness",
        [
          "Suppose two groups each contain 100 qualified applicants. A screening model advances 80 from the first group and 60 from the second. Its true-positive rates are 80% and 60%. This is evidence of unequal performance with respect to the stated qualification label. It does not by itself reveal the cause, nor does it establish that the label is a fair measure of qualification. A responsible analysis examines sampling, measurement, relevant uncertainty and the actual opportunities denied by errors.",
          "Demographic parity compares selection rates across groups; equal opportunity in a common technical sense compares true-positive rates; calibration concerns whether predicted probabilities correspond to observed frequencies. These criteria address different concerns. Under certain conditions, especially with differing base rates and imperfect prediction, some statistical criteria cannot be achieved together. Which criterion is appropriate is not purely a mathematical question: it depends on what the institution owes people and which mistakes are most harmful.",
          "A false rejection may deny a qualified candidate a livelihood; a false acceptance may impose other costs. For medical screening, the corresponding errors can have quite different consequences. A single fairness score may conceal which people bear each kind of error. Always explain the relevant population, outcome, decision threshold and uncertainty rather than declaring a system fair on the basis of an aggregate statistic."
        ]
      ],
      [
        "Justice beyond equal metrics",
        [
          "Rawlsian reasoning asks how basic institutions distribute opportunities and whether arrangements can be defended from a fair standpoint. Applied to hiring, this directs attention beyond identical model thresholds to the background conditions that shape the candidates' chances. A procedural rule may be uniform while its practical effects entrench inequalities. Conversely, a group difference may have several explanations, and statistical disparity is a reason for inquiry rather than a verdict without further evidence.",
          "A rights-based approach emphasizes protections against unjust discrimination and opportunities to challenge inaccurate records. A capabilities-oriented analysis asks what real opportunities people have, not simply whether a nominal procedure treats everyone the same. These approaches can support overlapping safeguards while differing about the ultimate justification. A philosopher should distinguish the empirical evidence from the moral premise connecting a disparity with a claim of injustice."
        ]
      ],
      [
        "Worked institutional response",
        [
          "Suppose an employer learns that qualified applicants with employment gaps are rejected unusually often. Before altering thresholds, it investigates whether the label and features actually measure job-relevant ability. It compares error rates, reviews examples with domain experts and affected people, and tests a less restrictive screening procedure. An alternative may involve removing an irrelevant feature, revising the target, changing the decision process or declining to automate the task.",
          "The burden of justification should rise with the stakes of a decision. An institution that cannot give adequate reasons for a consequential exclusion has a strong reason to suspend or restrict that use while examining alternatives. Appeals and corrective procedures matter because no statistical audit can guarantee every individual decision is just. Fairness is an ongoing institutional responsibility, not a certificate issued once."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "Ethics of Artificial Intelligence and Robotics — Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/ethics-ai/"
    },
    "readingAnalysis": "Read the discussion of bias and discrimination. Identify the difference between unjust social conditions and an error in a predictive model. Apply the distinction to the hiring case.",
    "references": [
      [
        "Ethics of Artificial Intelligence and Robotics — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/ethics-ai/"
      ],
      [
        "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
        "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
      ],
      [
        "NIST, AI Risk Management Framework 1.0 (2023), Core",
        "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      ]
    ],
    "navigation": [
      [
        "Previous chapter: Ethical foundations of artificial intelligence",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-01"
      ],
      [
        "Next chapter: Autonomy, privacy and generative AI",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-03"
      ],
      [
        "Related: Machine understanding",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01"
      ],
      [
        "Related: AI governance",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02"
      ]
    ],
    "summary": [
      "Prediction accuracy depends on the chosen target and does not establish its moral relevance.",
      "Selection rates, true-positive rates and calibration measure different properties.",
      "Justice requires attention to opportunities, rights, error burdens and institutional remedies."
    ],
    "checks": [
      {
        "id": "adv-aiethics-02-q1",
        "section": 0,
        "concept": "Construct validity",
        "question": "A model predicts employee retention accurately, but retention is treated as competence. What is the central concern?",
        "options": [
          "The sample must be too large.",
          "The model must be uncalibrated.",
          "The measured target may not represent merit.",
          "Retention cannot be predicted statistically."
        ],
        "answer": 2,
        "feedback": [
          "Sample size does not establish target relevance.",
          "Calibration is a separate question.",
          "The target may be a poor measure of the intended concept.",
          "The scenario grants predictive accuracy."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q2",
        "section": 0,
        "concept": "Proxies",
        "question": "Removing group membership from training data guarantees fairness. Which fact most directly weakens this claim?",
        "options": [
          "The training file has a new name.",
          "Other features can encode correlated information.",
          "The model produces numeric scores.",
          "The system is stored on a server."
        ],
        "answer": 1,
        "feedback": [
          "A name does not affect the inference.",
          "Correlated proxies can preserve group-related patterns.",
          "Numeric outputs do not establish or refute fairness.",
          "Storage location is not the relevant issue."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q3",
        "section": 1,
        "concept": "True-positive rates",
        "question": "Of 100 qualified applicants in each group, 80 from A and 60 from B advance. What is established?",
        "options": [
          "A has a higher true-positive rate.",
          "Both groups have equal selection rates overall.",
          "B has a higher true-positive rate.",
          "All rejected applicants were unqualified."
        ],
        "answer": 0,
        "feedback": [
          "80% exceeds 60% among qualified applicants.",
          "Overall selection rates also require unqualified applicant counts.",
          "The observed rate is lower for B.",
          "The rejected qualified applicants are counterexamples."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q4",
        "section": 1,
        "concept": "Fairness criteria",
        "question": "Which metric compares the proportion selected in each group?",
        "options": [
          "Calibration.",
          "Overall accuracy.",
          "True-negative rate.",
          "Demographic parity."
        ],
        "answer": 3,
        "feedback": [
          "Calibration compares probabilities with observed frequencies.",
          "Accuracy combines correct classifications.",
          "True-negative rate concerns actual negatives.",
          "Demographic parity compares group selection rates."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q5",
        "section": 2,
        "concept": "Normative bridge",
        "question": "A model has unequal error rates; therefore the policy is unjust. What requires further defense?",
        "options": [
          "Whether the model generates outputs.",
          "Whether the system is a computer program.",
          "Whether this disparity constitutes an unjust burden.",
          "Whether some decisions have consequences."
        ],
        "answer": 2,
        "feedback": [
          "Outputs are already presupposed.",
          "The form of implementation is not the moral bridge.",
          "The empirical disparity needs a normative interpretation and context.",
          "This generic claim does not establish injustice."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q6",
        "section": 2,
        "concept": "Justice",
        "question": "Which question best reflects a concern with substantive opportunity?",
        "options": [
          "Is the source code printed in the same font?",
          "Do applicants have meaningful chances despite unequal background conditions?",
          "Is every application stored in the same format?",
          "Does every screen have the same colors?"
        ],
        "answer": 1,
        "feedback": [
          "Formatting is not an opportunity criterion.",
          "Formal uniformity need not ensure real opportunity.",
          "Storage format is not the central issue.",
          "Visual consistency does not settle justice."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-02-q7",
        "section": 3,
        "concept": "Evidence",
        "question": "Which evidence most strengthens the concern that employment gaps are an inappropriate hiring feature?",
        "options": [
          "Gaps predict rejection but not performance in comparable jobs.",
          "The software has a new interface.",
          "The model runs quickly on older hardware.",
          "Hiring managers prefer shorter reports."
        ],
        "answer": 0,
        "feedback": [
          "This indicates the feature may exclude people without measuring relevant ability.",
          "Interface design does not establish relevance.",
          "Speed is not evidence of job relevance.",
          "Report preferences do not address construct validity."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "adv-aiethics-02-q8",
        "section": 3,
        "concept": "Remedies",
        "question": "Why should a consequential hiring system provide appeals in addition to aggregate audits?",
        "options": [
          "Audits always prove individual decisions correct.",
          "Appeals eliminate the need for validation.",
          "Individual errors never appear in large datasets.",
          "Aggregate performance can conceal particular unjust decisions."
        ],
        "answer": 3,
        "feedback": [
          "Aggregate metrics do not guarantee each result.",
          "Both safeguards are useful.",
          "Individual errors can occur at any scale.",
          "Appeals offer a mechanism for individual correction."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Initial expanded textbook draft; independent scholarly review and learner testing pending."
  },
  {
    "id": "adv-aiethics-03",
    "title": "Autonomy, privacy and generative AI",
    "objectives": [
      "Analyze AI-mediated choice through autonomy and nonmanipulation",
      "Distinguish consent, privacy and contextual appropriateness",
      "Evaluate generative AI use in education and knowledge practices"
    ],
    "sections": [
      [
        "Assistance and influence",
        [
          "A digital assistant suggests which news stories to read, which products to buy and which commitments to prioritize. Its recommendations may help a person pursue goals they already endorse. But a system optimized for engagement or purchases may instead exploit vulnerabilities or steer decisions toward the provider's interests. The ethical question is not whether influence occurs: teachers, friends and institutions influence us constantly. It is whether the influence respects the person's capacity to understand, evaluate and revise their own choices.",
          "Autonomy does not require independence from every tool. A person can exercise agency through accessible communication technology or an assistant that makes complex information understandable. What matters is whether the tool supports reflective choice or substitutes another party's undisclosed objective for the user's own. Options to reject recommendations, correct errors and adjust objectives can matter more than an abstract claim that the system is personalized."
        ]
      ],
      [
        "Privacy and meaningful consent",
        [
          "A school asks students to submit personal reflections through an AI service. Students click an acceptance box, yet participation is required to pass the course. Formal agreement does not necessarily establish meaningful consent when refusal carries a serious penalty or when the use of information is opaque. Ask what students understand, what alternatives exist, and whether the institution has a separate justification for collecting the information.",
          "Privacy is not simply secrecy. Information disclosed in one relationship for one purpose may be inappropriate to reuse for another. A student's disclosure to a teacher for support does not automatically authorize training a commercial model or predicting unrelated characteristics. A context-sensitive approach considers the people involved, the purpose of the exchange and the conditions of transmission.",
          "Data minimization asks whether the purpose can be achieved with less information. If a tutor can explain a concept without receiving a student's identity or medical history, collecting those details introduces unnecessary risk. Minimization is not an absolute prohibition on useful data; it is a demand to justify collection, retention and reuse relative to the purpose."
        ]
      ],
      [
        "Generative AI and intellectual responsibility",
        [
          "A student asks an assistant to suggest objections to an essay, checks the objections against primary readings and revises the argument. Another submits an unverified generated essay as an account of their own reasoning. Both use similar technology, but the educational practices differ. If the assignment assesses the student's ability to reason, undisclosed substitution can defeat the purpose of the assessment; if it assesses critical evaluation of AI outputs, generation may be integral to the task. The appropriate boundary depends on learning objectives and communicated expectations.",
          "Fluent generated text is not proof of factual reliability. A citation that looks scholarly can refer to a nonexistent work, and two systems repeating a claim may depend on the same underlying source. Intellectual responsibility requires verification appropriate to the stakes. An educator should also distinguish suspicion from proof: an automated authorship score is evidence with limitations, not a self-justifying verdict. Students deserve a meaningful opportunity to respond to consequential allegations."
        ]
      ],
      [
        "A case of competing obligations",
        [
          "Imagine a college that proposes automated authorship screening for every essay. Its aims are to protect academic integrity and ensure fair grading. Potential benefits must be weighed against false accusations, privacy concerns, chilling effects and the possibility that students writing in unfamiliar styles are disproportionately flagged. A more defensible procedure may combine clear assignment rules, opportunities to explain reasoning, appropriate evidence and human review; no single indicator should automatically determine sanctions.",
          "This case illustrates a broader principle: the institution must justify both its end and the means it selects. A worthwhile goal does not make every surveillance technique permissible. Nor does a privacy concern establish that all AI-assisted assessment is wrong. Philosophical analysis identifies the relevant conditions, compares alternatives and asks whether the procedure respects people as participants in inquiry rather than merely objects of classification."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
      "url": "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
    },
    "readingAnalysis": "Examine the recommendation's discussion of privacy, human oversight and education. Distinguish protective measures from paternalistic interventions in the college case.",
    "references": [
      [
        "Ethics of Artificial Intelligence and Robotics — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/ethics-ai/"
      ],
      [
        "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
        "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
      ],
      [
        "NIST, AI Risk Management Framework 1.0 (2023), Core",
        "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      ]
    ],
    "navigation": [
      [
        "Previous chapter: Algorithmic bias, fairness and justice",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-02"
      ],
      [
        "Next chapter: Responsibility, governance and the ethics of automation",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-04"
      ],
      [
        "Related: Machine understanding",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01"
      ],
      [
        "Related: AI governance",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02"
      ]
    ],
    "summary": [
      "AI assistance can support autonomy or undermine it through manipulation.",
      "Consent requires attention to understanding, voluntariness and purpose; data collection should be justified.",
      "Educational AI use should be evaluated relative to learning goals, evidence and fair procedures."
    ],
    "checks": [
      {
        "id": "adv-aiethics-03-q1",
        "section": 0,
        "concept": "Autonomy",
        "question": "Which feature most directly supports reflective agency in an AI assistant?",
        "options": [
          "A user can inspect, reject and revise recommendations.",
          "Recommendations cannot be changed.",
          "The provider hides its optimization goal.",
          "The tool discourages comparison with alternatives."
        ],
        "answer": 0,
        "feedback": [
          "This allows users to evaluate and redirect assistance.",
          "This reduces control.",
          "Hidden goals can undermine meaningful choice.",
          "Comparison supports reflective deliberation."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q2",
        "section": 0,
        "concept": "Manipulation",
        "question": "Which case most clearly raises a concern about undisclosed manipulation?",
        "options": [
          "A reader asks for a summary of an article.",
          "A tutor explains an unfamiliar term.",
          "A system exploits a user's vulnerability to pursue a hidden sales goal.",
          "A user compares recommendations from several sources."
        ],
        "answer": 2,
        "feedback": [
          "Requested assistance need not be manipulative.",
          "Explanation can support understanding.",
          "Exploitation and concealed objectives undermine reflective choice.",
          "Comparison can strengthen agency."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q3",
        "section": 1,
        "concept": "Consent",
        "question": "Students must accept an AI service's terms or fail a required course. Which concern is most directly raised?",
        "options": [
          "The service may use multiple servers.",
          "Refusal carries a substantial penalty.",
          "The interface contains a consent button.",
          "The students can read the course title."
        ],
        "answer": 1,
        "feedback": [
          "Infrastructure alone does not settle voluntariness.",
          "The penalty may compromise meaningful choice.",
          "A button alone does not establish valid consent.",
          "Knowing a title does not establish informed consent."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q4",
        "section": 1,
        "concept": "Contextual privacy",
        "question": "A student discloses a family problem to a teacher for support. Which conclusion is warranted?",
        "options": [
          "The disclosure authorizes all later reuse.",
          "No one may ever process the information.",
          "The student has relinquished every privacy interest.",
          "Other uses need their own justification."
        ],
        "answer": 3,
        "feedback": [
          "Permission is not unlimited.",
          "Appropriate processing may be justified.",
          "Disclosure in one context is not blanket authorization.",
          "Purpose and relationships matter to appropriate reuse."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q5",
        "section": 2,
        "concept": "Academic integrity",
        "question": "Which distinction is most relevant to evaluating AI assistance on an assignment?",
        "options": [
          "Whether use supports or substitutes for the assessed learning skill.",
          "Whether generated text has long sentences.",
          "Whether the tool has a popular name.",
          "Whether the student uses a laptop."
        ],
        "answer": 0,
        "feedback": [
          "The assignment's educational purpose determines the relevant boundary.",
          "Length does not establish learning.",
          "Brand popularity is irrelevant.",
          "Device choice alone does not settle integrity."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q6",
        "section": 2,
        "concept": "Epistemic responsibility",
        "question": "Two AI systems repeat the same unverified citation. Why might this be weak corroboration?",
        "options": [
          "Agreement is logically impossible.",
          "Every repeated assertion is false.",
          "The systems may depend on a common source.",
          "The citation is too short to evaluate."
        ],
        "answer": 2,
        "feedback": [
          "Agreement is possible.",
          "Repetition does not establish falsity.",
          "Dependence limits independent evidential support.",
          "Length alone does not determine reliability."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-03-q7",
        "section": 3,
        "concept": "Procedural fairness",
        "question": "A detector flags an essay, but the detector has known false positives. What should the institution infer from the score alone?",
        "options": [
          "The student has proved innocence.",
          "The flag is evidence requiring further evaluation.",
          "The score establishes misconduct.",
          "No automated evidence can ever be informative."
        ],
        "answer": 1,
        "feedback": [
          "The flag does not establish innocence either.",
          "An uncertain indicator is not a conclusive finding.",
          "False positives undermine certainty.",
          "Limited evidence may still be informative."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "adv-aiethics-03-q8",
        "section": 3,
        "concept": "Necessary conditions",
        "question": "A policy says sanctions are justified only if students receive a meaningful chance to respond. Which case violates the rule?",
        "options": [
          "No sanction after a hearing.",
          "A justified sanction after a hearing.",
          "No sanction without a hearing.",
          "A justified sanction without a chance to respond."
        ],
        "answer": 3,
        "feedback": [
          "The antecedent is absent.",
          "The necessary condition holds.",
          "The antecedent is absent.",
          "The proposed necessary condition is absent despite justified sanction."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Initial expanded textbook draft; independent scholarly review and learner testing pending."
  },
  {
    "id": "adv-aiethics-04",
    "title": "Responsibility, governance and the ethics of automation",
    "objectives": [
      "Distinguish causal contribution, moral responsibility and institutional accountability",
      "Analyze labor, environmental and public-interest impacts",
      "Design and evaluate a proportionate governance response"
    ],
    "sections": [
      [
        "Responsibility without a single culprit",
        [
          "A hospital deploys an AI tool to prioritize administrative review of cases. A patient is delayed because of a misleading recommendation. A vendor designed the model, hospital managers selected it, staff relied on it and a policy specified the review process. Each actor may have contributed differently. Causal contribution is not identical to moral responsibility: responsibility also depends on duties, knowledge, control, foreseeability and the alternatives available to the actor.",
          "The problem of many hands arises when a collective arrangement produces harm even though no individual controls the entire outcome. Diffuse contribution does not imply that nobody is accountable. Institutions can assign clear duties for validation, monitoring, escalation and correction before deployment. An affected person should not have to reconstruct the entire technical supply chain merely to seek a remedy."
        ]
      ],
      [
        "Human oversight and public power",
        [
          "Human oversight is meaningful only if the reviewer has adequate information, time, competence and authority to alter a recommendation. A nominal signature at the end of an automated process may merely transfer blame without providing real control. Conversely, a human decision maker who ignores reliable evidence may introduce additional errors. The purpose of oversight is justified and effective judgment, not the ceremonial presence of a person.",
          "Public institutions have distinctive obligations because their decisions can constrain rights and distribute public resources. A system that recommends eligibility for benefits may be useful, but a denial that cannot be explained or challenged threatens procedural legitimacy. Transparency does not always require publishing personal data or proprietary code. It may require reasons understandable to affected people, independent auditing, clear ownership of decisions and a path to correction."
        ]
      ],
      [
        "Labor, environment and the distribution of benefits",
        [
          "Automation can remove repetitive tasks, increase accessibility and create new opportunities. It can also shift costs onto workers, intensify monitoring or change the bargaining power of employees. A consequential assessment should include both gains and losses; a theory of justice asks who receives the benefits and who bears the transition costs. Whether an innovation increases productivity is a different question from whether its distribution is fair.",
          "Environmental evaluation likewise requires a comparison. Training, inference, hardware production and disposal may consume energy, water and materials; AI can also support tasks that reduce resource use. Ethical analysis should avoid inferring the net impact from a single impressive estimate. Compare the specific application with realistic alternatives, attend to local conditions and uncertainty, and ask whether a less resource-intensive design could meet the same legitimate objective.",
          "Future risks may warrant precautions when possible harms are severe, even if probabilities are uncertain. But precaution is not equivalent to banning every activity with uncertain consequences. Consider reversibility, the quality of evidence, alternative risks and the ability to monitor or halt a deployment. Different ethical theories may place different weights on near-term harms, future generations and individual rights."
        ]
      ],
      [
        "Governance as practical moral reasoning",
        [
          "Consider an agency adopting an AI tool to assist with public-service decisions. Before deployment, it identifies the purpose, affected parties, plausible failure modes and less intrusive alternatives. It assigns an accountable owner, tests performance on relevant cases, defines review and appeal procedures, and establishes conditions for suspension. After deployment, it monitors outcomes and revises its policy as evidence changes. This process turns ethical commitments into inspectable institutional practices.",
          "The NIST AI Risk Management Framework organizes risk management around governing, mapping, measuring and managing risk. UNESCO's ethics recommendation provides a broader normative lens, including human rights, social impacts and oversight. A framework can help structure deliberation but cannot by itself determine which distribution of risk is just. Compliance with a checklist does not establish moral permissibility, and a voluntary framework is not automatically a legal obligation.",
          "The philosophical task is to justify the decision procedure itself. Which harms deserve priority? Who has standing to contest a decision? Which safeguards must be in place before proceeding? What evidence would require reversal? A well-governed system is not one that never encounters uncertainty, but one whose decision makers remain answerable to justified criticism and correction."
        ]
      ]
    ],
    "primaryReading": {
      "citation": "NIST, AI Risk Management Framework 1.0 (2023), Core",
      "url": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
    },
    "readingAnalysis": "Compare the four risk-management functions with the normative principles in UNESCO's recommendation. Explain why a risk-management process needs independent moral justification.",
    "references": [
      [
        "Ethics of Artificial Intelligence and Robotics — Stanford Encyclopedia of Philosophy",
        "https://plato.stanford.edu/entries/ethics-ai/"
      ],
      [
        "UNESCO, Recommendation on the Ethics of Artificial Intelligence (2021)",
        "https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence"
      ],
      [
        "NIST, AI Risk Management Framework 1.0 (2023), Core",
        "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      ]
    ],
    "navigation": [
      [
        "Previous chapter: Autonomy, privacy and generative AI",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-aiethics-03"
      ],
      [
        "Related: Machine understanding",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-01"
      ],
      [
        "Related: AI governance",
        "https://noumena000.github.io/Philosophy-Mastery/#adv-ai-02"
      ]
    ],
    "summary": [
      "Responsibility depends on duties, control and knowledge, not merely causal contribution.",
      "Meaningful oversight requires authority and competence; public power demands contestability.",
      "Labor and environmental consequences must be compared and distributed justly; governance translates principles into accountable practices."
    ],
    "checks": [
      {
        "id": "adv-aiethics-04-q1",
        "section": 0,
        "concept": "Many hands",
        "question": "Several organizations contribute to an automated decision that causes harm. What follows?",
        "options": [
          "Every contributor has identical responsibility.",
          "No one can be accountable.",
          "Responsibility must be assessed through roles and duties.",
          "Only the software can bear responsibility."
        ],
        "answer": 2,
        "feedback": [
          "Different roles can carry different duties.",
          "Diffuse contribution does not erase accountability.",
          "Knowledge, authority and duties guide attribution.",
          "Human and institutional responsibility remains possible."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q2",
        "section": 0,
        "concept": "Responsibility",
        "question": "Which factor most directly bears on a reviewer's responsibility for failing to correct a recommendation?",
        "options": [
          "Whether the tool has a memorable name.",
          "Whether the reviewer had knowledge and authority to intervene.",
          "Whether the office used new furniture.",
          "Whether the report was printed in color."
        ],
        "answer": 1,
        "feedback": [
          "Branding does not establish control.",
          "Knowledge and control bear directly on responsibility.",
          "Furniture is irrelevant to the decision.",
          "Report color does not establish authority."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "foundational",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q3",
        "section": 1,
        "concept": "Oversight",
        "question": "Which arrangement best supports meaningful human oversight?",
        "options": [
          "A trained reviewer has time and authority to override the output.",
          "A signature is required but the output cannot be changed.",
          "The reviewer is denied the evidence behind the recommendation.",
          "The system automatically rejects all appeals."
        ],
        "answer": 0,
        "feedback": [
          "Competence, information and authority enable real review.",
          "A signature without control is nominal oversight.",
          "Lack of evidence impairs judgment.",
          "Appeal exclusion undermines correction."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q4",
        "section": 1,
        "concept": "Public legitimacy",
        "question": "Which safeguard most directly supports contestability?",
        "options": [
          "A faster processing server.",
          "A shorter procurement form.",
          "A larger vendor logo.",
          "An accessible procedure for challenging and correcting decisions."
        ],
        "answer": 3,
        "feedback": [
          "Speed does not create an appeal process.",
          "Procurement brevity is not contestability.",
          "Branding does not support challenge.",
          "Affected people can seek reasons and correction."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": false,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q5",
        "section": 2,
        "concept": "Distributive justice",
        "question": "A tool increases productivity while displaced workers bear all transition costs. What question remains?",
        "options": [
          "Whether productivity can be measured at all.",
          "Whether a tool can change workflow.",
          "Whether the benefits and burdens are distributed fairly.",
          "Whether the organization has employees."
        ],
        "answer": 2,
        "feedback": [
          "The premise grants increased productivity.",
          "The scenario already describes change.",
          "Aggregate gains do not settle distributive fairness.",
          "Employment is not the unresolved normative issue."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q6",
        "section": 2,
        "concept": "Environmental reasoning",
        "question": "What evidence best supports a claim that one AI use has a lower environmental cost than its alternative?",
        "options": [
          "A vendor calls it sustainable.",
          "A comparable lifecycle assessment of both procedures.",
          "The model was released recently.",
          "Users like its interface."
        ],
        "answer": 1,
        "feedback": [
          "A label is not comparative evidence.",
          "A common scope allows a relevant comparison.",
          "Recency alone does not establish impact.",
          "Preference is not evidence of resource use."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "intermediate",
        "cumulative": true,
        "cross": false
      },
      {
        "id": "adv-aiethics-04-q7",
        "section": 3,
        "concept": "Governance",
        "question": "An organization follows a voluntary risk framework. What follows about moral permissibility?",
        "options": [
          "It still needs a substantive ethical justification.",
          "Every decision is automatically lawful.",
          "Every residual risk is acceptable.",
          "Affected people no longer need remedies."
        ],
        "answer": 0,
        "feedback": [
          "A process helps evaluation but does not settle the moral question.",
          "A voluntary framework is not a legal guarantee.",
          "Residual risks require justification.",
          "Remedies remain important."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      },
      {
        "id": "adv-aiethics-04-q8",
        "section": 3,
        "concept": "Precaution",
        "question": "Which policy best reflects proportionate precaution under significant uncertainty?",
        "options": [
          "Deploy without monitoring.",
          "Assume unmeasured risks are zero.",
          "Prohibit every use regardless of alternatives.",
          "Limit exposure and set evidence-based suspension criteria."
        ],
        "answer": 3,
        "feedback": [
          "Monitoring is needed to detect harm.",
          "Absence of measurement is not absence of risk.",
          "Precaution should compare alternatives and costs.",
          "Limits and stopping conditions support revisable decisions."
        ],
        "hint": "Distinguish the empirical claim, the ethical principle and the inference connecting them.",
        "difficulty": "advanced",
        "cumulative": true,
        "cross": true
      }
    ],
    "retiredChecks": [],
    "visuals": [],
    "textbookNotes": [],
    "developmentStatus": "Initial expanded textbook draft; independent scholarly review and learner testing pending."
  }
]);

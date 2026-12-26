// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
/* Textbook-first rewrite of adv-logic-01 (Semantic consequence and countermodels).
   Loaded after editorial.js. The chapter is built and checked completely before it replaces the
   previous version; if any check fails, the earlier version stays in place and the error is logged.
   The five earlier questions move unchanged into retiredChecks; the earlier prose is kept in
   PHILOSOPHY_PRE_TEXTBOOK["adv-logic-01"]. All new question IDs are new. */
(() => {
  "use strict";
  const id = "adv-logic-01";
  const revisions = window.PHILOSOPHY_REVISIONS;
  const previous = revisions && revisions[id];
  const D = /*DATA*/ {
  "objectives": [
    "State what it means for a conclusion to follow from premises, and separate validity from truth and from soundness",
    "Define semantic consequence for propositional logic and test arguments by truth table",
    "Construct and check countermodels, including by working backwards from a false conclusion",
    "Explain why translating “if” and “or” into truth-functional connectives is a substantive decision",
    "Compare Tarski's model-theoretic account of consequence with its predecessor and its objections, and distinguish entailment from derivability"
  ],
  "sections": [
    ["What it means for a conclusion to follow", [
      "Here is an argument that has been debated for centuries. If a perfectly good and all-powerful being existed, there would be no gratuitous suffering. There is gratuitous suffering. Therefore no such being exists. This chapter takes no side on whether that argument succeeds. It uses the argument to make a point about how to disagree with it. A critic who rejects the conclusion has exactly two places to push. She can deny a premise, perhaps by claiming that suffering which looks pointless serves a purpose we cannot see. Or she can deny that the conclusion follows, by claiming that the premises could all be true while the conclusion is false. These are different complaints. The first is about what is true. The second is about what follows from what, and logic is the study of the second.",
      "The central notion is deductive validity. An argument is valid when it is impossible for all of its premises to be true while its conclusion is false. Notice what this definition leaves out. It does not require the premises to be true: “If the moon is made of cheese, it is edible; the moon is made of cheese; so the moon is edible” is valid, because anyone who granted both premises would be committed to the conclusion, even though the second premise is false. Nor does it require the conclusion to be true. And an argument can have true premises and a true conclusion without being valid: “Plato wrote dialogues; therefore Aristotle studied in Plato's Academy” passes from one truth to another without the first guaranteeing the second. A valid argument whose premises are all true is called sound. (Logicians also use the word “sound” in a second, technical sense for proof systems; section 8 separates the two uses.) If a valid argument has a false conclusion, at least one premise must be false. That is why a valid argument with an unacceptable conclusion is a reason to reconsider a premise.",
      "Validity is also not the same as other things we value in arguments. It is not strength of evidence. A well-designed poll can support a prediction strongly while leaving open that the prediction is false, so the argument is not valid in this sense, though it may be an excellent reason for belief. It is not psychological obviousness: a valid argument can be so long that nobody sees at a glance that it is valid. And in the classical treatment developed here it is not relevance. Section 6 shows that classical logic counts some arguments as valid even though their premises have no bearing on their conclusions. Whether that is a feature or a defect is one of the live disputes this chapter reaches.",
      "The phrase “impossible for the premises to be true and the conclusion false” needs sharpening, because impossibility comes in kinds. In 1936 Alfred Tarski proposed that an adequate definition of logical consequence should capture two features of the ordinary notion. It is necessary: there is no way for the premises to be true and the conclusion false. And it is formal: the guarantee holds in virtue of the logical form of the argument, not its subject matter. “Tom is a bachelor, so Tom is unmarried” is necessarily truth-preserving, but what guarantees it is the meaning of “bachelor,” and a different word in the same place would break the guarantee. “Tom is tall and thin, so Tom is thin” is different. Whatever “Tom,” “tall” and “thin” mean, the pattern secures the result. The rest of the chapter makes this contrast precise. It holds fixed the words that give an argument its form, reinterprets everything else in every possible way, and asks whether the premises can then be true while the conclusion is false."
    ]],
    ["Forms, interpretations and valuations", [
      "Consider two arguments. “If it rains, the match is cancelled; it rains; so the match is cancelled.” And “If the soul is simple, it is indestructible; the soul is simple; so the soul is indestructible.” The subject matter differs completely, yet the pattern is the same: if A then B; A; therefore B. Every argument of that pattern is valid, whatever sentences replace A and B. This is the sense in which validity belongs to form. The neighboring pattern “if A then B; B; therefore A” behaves differently. “If a figure is a square, it has four sides; this figure has four sides; so it is a square” has true premises (take a rectangle) and a false conclusion. One instance with true premises and a false conclusion is enough to show that the pattern guarantees nothing. Logicians call this pattern affirming the consequent.",
      "To study patterns precisely we use an artificial language. Its simplest vocabulary consists of sentence letters P, Q, R and so on, each standing for a complete declarative sentence whose internal structure we ignore for now; later chapters look inside sentences. We combine letters with five connectives. The symbol ¬ means “it is not the case that.” The symbol ∧ means “and.” The symbol ∨ means “or” in the inclusive sense: P ∨ Q is true when at least one of P and Q is true, including when both are. The symbol → is the conditional, read “if … then,” and ↔ is the biconditional, read “if and only if.” Parentheses group formulas, so (P ∧ Q) → R and P ∧ (Q → R) are different formulas.",
      "What is an interpretation of such a language? The sentence letters are its non-logical vocabulary, so interpreting them means deciding which sentences they stand for, and for our purposes all that matters about a sentence is whether it is true or false. A valuation assigns T (true) or F (false) to every sentence letter. The value of a compound formula is then fixed by the clauses for the connectives. ¬A is true exactly when A is false. A ∧ B is true exactly when both are true. A ∨ B is true exactly when at least one is true. A ↔ B is true exactly when A and B have the same value. And A → B is false exactly when A is true and B is false, and true in every other case. A connective whose clause makes the value of the whole depend only on the values of the parts is called truth-functional.",
      "The clause for → deserves a pause, because it is the one most likely to feel wrong. On this reading, A → B says only that it is not the case that A is true and B false. It is called the material conditional. It carries what every conditional carries: if the antecedent A is true, the consequent B is true too, which is why modus ponens is valid. It says nothing about causation, explanation or connection between A and B. Whether the ordinary English “if” says more than this is disputed, and section 5 returns to the question. For now, treat → as a precisely defined tool whose fit with English is something to argue about, not assume."
    ]],
    ["Semantic consequence and the truth-table test", [
      "We can now state the definition the chapter builds on. Let Γ (the Greek capital gamma) be a set of formulas, which may be empty or infinite, and let A be a formula. Then Γ ⊨ A, read “Γ entails A” or “A is a semantic consequence of Γ,” means that no valuation makes every member of Γ true and A false. When premises are listed, we separate them with commas: P → Q, P ⊨ Q. A valuation that makes every premise true and the conclusion false is a countervaluation, and Γ ⊭ A, “Γ does not entail A,” means that at least one exists. (In richer logics the corresponding object is called a countermodel, and later sections use that word for the general idea.) The symbol ⊨ is not a connective inside the language. It is a way of speaking about the language, a claim that a certain relation holds between some formulas and another. P → Q is a formula that may be true or false. P ⊨ Q is a claim about formulas that is correct or incorrect.",
      "For propositional formulas we can test such a claim by exhaustion. With n sentence letters there are 2ⁿ valuations, and a truth table lists them all. Take P → Q, P ⊨ Q. The valuation making P and Q true gives both premises true and the conclusion true. The valuation with P true and Q false makes the first premise false. The valuations with P false make the second premise false. No row makes both premises true and Q false, so no countervaluation exists and the form is valid: this is modus ponens. Now take P → Q, Q ⊨ P. The valuation with P false and Q true makes P → Q true, because its antecedent is false. It makes Q true, and it makes the conclusion P false. That is a countervaluation, so affirming the consequent is invalid, as the rectangle example suggested. The table below displays all four rows.",
      "Two special cases deserve names. If Γ is empty, ⊨ A says that no valuation makes A false: A is true on every valuation, and we call A a tautology or logical truth. And if no valuation makes every member of Γ true, Γ is unsatisfiable, or inconsistent. Two formulas A and B are logically equivalent when A ⊨ B and B ⊨ A, that is, when they have the same value on every valuation. For example, P → Q is equivalent to ¬P ∨ Q: the first is false only when P is true and Q is false, and so is the second.",
      "Consequence and the conditional are linked by a general fact, the deduction theorem in its semantic form: for any formulas, Γ together with A entails B exactly when Γ entails A → B. The reason is short. A → B is false on a valuation only when A is true and B is false there. So a valuation that makes everything in Γ true, makes A true and makes B false is the same thing as a valuation that makes everything in Γ true and makes A → B false. One kind of countervaluation exists exactly when the other does. The fact lets us turn claims about arguments into claims about single formulas. P → Q, P ⊨ Q holds because the single formula ((P → Q) ∧ P) → Q is a tautology. The two ideas must still be kept apart. A conditional is a sentence in the language. Entailment is a relation we assert between sentences, and the symbols → and ⊨ do different jobs.",
      "A truth table tests an argument form, given the stipulated meanings of the connectives. It does not test an English argument directly (sections 4 and 5 return to that), and it can be costly. Each added sentence letter doubles the number of rows, so a table for twenty letters has more than a million of them. Section 8 returns to what a mechanical test can and cannot do."
    ]],
    ["Countermodels: refuting an argument", [
      "To show that an argument form is invalid you need only one thing: a valuation on which the premises are true and the conclusion false. That valuation is a countermodel in miniature, and it works as a certificate, because anyone can check it by evaluating the formulas. The method will be familiar from philosophy. To refute the claim that knowledge is justified true belief, one describes a case in which someone has a justified true belief without knowing. To refute an argument form, one describes a way for the premises to be true while the conclusion is false. In both cases a single well-chosen case defeats a universal claim, and the work lies in choosing it.",
      "Instead of writing out a full table, you can search backwards. Begin by making the conclusion false and every premise true. Write down the values this forces, and let each forced value force others. Branch only when a choice is genuinely open. If some branch ends with every premise true and the conclusion false, you have a countervaluation. If every branch runs into a contradiction, such as a letter that would have to be both true and false, no countervaluation exists and the form is valid.",
      "Take disjunctive syllogism: P ∨ Q, ¬P ⊨ Q. To make the conclusion false, set Q to F. To make ¬P true, set P to F. But then P ∨ Q has two false disjuncts and is false, so the first premise fails. Every value was forced and the attempt collapsed, so the form is valid.",
      "A pair of forms with three letters shows both outcomes. First, (P ∧ Q) → R, ¬R ⊨ ¬P ∧ ¬Q. To make the conclusion false, P must be true or Q must be true, because a conjunction of negations is false when at least one conjunct is false. To make ¬R true, R is F. The first premise then requires P ∧ Q to be false, since a conditional with a false consequent is true only if its antecedent is false. Setting P true and Q false does all of this at once: P ∧ Q is false, so the first premise is true; ¬R is true; and ¬P ∧ ¬Q is false because ¬P is false. So P = T, Q = F, R = F is a countervaluation and the form is invalid. The mistake it exposes is a common one. The premises say that having both P and Q would bring about R. The absence of R shows only that at least one of P and Q is missing, not that both are.",
      "Change one connective and the verdict reverses. In (P ∨ Q) → R, ¬R ⊨ ¬P ∧ ¬Q, making ¬R true again sets R to F. Now the first premise can be true only if P ∨ Q is false, which forces both P and Q to be false. But then ¬P ∧ ¬Q is true, so the conclusion cannot be made false while the premises hold. The form is valid. The two cases differ in what they say: if either P or Q alone would bring about R, the absence of R rules out both.",
      "Two cautions govern the method. First, failing to find a countervaluation does not show validity unless the search was exhaustive or every step was forced. Three unsuccessful guesses prove nothing. Second, a countervaluation refutes the formalization, not automatically the English argument. Consider “Either the defendant is guilty or the witness lied; the witness lied; so the defendant is not guilty.” If “or” is read inclusively, the form is P ∨ Q, Q ⊨ ¬P, and P = T, Q = T is a countervaluation: both disjuncts could be true. If “or” is read exclusively, so that exactly one disjunct holds, the argument is valid. The logic does not settle which reading the speaker meant. What it does is force us to say, and so to locate the disagreement, in this case in the meaning of one word and not in the reasoning."
    ]],
    ["What truth-functional language can and cannot say", [
      "Truth-functional connectives are specified entirely by tables, which makes it possible to ask what such a language can express. With two sentence letters there are four valuations, and a truth function assigns T or F to each of them, giving 2⁴ = 16 possible two-place truth functions. Our five connectives are a small selection, and it is natural to ask whether we are missing anything. We are not, in the following sense. Every truth function, however many letters it involves, can be expressed using only ¬, ∧ and ∨. The construction is simple. For each valuation on which the function should come out true, write a conjunction that describes that valuation exactly, using each letter if it is true there and its negation if it is false. Then join these conjunctions with ∨. Exclusive or, true when exactly one of P and Q is true, is true on two valuations and so is expressed by (P ∧ ¬Q) ∨ (¬P ∧ Q). A function that is never true is expressed by P ∧ ¬P. Because A ∨ B is equivalent to ¬(¬A ∧ ¬B), the pair ¬ and ∧ already suffices, and a single connective meaning “not both” can do the whole job alone.",
      "The result shows that, within classical logic, the choice of primitive connectives is a matter of convenience. It also sharpens a different question. Since every truth function is available, the real issue is whether the English words we translate into them are truth-functional at all. For “not,” and for “and” and “or” in many uses, the fit is reasonable, although even “and” can carry a suggestion of order, as in “she took the medicine and recovered.” For “if” the fit is contested.",
      "Suppose “if” were truth-functional, so that the truth of “if A, B” depended only on the truth values of A and B. Defenders of the material conditional argue that it would then have to be the material conditional. A conditional is plainly false when A is true and B false, which is the one row where → is false. And making it false anywhere else seems to many to have absurd results; it would make “if it is raining, it is raining” false on a dry day. The trouble lies on the other side. The material conditional is true whenever A is false. So “if Plato wrote the Critique of Pure Reason, then Kant wrote the Republic” counts as true because its antecedent is false, and so does every conditional whose antecedent we are confident is false. Most people judge such statements odd or false, not true.",
      "Philosophers have responded in three broad ways. Paul Grice defended the material conditional by distinguishing truth from assertibility: such conditionals are true, he argued, but misleading to assert when you know the antecedent is false, because a more informative statement was available. Frank Jackson kept the truth conditions and added a rule governing when a conditional is appropriate to assert, and David Lewis followed Jackson on this for ordinary indicative conditionals. A second tradition, associated with Frank Ramsey and Ernest Adams and developed by Dorothy Edgington, holds that our confidence in “if A, B” tracks the probability of B given A. Lewis's triviality result, which indicates that this conditional probability is not the probability of any single proposition, is a central difficulty for treating such conditionals as ordinary propositions that are true or false. A third approach, developed by Robert Stalnaker and, for subjunctive conditionals, David Lewis, makes the conditional depend on what holds in the nearest possible situations where the antecedent is true, which is not a truth function.",
      "The dispute has a practical consequence for the countermodel method. Classical logic validates strengthening the antecedent: P → R ⊨ (P ∧ Q) → R. Suppose someone says, “If I strike this match, it will light.” It seems to follow that “If I strike this match and it has been soaked in water, it will light.” Almost everyone rejects the second statement. Accounts that treat the conditional in terms of probability or nearest possible situations also reject the inference, while the material conditional cannot. So translating “if” as → is not mere abbreviation. It adopts a view about conditionals, and the view's consequences, including inferences you would reject, come with it. The sensible response is to treat the translation as a hypothesis, test it on arguments whose verdicts you trust independently, and revise either the translation or the logic when they clash. That balance between principle and judgment is the one the methodology chapters call reflective equilibrium."
    ]],
    ["Structural properties and the oddities of classical consequence", [
      "Three structural features follow directly from the definition. The first is reflexivity: A ⊨ A, since no valuation makes A both true and false. The second is monotonicity: if Γ ⊨ A, then Γ together with any further premises also entails A. The reason is that adding premises can only shrink the collection of valuations on which all the premises are true, so no new countervaluation can appear. The third is a form of transitivity, usually called cut: if Γ ⊨ A and Γ together with A entails B, then Γ ⊨ B. A countervaluation to the conclusion would make Γ true and B false. Because Γ ⊨ A, it would also make A true, and so it would be a countervaluation to the second entailment, which we assumed does not exist.",
      "Monotonicity is worth pausing on, because much ordinary good reasoning violates it. From “Birds fly” and “Tweety is a bird” we reasonably conclude that Tweety flies. Learn that Tweety is a penguin and we withdraw the conclusion. Classical consequence cannot behave that way: once a conclusion is entailed, no additional information can undo it. That does not make classical logic wrong. It tells us what it is about, which is guaranteed preservation of truth, not reasonable conclusions drawn under uncertainty. Reasoning that new information can defeat is studied by non-monotonic logics, and the support that evidence gives to a hypothesis without entailing it is studied by the probabilistic tools of the Bayesian chapter later in this volume.",
      "Two other consequences are more disturbing. First, if no valuation makes every premise true, then none makes every premise true and the conclusion false, so every conclusion follows. From P and ¬P, anything follows, Q included: P, ¬P ⊨ Q. This is called explosion, in Latin ex falso quodlibet, and it was discussed by medieval logicians. Second, if the conclusion is true on every valuation, the argument is valid whatever the premises are: Q ⊨ P ∨ ¬P, even though Q has nothing to do with P. Both results come from one idea. Classical consequence is defined by the absence of a certain kind of case, and when the premises describe no case at all, or the conclusion holds in every case, the absence is automatic.",
      "A classical logician accepts these results as the price of a clean definition. An inconsistent set of premises describes no possible situation, so it is true that no possible situation makes them true and the conclusion false. The lesson is not that contradictions are harmless. It is that inconsistency is a serious defect in a theory, precisely because a theory that entails a contradiction entails everything. This also underwrites the practice of reductio ad absurdum, in which a premise is rejected because it leads to contradiction. Others object that a good definition of following should respect relevance, so that premises entail a conclusion only if they are connected to it. Relevance logicians restrict the classical rules so that an extra premise does not entail a conclusion it plays no part in reaching, which means giving up monotonicity in its classical form. Paraconsistent logicians allow reasoning from inconsistent information without explosion. Such logics typically give something up in return; in many of them, for example, “P or Q; not P; therefore Q” is no longer valid. The chapter on nonclassical consequence later in this volume examines one such system in detail."
    ]],
    ["Tarski, Bolzano and the problem of logical constants", [
      "The definition used so far has a history and a set of objections attached. In 1936 Alfred Tarski published a paper, in Polish and in German, under a title usually rendered “On the Concept of Following Logically” or “On the Concept of Logical Consequence.” He wanted a precise definition that kept faith with the ordinary notion. In modern terms, his proposal is that a sentence follows logically from a class of sentences when every model of the class is also a model of the sentence. “Every model” is meant to capture the necessity of the ordinary notion. Models are obtained by reinterpreting the non-logical vocabulary while the logical vocabulary keeps its meaning, which is meant to capture formality. Our valuations are the propositional special case: they reinterpret the sentence letters and leave the connectives alone. Readers of English should know that two translations exist. The older, by J. H. Woodger, is reprinted in Tarski's Logic, Semantics, Metamathematics. A newer one by Magda Stroińska and David Hitchcock restores differences between the Polish and German texts, and its translators argue that the Polish version should be treated as the more authoritative where the two diverge.",
      "Tarski had a predecessor. In his Theory of Science (1837), Bernard Bolzano defined a notion of deducibility by varying the ideas in a proposition: premises yield a conclusion, relative to chosen parts, when every substitution for those parts that makes the premises true also makes the conclusion true. Commentators note obvious parallels with Tarski's account, and Tarski is reported to have reached his definition independently and to have recognized the kinship only after it was pointed out to him. One difference matters, though. A substitutional test can try only the expressions that the language happens to contain. If the language has too few, an invalid argument may survive every substitution because its counterexample cannot be expressed. Reinterpretations in models are not limited by what we have words for, which is one reason Tarski preferred them.",
      "The definition leaves one question wide open, and it is where the most important philosophical pressure is applied. It holds the logical vocabulary fixed and varies everything else. Which words are logical? In propositional logic the answer seems easy: the connectives. But the verdict on an argument depends on the answer. If “bachelor” and “unmarried” were counted as logical vocabulary and kept fixed, “Tom is a bachelor, so Tom is unmarried” would come out valid. Counted as non-logical, it comes out invalid. Tarski did not settle this in 1936. He suggested that the line might be drawn in more than one admissible way, so that what counts as following logically is relative to the choice. In a later lecture, published in 1986 as “What Are Logical Notions?”, he proposed a principled test: a notion is logical if it is invariant under every permutation of the objects in the domain. On that test, identity and the usual quantifiers qualify, and the name of a particular person does not. Whether the test marks the real boundary is itself controversial.",
      "John Etchemendy's The Concept of Logical Consequence (1990) mounted the best-known objection to the model-theoretic definition. He distinguished two ways of understanding what a model is. On a representational reading, a model is a possible world or situation. Then consequence amounts to truth-preservation across possibilities in general, which looks like metaphysical necessity and gives no account of formality: the definition no longer explains why an argument's form matters. On an interpretational reading, a model is a reinterpretation of the vocabulary against the resources of the actual world. Then, Etchemendy argued, the definition can fail to capture necessity: facts about how much there is in the world, for instance how many objects exist, can influence which arguments count as valid, although logic should not depend on such facts. His diagnosis is that the definition gets the right answers, when it does, by a kind of luck and not because it analyzes what makes consequence what it is. Replies vary. One is to treat the definition as a mathematically fruitful proposal, justified by how well it agrees with our judgments about clear cases and by what it lets us prove, and not as an analysis of the ordinary word.",
      "This chapter uses the model-theoretic definition for two reasons that do not depend on these disputes. It is precise enough to be checked, as the truth-table test and the countermodel method show. And for the logics studied in this volume it coincides with a second characterization in terms of proof, as section 8 explains. But the unresolved questions are real: what makes a consequence relation logical, why the line between logical and non-logical vocabulary falls where it does, and whether truth-preservation in all models is the right analysis of necessity. Hold the definition as the standard account, and not as the last word."
    ]],
    ["Derivations, soundness and completeness", [
      "There is a second, quite different way to establish that an argument is valid. Instead of surveying valuations, you can construct a derivation: a finite sequence of steps, each licensed by an explicit rule, that begins with the premises and ends with the conclusion. The next chapter develops one such system. We write Γ ⊢ A, read “A is derivable from Γ,” when a derivation exists in a stated calculus. The two relations differ in kind. Γ ⊨ A is a claim about all valuations, a claim that a certain kind of case does not exist. Γ ⊢ A is a claim that a certain finite object does exist. Each has its own kind of certificate: a derivation certifies derivability, and a countervaluation certifies the failure of entailment.",
      "Two properties connect the relations. A calculus is sound for a semantics if Γ ⊢ A implies Γ ⊨ A: whatever it derives really follows. Soundness is checked rule by rule, by confirming that no rule can lead from true premises to a false conclusion. A calculus is complete if Γ ⊨ A implies Γ ⊢ A: whatever follows can be derived. The properties are independent. A calculus with no rules at all is sound, because it derives nothing false, but it is not complete. A calculus with the rule “from anything, infer anything” derives every entailment and many things that are not entailed, so it is complete without being sound. A calculus worth using is both.",
      "Be careful with the word “sound,” which has two uses. Applied to an argument, it means valid with all premises true, as in section 1. Applied to a calculus, it means that derivability implies entailment. An argument has no soundness in the second sense, and a calculus has no premises that are true or false.",
      "The completeness results are among the landmark theorems of logic. Emil Post proved in 1921 that the propositional calculus of Whitehead and Russell's Principia Mathematica derives exactly the tautologies, and Kurt Gödel proved the completeness of first-order logic in 1930. For propositional logic, together with the truth-table method, this gives a complete picture: a mechanical test, the table, always terminates and settles every question of validity. First-order logic is different. In 1936 Alonzo Church and, independently, Alan Turing showed that no mechanical procedure can decide, for every first-order argument, whether it is valid. Completeness still guarantees that every valid argument has a derivation, and a systematic search will eventually find it. But for an invalid argument the search may run forever without revealing that no derivation exists. Valid arguments can be certified. Invalid ones need not be recognized as invalid. For some richer logics, such as second-order logic with its standard semantics, no sound and complete calculus exists at all.",
      "Completeness matters philosophically as well as technically. It shows that two very different accounts of what makes an argument good coincide. One says that the conclusion is true in every case where the premises are true. The other says that the conclusion can be reached from the premises by explicit rule-following. Philosophers disagree about which is more basic. Those who start from truth conditions treat the rules as a way of tracking entailment. Inferentialists reverse the order and hold that the meaning of the logical words is given by the rules for using them. For classical first-order logic, at least, the completeness theorem shows that the choice does not affect which arguments come out valid."
    ]],
    ["Putting the tools to work", [
      "Return to a standard topic of metaethics. “If moral realism is true, moral disagreement can persist among well-informed and careful people. Moral disagreement does persist. So moral realism is true.” Translate with P for “moral realism is true” and Q for “moral disagreement can persist among well-informed people.” The form is P → Q, Q ⊨ P, the pattern of affirming the consequent. The countervaluation P = F, Q = T has a philosophical reading: describe a view on which realism is false and disagreement persists anyway. A theorist who holds that moral claims express attitudes and not facts also expects disagreement. The fact of disagreement is therefore compatible with realism and with its rivals. Whether it nonetheless supports realism to some degree, or supports its rivals more, is a different question. It concerns confirmation, not entailment, and the Bayesian chapter later in this volume returns to it.",
      "The chapter's lessons can be gathered into a routine for the moment when someone says “that doesn't follow.” State the premises and conclusion plainly. Translate them, recording each decision about words like “or” and “if.” Look for a countervaluation, working backwards from a false conclusion. If you find one, ask whether the translation is faithful, because the English argument is invalid only to the extent that the formalization captures it. If you find none after an exhaustive or fully forced search, the form is valid, and the discussion moves to the premises. Remember what validity does not deliver: it does not show that the premises are true, that they are relevant to the conclusion, or that the argument will persuade anyone.",
      "The next chapters extend each part of this equipment. Natural deduction makes the reasoning between premises and conclusion explicit as a derivation. First-order logic looks inside sentences and replaces valuations with models of objects and properties. Modal logic adds necessity and possibility, and the nonclassical logic chapter takes up the rivals to classical consequence introduced in section 6. The tableaux chapter turns the backwards search of section 4 into a systematic method that either finds a countermodel or shows that none exists."
    ]]
  ],
  "primaryReading": {
    "citation": "Alfred Tarski, “On the Concept of Following Logically,” trans. Magda Stroińska and David Hitchcock, History and Philosophy of Logic 23, no. 3 (2002): 155–196. An earlier English version, “On the Concept of Logical Consequence,” trans. J. H. Woodger, is in Logic, Semantics, Metamathematics, 2nd ed., ed. John Corcoran (Hackett, 1983), 409–420.",
    "url": "https://doi.org/10.1080/0144534021000036683"
  },
  "readingAnalysis": "Read Tarski's paper with three questions in mind. First, what features of the ordinary notion of following does he collect before offering a definition, and why does he think a definition must respect them? Second, how does his definition, stated in terms of models, build in necessity and formality, and why does he reject a purely substitutional test? Third, what does he concede in his closing remarks about dividing vocabulary into logical and non-logical terms? Compare your answers with sections 3 and 7 of this chapter, and notice where Tarski is more cautious than the textbook summary of his view.\n\nTwo cautions. The paper appeared in Polish and in German, the versions differ in places, and the two English translations rest on different texts, so a claim about what Tarski said should be checked against the translation you cite. And Tarski defined consequence for a particular kind of formalized language, so the propositional valuations of this chapter are a simplification of what he defined.",
  "references": [
    ["Magnus, Button, Trueman and Zach, forall x: Calgary, Parts IV–VII and IX", "https://forallx.openlogicproject.org/html/"],
    ["Classical Logic — Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/logic-classical/"],
    ["Logical Consequence — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/logical-consequence/"],
    ["Bolzano's Logic — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/bolzano-logic/"],
    ["Conditionals — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/conditionals/"]
  ],
  "navigation": [
    ["Next chapter: Natural deduction and conditional proof", "https://noumena000.github.io/Philosophy-Mastery/#adv-logic-02"]
  ],
  "visuals": [
    {
      "section": 2,
      "caption": "Truth table for P → Q, Q ⊨ P",
      "columns": ["P", "Q", "P → Q (premise)", "Q (premise)", "P (conclusion)", "Countervaluation?"],
      "rows": [
        ["T", "T", "T", "T", "T", "No: the conclusion is true"],
        ["T", "F", "F", "F", "T", "No: both premises are false"],
        ["F", "T", "T", "T", "F", "Yes: both premises are true and the conclusion is false"],
        ["F", "F", "T", "F", "F", "No: the second premise is false"]
      ],
      "alternative": "Only the row with P false and Q true makes both premises true while the conclusion is false, so it is the single countervaluation."
    },
    {
      "section": 7,
      "caption": "Four notions that are easy to confuse",
      "columns": ["Notion", "What it claims", "What settles it"],
      "rows": [
        ["Validity (Γ ⊨ A)", "No valuation makes every premise in Γ true and A false.", "An exhaustive check, or a proof about all valuations; a single countervaluation refutes it."],
        ["Soundness of an argument", "The argument is valid and all of its premises are true.", "Validity together with the facts about the premises."],
        ["Derivability (Γ ⊢ A)", "A finite derivation of A from Γ exists in a stated calculus.", "Finding one such derivation."],
        ["Soundness and completeness of a calculus", "Soundness: Γ ⊢ A implies Γ ⊨ A. Completeness: Γ ⊨ A implies Γ ⊢ A.", "A metatheorem proved about the calculus."]
      ],
      "alternative": "Validity concerns valuations; soundness of an argument adds true premises; derivability concerns the existence of a derivation; soundness and completeness of a calculus relate derivability to validity."
    }
  ],
  "questions": [
    {
      "slug": "impossible-combination", "section": 0, "concept": "Validity", "difficulty": "foundational",
      "question": "Which of these combinations can never occur in a deductively valid argument?",
      "options": [
        "At least one false premise together with a true conclusion",
        "At least one false premise together with a false conclusion",
        "Every premise true together with a true conclusion",
        "Every premise true together with a false conclusion"
      ],
      "feedback": [
        "This can occur. “All fish are mammals; all mammals are animals; so all fish are animals” has a false premise and a true conclusion and is valid.",
        "This can occur. “All fish are mammals; all mammals are plants; so all fish are plants” is valid, with false premises and a false conclusion.",
        "This is the ordinary case of a valid argument with true premises, which is a sound argument.",
        "Correct. Validity rules out exactly this combination: if every premise is true, the conclusion cannot be false."
      ],
      "answer": 3,
      "hint": "Ask what the definition forbids, not what it requires."
    },
    {
      "slug": "formal-necessity", "section": 0, "concept": "Formal consequence", "difficulty": "intermediate",
      "question": "“Tom is a bachelor, so Tom is unmarried” is necessarily truth-preserving, yet it is not a case of formal logical consequence. Why not?",
      "options": [
        "Its guarantee rests on the meanings of “bachelor” and “unmarried,” not on logical form",
        "Its conclusion only repeats what the premise says, and a valid argument must add something",
        "Its premise could be true while its conclusion is false, since a bachelor might marry later",
        "It has a single premise, and validity requires at least two premises"
      ],
      "feedback": [
        "Correct. Formal consequence must survive reinterpretation of the non-logical words, and this guarantee does not.",
        "Nothing in the definition of validity requires novelty; a conclusion that unpacks its premises can be perfectly valid.",
        "The question grants that the argument is necessarily truth-preserving, and a later marriage would not make the earlier claim false.",
        "Validity sets no minimum number of premises. P ⊨ P is valid with one premise."
      ],
      "answer": 0,
      "hint": "Ask which words you could swap out without changing the pattern."
    },
    {
      "slug": "translate-neither", "section": 1, "concept": "Translation", "difficulty": "foundational",
      "question": "Let P mean “The witness lied” and Q mean “The defendant lied.” Which formula translates “Neither the witness nor the defendant lied”?",
      "options": [
        "¬(P ∧ Q)",
        "¬P ∨ ¬Q",
        "¬P ∧ ¬Q",
        "¬(P ∨ ¬Q)"
      ],
      "feedback": [
        "This says they did not both lie, which is true when exactly one of them lied.",
        "This is equivalent to option 1. It says at least one of them did not lie, which is weaker than “neither lied.”",
        "Correct. Both letters must be false, and a conjunction of negations requires exactly that.",
        "This is true when P is false and Q is true, so it says that the defendant lied and the witness did not."
      ],
      "answer": 2,
      "hint": "Check what each formula says when the witness lied and the defendant did not."
    },
    {
      "slug": "definition-every", "section": 2, "concept": "Semantic consequence", "difficulty": "foundational",
      "question": "What exactly does Γ ⊨ A rule out?",
      "options": [
        "A valuation making some member of Γ true and A false",
        "A valuation making every member of Γ false and A true",
        "A valuation making A true and some member of Γ false",
        "A valuation making every member of Γ true and A false"
      ],
      "feedback": [
        "This bans too much. A refuting case must make every premise true, not just one.",
        "False premises with a true conclusion are compatible with validity, so this does not refute anything.",
        "A true conclusion can never be part of a counterexample.",
        "Correct. Entailment fails exactly when some valuation makes all the premises true and the conclusion false."
      ],
      "answer": 3,
      "hint": "A refuting case must keep every premise in good standing."
    },
    {
      "slug": "table-disjunctive", "section": 2, "concept": "Truth tables", "difficulty": "intermediate",
      "question": "For P ∨ Q, ¬P ⊨ Q, which description of the truth table is correct?",
      "options": [
        "Exactly one row makes both premises true, and Q is true on it, so the argument is valid",
        "Exactly one row makes both premises true, and Q is false on it, so the argument is invalid",
        "Two rows make both premises true, and Q is false on one of them, so the argument is invalid",
        "No row makes both premises true, so the argument is invalid"
      ],
      "feedback": [
        "Correct. ¬P needs P false, and then P ∨ Q needs Q true, leaving only the row with P false and Q true.",
        "The only row that satisfies both premises has P false and Q true, so Q is not false there.",
        "¬P forces P to be false, and then P ∨ Q forces Q to be true. Only one row survives.",
        "Some row does satisfy both premises. And even if none did, the argument would count as valid, not invalid."
      ],
      "answer": 0,
      "hint": "Start from the premise that fixes a value on its own."
    },
    {
      "slug": "empty-premises", "section": 2, "concept": "Logical truth", "difficulty": "intermediate",
      "question": "What does ⊨ A, written with no premises, assert?",
      "options": [
        "A is true on at least one valuation",
        "A is true on every valuation",
        "A is true in the actual world",
        "A can be derived from no premises in a calculus"
      ],
      "feedback": [
        "That says only that A is satisfiable. Satisfiable formulas can also be false on other valuations.",
        "Correct. With no premises, any valuation is a candidate countervaluation, so A must be true on all of them. Such a formula is a tautology.",
        "Truth in the actual world is a weaker, contingent matter. A contingent truth is not a logical truth.",
        "That is what ⊢ A asserts. For classical propositional logic the two claims turn out to coincide, but they are different claims (section 8)."
      ],
      "answer": 1,
      "hint": "With nothing to satisfy, which valuations remain as possible counterexamples?"
    },
    {
      "slug": "deduction-theorem", "section": 2, "concept": "Deduction theorem", "difficulty": "advanced",
      "question": "For any formulas A, B and C, A, B ⊨ C holds exactly when which of the following holds?",
      "options": [
        "A → B ⊨ C",
        "A ⊨ B ∧ C",
        "A ⊨ B → C",
        "⊨ A ∧ B ∧ C"
      ],
      "feedback": [
        "Take A = P, B = Q, C = Q. Then P, Q ⊨ Q holds, but P → Q ⊨ Q fails: make P and Q both false.",
        "Take A = P, B = Q, C = P. Then P, Q ⊨ P holds, but P ⊨ Q ∧ P fails: make P true and Q false.",
        "Correct. This is the semantic deduction theorem: a premise moved across ⊨ becomes the antecedent of a conditional.",
        "Take A = P, B = Q, C = P. Then P, Q ⊨ P holds, but P ∧ Q ∧ P is not true on every valuation."
      ],
      "answer": 2,
      "hint": "Test each option on the instance A = P, B = Q, C = P and see which break."
    },
    {
      "slug": "find-countermodel", "section": 3, "concept": "Countermodels", "difficulty": "intermediate",
      "question": "Which valuation is a countervaluation for (P ∧ Q) → R, ¬R ⊨ ¬P ∧ ¬Q?",
      "options": [
        "P true, Q true, R false",
        "P true, Q false, R false",
        "P false, Q false, R false",
        "P false, Q false, R true"
      ],
      "feedback": [
        "Here P ∧ Q is true and R is false, so the first premise is false. This does not refute the argument.",
        "Correct. P ∧ Q is false, so the first premise is true; ¬R is true; and ¬P ∧ ¬Q is false because ¬P is false.",
        "The conclusion ¬P ∧ ¬Q is true here, so there is nothing for the valuation to refute.",
        "R is true here, so the second premise ¬R is false."
      ],
      "answer": 1,
      "hint": "Check the second premise first, then the first premise, then the conclusion."
    },
    {
      "slug": "forced-values", "section": 3, "concept": "Backward search", "difficulty": "advanced",
      "question": "You search for a countervaluation to (P ∨ Q) → R, ¬R ⊨ ¬P ∧ ¬Q by making ¬R true and the first premise true. What happens?",
      "options": [
        "R is false, so P and Q are forced false, which makes the conclusion true: no countervaluation",
        "R is false, but P ∨ Q may still be true, so P true with Q false gives a countervaluation",
        "R must be true for the first premise to hold, and then the conclusion can be made false",
        "Nothing is forced, so only the full eight-row table can settle whether the argument is valid"
      ],
      "feedback": [
        "Correct. A conditional with a false consequent is true only if its antecedent is false, and a disjunction is false only if both disjuncts are.",
        "If R is false and P ∨ Q is true, the first premise (P ∨ Q) → R is false.",
        "¬R is a premise, so R is false by stipulation.",
        "The values are forced step by step, which is why the backward search can be shorter than the table. The table would reach the same verdict."
      ],
      "answer": 0,
      "hint": "What must the antecedent be for a conditional with a false consequent to be true?"
    },
    {
      "slug": "failed-search", "section": 3, "concept": "Search and proof", "difficulty": "intermediate",
      "question": "You try three valuations for an argument and none is a countervaluation. What may you conclude?",
      "options": [
        "The argument is valid, since a counterexample would probably have appeared by now",
        "The argument is sound, since no valuation made a premise true and the conclusion false",
        "Nothing yet about validity, because the remaining valuations have not been ruled out",
        "The argument is invalid, because the search did not produce a proof"
      ],
      "feedback": [
        "Validity requires that no valuation refutes the argument, and a few failed tries do not establish that.",
        "Soundness would also require every premise to be true, which this search does not examine.",
        "Correct. Only an exhaustive check, or a search in which every step was forced, shows that no countervaluation exists.",
        "Failing to find a proof, or a counterexample, settles nothing about invalidity."
      ],
      "answer": 2,
      "hint": "Compare what you have examined with what the definition quantifies over."
    },
    {
      "slug": "inclusive-or", "section": 3, "concept": "Translation and faithfulness", "difficulty": "intermediate", "cumulative": true,
      "question": "Under an inclusive reading of “or,” the argument “Either the defendant is guilty or the witness lied; the witness lied; so the defendant is not guilty” is invalid. What does this show about the English argument?",
      "options": [
        "The English argument is invalid on every possible reading of the word “or”",
        "Its validity depends on whether the speaker's “or” is inclusive or exclusive",
        "The result is irrelevant to English arguments, because English is not truth-functional",
        "The English argument is valid, because the witness did in fact lie in the story"
      ],
      "feedback": [
        "On the exclusive reading, exactly one disjunct holds, so the witness's lying excludes guilt and the argument is valid.",
        "Correct. The formal result concerns the inclusive formalization, and the verdict on the English depends on this translation decision.",
        "The result bears on English arguments exactly to the extent that the translation is faithful, which is how formal tests apply to them.",
        "Validity does not depend on whether the premises are in fact true."
      ],
      "answer": 1,
      "hint": "Ask what changes if the speaker means “one or the other, but not both.”"
    },
    {
      "slug": "exclusive-or", "section": 4, "concept": "Truth-functional expressiveness", "difficulty": "intermediate",
      "question": "Which formula, using only ¬, ∧ and ∨, is true exactly when one of P and Q is true and the other false?",
      "options": [
        "(P ∧ Q) ∨ (¬P ∧ ¬Q)",
        "(P ∨ Q) ∧ (P ∧ Q)",
        "¬(P ∧ Q)",
        "(P ∧ ¬Q) ∨ (¬P ∧ Q)"
      ],
      "feedback": [
        "This is true when P and Q have the same value, so it expresses ↔, not exclusive or.",
        "This is equivalent to P ∧ Q, which is true only when both are true.",
        "This is also true when both are false, so it fails the exactly-one requirement.",
        "Correct. It describes the two valuations on which the function is true and joins them, following the general construction."
      ],
      "answer": 3,
      "hint": "List the valuations on which the formula should be true, then describe each one."
    },
    {
      "slug": "strengthening", "section": 4, "concept": "Material conditional", "difficulty": "advanced",
      "question": "Classical consequence validates P → R ⊨ (P ∧ Q) → R. Why do some philosophers take this to count against reading the ordinary “if” as →?",
      "options": [
        "Ordinary conditionals seem to fail it: a struck match lights, but a struck, soaked match may not",
        "The inference is invalid by truth table, so classical logic is internally inconsistent",
        "The material conditional is false in too many cases, so it rejects inferences that ordinary conditionals accept",
        "The conclusion needs a second premise about Q that the English version does not supply"
      ],
      "feedback": [
        "Correct. Because → validates strengthening the antecedent, translating “if” as → commits you to an inference most people reject.",
        "The inference is valid by truth table: if P → R and P ∧ Q are true, then P is true and so R is true.",
        "The material conditional is false in only one row. Its trouble is being true too often, not too rarely.",
        "The inference needs nothing about Q: a true antecedent P ∧ Q already makes P true."
      ],
      "answer": 0,
      "hint": "Think of a conditional claim that stops being plausible once an extra condition is added."
    },
    {
      "slug": "monotonicity", "section": 5, "concept": "Monotonicity", "difficulty": "intermediate",
      "question": "Why can adding a premise never destroy a classical entailment?",
      "options": [
        "An added premise is always already entailed by the premises that were there before",
        "Extra premises only shrink the valuations satisfying them all, so no countervaluation can appear",
        "An entailment's conclusion is always a tautology, and a tautology cannot be falsified by a premise",
        "Valuations are selected to favor the conclusion, so additional premises are simply ignored"
      ],
      "feedback": [
        "Added premises can be new information. The argument concerns what happens to the countervaluations, not whether the premise is redundant.",
        "Correct. Fewer valuations satisfy all the premises, so any countervaluation to the larger set would already have been one for the smaller set.",
        "Many entailments have contingent conclusions, such as P ∧ Q ⊨ P.",
        "Valuations are not selected at all; the definition quantifies over every valuation."
      ],
      "answer": 1,
      "hint": "Compare the valuations that satisfy the premises before and after the extra premise."
    },
    {
      "slug": "explosion", "section": 5, "concept": "Explosion", "difficulty": "intermediate",
      "question": "Why does P, ¬P ⊨ Q hold in classical logic?",
      "options": [
        "Q is a tautology, so it follows from any premises",
        "P and ¬P together are partly about Q, so Q is relevant to them",
        "Some valuation makes P and ¬P both true, and Q is true on every such valuation, so Q follows",
        "No valuation makes P and ¬P both true, so none makes them true while Q is false"
      ],
      "feedback": [
        "Q is an arbitrary letter, not a tautology. The entailment holds for a different reason.",
        "Relevance plays no role in classical consequence, and that is exactly what relevance logicians object to.",
        "No valuation makes both P and ¬P true.",
        "Correct. The premises are unsatisfiable, so there is no countervaluation and the entailment holds vacuously."
      ],
      "answer": 3,
      "hint": "Count the valuations that could possibly serve as counterexamples."
    },
    {
      "slug": "tarski-formality", "section": 6, "concept": "Tarski's definition", "difficulty": "intermediate",
      "question": "In Tarski's account, what is meant to capture the formality of logical consequence?",
      "options": [
        "Requiring every premise to be true in the actual world",
        "Insisting that the argument be written in a formal symbolic language",
        "Reinterpreting all non-logical vocabulary in every way, holding the logical vocabulary fixed",
        "Requiring the conclusion to be reachable from the premises by a finite sequence of rule-governed steps"
      ],
      "feedback": [
        "The actual truth of premises is irrelevant to validity.",
        "Symbolization helps exhibit form, but the formality in question is invariance under reinterpretation.",
        "Correct. Necessity comes from considering every model; formality comes from varying everything except the logical vocabulary.",
        "That describes derivability, the subject of section 8, not Tarski's way of capturing formality."
      ],
      "answer": 2,
      "hint": "Which part of the definition would let you swap “bachelor” for another word?"
    },
    {
      "slug": "logical-vocabulary", "section": 6, "concept": "Logical constants", "difficulty": "advanced",
      "question": "Why does the choice of logical vocabulary matter for the model-theoretic definition of consequence?",
      "options": [
        "Only logical vocabulary can be given a truth value, so the choice determines which sentences have truth values",
        "Which arguments count as valid depends on which words are held fixed when everything else is reinterpreted",
        "Tarski proved in 1936 that every word of a language is logical, so the choice is trivial",
        "The definition applies only to languages whose logical vocabulary is exactly the five connectives"
      ],
      "feedback": [
        "Truth values are assigned to sentences, whatever vocabulary they contain.",
        "Correct. Holding “bachelor” and “unmarried” fixed would make Tom's argument valid; reinterpreting them would not.",
        "Tarski left the question open in 1936 and later proposed permutation invariance as a test. He did not prove that all words are logical.",
        "The definition is general. Propositional logic is simply the case where the logical vocabulary is the connectives."
      ],
      "answer": 1,
      "hint": "Try the definition on “Tom is a bachelor, so Tom is unmarried” with and without “bachelor” held fixed."
    },
    {
      "slug": "soundness-completeness", "section": 7, "concept": "Soundness and completeness", "difficulty": "intermediate",
      "question": "A calculus derives every entailment, but it also derives some arguments that have countermodels. Which property does it have?",
      "options": [
        "Completeness without soundness",
        "Soundness without completeness",
        "Both soundness and completeness",
        "Neither soundness nor completeness"
      ],
      "feedback": [
        "Correct. Deriving every entailment is completeness; deriving some non-entailments violates soundness.",
        "Soundness would forbid deriving arguments that have countermodels.",
        "Deriving arguments with countermodels is incompatible with soundness.",
        "Deriving every entailment is exactly what completeness requires, so it has that property."
      ],
      "answer": 0,
      "hint": "Match each half of the description to the direction of implication between ⊢ and ⊨."
    },
    {
      "slug": "undecidable", "section": 7, "concept": "Decidability", "difficulty": "advanced",
      "question": "What did Church and Turing show in 1936 about first-order logic?",
      "options": [
        "Every first-order argument can be checked for validity by a truth table of finite size",
        "No complete derivation system for first-order logic can exist",
        "No mechanical procedure decides, for every argument, whether it is valid",
        "Some valid first-order arguments have no derivation in any sound calculus"
      ],
      "feedback": [
        "Truth tables do not apply to first-order sentences, and the 1936 results were negative.",
        "Gödel's completeness theorem (1930) shows that a complete system exists. The 1936 results concern decidability.",
        "Correct. Valid arguments have derivations that a search can find, but there is no general method that always recognizes invalidity.",
        "Completeness guarantees a derivation for every valid first-order argument."
      ],
      "answer": 2,
      "hint": "Separate the existence of a derivation from the existence of a procedure that always answers."
    },
    {
      "slug": "two-soundness", "section": 7, "concept": "Senses of soundness", "difficulty": "intermediate", "cumulative": true,
      "question": "A philosopher says, “My argument is sound.” Which claim does she make?",
      "options": [
        "Every derivation in the proof system she is using corresponds to a genuine entailment",
        "The argument is valid and all of its premises are true",
        "The argument is valid and its conclusion is true",
        "The argument has no countermodel under any translation of its sentences"
      ],
      "feedback": [
        "That is soundness of a calculus, a property of proof systems, not of a single argument.",
        "Correct. For an argument, soundness is validity plus true premises.",
        "A valid argument with false premises can have a true conclusion without being sound.",
        "Validity under one formalization does not make the premises true, and soundness requires true premises."
      ],
      "answer": 1,
      "hint": "Ask whether she is talking about one argument or about a whole proof system."
    },
    {
      "slug": "moral-transfer", "section": 8, "concept": "Confirmation versus entailment", "difficulty": "advanced", "cumulative": true, "cross": true,
      "question": "“If moral realism is true, moral disagreement can persist among well-informed people. It does persist. So moral realism is true.” Which response identifies the logical flaw?",
      "options": [
        "It affirms the consequent: realism false with disagreement present is a countermodel",
        "It denies the antecedent: nothing can be concluded from the falsity of a premise",
        "It is valid but unsound, since its second premise, that disagreement persists, is false",
        "It is invalid because disagreement could never persist among well-informed people if realism were true"
      ],
      "feedback": [
        "Correct. The form is P → Q, Q ⊨ P, and the valuation with P false and Q true refutes it.",
        "Denying the antecedent is a different fallacy (from P → Q and ¬P to ¬Q). This argument affirms the consequent.",
        "The argument is not valid, so the question of its soundness does not arise.",
        "The first premise says disagreement can persist if realism is true, so the argument does not assume otherwise."
      ],
      "answer": 0,
      "hint": "Write the form with P and Q, then look for a valuation on which P is false."
    },
    {
      "slug": "faithful-translation", "section": 8, "concept": "Formalization", "difficulty": "intermediate", "cumulative": true,
      "question": "A student finds a countervaluation for her formalization of an English argument and announces that the English argument is invalid. What is missing?",
      "options": [
        "A proof that the calculus she is using is both complete and sound",
        "A check that all of the premises are in fact true in the actual world",
        "A second countervaluation to confirm that the first one is correct",
        "A justification that the formalization is faithful to the English"
      ],
      "feedback": [
        "Completeness of a calculus is unrelated to whether a countervaluation refutes an argument.",
        "Invalidity does not depend on whether the premises are actually true.",
        "One countervaluation already refutes the formal argument; a second adds nothing.",
        "Correct. The verdict transfers from the formal argument to the English one only if the translation captures it."
      ],
      "answer": 3,
      "hint": "Consider what was assumed when the English sentences were turned into formulas."
    }
  ]
} /*END DATA*/;

  try {
    if (!previous) throw new Error("chapter data for " + id + " not found");
    const sectionCount = D.sections.length;
    if (sectionCount < 3) throw new Error("too few sections");
    D.sections.forEach(([title, paragraphs]) => {
      if (!title || !Array.isArray(paragraphs) || !paragraphs.length || !paragraphs.every(p => typeof p === "string" && p.trim()))
        throw new Error("malformed section " + title);
    });
    const known = new Set();
    for (const c of Object.values(revisions)) for (const q of [...(c.checks || []), ...(c.retiredChecks || [])]) known.add(q.id);
    const seen = new Set();
    D.questions.forEach((q, i) => {
      const qid = id + "-ed1-" + q.slug;
      if (seen.has(qid) || known.has(qid)) throw new Error("duplicate question id " + qid);
      seen.add(qid);
      if (!q.question.trim() || !q.hint.trim()) throw new Error("empty text in " + qid);
      if (![4, 5].includes(q.options.length) || new Set(q.options).size !== q.options.length) throw new Error("bad options in " + qid);
      if (q.feedback.length !== q.options.length) throw new Error("feedback mismatch in " + qid);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) throw new Error("bad answer in " + qid);
      if (!Number.isInteger(q.section) || q.section < 0 || q.section >= sectionCount) throw new Error("bad section in " + qid);
      if (!["foundational", "intermediate", "advanced"].includes(q.difficulty)) throw new Error("bad difficulty in " + qid);
      if (i && D.questions[i - 1].section > q.section) throw new Error("questions out of section order at " + qid);
    });
    D.visuals.forEach(v => {
      if (!v.alternative || !v.caption || v.section < 0 || v.section >= sectionCount || !v.rows.every(row => row.length === v.columns.length))
        throw new Error("malformed visual " + v.caption);
    });
    D.references.forEach(([, url]) => { if (new URL(url).protocol !== "https:") throw new Error("non-https reference " + url); });

    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(previous.sections));
    revisions[id] = {
      ...previous,
      objectives: D.objectives,
      sections: D.sections.map(([title, paragraphs]) => [title, paragraphs]),
      primaryReading: D.primaryReading,
      readingAnalysis: D.readingAnalysis,
      references: D.references,
      navigation: D.navigation,
      visuals: D.visuals,
      retiredChecks: [...(previous.retiredChecks || []), ...previous.checks],
      checks: D.questions.map(q => ({
        id: id + "-ed1-" + q.slug, section: q.section, concept: q.concept, question: q.question,
        answer: q.answer, options: q.options, feedback: q.feedback, hint: q.hint,
        difficulty: q.difficulty, cumulative: Boolean(q.cumulative), cross: Boolean(q.cross)
      }))
    };
  } catch (error) {
    console.error("The adv-logic-01 textbook overlay was not applied; the earlier version remains.", error);
  }
})();

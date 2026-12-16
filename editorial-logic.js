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

// December 16 teaching revision. Apply after the specialized logic reconstruction.
// Copy only changed fields. Earlier overlays and historical question objects stay intact.
(() => {
  "use strict";
  const revisions = window.PHILOSOPHY_REVISIONS;
  const originals = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED,
    ...(window.PHILOSOPHY_NEW_CHAPTERS || [])];
  function chapter(id) {
    const original = originals.find(c => c.id === id);
    if (!original) throw new Error("Missing chapter " + id);
    return { ...original, ...revisions[id] };
  }
  function patch(id, fields) {
    revisions[id] = { ...revisions[id], ...fields };
  }
  function review(id, first, last, section, title, prose) {
    const c = chapter(id);
    patch(id, { summary: [first, last], textbookNotes: [
      ...(c.textbookNotes || []), { section, title, prose: [prose] }
    ] });
  }

  review("intro-08",
    "A prisoner might predict the next shadow perfectly and still be wrong about what produces it. Plato separates success within a familiar practice from understanding the conditions that make its objects intelligible. The Sun concerns the source of intelligibility, the Line orders modes of cognition, and the Cave dramatizes what it costs to move between them.",
    "Turning toward the light initially makes the prisoner a worse judge of what is visible. So does returning to the darkness. These two failures look alike to an observer, yet call for different educational responses. The demand to return adds a political question. What can a city justly ask of a person whose education it made possible?",
    5, "Debate · Does insight confer authority?",
    "Imagine two cities with equally knowledgeable philosophers. One raised them at public expense with the expectation of service. In the other, they educated themselves despite official hostility. In Republic VII, 519c–520e, Socrates uses the circumstances of education to explain a difference in obligation. If that difference matters, superior insight alone cannot explain the duty to govern. Whether it establishes a right to govern is a further question.");
  review("intro-09",
    "Truth rules out a false belief counting as knowledge. Justification explains how a believer can have good reasons. Gettier separates those achievements by arranging for a justified conclusion to be true through a fact unrelated to the believer’s grounds.",
    "Different repairs target different relations. Safety concerns nearby error, sensitivity asks what the person would believe if the claim were false, and competence accounts ask whose ability explains success. A proposed repair also owes an explanation of ordinary knowledge acquired through other people.",
    4, "Concept · Holding the method fixed",
    "A conservator identifies an authentic coin among excellent replicas. If she used its color, she would have judged the replicas genuine too. If she used a reliable assay, she would have rejected them. The actual coin and verdict stay fixed. The nearby errors change with the method. A safety judgment therefore needs an account of which ways of forming a belief count as relevantly similar.");
  review("intro-10",
    "A skeptical possibility starts an argument. To threaten ordinary knowledge it needs a connection to what we claim to know. Closure provides one such connection when we know an implication and competently deduce its consequence while retaining our original knowledge.",
    "A skeptic and a Moorean can accept that connection and reverse the direction of argument. Other replies restrict closure, reconsider which alternatives matter, or ask how conversational standards change. Fallibility alone settles little until we explain why this particular source of possible error can be set aside.",
    4, "Argument · Where the disagreement moves",
    "Let H mean that I have hands and D that I am a handless subject undergoing a perfect simulation. Grant that knowing H would put me in a position to know that D is false by deduction. The skeptic denies the latter knowledge and infers that I lack the former. Moore’s defender begins with knowledge of H. Calling either argument valid leaves open which starting claim deserves greater confidence.");
  review("intro-11",
    "We can ask how someone acquired a concept, what justifies a judgment using it, and whether the judgment could have been false. A single answer about experience rarely resolves all three. Locke’s challenge to innateness and Hume’s challenge to inductive warrant therefore have different targets.",
    "Kant asks what a subject must contribute for experience of objects to be possible. Later disputes over necessity and the a priori make it especially important to specify whether a claim concerns a way of knowing, the meanings of expressions, or the ways things could be.",
    1, "Distinction · Learning a proof",
    "A child first encounters odd numbers through rows of counters. Two rows with one unpaired counter each can be joined by pairing the leftovers. The crucial step is seeing why the pairing works for arbitrary odd rows. A successful demonstration with seven and nine can prompt that insight. Its success on that occasion alone cannot warrant the universal claim.");
  review("intro-12",
    "An inventory of what exists depends on how we formulate our best account of the world. Quine’s test looks at what must be available as values of bound variables for a theory to be true. A paraphrase can change the apparent inventory, so it matters what the paraphrase preserves.",
    "Universals, material constitution and grounding pose different explanatory tasks. We can agree on which objects exist while disputing what makes them alike, what they could survive, or which facts depend on others. Economy earns its force through comparison of theories that explain the same phenomena.",
    1, "Method · The cost of a paraphrase",
    "Two roses share a color. A theorist who paraphrases this as ‘both roses are red’ avoids an explicit variable ranging over colors. Now consider ‘the roses share exactly three properties’. Can the same strategy preserve the counting claim? A local success in eliminating a noun leaves the more ambitious project of translating a whole theory open.");
  review("adv-method-01",
    "Reconstruction assigns inferential roles to claims. A missing premise may explain how a speaker reached a conclusion, but the interpreter must supply evidence for attributing it. The strongest defensible interpretation preserves the speaker’s problem and commitments.",
    "When two readings compete, locate the passage on which they predict different commitments. Separate your verdict on what the author meant from your assessment of how the argument could be improved.",
    6, "Method · Charge each reading its costs",
    "Suppose a speaker condemns deception because it damages trust, then excuses a harmless deception. Adding ‘every deception damages trust’ secures a broad inference at the price of conflict with the exception. Restricting the conclusion preserves the exception but narrows the thesis. Which cost matters depends partly on what the speaker was trying to establish.");
  review("adv-method-02",
    "A proposed analysis makes commitments in both directions. A case that satisfies the conditions while lacking the target challenges sufficiency. A genuine instance that lacks a condition challenges necessity.",
    "Disagreement over an example can expose a faulty analysis, an ambiguous description, or a difference in the project being pursued. Explain which use of the concept is at stake before deciding whether to repair a condition or revise the concept itself.",
    6, "Evidence · What a survey could settle",
    "Suppose speakers divide evenly over whether a coerced promise counts as a promise. That bears on a claim about uniform ordinary usage. It leaves open whether a theory of obligation should give coerced assurances the same normative force as voluntary ones. Moving between the two inquiries requires a premise about the authority of usage.");
  review("adv-method-03",
    "Reflective equilibrium permits revision of both principles and judgments about cases. Wider reflection introduces rival theories and relevant background beliefs, including evidence about how a settled judgment arose.",
    "A coherent set of beliefs can inherit one bias through many routes. Test the independence of those routes and record which commitments changed under criticism. Agreement among participants and justification for an individual remain distinct achievements.",
    6, "Objection · Agreement from a shared source",
    "Three judges endorse the same principle and offer apparently different examples. All three learned which cases were paradigmatic from one manual. Their agreement supplies weaker independent support than the number of examples suggests. A useful next case would be one the manual systematically excludes, chosen by a critic who disputes its organizing principle.");
  review("adv-logic-01",
    "Semantic consequence excludes a particular combination of truth values. A countermodel must make every premise true together and the conclusion false. A false conclusion by itself supplies too little information.",
    "A complete truth table settles propositional validity under the chosen translation. The adequacy of that translation and the actual truth of the premises remain separate. Soundness of a proof system connects derivability with consequence in one direction, completeness in the other.",
    3, "Technique · Make the conclusion fail first",
    "To test P → Q, R → Q, Q therefore P ∨ R, assign false to both P and R. The third premise requires Q to be true. Both conditionals now hold, so the assignment succeeds. The premises describe two sufficient routes to Q without saying that they exhaust its possibilities.");
  review("adv-logic-02",
    "A derivation records what each line depends on. Opening a subproof licenses local reasoning. Conditional introduction discharges an assumption and places the conditional outside the subproof.",
    "Check that each cited line remains accessible and matches the rule’s form. A closed subproof can justify a new claim through an appropriate rule even though its interior lines are unavailable for reiteration. Failure to find a proof leaves validity unsettled.",
    4, "Technique · Reopen the question of dependence",
    "Derive Q under the temporary assumption P using the premise P → Q. After closing the subproof, suppose Q is needed again. An independent premise P would let you derive Q afresh. The earlier occurrence of Q remains out of scope even when the very same formula becomes available by another route.");

  // Extend existing sections so section links and saved positions continue to resolve.
  function extend(id, additions) {
    const c = chapter(id);
    patch(id, { sections: c.sections.map(([title, paragraphs, ...rest], i) =>
      [title, [...paragraphs, ...(additions[i] || [])], ...rest]) });
  }
  extend("critical-13", [
    [
      "Consider a dispute about freedom. One speaker says, “If our choices have causes, we are not free.” Another replies, “I chose to stay because I wanted to help. That desire caused my choice, and I stayed freely.” It is tempting to replace each sentence with a letter and look for a contradiction. We first need to settle the unit of analysis. Is the first speaker making a claim about every choice or about the entire history of the universe? A single freely caused choice bears differently on those claims.",
      "Take the first reading and focus on the particular decision to stay. Let C mean that this decision had a cause and F that it was free. The first speaker is committed to C → ¬F in this instance. The reply offers C ∧ F. That combination makes the conditional false. The formalization shows exactly what would count against the claim. It leaves the harder philosophical question in view. Does acting from one’s own desire establish freedom in the sense the first speaker disputes?",
      "If the first speaker meant that the entire past together with natural laws fixes a unique future, C says too little. A cause might merely increase the probability of an outcome. Replace C with D for the stronger thesis and ask whether the reply supplies D. The very same example can be a counterexample to one thesis and irrelevant to the other. This is why a symbolization key belongs to the argument."
    ], [
      "The expression “We cannot have both complete predictability and freedom” invites a mistake about scope. For the moment read it as ruling out their joint occurrence in the case under discussion. With P for complete predictability and F for freedom, the relevant claim is ¬(P ∧ F). A completely unpredictable free decision is compatible with that claim. So is a predictable unfree one. Translating it as ¬P ∧ ¬F would exclude both possibilities. A stronger claim about what is possible in any circumstances would require an account of modality.",
      "A useful test is to find the smallest disagreement between translations. Give P the value true and F the value false. The conjunction inside the parentheses is false, so its negation is true. In the second formula the first conjunct ¬P is already false. One assignment is enough to separate the formulas. Agreement in one row, by contrast, would leave every other row to check.",
      "Now translate “Either the action was free or the agent was excused, but not both.” Write E for the agent’s being excused. Start with F ∨ E, which allows both. Add ¬(F ∧ E) as a second requirement. The resulting conjunction excludes the two extreme cases in which both claims have the same truth value. Remove the opening disjunction and a case in which neither holds slips back in."
    ], [
      "Compare “If the act was free, the agent understood it” with “The act was free only if the agent understood it.” Both rule out freedom together with a lack of understanding. If U represents understanding, both give F → U on this reading. A person who understands an action performed under coercion illustrates why U → F would add something substantial.",
      "Nested clauses make it worth delaying the choice of a main connective. Consider “If the act was free, then if it caused harm, the agent owes an explanation.” With H for harm and A for owing an explanation, write F → (H → A). To make it false, F must be true and H → A false. That requires H true and A false. The same three conditions make (F ∧ H) → A false. In classical propositional logic these formulas therefore agree on every assignment.",
      "Move the parentheses to obtain (F → H) → A. Imagine an unfree harmless act for which no explanation is owed. F → H is materially true because F is false, while A is false. The new conditional fails. The original claim placed no demand on that case. Reading a formula back into words often reveals the change before a table does."
    ], [
      "A critic proposes a further inference. If an agent is responsible, the agent understood the act or had a fair opportunity to learn about it. The agent did not understand the act. Therefore the agent had a fair opportunity to learn. Let R mean responsibility, U understanding and L a fair opportunity. The premises give R → (U ∨ L) and ¬U. The conclusion is L.",
      "Try to keep the premises and deny the conclusion. Setting L false and U false makes the disjunction false. Setting R false then makes the conditional true. Picture an agent who had no way to discover the danger and bears no responsibility. The premises allow precisely this possibility. The conclusion outruns them.",
      "Adding R would close the gap. It would also assume what a dispute over responsibility might be trying to settle. There is a less demanding repair. Retain the premises and conclude R → L. Under the temporary supposition R the disjunction follows, and ¬U leaves L. Once the supposition is withdrawn, the result is conditional. We have discovered a requirement for responsibility under the stated circumstances without deciding whether anyone meets it."
    ]
  ]);
  extend("critical-14", [
    [
      "Ask what someone accomplishes by giving a definition of knowledge. If knowing that a proposition is true requires believing it, a case of knowledge without belief defeats the requirement. A believer who happens to be mistaken provides no such case. That example bears on a different proposal, namely that belief suffices for knowledge.",
      "Use K for knowledge, B for belief, T for truth and J for justification, all concerning one proposition and one person at a fixed time. Suppose we grant K → B, K → T and K → J. We can collect the consequences into K → (B ∧ T ∧ J). Nothing about collecting them changes the direction of implication. The claim that the three conditions jointly suffice requires (B ∧ T ∧ J) → K.",
      "Imagine a proposed account that gets the first direction right but the second wrong. It will include all the genuine instances and some impostors. We call it too broad. If it excludes genuine instances, it is too narrow. A single account can have both defects when it admits the wrong cases and excludes some of the right ones."
    ], [
      "Consider the difference between an exception and an exemption from a single requirement. A library admits a researcher only if she presents a card or a letter. Let A mean admission, C a card and L a letter. The claim is A → (C ∨ L). A researcher who enters with a letter alone is consistent with the policy. She is a counterexample to A → C.",
      "Now suppose a colleague reads the rule as a promise of entry to everyone who presents either document. A person with a card may arrive when every seat is occupied. Denial of entry violates (C ∨ L) → A and leaves A → (C ∨ L) true. Before calling the decision inconsistent, ask whether the original wording made a promise.",
      "Change the text to “Anyone with a card is admitted unless the room is full.” Write F for a full room. On the weak exception reading, (C ∧ ¬F) → A. What if the room is full and a cardholder enters as another reader leaves? The formula makes no prediction while F holds. A prohibition on admission during that time would require a further clause. This distinction matters whenever ordinary speakers treat silence as permission or prohibition."
    ], [
      "A contrapositive is easier to remember by constructing the forbidden case. For A → (C ∨ L), a violation consists of admission without a card and without a letter. Thus (¬C ∧ ¬L) → ¬A has exactly the same violations. Writing (¬C ∨ ¬L) → ¬A would make the absence of either document disqualifying. The reader with a letter alone exposes the error.",
      "In empirical reasoning the status of a rule matters as much as its direction. Suppose that if a theory and an instrument assumption are both correct, a trace will appear. The trace fails to appear. Contraposition yields ¬(T ∧ I), equivalent to ¬T ∨ ¬I. To single out the theory we still need a defense of the instrument assumption. A valid inference can leave the most interesting explanatory question unresolved.",
      "The reverse problem arises when a trace does appear. A competing mechanism might produce it too. The trace may supply evidence for the theory even when it cannot establish the theory deductively. Deciding how much support it supplies calls for comparison with what rival explanations would lead us to expect."
    ], [
      "Return to the proposed analysis of knowledge. A normally reliable public clock stopped yesterday at two. By coincidence a visitor looks exactly at two today and forms a true belief about the time. Grant for the argument that she has ordinary justification for trusting the clock. If the coincidence prevents her from knowing, we have B, T and J together with ¬K. The joint sufficiency claim fails. None of the three necessity claims has been put under pressure by this example.",
      "A defender can dispute the grant of justification. Perhaps a belief based on a malfunctioning instrument lacks the right connection to the fact. This reply relocates the issue. We now need a reason for understanding justification in that way, together with an account of what warrants ordinary reliance on instruments when their mechanisms are hidden from us.",
      "Adding a fourth requirement excludes cases, so it can help with an analysis that is too broad. It cannot restore any genuine case already excluded by the first three conditions. Replacing a condition works differently. It may admit some cases while excluding others. A good repair should be tested against an old success as well as the example that provoked it."
    ]
  ]);
  extend("critical-15", [
    [
      "Take the claim that every promise creates a reason for action. We might write ∀x(Px → Rx), where the domain consists of acts, P marks promises and R marks acts that create a reason. A dispute can arise about R before we ever find a counterexample. Creating a reason may mean counting in favor of performance even when stronger reasons prevail. It may instead mean settling what one ought to do. A promise rightly broken in an emergency separates the two readings only if some reason to keep it survives.",
      "A proposed refutation must use the same predicate throughout. If the original claim concerns a reason that can be outweighed, showing that the agent ought to break the promise leaves the original claim open. Ask what further evidence would show that the promise supplied no reason at all. A case of coercion might be relevant, though it raises a second problem about what qualifies as a promise.",
      "There is also a difference between restricting a universal and asserting existence. If the only act in the domain is a greeting, ∀x(Px → Rx) is true because no act meets P. The assertion ∃x(Px ∧ Rx) is false. A speaker who wishes to affirm both needs both claims."
    ], [
      "Suppose each of two witnesses consulted at least one of two records. Ana consulted the ledger alone. Ben consulted the diary alone. The witnesses form the range for x and the records the range for y. Write Cxy for consultation. To check ∀x∃y Cxy, let a critic choose either witness. We can always name a record that person consulted. To check ∃y∀x Cxy we must name a record before the critic picks a witness. Whichever record we name, the critic can pick the other person.",
      "Changing a single fact reveals what the stronger claim requires. Let Ben consult the ledger as well. The ledger now works for both. The weaker claim remains true. This pair of models explains direction of entailment more effectively than a slogan about word order. Whenever one record works for everyone it also answers each individual challenge. The first model shows why the converse fails.",
      "A further distinction concerns numerical difference. Saying that each witness consulted a record allows both to consult the same one. To insist on different records for Ana and Ben, require ∃y∃z(Cay ∧ Cbz ∧ y ≠ z), with a and b naming the two witnesses. Even this permits some overlap if they consult additional records. Requiring no overlap would rule out any record consulted by both."
    ], [
      "Consider the argument that a verdict is unjust because the only witness was unreliable. A premise stating that every verdict relying solely on unreliable testimony is unjust supplies a possible bridge if we also know that the verdict relied solely on that testimony. Having only one witness does not settle whether there was physical evidence. Put the hidden restriction on the table before testing the inference.",
      "Suppose instead that the stated premise is U, the verdict relied solely on unreliable testimony, and the conclusion is J, the verdict is unjust. U → J suffices as an added premise. A more sweeping thesis that any use of unreliable testimony makes a verdict unjust would also work given the meaning of U. The speaker can reject that sweeping thesis and still defend the narrower inference. Sufficiency for a repair does not show that the speaker needs to accept that particular repair.",
      "To test a proposed necessary assumption, deny it while keeping the stated reasons fixed. Ask whether those reasons can still do the work claimed. A conclusion that happens to be true for an unrelated reason cannot rescue the original inference. Conversely, an argument that loses one route may retain a second independent route. Map the routes before deciding what the whole argument needs."
    ], [
      "The same care applies when evidence supports a conclusion by degree. Suppose two surviving letters attribute a doctrine to a teacher. If the letters are independent and each writer heard the teacher, agreement may be impressive. Learning that the second writer copied the first weakens the case for counting two sources. The doctrine might still be correctly attributed.",
      "Now discover that the first letter was written before the teacher was born. If the dates and identities are secure, that discovery rules out the first writer’s having heard the teacher in person. It has a different logical force from the discovery of copying. One result defeats a specific historical claim. The other reduces the independent support available for a broader interpretation.",
      "In the next stage of formal study, translate the claim that every surviving letter has a source and the claim that all surviving letters share a source. Then ask whether the truth of either statement settles the credibility of the source. The quantifiers tell us how witnesses can be distributed. Assessing their credibility requires further premises about the history of transmission."
    ]
  ]);

  patch("adv-logic-03", {
    primaryReading: { citation: "Magnus, Button, Trueman and Zach, forall x: Calgary, Part IV, especially the discussion of multiple generality. Compare the treatment of existential elimination in the first-order deduction chapters.",
      url: "https://forallx.openlogicproject.org/html/" },
    readingAnalysis: "Read the two quantifier orders aloud, pausing after the outer quantifier. In a relation where each object bears R only to itself, choose the witness permitted by each order. Then compare the deduction rule. A name introduced to reason about an unspecified witness cannot be carried into a conclusion that purports to identify it. Semantic dependence and restrictions on proof lines address related problems by different means."
  });
  extend("adv-logic-03", [[], [
    "A useful way to inspect an interpretation is to lay out its relation by rows. Take the domain {a, b, c}. Let a point to b, b to a and c to b. For each row there is at least one target. For each column we can find a missing entry. Thus ∀x∃y Rxy is true and ∃y∀x Rxy false. Add the pair (b,b) and column b becomes complete. The same object now witnesses every row. No change to the domain was needed.",
    "Negate the common-witness claim one quantifier at a time. ¬∃y∀x Rxy becomes ∀y¬∀x Rxy, which becomes ∀y∃x ¬Rxy. The missing row can depend on the column inspected. In the original model b fails to point to b, and a fails to point to a and to c. Demanding a single row missing every entry would be stronger. It would contradict the very fact that every row has a target."
  ], [], [
    "Why insist on a fresh name? Suppose we know that someone wrote an unsigned review and that Mira edited the issue. If we could choose Mira as the witness for authorship, we could infer that one person both wrote a review and edited the issue. An issue with exactly two contributors, one doing each job, refutes that inference. Even a new name becomes dangerous if we let a statement identifying it escape the subproof.",
    "There is a legitimate contrast. From ∃x Fx and ∀x(Fx → Hx) we can prove ∃x(Fx ∧ Hx). Inside the witness subproof combine Fa and Ha before using existential introduction. Both properties were established for the same witness. Starting instead with ∃x Fx and ∃x Hx would require two independent witness choices. One person could satisfy F and another H, leaving nobody who satisfies both."
  ]]);

  // Context accompanies an unchanged question in review, practice and exports.
  for (const [id, contexts] of Object.entries({
    "adv-logic-02": {
      scope: "Harbor proof. Premises 1. P → Q and 2. Q → R. Inside a subproof, 3. assume P, 4. derive Q, 5. derive R. Outside it, 6. conclude P → R by discharging P.",
      audit: "Harbor proof. Lines 1 and 2 give P → Q and Q → R. Line 3 assumes P."
    },
    "adv-logic-03": {
      q2: "Compare ∀x∃y Rxy (a witness for each object) with ∃y∀x Rxy (one common witness).",
      fresh: "Premises 1. ∃x Fx and 2. ∀x(Fx → Hx). In a subproof, 3. assume Fa with fresh a, 4. infer Fa → Ha, 5. infer Ha, 6. infer ∃x Hx. Outside, 7. conclude ∃x Hx by ∃E.",
      "empty-class": "Compare ∀x(Researcher(x) → ∃y(Journal(y) ∧ Cites(x,y))) with ∃y(Journal(y) ∧ ∀x(Researcher(x) → Cites(x,y)))."
    },
    "adv-research-02": { scope: "An author once defended the obligation to keep promises. A later work discusses threats and denies that a promise binds." }
  })) {
    patch(id, { checks: chapter(id).checks.map(q => {
      const context = contexts[q.id.slice(id.length + 1)];
      return context ? { ...q, context } : q;
    }) });
  }

  const site = "https://noumena000.github.io/Philosophy-Mastery/#";
  for (const [current, next] of [["critical-12", "critical-13"], ["critical-13", "critical-14"], ["critical-14", "critical-15"]]) {
    const navigation = chapter(current).navigation.filter(([, url]) => url !== site + next);
    patch(current, { navigation: [["Next chapter: " + chapter(next).title, site + next], ...navigation] });
  }
  window.PHILOSOPHY_PRE_DEC16 = {};
  // Each row pairs a choice with its own explanation. Historical indices never move.
  function item(id, key, section, concept, question, hint, answer, rows, replaces) {
    const c = chapter(id);
    const old = replaces && c.checks.find(q => q.id === id + "-" + replaces);
    if (replaces && !old) throw new Error("Unknown former question " + replaces);
    if (old && !window.PHILOSOPHY_PRE_DEC16[id]) {
      window.PHILOSOPHY_PRE_DEC16[id] = { checks: JSON.parse(JSON.stringify(c.checks)) };
    }
    const q = { id: id + "-dec16-" + key, section, concept, question, hint, answer,
      options: rows.map(row => row[0]), feedback: rows.map(row => row[1]),
      difficulty: old ? old.difficulty : "intermediate", cumulative: old ? old.cumulative : true,
      cross: old ? !!old.cross : false };
    patch(id, old ? { checks: c.checks.map(x => x === old ? q : x),
      retiredChecks: [...(c.retiredChecks || []), old] } : { checks: [...c.checks, q] });
  }
  const a = "critical-13", b = "critical-14", c = "critical-15";
  item(a,"cause",0,"Translation keys","A critic argues that a choice was caused by desire, so it was determined by the entire prior state and the laws. Which additional claim would bridge the gap?",
    "Ask whether the cause could merely change a probability.",2,[
    ["Every determined choice has some cause.","This runs from determination to causation."],
    ["A desire can influence a choice without fixing it.","That leaves determination open."],
    ["Desire-caused choices are fixed by that state and the laws.","This gives the required direction and strength."],
    ["A determined choice may still express the agent’s own desires.","This allows coexistence without establishing determination."]]);
  item(a,"scope",1,"Scope of negation","A critic denies that a theory is both simple (S) and accurate (A). Which assignment fits that denial but contradicts the stronger claim that it is neither?",
    "Look for a case that separates the two claims.",1,[
    ["S true, A true","That makes the conjunction true."],["S true, A false","One property survives, but the conjunction fails."],
    ["S false, A false","Both denials hold."],["No assignment separates them.","One true conjunct separates them."]]);
  item(a,"exclusive",1,"Exclusive alternatives","A panel may accept either argument or both. It must accept at least one. Which formula captures the allowed outcomes for A and B?",
    "Try accepting both, then try accepting neither.",0,[
    ["A ∨ B","Inclusive disjunction excludes just the empty choice."],["¬(A ∧ B)","This excludes the permitted double choice."],
    ["(A ∨ B) ∧ ¬(A ∧ B)","This adds exclusivity."],["A ↔ B","This allows neither and excludes exactly one."]]);
  item(a,"nested",2,"Nested conditionals","Which assignment falsifies P → (Q → R)?","Start with the outermost connective.",3,[
    ["P false, Q true, R false","The outer antecedent is false."],["P true, Q false, R false","The inner antecedent is false."],
    ["P true, Q true, R true","The inner consequent holds."],["P true, Q true, R false","The outer antecedent holds while its consequent fails."]]);
  item(a,"group",2,"Grouping","A claim says that if both consent C and understanding U hold, authorization A follows. Which formula gives the same truth conditions as (C ∧ U) → A?",
    "List the values needed for a violation.",1,[
    ["(C → U) → A","This fails when C and A are both false."],["C → (U → A)","Both fail exactly when C and U hold but A fails."],
    ["C ∧ (U → A)","This asserts C outright."],["A → (C ∧ U)","This reverses the direction."]]);
  item(a,"counter",3,"Countervaluation","Which assignment refutes the inference from R → (U ∨ L) and ¬U to L?",
    "Keep both premises true while denying the conclusion.",2,[
    ["R true, U false, L false","The conditional fails."],["R false, U true, L false","The second premise fails."],
    ["R false, U false, L false","The conditional and negation hold, but L fails."],["R true, U false, L true","The conclusion holds."]]);
  item(a,"repair",3,"Conditional repair","From P → (Q ∨ R) and ¬Q, which claim follows without assuming P?","Consider what would follow inside a temporary assumption.",0,[
    ["P → R","Under P, the disjunction holds and Q is excluded."],["R → P","R might hold without P."],
    ["P ∧ R","The premises leave P open."],["¬P ∨ ¬R","P and R could both hold."]]);
  item(b,"breadth",0,"Definitions","An analysis includes every genuine instance and also some impostors. Which diagnosis fits?","Ask which direction lets an impostor through.",1,[
    ["It excludes genuine instances.","The case rules that out."],["It is too broad.","Its conditions admit cases outside the target."],
    ["It fails in both directions.","No genuine instance was excluded."],["It supplies sufficient conditions.","An impostor defeats sufficiency."]]);
  item(b,"joint",0,"Joint conditions","If membership M requires payment P and requires registration R, which conclusion follows?",
    "Keep the direction of both requirements fixed.",3,[
    ["(P ∧ R) → M","There could be other requirements."],["(P ∨ R) → M","Neither is offered as enough."],
    ["M ↔ (P ∧ R)","The reverse direction needs support."],["M → (P ∧ R)","Each member meets both requirements."]]);
  item(b,"entry",1,"Alternatives","Entry requires a card or a letter. Which observation contradicts that rule on its inclusive reading?",
    "Focus on someone actually admitted.",0,[
    ["Entry with neither document.","Both routes are missing."],["Refusal despite showing both documents.","The rule promises no admission."],
    ["Entry after presenting only a letter.","A letter meets the requirement."],["Entry after presenting both documents.","The inclusive reading permits both."]]);
  item(b,"exception",1,"Exceptions","The only rule is (C ∧ ¬F) → A. A cardholder arrives while the room is full, so C and F hold. What follows about admission A?",
    "Evaluate the antecedent before interpreting the policy.",2,[
    ["The rule implies refusal.","An exception does not prohibit entry."],["The rule implies admission.","The antecedent needs ¬F too."],
    ["Either result fits.","The antecedent is false."],["The rule is contradicted already.","A violation requires a true antecedent."]]);
  item(b,"trace",2,"Testing a conjunction","A theory T and calibration assumption I together entail a trace. No trace appears. Which conclusion is warranted?",
    "Consider the possible sources of a failed prediction.",1,[
    ["T fails and I holds.","I might be the source of error."],["¬T ∨ ¬I","At least one conjunct must fail."],
    ["I fails and T holds.","T might be the source of error."],["Both assumptions fail.","The failure of one would suffice."]]);
  item(b,"clock",3,"Testing sufficiency","Grant that a visitor has a justified true belief from a stopped clock but lacks knowledge. What does the case challenge?",
    "Identify what the visitor has and what is missing.",2,[
    ["Truth is required for knowledge.","The case contains no knowledge without truth."],["Knowledge requires belief.","No knower lacks belief here."],
    ["Justified true belief suffices.","The proposed conditions hold without knowledge."],["Justification requires some evidence.","The clock supplies apparent evidence."]]);
  item(b,"narrow",3,"Repairing an analysis","A definition excludes a genuine instance. What must happen if we keep every original requirement and add another conjunct?",
    "Can a conjunction be true with a false conjunct?",3,[
    ["The instance now satisfies the definition.","The failed requirement remains."],["The definition admits more cases.","Adding a conjunct cannot enlarge the extension."],
    ["The definition loses another genuine case.","The new conjunct could be redundant."],["That instance stays excluded.","It still fails an original requirement."]]);
  item(c,"reason",0,"Predicate meaning","A promise gives a reason that can be outweighed. An emergency makes breaking it right. Which finding would refute the claim that every promise gives some reason to keep it?",
    "Separate the force of a reason from the final verdict.",0,[
    ["A genuine promise giving no such reason.","This meets the restriction and fails the predicate."],
    ["A stronger reason to help another person.","A weaker reason may remain."],["A permissible breach that the agent regrets.","Permission leaves open a defeated reason."],
    ["An assurance that never counted as a promise.","This falls outside the restricted class."]]);
  item(c,"empty",0,"Empty classes","The domain contains one greeting and no promises. Which pair gives the truth values of ∀x(Px → Rx) and ∃x(Px ∧ Rx), respectively, when P means promise?",
    "Look for a counterexample and a witness separately.",2,[
    ["True and true","The existential lacks a witness."],["False and true","There is neither a counterexample nor a witness."],
    ["True and false","No promise violates the universal and none witnesses the existential."],["False and false","A universal conditional need not have an instance of its antecedent."]]);
  item(c,"ledger",1,"Quantifier order","Ana consulted only a ledger and Ben only a diary. These are the only witnesses and records. Which single addition makes one record common to both?",
    "Track each record across the witnesses.",1,[
    ["Ana consults a new third record.","Ben has not consulted it."],["Ben consults the ledger.","Both have now consulted the ledger."],
    ["Ben consults the diary again.","Repetition leaves the relation unchanged."],["A third witness consults both records.","Ana and Ben still share none."]]);
  item(c,"overlap",1,"Identity","Ana consulted both L and D. Ben consulted D alone. L and D are distinct records. Which claim holds?",
    "Distinguish selecting different records from having disjoint sets.",3,[
    ["They share no record.","Both consulted D."],["Ben consulted more records than Ana.","Ben consulted one."],
    ["Each consulted exactly one record.","Ana consulted two."],["Different selections are possible.","Choose L for Ana and D for Ben."]]);
  item(c,"witness",2,"Unstated premises","A verdict had one witness, who was unreliable. A critic invokes a rule about verdicts based solely on unreliable testimony. Which fact supplies the missing restriction?",
    "Consider other possible grounds for the verdict.",0,[
    ["Only that testimony supported the verdict.","This excludes other grounds."],["The witness was the last person questioned.","Order leaves physical evidence open."],
    ["The judge questioned the witness at length.","Duration says little about other evidence."],["The witness was mistaken about a crucial detail.","This bears on reliability, already granted."]]);
  item(c,"copy",3,"Source dependence","Two letters support one attribution. The second simply copies the first. What does this discovery most directly undermine?",
    "Ask how many distinct routes led to the claim.",2,[
    ["The dating of the earlier letter.","Copying is compatible with the proposed dates."],["The truth of the attribution itself.","A true attribution can be copied."],
    ["Independent corroboration.","The second report inherits the first."],["Accurate transmission of the wording.","The copy could be exact."]]);
  item(c,"dates",3,"Historical inference","An authentic letter predates a teacher’s birth. Both dates are certain. What does this exclude?",
    "Consider the time at which the evidence was produced.",1,[
    ["The teacher later held the view in the letter.","An earlier view can be adopted later."],["The letter reports hearing that teacher in person before it was written.","The proposed encounter predates the teacher’s birth."],
    ["A later author copied words from the surviving letter into a commentary.","Later borrowing is possible."],["The letter describes a view also defended by someone else.","Independent agreement remains possible."]]);
  const ethics = "adv-normative-02";
  item(ethics,"rules",1,"Criterion and procedure","A theorist judges each act by its consequences but advises keeping promises as a rule because case-by-case forecasts are poor. What role does the rule play?",
    "Separate how to decide from how to evaluate.",1,[
    ["A criterion of rightness independent of outcomes.","Outcomes remain the ultimate test."],
    ["A practical guide to deliberation.","A reliable shortcut can serve an outcome-based standard."],
    ["An exception to evaluating acts by consequences.","The advice itself rests on likely consequences."],
    ["A definition of what counts as making a promise.","The advice concerns keeping an existing promise."]],"criterion");
  item(ethics,"exception",2,"Maxim formulation","A borrower plans to promise falsely whenever short of cash. The proposed maxim mentions the borrower’s unique name and birth date, neither of which motivates the plan. What is the main problem?",
    "Ask which features explain the proposed exception.",2,[
    ["The maxim describes a circumstance as well as an act.","Relevant circumstances belong in a maxim."],
    ["The maxim treats the borrower’s need as a motive.","The need really is part of this plan."],
    ["Irrelevant details conceal the operative policy.","The same reason would operate on other dates for other borrowers."],
    ["A universal test requires comparing the sums borrowed.","Nothing suggests that the amount explains this exception."]],"maxim");
  item(ethics,"agreement",3,"Convergent judgments","Three theorists endorse the same disclosure. One cites its effects, one a duty of honesty, and one the practical wisdom of a good friend. What does their agreement establish?",
    "Separate the act selected from the reasons for selecting it.",0,[
    ["Different grounds can support one verdict.","The reasons differ while the act stays fixed."],
    ["Honesty explains each theorist’s ultimate standard.","The first theorist appeals to effects."],
    ["The verdict will persist if disclosure becomes harmful.","Changing the effects could change the first judgment."],
    ["The theorists followed the same decision procedure.","Shared results leave the process unsettled."]],"plural");
  item("adv-bioethics-01","form",2,"Authorization","A capable patient freely authorizes a procedure orally after understanding the alternatives. An institutional rule separately requires a signed record, which is missing. Which judgment fits?",
    "Identify what the document is required for in this case.",3,[
    ["The missing signature defeats the evidence of understanding.","Understanding is independently stipulated."],
    ["Oral agreement meets the written documentation rule.","The rule specifically requires a signature."],
    ["The patient’s ability to decide depends on completing the form.","Capacity is already granted."],
    ["Authorization and procedural compliance diverge.","The patient made the decision, but the required record is missing."]],"oral");
  item("adv-ai-02","proxy",1,"Calibration","Within each group, 70% of people assigned a 0.7 participation score participate. The agency allocates by need. Which question about the measure remains?",
    "Distinguish the prediction target from the allocation goal.",3,[
    ["Does the observed rate equal 70% in the first group at that score?","That rate is given."],
    ["Is the observed rate the same across groups at that score?","All groups have the stated rate."],
    ["Does the score match the observed participation rate in this band?","The supplied rate equals the score."],
    ["Does participation adequately represent need?","Calibration concerns the predicted outcome. Its suitability needs separate justification."]],"calibration");
  item("adv-ai-02","contest",2,"Contestability","An applicant identifies a wrong entry in a record used to deny support. Which process gives an official the means to correct this decision?",
    "Trace what the official can change in the individual case.",1,[
    ["The official can explain the scoring rules and publish monthly error totals.","The incorrect record still stands."],
    ["The official can verify corrections and reverse the denial.","Both the evidence and its effect on this decision can be addressed."],
    ["The official can propose new training data for the next annual revision.","Future training leaves the denial untouched."],
    ["The official can forward objections to a panel limited to policy advice.","Advice alone supplies no authority to revise this result."]],"appeal");
  item("adv-ai-02","barriers",3,"Proxy choice","An agency gives scarce access support to people likely to participate without it. Its aim is to remove barriers. Which result most directly challenges the ranking?",
    "Compare participation without help with the difference help makes.",2,[
    ["High-ranked people participate frequently in the absence of support.","This confirms the prediction without measuring benefit."],
    ["Scores track past participation across several successive enrollment periods.","Stability leaves the effect of assistance open."],
    ["Low-ranked people gain the most access from support.","Low baseline participation may mark a removable obstacle."],
    ["Two independent models produce closely matching rankings for the same people.","Both could be predicting the wrong target."]],"primary");
})();

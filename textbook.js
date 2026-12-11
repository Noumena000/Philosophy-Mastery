// Shared vocabulary data and explicit introduction matching for every edition.
(() => {
  "use strict";
  const terms = [
    ["Philosophy","Reasoned inquiry into fundamental questions about reality, knowledge, reasoning and value.","intro-01"],
    ["Metaphysics","The study of fundamental features of reality, including existence, identity and possibility.","intro-01"],
    ["Epistemology","The study of knowledge, justified belief and their sources and limits.","intro-01"],
    ["Logic","The study of inference and the standards by which reasoning is evaluated.","intro-01"],
    ["Normative ethics","The study of standards of right action, goodness and moral obligation.","intro-01"],
    ["Applied ethics","The philosophical investigation of particular moral questions and practices.","intro-01"],
    ["Metaethics","The study of the nature, meaning and status of moral judgments and properties.","intro-01"],
    ["Political philosophy","The philosophical study of political authority, legitimacy, justice and freedom.","intro-01"],
    ["Aesthetics","The philosophical study of art and aesthetic experience and value.","intro-01"],
    ["Philosophy of mind","The study of the nature of mental phenomena, including consciousness.","intro-01"],
    ["Philosophy of language","The study of meaning, reference and linguistic communication.","intro-01"],
    ["Piety","In the context of Plato's Euthyphro, religiously appropriate conduct or devotion; its nature is disputed in the dialogue.","intro-01"],
    ["Descriptive questions","Questions about what is the case.","intro-01"],
    ["Conceptual questions","Questions about the meaning, structure or application of concepts.","intro-01"],
    ["Normative questions","Questions about what ought to be the case or what is justified or valuable.","intro-01"],
    ["Conceptual analysis","Investigation of the meaning, structure or conditions of application of a concept.","intro-01"],
    ["Counterexample","A case that falsifies a universal claim or exposes a problem in a proposed account.","intro-01"],
    ["Thought experiment","An imagined scenario designed to investigate a philosophical question.","intro-01",["intro-03","intro-06"]],
    ["Intellectual humility","Recognition of the limits of one's knowledge and openness to rational correction.","intro-01"],
    ["Ethics","The philosophical study of morality, right action, value and the good life.","intro-01"],
    ["Argument","A set of claims offered as reasons for a conclusion.","intro-01"],
    ["Personal identity","The philosophical problem of what makes a person the same person over time.","intro-01"],
    ["End","A goal for the sake of which something is done, whether it is valued for itself or for the sake of something further.","intro-02"],
    ["Means","An action, resource or step valued because it helps to achieve an end.","intro-02"],
    ["Eudaimonia","Greek term usually translated \u201chappiness\u201d or \u201cflourishing\u201d: living and faring well over a whole life rather than a passing feeling. Ancient schools disagreed about what it consists in.","intro-02"],
    ["Examined life","A life in which one's important beliefs, values and choices remain open to reasoned evaluation; the ideal Socrates defends at Apology 38a, whose exact demands are disputed.","intro-02"],
    ["Socratic problem","The difficulty of reconstructing the views of the historical Socrates, who wrote nothing, from the differing portraits of Plato, Xenophon, Aristophanes and Aristotle.","intro-02"],
    ["Socratic wisdom","Recognition of the limits of one's own knowledge, especially about the most important matters; in the Apology, not thinking one knows what one does not know.","intro-02"],
    ["Care of the soul","In Plato's Apology, attention to the condition of one's judgment, desires and character, which Socrates ranks above concern for wealth and reputation.","intro-02"],
    ["External goods","Goods that lie outside a person's character, such as wealth, honor, political power and friends. Whether they add to happiness independently of virtue is disputed.","intro-02"],
    ["Tacit consent","Agreement expressed through conduct, such as choosing to remain in a state, rather than through an explicit statement.","intro-02"],
    ["Political obligation","A moral duty, if there is one, to obey the laws of one's state because they are its laws.","intro-02"],
    ["Philosophical method","A way of investigating a philosophical question and evaluating the answers proposed to it, such as conceptual analysis, thought experiments or reflective equilibrium.","intro-03"],
    ["Necessary condition","A condition that must be met for something to hold: if it is absent, the thing is absent. Shown not to be necessary by a case of the thing without it.","intro-03"],
    ["Sufficient condition","A condition whose presence guarantees that something holds. Shown not to be sufficient by a case of the condition without the thing.","intro-03"],
    ["Pro tanto reason","A genuine consideration in favor of an action that may be outweighed by competing considerations without ceasing to count.","intro-03",["adv-method-01"]],
    ["Prima facie duty","In W. D. Ross's ethics, a feature of an act, such as keeping a promise, that makes it right unless a weightier consideration outweighs it; it continues to count when outweighed. Ross thought the name misleading.","intro-03"],
    ["Reflective equilibrium","A method of adjusting judgments about particular cases and general principles in the light of each other into a defensible fit; on wide accounts, also in the light of rival theories and background beliefs.","intro-03",["adv-method-03"]],
    ["Considered judgment","In Rawls's account, a judgment held with confidence and made with adequate information, when one is not upset or frightened and has nothing to gain either way.","intro-03",["adv-method-03"]],
    ["Wide reflective equilibrium","Reflective equilibrium that also tests judgments and principles against rival moral theories and relevant background beliefs, not only against each other.","intro-03",["adv-method-03"]],
    ["Historical interpretation","Investigation of what a text claims in its textual and intellectual context, including the problems and assumptions of its author and audience.","intro-03"],
    ["Argument reconstruction","Restating an author's reasons and conclusion explicitly, sometimes supplying unstated premises, while marking what the text does not itself support.","intro-03",["adv-method-01"]],
    ["Interpretive charity","Seeking the strongest reading of a position that the text and its context make plausible, without thereby agreeing with it.","intro-03",["adv-method-01"]],
    ["Premise","A claim offered as a reason in support of a conclusion.","intro-04"],
    ["Conclusion","The claim that an argument's premises are offered to support.","intro-04"],
    ["Enthymeme","An argument with an unstated premise. Aristotle used the word for a rhetorical deduction, which often omits premises the audience supplies.","intro-04"],
    ["Deductive validity","The property of an argument whose premises cannot all be true while its conclusion is false.","intro-04",["adv-logic-01"]],
    ["Sound argument","A deductively valid argument whose premises are all true; its conclusion must therefore be true.","intro-04"],
    ["Conditional","A claim of the form \u201cif P, then Q,\u201d stating that Q holds provided that P holds, without asserting either.","intro-04"],
    ["Antecedent","The \u201cif\u201d part of a conditional: P in \u201cif P, then Q.\u201d","intro-04"],
    ["Consequent","The \u201cthen\u201d part of a conditional: Q in \u201cif P, then Q.\u201d","intro-04"],
    ["Modus ponens","The valid pattern: if P then Q; P; therefore Q.","intro-04"],
    ["Modus tollens","The valid pattern: if P then Q; not Q; therefore not P.","intro-04"],
    ["Affirming the consequent","The invalid pattern: if P then Q; Q; therefore P. A true consequent does not guarantee a true antecedent.","intro-04"],
    ["Induction","In the sense used here, reasoning from observed cases to unobserved ones, which can give strong support without guaranteeing its conclusion.","intro-04"],
    ["Problem of induction","The question, from Hume, of how reasoning from observed to unobserved cases can be justified without relying on such reasoning itself. Hume spoke of reasoning from experience rather than of induction.","intro-04"],
    ["Abduction","Reasoning that proposes or favors a hypothesis because it would best explain the evidence; often called inference to the best explanation.","intro-04"],
    ["Rebutting defeater","In John Pollock's terms, a reason to think that a conclusion is false.","intro-04"],
    ["Undercutting defeater","In John Pollock's terms, a reason to doubt that some evidence supports a conclusion, without being a reason to think the conclusion false.","intro-04"],
    ["Virtue","Translates the Greek aret\u0113, excellence: what makes a thing good at what it does. In a person, qualities such as courage, justice, moderation, piety and wisdom.","intro-05"],
    ["Socratic method","Inquiry that examines beliefs through questions, answers and reasons, aiming to clarify a claim, its support and its fit with other commitments.","intro-05"],
    ["Elenchus","Socratic cross-examination or refutation: testing a respondent's claim by seeing whether it conflicts with other things the respondent accepts.","intro-05"],
    ["Equivocation","Using a word in different senses within one argument, so that the reasoning appears to connect when it does not.","intro-05"],
    ["Unity of the virtues","The thesis that the virtues cannot be possessed separately, or, more strongly, that they are a single kind of knowledge; discussed in Plato's Protagoras and Laches.","intro-05"],
    ["Aporia","Greek for having no way through: a state of puzzlement, often the point at which an inquiry ends without an agreed answer.","intro-05"],
    ["Idealization","A deliberate simplification that sets aside factors known to be present, such as friction, so that one relationship stands out clearly.","intro-06"],
    ["Logical possibility","Consistency with the rules of logic: a scenario is logically possible if describing it involves no contradiction.","intro-06"],
    ["Metaphysical possibility","Possibility given whatever necessities follow from the nature of things: broader than nomological possibility, and no broader than logical possibility.","intro-06"],
    ["Nomological possibility","Consistency with the actual laws of nature.","intro-06"],
    ["Epistemic possibility","Compatibility with what a particular person knows or with their evidence.","intro-06"],
    ["Philosophical zombie","An imagined being physically identical to a conscious human but lacking any conscious experience, used in arguments about whether consciousness is physical.","intro-06",["adv-mind-01"]],
    ["Justified true belief","A familiar analysis on which knowledge is belief that is both true and justified; Gettier cases suggest these conditions are not jointly sufficient.","intro-06",["intro-09"]],
    ["Disjunction","A statement joining alternatives with \u201cor\u201d; in the inclusive sense, true whenever at least one alternative is true.","intro-06"],
    ["Epistemic luck","Luck in how a belief comes to be true. Some forms, such as the coincidence in Gettier cases, seem incompatible with knowledge; others seem harmless.","intro-06",["intro-09","adv-epistemology-01"]],
    ["Gettier case","A case in which a person has a justified true belief that intuitively falls short of knowledge, usually because the belief is true by luck.","intro-06",["intro-09"]],
    ["Trolley problem","The problem, named by Judith Jarvis Thomson, of explaining why rescue cases with the same numbers of lives saved and lost seem to differ morally.","intro-06"],
    ["Doctrine of double effect","The principle that harm intended as an end or a means can be morally different from harm merely foreseen as a side effect, subject to conditions such as proportionality.","intro-06"],
    ["Intuition","In philosophy, a judgment that seems correct on considering a case or claim, before or apart from explicit argument; its evidential weight is disputed.","intro-06"],
    ["Veridical perception","Perception in which a real object or situation is presented accurately in the relevant way.","intro-07"],
    ["Illusion","An experience in which an object is present but appears to have a property or relation it lacks, such as a white wall that looks yellow under unusual light.","intro-07"],
    ["Hallucination","An experience as of an object or event, without the matching perceptual relation to any such object or event.","intro-07"],
    ["Sense-datum","On traditional theories, something we are immediately aware of that has the sensible qualities presented in experience, such as a yellow patch.","intro-07"],
    ["Argument from illusion","The argument that, since illusory and ordinary experiences cannot be sharply separated, we are never immediately aware of ordinary objects but only of sense-data.","intro-07"],
    ["Indirect realism","The view that physical objects exist independently of us but are perceived by way of awareness of something else, such as sense-data.","intro-07"],
    ["Intentionality","The directedness of a mental state toward an object, property or situation; not the everyday sense of acting on purpose.","intro-07"],
    ["Intentionalism","A family of theories that understand perceptual experience in terms of its representational content, the way it presents the world as being.","intro-07"],
    ["Phenomenal character","What it is like to have an experience.","intro-07"],
    ["Transparency of experience","The observation that attending to a visual experience seems to reveal features of the scene, not features of a private inner surface.","intro-07"],
    ["Naive realism","The view that in successful perception the ordinary objects perceived help make up the experience itself; the word naive is not a criticism.","intro-07"],
    ["Argument from hallucination","The argument that, because a hallucination can be indistinguishable from a real perception, the two share a basic nature that excludes any real object.","intro-07"],
    ["Disjunctivism","The view that a successful perception and an indistinguishable hallucination need not share the same basic kind of experience.","intro-07"],
    ["Common kind assumption","The assumption that perception, illusion and hallucination that cannot be told apart are experiences of the same basic nature.","intro-07"],
    ["Epistemological disjunctivism","The view that successful perception gives a kind of reason, such as seeing that a tree is present, that a deceptive experience lacks.","intro-07"],
    ["Factive","A ground or state is factive if its obtaining entails that the relevant proposition is true; seeing that p entails p.","intro-07"],
    ["Accessibility relation", "A binary relation determining which points count as alternatives to a world in a Kripke model.", "adv-logic-04"],
    ["Autonomous authorization", "Permission given through an appropriately informed and voluntary exercise of choice.", "adv-bioethics-01"],
    ["Countermodel", "Informally, a possible situation in which an argument's premises are true and its conclusion false; formally, a model satisfying the premises and falsifying the conclusion under the specified semantics.", "adv-logic-01", ["intro-04"]],
    ["Discharge", "A proof operation that closes an assumption's scope while licensing a conclusion that accounts for its dependency.", "adv-logic-02"],
    ["Empirical adequacy", "Correct representation of observable phenomena in the relevant sense of an account such as constructive empiricism.", "adv-science-01"],
    ["Epistemic injustice", "A wrong affecting someone in their capacity as a knower. Testimonial and hermeneutical injustice are prominent examples.", "adv-socialep-01"],
    ["Error theory", "In metaethics, a family of views holding that ordinary moral judgments aim to state truths yet systematically fail in the relevant respect.", "adv-metaethics-01"],
    ["Explosion", "The property of a consequence relation in which a contradictory pair entails an arbitrary conclusion.", "adv-logic-05"],
    ["Grounding", "A proposed relation of metaphysical dependence through which a fact obtains in virtue of others.", "adv-metaphysics-01"],
    ["Immanent critique", "A criticism that locates pressure within the commitments and practices of the standpoint under investigation.", "adv-kant-02"],
    ["Implicature", "Something communicated beyond what is said, often inferred from the speaker's choice among relevant utterances.", "adv-language-01"],
    ["Internal point of view", "Hart's standpoint of those who use rules as standards for action and criticism.", "adv-law-01"],
    ["Metatheoretical completeness", "The property that every consequence licensed by a specified semantics is derivable in the calculus.", "adv-logic-01"],
    ["Metatheoretical soundness", "The property that every derivability claim in the calculus expresses a genuine entailment under the specified semantics.", "adv-logic-01"],
        ["Quantifier scope", "The syntactic region in which a quantifier binds occurrences of its variable.", "adv-logic-03"],
        ["Rule of recognition", "On Hart's theory, the fundamental social rule supplying the criteria for recognizing valid law in a system.", "adv-law-01"],
    ["Safety", "An anti-luck condition under which the same way of forming a belief does not easily lead to false belief in nearby cases.", "adv-epistemology-01", ["intro-06"]],
    ["Supervenience", "A family of covariation theses under which differences of one kind require differences in a specified base.", "adv-metaphysics-01"],
    ["Underdetermination", "The condition in which a given body or class of evidence is compatible with more than one theory.", "adv-science-01"]
  ];
  function introductions(chapter, prose, seen) {
    const anchors = chapter.vocabularyIntroductions || {};
    const hits = [];
    for (const term of terms.filter(t => t[2] === chapter.id)) { // only the owning chapter bolds; t[3] lists other chapters that list it
      if (seen.has(term[0]) || !anchors[term[0]]) continue;
      // An editor selects the defining phrase, not the first incidental mention.
      const anchor = anchors[term[0]];
      const index = prose.toLowerCase().indexOf(anchor.toLowerCase());
      if (index < 0) continue;
      // Extend to the end of the word so that a plural or inflected form is bolded whole ("premises", not "premise" + "s").
      let end = index + term[0].length;
      while (end < prose.length && /[A-Za-z]/.test(prose[end])) end++;
      hits.push({ index, text: prose.slice(index, end), term });
    }
    hits.sort((a,b) => a.index - b.index || b.text.length - a.text.length);
    let end = -1;
    return hits.filter(hit => {
      if (hit.index < end) return false;
      end = hit.index + hit.text.length;
      seen.add(hit.term[0]);
      return true;
    });
  }
  window.PHILOSOPHY_TEXTBOOK = { terms, introductions };
})();

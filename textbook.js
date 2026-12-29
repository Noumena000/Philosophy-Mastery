// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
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

  // Context-specific supplemental vocabulary. Keep original introduction anchors intact.
  const supplementalTerms = [
  [
    "Form of the Good",
    "In Plato's Republic, the highest intelligible principle, presented as the source of knowledge and intelligibility.",
    "intro-08"
  ],
  [
    "Eikasia",
    "Image-thinking, the lowest cognitive condition on Plato's Divided Line, concerned with shadows and reflections.",
    "intro-08"
  ],
  [
    "Pistis",
    "Belief concerning ordinary visible objects, the second cognitive condition on Plato's Divided Line.",
    "intro-08"
  ],
  [
    "Dianoia",
    "Discursive thought, exemplified by mathematical reasoning from hypotheses on Plato's Divided Line.",
    "intro-08"
  ],
  [
    "Noesis",
    "Intellection, associated with dialectical inquiry into first principles on Plato's Divided Line.",
    "intro-08"
  ],
  [
    "Dialectic",
    "In Plato's Republic, inquiry that examines hypotheses and seeks their ultimate grounds rather than treating them as unquestioned starting points.",
    "intro-08"
  ],
  [
    "Factivity",
    "The requirement that if someone knows that a proposition is true, the proposition is true; this does not require an infallible method.",
    "intro-09",
    [
      "intro-10"
    ],
    [
      "factive"
    ]
  ],
  [
    "Infallibility",
    "Freedom from the possibility of error in the relevant respect; stronger than the factivity of an individual knowledge claim.",
    "intro-09",
    [
      "intro-10"
    ]
  ],
  [
    "Propositional knowledge",
    "Knowledge that a proposition is true, as distinguished from practical competence or acquaintance.",
    "intro-09"
  ],
  [
    "Knowledge-how",
    "Knowledge concerning how to perform an activity or exercise a competence; whether it reduces to propositional knowledge is disputed.",
    "intro-09"
  ],
  [
    "Propositional justification",
    "Having adequate grounds available for believing a proposition, regardless of whether one bases a belief on them.",
    "intro-09"
  ],
  [
    "Doxastic justification",
    "The epistemic standing of an actual belief appropriately based on its justificatory grounds.",
    "intro-09"
  ],
  [
    "No-false-lemmas account",
    "A proposed repair of justified true belief requiring that the belief not essentially depend on a false premise.",
    "intro-09",
    [],
    [
      "no-false-lemmas"
    ]
  ],
  [
    "Sensitivity",
    "Roughly, a belief that p is sensitive if the subject would not believe p in the relevant way were p false.",
    "intro-09",
    [
      "adv-epistemology-01"
    ]
  ],
  [
    "Process reliabilism",
    "The view that epistemic justification or knowledge depends in part on the truth-conduciveness of the process producing the belief.",
    "intro-09",
    [],
    [
      "reliabilism"
    ]
  ],
  [
    "Virtue epistemology",
    "Approaches explaining epistemic achievements through intellectual abilities, virtues or competent performance.",
    "intro-09"
  ],
  [
    "Knowledge-first",
    "An approach treating knowledge as explanatorily fundamental rather than reducing it to independently specified conditions.",
    "intro-09"
  ],
  [
    "Skepticism",
    "Philosophical inquiry challenging whether knowledge or justification is available in a particular domain; it need not assert that every belief is false.",
    "intro-10"
  ],
  [
    "Fallibilism",
    "The view that knowledge or justification can be attained without excluding every possibility of error.",
    "intro-10"
  ],
  [
    "Deductive closure",
    "The principle that knowledge is preserved through suitably competent deduction of known consequences.",
    "intro-10",
    [
      "intro-09"
    ],
    [
      "closure principle",
      "closure argument"
    ]
  ],
  [
    "Contextualism",
    "In epistemology, the view that standards governing knowledge attributions vary with conversational context.",
    "intro-10",
    [],
    [
      "contextualists"
    ]
  ],
  [
    "A priori",
    "Knowable or justifiable independently of substantive experiential evidence for its truth; this need not exclude experience in acquiring concepts.",
    "intro-11",
    [
      "adv-kant-01"
    ]
  ],
  [
    "A posteriori",
    "Knowable or justifiable through substantive experiential evidence.",
    "intro-11"
  ],
  [
    "Innate ideas",
    "Ideas or conceptual resources claimed to arise from the mind's native constitution rather than being wholly acquired from experience.",
    "intro-11",
    [],
    [
      "innate principles"
    ]
  ],
  [
    "Rationalism",
    "Views emphasizing intellectual capacities as sources of knowledge not wholly dependent on experience.",
    "intro-11"
  ],
  [
    "Empiricism",
    "Views emphasizing experience as a source of concepts, evidence or knowledge.",
    "intro-11"
  ],
  [
    "Universals",
    "Repeatable properties or relations that distinct particulars may instantiate, according to realism about universals.",
    "intro-12"
  ],
  [
    "Numerical identity",
    "The relation each thing bears only to itself; distinct things may be qualitatively alike without being numerically identical.",
    "intro-12"
  ],
  [
    "Parsimony",
    "Economy in posited entities, kinds or assumptions, balanced against explanatory adequacy.",
    "intro-12"
  ],
  [
    "Conceptual engineering",
    "Deliberate evaluation and revision of concepts in light of theoretical or practical purposes.",
    "adv-method-02"
  ],
  [
    "Explicandum",
    "In Carnapian explication, the imprecise concept to be clarified or replaced for a specified purpose.",
    "adv-method-02"
  ],
  [
    "Empirical realism",
    "For Kant, the view that spatial objects are real as objects of possible experience, rather than private mental inventions.",
    "adv-kant-01"
  ],
  [
    "Transcendental idealism",
    "Kant's view that space and time characterize objects as they appear under our forms of intuition, not things considered independently of those conditions.",
    "adv-kant-01"
  ],
  [
    "Contractualism",
    "Moral theories assessing principles by their justifiability to individuals; Scanlon's version appeals to reasonable rejection.",
    "adv-normative-01"
  ],
  [
    "Reasonable rejection",
    "In Scanlonian contractualism, the test of whether individuals have adequate reasons to reject a principle in comparison with alternatives.",
    "adv-normative-01"
  ],
  [
    "Systems reply",
    "A response to Searle's Chinese Room that attributes any understanding to the organized whole rather than to its individual operator.",
    "adv-ai-01"
  ],
  [
    "Physicalism",
    "The metaphysical view that mental phenomena are physical or appropriately dependent on the physical; formulations differ.",
    "adv-mind-01"
  ],
  [
    "Knowledge argument",
    "The argument, exemplified by Frank Jackson's Mary case, that complete physical information may leave out knowledge of phenomenal experience.",
    "adv-mind-01"
  ],
  [
    "No-self",
    "Buddhist analyses rejecting an enduring independent self of the kind ordinarily appropriated as 'I' or 'mine'; not a denial of conventional persons.",
    "adv-comparative-01"
  ],
  [
    "Content-independent reasons",
    "Reasons arising from an authoritative source or procedure rather than solely from the merits of the particular action prescribed.",
    "adv-research-01"
  ],
  [
    "Ring of Gyges",
    "Plato's imagined case of invisibility and impunity, used by Glaucon to challenge Socrates to show why justice is valuable in itself.",
    "adv-ancient-01",
    [
      "intro-06"
    ]
  ],
  [
    "Phenomenology",
    "Investigation of experience as it is given, including structures through which objects are presented.",
    "adv-phenomenology-01",
    [
      "intro-07"
    ]
  ],
  [
    "Epoché",
    "Husserl's methodological suspension of the ordinary positing of the world's existence in order to investigate how it is given in experience.",
    "adv-phenomenology-01"
  ],
  [
    "Omnipotence",
    "Unlimited or maximal power, commonly understood as power to bring about all genuinely possible states of affairs consistent with the relevant account.",
    "adv-religion-01"
  ],
  [
    "Theodicy",
    "An account intended to justify God's permission of evil; distinct from a defense that seeks only to establish compatibility.",
    "adv-religion-01"
  ],
  [
    "Artworld",
    "The historically and socially situated practices, theories and institutions within which objects may be understood and classified as art.",
    "adv-aesthetics-01"
  ],
  [
    "Cluster theory",
    "An account that characterizes a category through a group of features without requiring every instance to have each feature.",
    "adv-aesthetics-01"
  ],
  [
    "Indoctrination",
    "Formation of belief in a way that improperly insulates commitments from critical examination or undermines intellectual autonomy.",
    "adv-education-01"
  ],
  [
    "Testimonial injustice",
    "In Miranda Fricker's account, a credibility deficit imposed on a speaker because of identity prejudice.",
    "adv-socialep-01"
  ],
  [
    "Hermeneutical injustice",
    "Structural disadvantage in the shared interpretive resources through which people understand and communicate their experiences.",
    "adv-socialep-01"
  ],
  [
    "Original position",
    "Rawls's hypothetical device for representing fair conditions of choice of principles for society's basic structure.",
    "adv-politics-01"
  ],
  [
    "Veil of ignorance",
    "The informational restriction excluding knowledge of one's particular social position, talents and conception of the good in Rawls's original position.",
    "adv-politics-01",
    [],
    [
      "veil"
    ]
  ],
  [
    "Cogito",
    "Descartes' insight that the thinker cannot doubt their own existence while thinking; often expressed as 'I think, therefore I am.'",
    "adv-earlymodern-01"
  ],
  [
    "Interpretive hypothesis",
    "A proposed explanation of the meaning or argumentative role of a text, assessable against textual evidence and competing readings.",
    "adv-research-02",
    [],
    [
      "hypothesis"
    ]
  ],
  [
    "Structuralism",
    "In philosophy of mathematics, the view that mathematical objects are understood through their positions in structures rather than through an independent intrinsic nature.",
    "adv-math-01",
    [],
    [
      "structuralist"
    ]
  ],
  [
    "Inclusive care",
    "A Mohist ideal of extending morally relevant concern beyond one's own family or state; its implications for equal treatment are debated.",
    "adv-chinese-01"
  ],
  [
    "Likelihood ratio",
    "In Bayesian inference, the ratio of the probability of evidence under one hypothesis to its probability under a rival hypothesis.",
    "adv-logic-06"
  ],
  [
    "Conditional independence",
    "Independence of two events given a specified condition or hypothesis; it licenses certain factorizations of conditional probabilities.",
    "adv-logic-06"
  ],
  [
    "Rigid designator",
    "An expression designating the same object in every possible world in which that object exists, under a standard characterization.",
    "adv-language-02"
  ],
  [
    "Semantic externalism",
    "The view that aspects of linguistic or mental content depend on factors in the physical or social environment.",
    "adv-language-02"
  ],
  [
    "Analogical reasoning",
    "Reasoning from relevant similarities between cases, requiring an account of why those similarities support the conclusion.",
    "adv-law-02"
  ],
  [
    "Precedent",
    "An earlier decision whose rationale or authority may constrain later decisions in relevantly similar cases.",
    "adv-law-02"
  ],
  [
    "Utilitarianism",
    "A consequentialist family of moral theories emphasizing aggregate utility or well-being in evaluating actions or rules.",
    "adv-normative-02"
  ],
  [
    "Virtue ethics",
    "Ethical theories giving explanatory priority to virtues, character, practical wisdom and living well.",
    "adv-normative-02"
  ],
  [
    "Maxim",
    "In Kantian ethics, a subjective principle of action, often specified by circumstances, proposed action and end.",
    "adv-normative-02"
  ],
  [
    "Presentism",
    "The metaphysical view that only present things exist in the relevant unrestricted sense.",
    "adv-metaphysics-02"
  ],
  [
    "Eternalism",
    "The metaphysical view that past, present and future entities or events exist, not merely those at the present time.",
    "adv-metaphysics-02"
  ],
  [
    "Temporal parts",
    "Parts of an object that occupy particular temporal portions of its existence, central to perdurantist accounts of persistence.",
    "adv-metaphysics-02"
  ],
  [
    "Calibration",
    "For a probabilistic score, agreement between predicted probabilities and observed outcome frequencies in the specified population and conditions.",
    "adv-ai-02",
    [],
    [
      "calibrated"
    ]
  ],
  [
    "Proxy",
    "A measurable indicator used in place of a target that is harder to observe directly; suitability requires independent justification.",
    "adv-ai-02"
  ],
  [
    "Essence",
    "What a thing is, as distinguished in some metaphysical accounts from whether or that it exists.",
    "adv-medieval-01"
  ],
  [
    "Necessary through another",
    "In Ibn Sīnā's metaphysics, the status of an existent that is possible in itself but whose existence is necessitated by its cause.",
    "adv-medieval-01"
  ],
  [
    "Pervasion",
    "In Nyāya inference, the appropriate invariant relation connecting an inferential sign to the property inferred.",
    "adv-indian-01"
  ],
  [
    "Moral standing",
    "The status in virtue of which a being's interests or claims merit moral consideration in their own right.",
    "adv-african-01",
    [
      "adv-bioethics-02"
    ]
  ],
  [
    "Tableau",
    "A branching proof or model-search procedure decomposing formulas according to rules preserving satisfiability.",
    "adv-logic-07"
  ],
  [
    "Preferred indifferents",
    "In Stoic ethics, things such as health normally worth selecting but not good in the strict sense in which virtue is good.",
    "adv-ancient-02"
  ],
  [
    "Function argument",
    "Aristotle's argument connecting human good with excellent performance of the characteristic human activity involving reason.",
    "adv-ancient-02"
  ],
  [
    "Confidentiality",
    "An obligation to protect entrusted information from unauthorized disclosure, subject to justified limits or exceptions.",
    "adv-bioethics-02"
  ],
  [
    "Benefit maximization",
    "A distributive approach prioritizing the greatest total benefit under a specified measure; distinct from priority to those worst off.",
    "adv-bioethics-02"
  ]
];
  const sharedLookup = {
  "Safety": [
    "intro-09"
  ],
  "Conceptual analysis": [
    "adv-method-02"
  ],
  "Counterexample": [
    "adv-method-02"
  ],
  "Intentionality": [
    "adv-phenomenology-01",
    "adv-ai-01"
  ],
  "Personal identity": [
    "adv-comparative-01"
  ],
  "Eudaimonia": [
    "adv-ancient-02"
  ],
  "Countermodel": [
    "adv-logic-07"
  ],
  "Grounding": [
    "intro-12"
  ],
  "Disjunction": [
    "adv-logic-07"
  ],
  "Rebutting defeater": [
    "intro-09",
    "adv-socialep-01"
  ],
  "Undercutting defeater": [
    "intro-09",
    "adv-socialep-01"
  ]
};
  const criticalThinkingTerms = [
  [
    "Critical thinking",
    "Disciplined examination of beliefs and judgments through relevant reasons, evidence and standards of correction.",
    "critical-01"
  ],
  [
    "Intellectual autonomy",
    "Responsible exercise of one's own judgment, compatible with reasoned reliance on others.",
    "critical-01"
  ],
  [
    "Epistemic reason",
    "A consideration that supports believing a proposition to be true.",
    "critical-02"
  ],
  [
    "Practical reason",
    "A consideration that counts in favor of acting in a particular way.",
    "critical-02"
  ],
  [
    "Suspension of judgment",
    "Withholding acceptance and rejection of a proposition when one's grounds do not warrant settling it.",
    "critical-02",
    [],
    [
      "suspend judgment"
    ]
  ],
  [
    "Linked argument",
    "An argument whose premises work together to provide the intended support.",
    "critical-03"
  ],
  [
    "Convergent argument",
    "An argument containing distinct lines of support for the same conclusion.",
    "critical-03"
  ],
  [
    "Inductive strength",
    "The degree to which an argument's premises make its conclusion reasonable without guaranteeing it.",
    "critical-04"
  ],
  [
    "Fallacy",
    "A defect in reasoning that undermines the support an argument appears to provide.",
    "critical-05"
  ],
  [
    "Ad hominem",
    "An argument that inappropriately substitutes an attack on a person for a relevant assessment of their claim.",
    "critical-05"
  ],
  [
    "Straw man",
    "A misrepresentation of an actual position in order to attack a different, easier target.",
    "critical-05"
  ],
  [
    "False dilemma",
    "An argument that treats insufficiently justified alternatives as exhaustive.",
    "critical-05"
  ],
  [
    "Circular reasoning",
    "Reasoning whose offered grounds depend on accepting the very claim they are supposed to establish.",
    "critical-05"
  ],
  [
    "Confirmation bias",
    "A tendency to seek, interpret or retain information in ways that favor existing beliefs.",
    "critical-06"
  ],
  [
    "Motivated reasoning",
    "Reasoning influenced by desires, interests or identity-related commitments, potentially distorting evaluation.",
    "critical-06"
  ],
  [
    "Availability heuristic",
    "Judging frequency or plausibility partly by how readily examples come to mind.",
    "critical-06"
  ],
  [
    "Anchoring",
    "The influence of an initial value on later estimates, even when the initial value may be irrelevant.",
    "critical-06"
  ],
  [
    "Heuristic",
    "An economical strategy for making judgments that can be useful but does not guarantee correctness.",
    "critical-06",
    [],
    [
      "heuristics"
    ]
  ],
  [
    "Correlation",
    "An association between variables; it does not by itself identify a causal relationship.",
    "critical-07"
  ],
  [
    "Confounder",
    "A factor that can distort an estimated causal relationship because of its associations with exposure and outcome.",
    "critical-07"
  ],
  [
    "Counterfactual comparison",
    "Comparison of what actually occurred with what would occur under a specified alternative circumstance.",
    "critical-07"
  ],
  [
    "Base rate",
    "The underlying prevalence of an event or condition in the population under consideration.",
    "critical-08"
  ],
  [
    "Conditional probability",
    "Probability of an event given that a specified condition obtains.",
    "critical-08",
    [],
    [
      "conditional probabilities"
    ]
  ],
  [
    "Expected value",
    "The sum of possible numerical outcomes weighted by their probabilities.",
    "critical-08"
  ],
  [
    "Expected utility",
    "The probability-weighted evaluation of possible outcomes using a utility measure.",
    "critical-08"
  ],
  [
    "Framing",
    "Presentation that makes some aspects of a matter more salient than others, potentially affecting judgment.",
    "critical-09"
  ],
  [
    "Ambiguity",
    "The availability of more than one meaning or interpretation for an expression.",
    "critical-09"
  ],
  [
    "Testimony",
    "Information conveyed by another person or source and accepted in virtue of that report.",
    "critical-10"
  ],
  [
    "Source independence",
    "The extent to which reports supply distinct evidential support rather than merely repeating a common source.",
    "critical-10"
  ],
  [
    "Misinformation",
    "False or misleading information, regardless of whether deception was intended.",
    "critical-10"
  ],
  [
    "Disinformation",
    "False or misleading information communicated with deliberate deceptive intent.",
    "critical-10"
  ],
  [
    "Provenance",
    "The origin and evidential history of a claim, document or other item of information.",
    "critical-10"
  ],
  [
    "First-order evidence",
    "Evidence bearing directly on the truth or falsity of a proposition.",
    "critical-11"
  ],
  [
    "Higher-order evidence",
    "Evidence concerning the quality of one's inquiry, reasoning or assessment of first-order evidence.",
    "critical-11"
  ],
  [
    "Epistemic peer",
    "A person comparably well positioned to evaluate a particular question in evidence and relevant competence.",
    "critical-11"
  ],
  [
    "Conciliationism",
    "A family of views according to which certain disagreements, especially among epistemic peers, rationally call for reduced confidence or revision.",
    "critical-11",
    [],
    [
      "conciliationist"
    ]
  ],
  [
    "Normative premise",
    "A premise about what is good, right, permissible or otherwise worth doing, used to support an evaluative conclusion.",
    "critical-12"
  ],
  [
    "Reversibility",
    "The extent to which an action or policy can be undone or corrected if its results prove undesirable.",
    "critical-12",
    [],
    [
      "reversible"
    ]
  ],
  [
    "Intellectual virtue",
    "A disposition that helps a person inquire well, such as intellectual courage, humility or perseverance.",
    "critical-01",
    [],
    [
      "intellectual virtues"
    ]
  ],
  [
    "Intellectual courage",
    "Willingness to confront significant intellectual difficulties or unwelcome evidence for good reasons.",
    "critical-01"
  ],
  [
    "Intellectual charity",
    "An effort to understand another person's reasoning in a fair and defensible form without misrepresenting it.",
    "critical-01"
  ],
  [
    "Foundationalism",
    "A family of views according to which some justified beliefs do not depend for their justification on inference from further beliefs.",
    "critical-02",
    [],
    [
      "foundationalists"
    ]
  ],
  [
    "Coherentism",
    "A family of views emphasizing relations of coherence among beliefs as a basis of epistemic justification.",
    "critical-02",
    [],
    [
      "coherentists"
    ]
  ],
  [
    "Reliabilism",
    "A family of theories that connects justification or knowledge with reliable, truth-conducive belief-forming processes.",
    "critical-02",
    [],
    [
      "reliabilist"
    ]
  ],
  [
    "Burden of proof",
    "A responsibility to supply adequate grounds for a claim in a particular context of inquiry.",
    "critical-02"
  ],
  [
    "Intermediate conclusion",
    "A claim supported by earlier premises that in turn serves as a premise for a further conclusion.",
    "critical-03"
  ],
  [
    "Internal criticism",
    "Evaluation that challenges a position using commitments or standards accepted within that position.",
    "critical-03"
  ],
  [
    "External criticism",
    "Evaluation that challenges a position using premises or standards it need not already accept.",
    "critical-03"
  ],
  [
    "Denying the antecedent",
    "The invalid inference from if P then Q and not P to not Q.",
    "critical-04"
  ],
  [
    "Genetic fallacy",
    "Inappropriately evaluating a claim from its origin when that origin does not warrant the evaluation.",
    "critical-05"
  ],
  [
    "Slippery slope",
    "Reasoning that a step will lead to further consequences; defective when the relevant links are inadequately supported.",
    "critical-05"
  ],
  [
    "Hasty generalization",
    "A generalization whose scope or confidence exceeds what the sample or observations warrant.",
    "critical-05"
  ],
  [
    "Fallacy of composition",
    "An unwarranted inference from properties of parts to a corresponding property of the whole.",
    "critical-05"
  ],
  [
    "Fallacy of division",
    "An unwarranted inference from a property of a whole to a corresponding property of its parts.",
    "critical-05"
  ],
  [
    "Appeal to ignorance",
    "Treating failure to establish a proposition as sufficient evidence for its contrary without an appropriate evidential basis.",
    "critical-05"
  ],
  [
    "Fallacy fallacy",
    "Treating a defect in an argument for a claim as proof that the claim itself is false.",
    "critical-05"
  ],
  [
    "Representativeness heuristic",
    "Judging probability partly by how closely a case resembles a familiar class or prototype.",
    "critical-06"
  ],
  [
    "Reverse causation",
    "A situation where the proposed outcome influences the proposed cause, rather than only the other way around.",
    "critical-07"
  ],
  [
    "Selection bias",
    "Distortion arising when the process determining which cases are observed or included makes the comparison unrepresentative or otherwise misleading.",
    "critical-07"
  ],
  [
    "Internal validity",
    "The credibility of a study's inference about the relationship or causal effect within the study's setting.",
    "critical-07"
  ],
  [
    "External validity",
    "The extent to which a study's findings can appropriately be generalized or applied to other relevant settings or populations.",
    "critical-07"
  ],
  [
    "Gambler's fallacy",
    "Mistakenly expecting independent random outcomes to compensate for earlier imbalances in a sequence.",
    "critical-08"
  ],
  [
    "False-positive rate",
    "The proportion of truly negative cases incorrectly classified as positive by a test.",
    "critical-08"
  ],
  [
    "Bayesian updating",
    "Revising probabilities or odds in light of evidence according to its likelihood under the relevant hypotheses.",
    "critical-08"
  ],
  [
    "Statistical significance",
    "A result meeting a specified statistical testing criterion under a model and null hypothesis; not by itself a measure of practical importance.",
    "critical-08"
  ],
  [
    "P-value",
    "Under the null hypothesis and test assumptions, the probability of a test statistic at least as extreme as the observed value.",
    "critical-08"
  ],
  [
    "Presupposition",
    "A proposition treated as background or taken for granted in an utterance, rather than directly asserted.",
    "critical-09"
  ],
  [
    "Loaded question",
    "A question that treats a disputed or unestablished proposition as already accepted.",
    "critical-09"
  ],
  [
    "Vagueness",
    "Indeterminacy or borderline cases in the application of an expression.",
    "critical-09"
  ],
  [
    "Sorites paradox",
    "A paradox in which apparently harmless successive changes to a vague predicate lead to an unacceptable conclusion.",
    "critical-09"
  ],
  [
    "Operational definition",
    "A specification of how a concept will be identified or measured in a particular investigation.",
    "critical-09"
  ],
  [
    "Stipulative definition",
    "An assignment of meaning to an expression for a specified discussion or purpose.",
    "critical-09",
    [],
    [
      "stipulative"
    ]
  ],
  [
    "Lateral reading",
    "Evaluating a source by consulting independent information about it and its claims beyond the source itself.",
    "critical-10"
  ],
  [
    "Primary source",
    "An original record, text or report of observations relevant to a particular inquiry.",
    "critical-10",
    [],
    [
      "primary sources"
    ]
  ],
  [
    "Secondary source",
    "A work that interprets, discusses or synthesizes primary materials.",
    "critical-10",
    [],
    [
      "secondary sources"
    ]
  ],
  [
    "Steadfastness",
    "In the epistemology of disagreement, the position that retaining one's confidence can sometimes be warranted despite a peer's dissent.",
    "critical-11",
    [],
    [
      "steadfast approaches"
    ]
  ],
  [
    "Practical wisdom",
    "The capacity to deliberate and judge well about action in concrete circumstances; associated with Aristotle's concept of phronesis.",
    "critical-12",
    [],
    [
      "phronesis"
    ]
  ]
];
  const criticalThinkingShared = {
  "Intellectual humility": [
    "critical-01",
    "critical-11"
  ],
  "Examined life": [
    "critical-01",
    "critical-12"
  ],
  "Argument": [
    "critical-03"
  ],
  "Premise": [
    "critical-03",
    "critical-04"
  ],
  "Conclusion": [
    "critical-03",
    "critical-04"
  ],
  "Enthymeme": [
    "critical-03"
  ],
  "Interpretive charity": [
    "critical-03"
  ],
  "Deductive validity": [
    "critical-04"
  ],
  "Sound argument": [
    "critical-04"
  ],
  "Countermodel": [
    "critical-04"
  ],
  "Induction": [
    "critical-04"
  ],
  "Problem of induction": [
    "critical-04"
  ],
  "Abduction": [
    "critical-04"
  ],
  "Rebutting defeater": [
    "critical-02"
  ],
  "Undercutting defeater": [
    "critical-02"
  ],
  "Equivocation": [
    "critical-05",
    "critical-09"
  ],
  "Implicature": [
    "critical-09"
  ],
  "Epistemic injustice": [
    "critical-10"
  ],
  "Reflective equilibrium": [
    "critical-12"
  ],
  "Elenchus": [
    "critical-01"
  ],
  "Propositional justification": [
    "critical-02"
  ],
  "Doxastic justification": [
    "critical-02"
  ],
  "Necessary condition": [
    "critical-04"
  ],
  "Sufficient condition": [
    "critical-04"
  ],
  "Modus ponens": [
    "critical-04"
  ],
  "Modus tollens": [
    "critical-04"
  ],
  "Affirming the consequent": [
    "critical-04",
    "critical-05"
  ],
  "Analogical reasoning": [
    "critical-04"
  ],
  "Likelihood ratio": [
    "critical-08"
  ],
  "Conceptual analysis": [
    "critical-09"
  ],
  "Testimonial injustice": [
    "critical-10"
  ]
};
  const appliedLogicTerms = [
  [
    "Atomic sentence",
    "A sentence treated as having no internal truth-functional structure for the analysis.",
    "critical-13"
  ],
  [
    "Symbolization key",
    "A fixed assignment of meanings to the symbols used in a formal translation.",
    "critical-13"
  ],
  [
    "Negation",
    "A connective that reverses the truth value of a proposition.",
    "critical-13",
    [
      "critical-15"
    ]
  ],
  [
    "Conjunction",
    "A compound proposition true exactly when both conjuncts are true.",
    "critical-13"
  ],
  [
    "Inclusive disjunction",
    "A disjunction true when at least one of its disjuncts is true, including when both are true.",
    "critical-13"
  ],
  [
    "Exclusive disjunction",
    "A disjunction true when exactly one disjunct is true.",
    "critical-13"
  ],
  [
    "Material conditional",
    "A truth-functional connective false exactly when its antecedent is true and its consequent false.",
    "critical-13",
    [
      "critical-14"
    ]
  ],
  [
    "Biconditional",
    "A connective true exactly when its two operands have the same truth value.",
    "critical-13",
    [
      "critical-14"
    ]
  ],
  [
    "Contrapositive",
    "For P → Q, the classically equivalent conditional ¬Q → ¬P.",
    "critical-14"
  ],
  [
    "Converse",
    "For P → Q, the reversed conditional Q → P, not generally equivalent to the original.",
    "critical-14"
  ],
  [
    "Inverse",
    "For P → Q, the conditional ¬P → ¬Q, not generally equivalent to the original.",
    "critical-14"
  ],
  [
    "Universal quantifier",
    "A quantifier asserting that a formula holds for every member of its domain.",
    "critical-15"
  ],
  [
    "Existential quantifier",
    "A quantifier asserting that a formula holds for at least one member of its domain.",
    "critical-15"
  ],
  [
    "Necessary assumption",
    "An unstated commitment required by the intended support of an argument.",
    "critical-15"
  ],
  [
    "Sufficient assumption",
    "An added premise that, together with the stated premises, entails the conclusion.",
    "critical-15"
  ],
  [
    "Bridge premise",
    "A premise connecting existing grounds to an intended conclusion.",
    "critical-15"
  ],
  [
    "Negation test",
    "Considering the denial of a proposed assumption to assess whether a particular line of support depends on it.",
    "critical-15"
  ]
];
  const appliedLogicShared = {
  "Necessary condition": [
    "critical-14"
  ],
  "Sufficient condition": [
    "critical-14"
  ],
  "Conditional": [
    "critical-13",
    "critical-14"
  ],
  "Antecedent": [
    "critical-13",
    "critical-14"
  ],
  "Consequent": [
    "critical-13",
    "critical-14"
  ],
  "Modus ponens": [
    "critical-14"
  ],
  "Modus tollens": [
    "critical-14"
  ],
  "Affirming the consequent": [
    "critical-14"
  ],
  "Denying the antecedent": [
    "critical-14"
  ],
  "Countermodel": [
    "critical-13",
    "critical-14",
    "critical-15"
  ],
  "Quantifier scope": [
    "critical-15"
  ],
  "Implicature": [
    "critical-15"
  ]
};
  // Applied-course entries. A term the library already defines keeps its definition and becomes available in the new chapter.
  function appliedCourseTerms() {
    const known = [...terms, ...supplementalTerms, ...criticalThinkingTerms, ...appliedLogicTerms];
    return (window.PHILOSOPHY_APPLIED_TERMS || []).filter(([name, , chapter]) => {
      const match = known.find(t => t[0].toLowerCase() === name.toLowerCase());
      if (match) (sharedLookup[match[0]] ||= []).push(chapter);
      return !match;
    });
  }
  const lookupTerms = [...terms, ...supplementalTerms, ...criticalThinkingTerms, ...appliedLogicTerms, ...appliedCourseTerms()].map(t => [t[0], t[1], t[2], [...new Set([...(t[3] || []), ...(sharedLookup[t[0]] || []), ...(criticalThinkingShared[t[0]] || []), ...(appliedLogicShared[t[0]] || [])])], ...(t[4] ? [t[4]] : [])]);
  function termsForChapter(chapter) {
    return lookupTerms.filter(t => t[2] === chapter.id || (t[3] || []).includes(chapter.id));
  }
  function lookupHits(chapter, prose, sectionSeen, anchors = []) {
    const hits = anchors.map(hit => ({...hit, anchored:true}));
    for (const hit of hits) sectionSeen.add(hit.term[0]);
    const word = c => Boolean(c && /[\p{L}\p{N}_]/u.test(c));
    const lower = prose.toLowerCase();
    const candidates = termsForChapter(chapter).slice().sort((a,b) => Math.max(a[0].length,...(a[4]||[]).map(x=>x.length))-Math.max(b[0].length,...(b[4]||[]).map(x=>x.length))).reverse();
    for (const term of candidates) {
      if (sectionSeen.has(term[0]) || ["End","Means"].includes(term[0])) continue;
      for (const phrase of [term[0], ...(term[4] || [])].sort((a,b) => b.length-a.length)) {
        const needle = phrase.toLowerCase();
        let start = 0;
        while (start < prose.length) {
          const index = lower.indexOf(needle, start);
          if (index < 0) break;
          const end = index + phrase.length;
          start = end;
          if (word(prose[index-1]) || word(prose[end])) continue;
          if (hits.some(h => index < h.index+h.text.length && end > h.index)) continue;
          hits.push({index,text:prose.slice(index,end),term,anchored:false});
          sectionSeen.add(term[0]);
          break;
        }
        if (sectionSeen.has(term[0])) break;
      }
    }
    return hits.sort((a,b) => a.index-b.index);
  }
  window.PHILOSOPHY_TEXTBOOK = { terms, introductions, lookupTerms, termsForChapter, lookupHits };
})();

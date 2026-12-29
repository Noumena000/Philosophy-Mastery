// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
// Teaching figures, keyed by chapter: fig(section, title, caption, drawing). Sections are zero-based.
// figures.js documents the drawing types; FIGURES in INTERACTIVES.md gives the editorial rules.
// Boxes are "text" or ["text", "smaller note", tone]. Tones: a main, b contrast, n neutral, k solid, x unstated or rejected.
(() => {
  "use strict";
  const all = {};
  let chapter;
  const lesson = id => { chapter = id; all[id] = []; };
  const fig = (section, title, caption, drawing) =>
    all[chapter].push({ id: chapter + "-fig-" + (all[chapter].length + 1), section, title, caption, ...drawing });

  // ===== Volume I · Foundations =====
  lesson("intro-01");
  fig(1, "More than one conversation", "The questions in each box grew from their own setting. Reading them as rival answers to questions first asked in Greece would miss that. The list is a sample, not a census.", {
    type: "tree", root: "Some traditions and their concerns", list: true, kids: [["Greek", "Nature and change, then justice, knowledge and the good life"], ["Classical Chinese", "Moral cultivation, a good society, the limits of fixed perspectives"], ["South Asian", "Suffering, impermanence, the self, and how inference works"],
      ["Medieval Jewish, Christian and Islamic", "Reason and revelation, and what existence is"], ["African", "Personhood, community, knowledge and inherited concepts"]] });
  fig(3, "How Socrates moves the conversation", "Each answer improves on the last, and each arrow names the difficulty that forces the next one.", {
    type: "flow", steps: [["A pious act", "Euthyphro’s first answer is an example"], ["What the gods love"], ["What all the gods love", "Euthyphro 9e"], ["Being loved is a response to piety", "It does not say what piety is", "b"]],
    links: ["An example is not an account", "The gods disagree with one another", "Do they love it because it is pious? (10a)"] });
  fig(4, "Three questions about one promise", "The same promise can be studied in all three ways. Settling one question does not settle the others.", {
    type: "tree", root: "A promise", kids: [["Descriptive", "How often do people keep them?"], ["Conceptual", "What makes it more than a prediction?"], ["Normative", "When may one be broken?", "b"]] });

  lesson("intro-02");
  fig(0, "For the sake of what?", "Skill answers questions about the lower links. The question at the top is whether the end itself is worth having.", {
    type: "flow", steps: [["Save, invest, choose a career", "means"], ["Wealth", "an end, or only a further means?", "b"], ["A life that goes well", "eudaimonia, the ultimate aim for most ancient thinkers", "k"]], links: ["for the sake of", "for the sake of?"] });
  fig(2, "Testing the oracle", "The craftsmen really do have knowledge. Their mistake is to let confidence earned in one domain spill into another (Apology 21b–22e).", {
    type: "tree", root: "Is anyone wiser than Socrates?", list: true, kids: [["A politician", "Seemed wise to many, and most of all to himself, but was not"], ["The poets", "Made fine things by inspiration, but could not explain them"], ["The craftsmen", "Knew their craft, then thought themselves wise about the greatest matters", "b"]] });
  fig(2, "Two people without the answer", "Neither has the answer. Only the person who notices the gap has a reason to start filling it.", {
    type: "lanes", cols: [["Thinks he knows", ["lacks the answer", "sees no gap", "no reason to inquire"]], ["Knows he does not", ["lacks the answer", "notices the gap", "a reason to begin"]]] });
  fig(6, "How much does the claim say?", "Three readings of “the unexamined life is not worth living.” The further right a reading sits, the easier it is to find a life that seems to refute it.", {
    type: "scale", ends: ["Narrower claim", "Stronger claim"], items: [[8, "Socrates could not live otherwise", "He explains his own mission to a jury"], [50, "An ideal for human life", "Examination makes a life go better"], [94, "A necessary condition", "No life without examination is worth living"]] });

  lesson("intro-03");
  fig(1, "Two ways to test a condition", "Ask first which claim is being made. A case that refutes necessity can leave sufficiency untouched, and the reverse.", {
    type: "quad", cols: ["Look for", "For example"], rows: ["F is not necessary for X", "F is not sufficient for X"],
    cells: [["X without F", ["", "A brave retreat, if someone says courage requires standing firm", "n"]], [["F without X", "", "b"], ["", "“I’ll be home at seven,” said only as a forecast: a prediction but no promise", "n"]]] });
  fig(2, "One thing changes at a time", "The ruined book is the same in every row. Whatever shifts your judgment from row to row must come from the right-hand column.", {
    type: "quad", cols: ["The damage", "What the borrower did"], rows: ["First borrower", "Second borrower", "Third borrower"],
    cells: [[["Same", "", "n"], ["", "checked the forecast"]], [["Same", "", "n"], ["", "ignored a storm warning", "b"]], [["Same", "", "n"], ["", "tore out the pages on purpose", "b"]]] });
  fig(3, "A reason can be outweighed and still be a reason", "The promise does not vanish when the rescue wins. That is why an apology, or an explanation, may still be owed.", {
    type: "graph", nodes: { p: [100, 42, "You promised to meet a friend", "a", 168, "a pro tanto reason to go"], r: [300, 42, "Someone needs rescue now", "b", 168, "a stronger pro tanto reason"], v: [200, 160, "Rescue, and miss the meeting", "k", 220, "what you ought to do, all things considered"] },
    edges: [["p", "v", "outweighed", "dash"], ["r", "v", "decisive"]] });
  fig(5, "What each method can deliver", "Read across before you rely on a method. The right-hand column is where a further argument is needed.", {
    type: "quad", cols: ["Can show", "Does not show"], rows: ["Counter-example", "Imagined case", "Reflective equilibrium", "Reading a text"],
    cells: [[["", "that a definition fails"], ["", "which rival is right", "x"]], [["", "which factor drives a judgment"], ["", "that the case is really possible", "x"]], [["", "how judgments and principles fit"], ["", "that they are true", "x"]], [["", "what an author claims"], ["", "that the claim is correct", "x"]]] });

  lesson("intro-04");
  fig(2, "Why all dogs must be animals", "Put one region inside another and the conclusion is already drawn. There is no way to place a dog outside the outermost line.", {
    type: "nest", rings: ["Animals", "Mammals", "Dogs"], points: [["any dog you like", 2]] });
  fig(2, "Three arguments, three verdicts", "Only the first is sound. The second is valid with a false premise. The third has true premises, but they do not support its conclusion.", {
    type: "quad", cols: ["Premises", "Does it follow?", "Conclusion"], rows: ["Dogs are animals", "Birds are animals, through “mammals”", "Cats are birds"],
    cells: [["true", "yes", "true"], [["one false", "", "b"], "yes", "true"], ["true", ["no", "", "b"], ["false", "", "b"]]] });
  fig(5, "Three ways reasons can support a claim", "Ask which kind of support is on offer before you complain that it is missing. An inductive argument is not a failed deduction.", {
    type: "tree", root: "Reasons for a claim", list: true, kids: [["Deduction", "If the premises are true, the conclusion must be"], ["Induction", "Heated samples have expanded, so the next one probably will"], ["Inference to the best explanation", "The plant wilts in dry soil, so lack of water is a good candidate", "b"]] });

  lesson("intro-05");
  fig(1, "Standing firm is not the same as courage", "Laches’ first answer covers the overlap. Cases on the right show that staying put is not necessary. The case on the left, a modern addition, shows it is not sufficient.", {
    type: "venn", a: "Staying at one’s post", b: "Courage", onlyA: "a soldier held in place only by paralysis", both: "holding the line in danger", onlyB: "the Spartans falling back at Plataea" });
  fig(2, "Three commitments that clash", "Any two can stand together. All three cannot. The clash alone does not say which one should go.", {
    type: "graph", h: 214, nodes: { a: [200, 34, "All endurance is courage", "a", 190], b: [92, 180, "All courage is admirable", "a", 160], c: [308, 180, "Some endurance is not admirable", "a", 160], x: [200, 106, "Not all true", "b", 118] },
    edges: [["a", "x", "", "plain"], ["b", "x", "", "plain"], ["c", "x", "", "plain"]] });
  fig(4, "How Nicias’ answer grows too large", "Every step looks reasonable. The last one swallows the question, which was about courage as one virtue among others (198a–199e).", {
    type: "flow", steps: ["Courage is knowledge of what to fear and what to be confident about", "Fear and confidence look to future evils and goods", "But one knowledge covers good and evil at every time", ["Then it is virtue as a whole", "not the part we asked about", "b"]] });

  lesson("intro-06");
  fig(0, "Galileo ties the stones together", "No stone is dropped. The theory’s own principle, applied to one imagined object, gives two answers that cannot both be right.", {
    type: "art", art: "galileo", alt: "A heavy and a light stone fall separately, the heavy one faster. Then they are tied together. By the old theory the light stone should drag, making the pair slower than the heavy stone, but the pair weighs more, so it should also be faster. Both cannot be true." });
  fig(1, "How far does “possible” reach?", "A common picture, though philosophers dispute where the lines fall. Epistemic possibility is missing on purpose: it depends on what someone knows, so it does not form one more ring.", {
    type: "nest", rings: [["Logically possible", "no contradiction"], ["Metaphysically possible", "reality could have been that way"], ["Nomologically possible", "allowed by the actual laws of nature"]], points: [["water that is not H₂O, on the view of Kripke and Putnam", 0]] });
  fig(3, "Three tracks", "Five are saved and one dies every time. Look for what the one person’s death does in each rescue. Thomson judged the loop case permissible, which makes trouble for a simple appeal to harm as a means.", {
    type: "art", art: "trolley", alt: "Switch: a trolley can be turned from five people onto a side track with one person, whose death is not what saves the five. Loop: the side track rejoins the main line, so without the one person the trolley would come back round to the five. Footbridge: a large man would be pushed from a bridge, and his body would stop the trolley before it reaches the five." });
  fig(5, "Three places to push back", "Before you object to an imagined case, decide which of these you are doing. The third is easiest to miss, because both sides agree on the verdict.", {
    type: "tree", root: "An imagined case", list: true, kids: [["Coherence objection", "Could those circumstances really obtain?"], ["Verdict objection", "Granted the case, is that the right judgment?"], ["Explanatory objection", "Granted the judgment, is that why it is right?", "b"]] });

  lesson("intro-07");
  fig(0, "The straw that is not bent", "You can know the straw is straight and still see it as bent. An appearance can mislead without producing a false belief.", {
    type: "art", art: "straw", alt: "Two glasses of water. In the first, a straw appears bent at the waterline, which is how it looks. In the second, the same straw is one straight line, which is how it is." });
  fig(1, "What stays when the wax melts?", "Every quality the senses first reported has changed, yet we judge the wax to be the same. Descartes asks what in us makes that judgment.", {
    type: "quad", cols: ["Fresh from the comb", "Near the fire"], rows: ["Scent", "Texture", "Shape", "Same wax?"],
    cells: [["present", ["fading", "", "b"]], ["hard", ["soft", "", "b"]], ["as first seen", ["shifting", "", "b"]], [["yes", "", "k"], ["yes", "", "k"]]] });
  fig(2, "Three ways to meet the world", "Two questions sort the cases. An illusion gets an object wrong. A hallucination has no matching object to get wrong.", {
    type: "quad", cols: ["Is the object there?", "Does it look as it is?"], rows: ["Accurate perception", "Illusion", "Hallucination"],
    cells: [["yes", "yes"], ["yes", ["no", "a white wall looks yellow", "b"]], [["no", "", "b"], ["nothing to match", "", "x"]]] });
  fig(3, "What stands between you and the wall?", "A white wall looks yellow. The first theory adds an object that really is yellow. The other two do without it, in different ways.", {
    type: "lanes", cols: [["Sense-datum theory", ["you", "a private item that really is yellow", "the white wall"]], ["Intentionalism", ["you", "an experience that presents the wall as yellow", "the white wall"]], ["Relational realism", ["you", "the wall itself is part of seeing it"]]] });

  lesson("intro-08");
  fig(1, "The sun and the Good", "The analogy compares two relationships. It does not say that goodness is a physical thing in the sky (508b–509b).", {
    type: "art", art: "sunAnalogy", alt: "Two matching diagrams. In the visible realm the sun, by its light, makes the eye able to see and things able to be seen. In the intelligible realm the Good, by truth, makes the mind able to know and the Forms able to be known." });
  fig(3, "The prisoner’s journey", "Follow the numbers. At each stage the light first makes seeing harder, and only later clearer. The dashed line is the part of the story most often forgotten.", {
    type: "art", art: "caveJourney", alt: "A cross-section of a hillside with a cave. One, a prisoner faces shadows on the wall. Two, turned toward the fire, he is hurt by the light. Three, a slow, rough climb. Four, outside he sees reflections and then things themselves. Five, last of all the sun, and how it explains the rest. Six, a dashed path leads back down into the dark." });
  fig(5, "Two ways to be dazzled", "The same clumsiness has opposite causes (518a–b). The prisoners who laugh at the returned traveler do not ask which one they are seeing.", {
    type: "lanes", cols: [["Going up", ["eyes used to the dark", "bright light", "cannot yet see what is more real"]], ["Coming down", ["eyes used to the light", "darkness", "cannot yet compete over shadows"]]] });

  lesson("intro-09");
  fig(1, "What each condition keeps out", "The traditional account says that all three together are enough. The next section tests exactly that claim.", {
    type: "tree", root: "S knows that p", kids: [["p is true", "rules out error"], ["S believes p", "rules out unused information"], ["S is justified", "rules out lucky guesses"]] });
  fig(3, "One real barn", "The traveler makes no false step in reasoning. What goes wrong is in the surroundings, which is why a ban on false premises does not obviously help.", {
    type: "art", art: "barns", alt: "A road passes five barn façades, which are flat fronts with no building behind them, and one real barn. The traveler happens to look at the real one and thinks, truly, that it is a barn. The same look a moment earlier or later would have misled." });
  fig(4, "Two tests, two starting points", "Both tests vary the facts. They begin from different places, so a belief can pass one and fail the other.", {
    type: "lanes", cols: [["Sensitivity", ["start where p is false", "same method", "would you still believe p?"]], ["Safety", ["start nearby, where you believe p", "same method", "is p still true?"]]] });
  fig(5, "The archer’s two hits", "Sosa’s picture of knowledge as success because of competence. Being accurate and being skilled are not yet enough if the skill is not what explains the hit.", {
    type: "art", art: "archer", alt: "Two archers hit the target. The first shot flies straight and hits because of the archer’s skill: accurate, skilled and apt. The second is a poor shot carried onto the target by a gust: accurate but not apt, like a Gettier case." });

  lesson("intro-10");
  fig(1, "How doubt climbs in the First Meditation", "Each stage takes what the previous one left standing. The last survivor is found in the Second Meditation.", {
    type: "quad", cols: ["Comes under doubt", "Still standing"], rows: ["The senses sometimes err", "I might be dreaming", "I might be deceived in everything"],
    cells: [[["", "small or distant things", "b"], ["", "that I am here by the fire"]], [["", "that I am here by the fire", "b"], ["", "arithmetic and simple natures"]], [["", "even that 2 + 3 = 5", "b"], ["I am, I exist", "whenever I think it", "k"]]] });
  fig(4, "Same conditional, opposite directions", "Kp means “I know this is a tree.” K¬h means “I know I am not deceived.” Both arguments are valid, so validity cannot choose between them.", {
    type: "lanes", cols: [["The skeptic", ["if Kp, then K¬h", "not K¬h", "so, not Kp"]], ["Moore", ["if Kp, then K¬h", "Kp", "so, K¬h"]]] });
  fig(6, "Where do reasons end?", "Every chain of reasons seems to do one of three things. Each family of theories defends one of them.", {
    type: "graph", nodes: { a: [68, 30, "belief", "a", 84], b: [68, 98, "reason", "a", 84], c: [68, 166, "reason …", "a", 84], d: [200, 30, "belief", "a", 84], e: [166, 128, "reason", "a", 66], g: [240, 128, "reason", "a", 66], h: [332, 30, "belief", "a", 84], i: [332, 98, "reason", "a", 84], j: [332, 166, "stops here", "k", 100],
      t1: [68, 236, "On without end", "n", 118, "infinitists"], t2: [200, 236, "Round in a web", "n", 118, "coherentists"], t3: [332, 236, "To a foundation", "n", 118, "foundationalists"] },
    edges: [["a", "b"], ["b", "c"], ["d", "e"], ["e", "g"], ["g", "d"], ["h", "i"], ["i", "j"]] });

  lesson("intro-11");
  fig(0, "One argument over a century and a half", "Filled dots mark authors usually called rationalists, and Kant. Pale dots mark those usually called empiricists. The labels came later and hide real differences.", {
    type: "timeline", items: [["1641", "Descartes, Meditations"], ["1677", "Spinoza, Ethics"], ["1689", "Locke, Essay", "against innate principles", "b"], ["1704", "Leibniz, New Essays", "a reply to Locke, not published until 1765"], ["1710", "Berkeley, Principles", "", "b"], ["1748", "Hume, first Enquiry", "ideas, matters of fact, induction", "b"], ["1781", "Kant, Critique of Pure Reason", "asks what makes experience possible"]] });
  fig(3, "What could “innate” mean?", "Locke’s objections bite against ready-made principles. Leibniz answers with a tendency, so the debate moves to what such tendencies add.", {
    type: "art", art: "marble", alt: "Two blocks. Locke’s has no marks: experience supplies all the materials of thought. Leibniz’s has veins that already suggest a figure: the veins incline the stone to one figure, though work is still needed to bring it out." });
  fig(4, "Why past success cannot settle it", "The appeal to experience uses the very step it was meant to defend. Hume’s point concerns justification. He does not advise us to stop expecting.", {
    type: "flow", steps: ["Induction has worked so far", ["So it will go on working", "a step from past to future"], ["Why trust a step from past to future?", "", "b"]], loop: "back to its past success" });
  fig(5, "Kant’s four boxes", "The surprising box is the lower left: claims that extend what we know, yet do not rest on observation. Kant asks how such claims are possible.", {
    type: "quad", cols: ["A priori", "A posteriori"], rows: ["Analytic", "Synthetic"], cells: [[["", "spells out what a concept already contains"], ["", "empty, on Kant’s view", "x"]], [["Kant’s claim", "arithmetic, basic principles of natural science", "k"], ["", "this garden has more than twenty trees"]]] });

  lesson("intro-12");
  fig(2, "What do two red apples share?", "Both pictures fit what we see. They differ over whether there is one redness here or two that resemble each other.", {
    type: "graph", nodes: { r: [105, 34, "redness", "k", 96, "one universal"], a: [55, 140, "apple A", "a", 84], b: [155, 140, "apple B", "a", 84], x: [255, 34, "redness of A", "b", 88], y: [349, 34, "redness of B", "b", 88], c: [255, 140, "apple A", "a", 84], d: [349, 140, "apple B", "a", 84], t: [105, 202, "Realism about universals", "n", 182], u: [302, 202, "Trope theory", "n", 178] },
    edges: [["a", "r"], ["b", "r"], ["c", "x"], ["d", "y"], ["x", "y", "", "plain"]] });
  fig(3, "Two claims to be the ship", "Each later ship has a good claim, but they are not the same ship as each other. So they cannot both be identical with the original.", {
    type: "art", art: "ship", alt: "The original ship leads to two later ships. In one line its planks are replaced one by one, giving a repaired ship with a continuous history. In the other the old planks are kept and rebuilt, giving a reassembled ship with the original matter. The two later ships are not identical to each other." });
  fig(4, "Three things a physicalist might say", "All three deny a separate basic realm of higher-level facts. Only the last denies that there are such facts at all.", {
    type: "tree", root: "Higher-level facts", kids: [["Reduction", "they are physical facts"], ["Grounding", "distinct, but they hold in virtue of physical facts"], ["Elimination", "there are none", "x"]] });

  // ===== Volume II · Method and logic =====
  lesson("adv-method-01");
  fig(1, "Whose premise is it?", "Label every line of a reconstruction with one of these. The last kind can be useful, but it must not be credited to the author without evidence.", {
    type: "tree", root: "A premise in your reconstruction", list: true, kids: [["Asserted", "The text says it"], ["Entailed", "It follows from what the text says, noticed or not"], ["Relied upon", "The argument needs it, and text or context supports it"], ["Supplied as a repair", "You added it to improve the argument", "x"]] });
  fig(2, "Where the replies strike", "The three claims cannot all be true. Clitophon would rewrite the definition. Thrasymachus instead denies that a ruler, strictly speaking, errs (340a–341a).", {
    type: "graph", nodes: { d: [105, 44, "Just acts serve the stronger’s real advantage", "a", 178], l: [105, 142, "Obeying their laws is just", "a", 178], e: [105, 236, "They sometimes legislate against their advantage", "a", 178], c: [318, 44, "Clitophon", "b", 140, "say what they believe is their advantage"], t: [318, 236, "Thrasymachus", "b", 140, "a ruler as such makes no mistakes"] },
    edges: [["d", "l", "", "plain"], ["l", "e", "", "plain"], ["c", "d"], ["t", "e"]] });
  fig(4, "What “not to blame” leaves open", "Blameworthiness, permissibility and repair are distinct. Each crossed arrow would need a premise of its own.", {
    type: "graph", nodes: { i: [200, 30, "Could not reasonably have known", "n", 250], b: [200, 104, "Not blameworthy in that respect", "k", 250], p: [100, 212, "The act was permissible", "x", 156], r: [300, 212, "Nothing is owed to the injured", "x", 156] }, edges: [["i", "b"], ["b", "p", "", "no"], ["b", "r", "", "no"]] });

  lesson("adv-method-02");
  fig(2, "Finding cases and explaining them", "A test can be right every time and still not say what makes the case a case. Socrates is asking for the right-hand column.", {
    type: "lanes", list: true, cols: [["Identifies", ["picks out every pious act", "an unfailing judge would do", "may track a property it does not constitute"]], ["Explains", ["says what makes the act pious", "gives a direction: this because of that", "a biconditional alone cannot supply it"]]] });
  fig(3, "Repair, test, repair", "Each new condition should diagnose the last failure. A clause that only lists the bad cases would block them without explaining them.", {
    type: "flow", steps: ["Justified true belief", ["+ no false premise in the reasoning"], ["+ safe from nearby error"], ["Is the new condition independently motivated?", "ask this at every step", "b"]], links: ["Gettier: truth by a lucky detour", "Cases with luck but no false premise", "Which cases count as nearby?"] });
  fig(5, "Replacing a concept on purpose", "Carnap’s explication does not aim at a perfect match with ordinary use. It gives up some similarity in return for something else.", {
    type: "flow", steps: [["Explicandum", "“certainty”: a feeling of confidence, or a logical relation?", "b"], ["Explicatum", "deductive certainty, defined by entailment", "k"], ["Judge the exchange", "Is it still similar enough? More exact? More fruitful?", "n"]], links: ["replace for a stated purpose", "then"] });

  lesson("adv-method-03");
  fig(2, "From narrow to wide", "Narrow equilibrium works along the top line. Wide equilibrium lets theories of persons and society, and rival views, press on both ends of it.", {
    type: "graph", nodes: { j: [92, 40, "Considered judgments", "a", 150], p: [308, 40, "Principles", "a", 150], b: [92, 158, "Background theories", "b", 150, "persons, agency, society"], r: [308, 158, "Rival views", "b", 150, "with their best arguments"] },
    edges: [["j", "p", "", "both"], ["b", "j", "", "both"], ["r", "p", "", "both"], ["b", "p", "", "both"]] });
  fig(4, "Is the circle vicious?", "On the left each commitment rests only on the other. On the right the same mutual fit is joined by support from outside the pair.", {
    type: "graph", nodes: { a: [98, 34, "Principle P", "b", 130], b: [98, 134, "Judgment J", "b", 130], c: [302, 34, "Principle P", "a", 130], d: [302, 134, "Judgment J", "a", 130], e: [302, 230, "Independent grounds", "k", 170], t: [98, 230, "Nothing else", "x", 130] },
    edges: [["a", "b", "", "both"], ["c", "d", "", "both"], ["e", "d"]] });
  fig(6, "One principle, two groundings", "Overlapping consensus is agreement on the political principle for moral reasons, not agreement on why it is ultimately right.", {
    type: "venn", a: "A theological view", b: "A secular view", onlyA: "the God-given dignity of persons", both: "freedom of conscience", onlyB: "autonomous agency and fair cooperation" });

  lesson("adv-logic-01");
  fig(1, "The row that refutes", "From P → Q and Q, does P follow? Look only at rows where both premises are true. The third row makes them true and the conclusion false.", {
    type: "quad", cols: ["P → Q", "Q", "so, P?"], rows: ["P true, Q true", "P true, Q false", "P false, Q true", "P false, Q false"],
    cells: [["T", "T", "T"], [["F", "", "n"], ["F", "", "n"], ["T", "", "n"]], [["T", "", "k"], ["T", "", "k"], ["F", "", "b"]], [["T", "", "n"], ["F", "", "n"], ["F", "", "n"]]] });
  fig(2, "Three fates for a formula", "Read the final column of a truth table and every formula falls under exactly one heading.", {
    type: "tree", root: "Its value across all rows", kids: [["Tautology", "true on every row\nP ∨ ¬P"], ["Contingency", "true on some, false on others\nP → Q"], ["Contradiction", "false on every row\nP ∧ ¬P", "b"]] });
  fig(3, "Two bridges between proof and truth", "⊢ says a derivation exists. ⊨ says no countermodel exists. Each arrow is a claim about a whole system, not about one argument.", {
    type: "graph", nodes: { a: [100, 40, "Γ ⊢ A", "a", 140, "can be derived"], b: [100, 154, "Γ ⊨ A", "b", 140, "no countermodel"], c: [300, 40, "Γ ⊢ A", "a", 140, "can be derived"], d: [300, 154, "Γ ⊨ A", "b", 140, "no countermodel"] }, edges: [["a", "b", "soundness"], ["d", "c", "completeness"]] });

  lesson("adv-logic-02");
  fig(1, "A supposition opens and closes", "The inner box holds only while P is supposed. What leaves the box is the conditional, not the claim that pressure falls or that an alert is posted.", {
    type: "nest", rings: [["1. P → Q\n2. Q → R", "premises"], ["3. Suppose P", "temporary assumption"]], points: [["4. Q, from 1 and 3", 1], ["5. R, from 2 and 4", 1], ["6. P → R, and line 3 is discharged", 0]] });
  fig(4, "One box inside another", "Discharge follows nesting. The inner box must close before the outer one can.", {
    type: "nest", rings: [["A → (B → C)", "premise"], ["Suppose B", ""], ["Suppose A", ""]], points: [["B → C, then C", 2], ["A → C", 1], ["B → (A → C)", 0]] });
  fig(6, "Whichever way it passed", "Each branch must reach the same conclusion by itself. Nothing proved in one branch may be carried into the other.", {
    type: "graph", nodes: { o: [200, 32, "V ∨ E", "n", 210, "passed by vote, or by emergency order"], v: [96, 128, "Suppose V", "a", 150], e: [304, 128, "Suppose E", "a", 150], r: [200, 220, "R", "k", 210, "the archive must publish a record"] }, edges: [["o", "v"], ["o", "e"], ["v", "r", "V → R"], ["e", "r", "E → R"]] });

  lesson("adv-logic-03");
  fig(2, "Moving a negation inward", "The quantifier flips and the negation moves inside it. “Not everyone came” leaves room for some who did.", {
    type: "quad", cols: ["Is equivalent to", "In words"], rows: ["¬∀x Fx", "¬∃x Fx"], cells: [["∃x ¬Fx", ["", "Someone stayed away", "n"]], [["∀x ¬Fx", "", "b"], ["", "Everyone stayed away", "n"]]] });
  fig(2, "Exactly one, in a domain with more", "∃x(Fx ∧ ∀y(Fy → y = x)) limits how many things are F. It says nothing about how many things there are.", {
    type: "nest", rings: [["The domain", ""], ["Things that are F", "", "b"]], points: [["a, the only one", 1], ["b", 0], ["c", 0]] });
  fig(3, "When may you generalize?", "Both proofs reach Ga. What matters is where the name a came from.", {
    type: "lanes", cols: [["a is arbitrary", ["a appears in no open premise", "derive Ga", "infer ∀x Gx"]], ["a is already named", ["a premise says Ga", "a may be exceptional", ["∀x Gx does not follow", "", "x"]]]] });

  lesson("adv-logic-04");
  fig(1, "Necessary at w, yet false at w", "w sees only v, and P holds at v. So □P is true at w although P is false there. Adding an arrow from w to itself would remove the counterexample.", {
    type: "graph", nodes: { w: [90, 52, "w", "b", 124, "P false, □P true"], v: [310, 52, "v", "a", 124, "P true"] }, edges: [["w", "v", "sees"]] });
  fig(2, "Possible, and possible, but not together", "At w both ◇P and ◇Q are true, each with its own witness. No accessible world makes P ∧ Q true, so ◇(P ∧ Q) is false.", {
    type: "graph", nodes: { w: [200, 40, "w", "k", 150, "◇P and ◇Q"], a: [96, 146, "world 1", "a", 130, "P true, Q false"], b: [304, 146, "world 2", "b", 130, "P false, Q true"] }, edges: [["w", "a"], ["w", "b"]] });

  lesson("adv-logic-05");
  fig(1, "Where the proof of explosion breaks", "Let P be both true and false, and Q false only. In LP every line down to the last arrow is designated. The final step is where designation is lost.", {
    type: "flow", steps: [["P and ¬P", "both designated"], ["P ∨ Q", "designated, because P has a true part"], ["Q", "not designated", "x"]], links: ["from P, by adding a disjunct", "with ¬P, by disjunctive syllogism: fails in LP"] });
  fig(2, "Different logics give up different things", "Explosion lets a contradiction entail anything. Excluded middle is A ∨ ¬A. Rejecting one is not rejecting the other.", {
    type: "quad", cols: ["Explosion", "Excluded middle"], rows: ["Classical logic", "Logic of Paradox", "Intuitionistic logic"], cells: [["valid", "valid"], [["fails", "", "x"], "valid"], ["valid", ["not in general", "", "x"]]] });

  lesson("adv-logic-06");
  fig(0, "Ten thousand records", "Compare the two flagged groups. Most flags fall on correct records, because there are so many more of them to flag by mistake.", {
    type: "graph", nodes: { a: [200, 28, "10,000 records", "n", 160], b: [100, 106, "100 incorrect", "b", 150], c: [300, 106, "9,900 correct", "a", 150], d: [54, 200, "90", "k", 84, "flagged"], e: [150, 200, "10", "n", 84, "missed"], f: [250, 200, "891", "k", 84, "flagged"], g: [346, 200, "9,009", "n", 84, "left alone"] }, edges: [["a", "b"], ["a", "c"], ["b", "d"], ["b", "e"], ["c", "f"], ["c", "g"]] });
  fig(1, "Confirmed, but still improbable", "The likelihood ratio is 10, so odds of 1 to 99 become 10 to 99. The flag is good evidence, and the record is still probably correct.", {
    type: "bars", max: 100, rows: [["Chance of an error before the flag", 1, "1%", "a"], ["Chance of an error after the flag", 9.17, "about 9.2%", "b"], ["Certainty, for scale", 100, "100%", "n"]] });
  fig(2, "Two witnesses, one fog", "The inspectors never spoke to each other, but one condition shaped both reports. Their agreement counts for less than two unrelated sightings would.", {
    type: "graph", nodes: { s: [100, 38, "Was something there?", "n", 160], f: [300, 38, "Fog", "b", 120], a: [100, 150, "Inspector 1 reports a shadow", "a", 160], b: [300, 150, "Inspector 2 reports a shadow", "a", 160] }, edges: [["s", "a"], ["s", "b"], ["f", "a"], ["f", "b"]] });

  lesson("adv-logic-07");
  fig(0, "An open branch hands you a countermodel", "Testing P → Q, Q ⊨ P. We add ¬P and split the conditional. Nothing on the left branch clashes, so P false and Q true refutes the inference.", {
    type: "graph", nodes: { r: [200, 44, "P → Q\nQ\n¬P", "n", 170, "premises and denied conclusion"], a: [100, 168, "¬P", "k", 150, "open: P false, Q true"], b: [300, 168, "Q", "k", 150, "open: P false, Q true"] }, edges: [["r", "a"], ["r", "b"]] });
  fig(1, "Every branch closes", "Testing P → Q, ¬Q ⊨ ¬P. Each branch holds a formula and its negation. No model makes the starting set true, so the inference is valid.", {
    type: "graph", nodes: { r: [200, 54, "P → Q\n¬Q\n¬¬P, so P", "n", 180, "premises and denied conclusion"], a: [100, 184, "¬P", "x", 150, "closed: clashes with P"], b: [300, 184, "Q", "x", 150, "closed: clashes with ¬Q"] }, edges: [["r", "a"], ["r", "b"]] });
  fig(3, "How to read the end of a search", "A search that has not finished is not a third verdict. It is the absence of one.", {
    type: "tree", root: "The tableau so far", list: true, kids: [["Every branch closed", "The starting set has no model"], ["A finished branch stays open", "Read a countermodel from it", "b"], ["Still running, or timed out", "Nothing has been shown either way", "x"]] });

  // ===== Volume III · History and traditions =====
  lesson("adv-ancient-01");
  fig(0, "Pulling justice and reputation apart", "Glaucon asks us to compare the two extremes. If justice is good in itself, the person on the left should still be better off.", {
    type: "lanes", list: true, cols: [["The just person", ["really is just", "seems unjust", "gets the penalties"]], ["The unjust person", ["really is unjust", "seems just", "gets the honors"]]] });
  fig(1, "Pulled two ways at once", "One thing cannot do opposites in the same respect at the same time. So Socrates infers more than one source of motivation (Republic IV).", {
    type: "graph", nodes: { p: [200, 126, "One thirsty person", "n", 140], t: [80, 34, "Appetite", "b", 130, "drink!"], r: [320, 34, "Calculation", "a", 130, "hold back"] }, edges: [["p", "t"], ["p", "r"]] });
  fig(2, "City and soul", "Justice in each is every part doing its own work, with the top row ruling. Whether the analogy proves its point about the soul is the question to press.", {
    type: "lanes", list: true, cols: [["In the city", ["rulers", "auxiliaries", "producers"]], ["In the soul", ["reason", "spirit", "appetite"]]] });

  lesson("adv-ancient-02");
  fig(0, "Rival answers in a changing world", "Most dates are approximate. Epictetus writes some four centuries after the founders, so “the Stoics” covers a long tradition.", {
    type: "timeline", items: [["384–322 BCE", "Aristotle"], ["341–270 BCE", "Epicurus", "founds the Garden at Athens", "b"], ["334–262 BCE", "Zeno of Citium", "founds the Stoa at Athens"], ["50–135 CE", "Epictetus", "what is and is not up to us"]] });
  fig(1, "How much is left to luck?", "Read down the last column. The more a theory lets fortune touch happiness, the more it honors loss, and the less it can promise.", {
    type: "quad", cols: ["Living well is", "Can fortune harm it?"], rows: ["Aristotle", "Stoics", "Epicurus"], cells: [[["", "excellent activity over a complete life"], ["Yes", "in part", "b"]], [["", "virtue, which is sufficient"], ["No", "health is only a preferred indifferent"]], [["", "freedom from pain and disturbance"], ["Less", "if desires are few and friends secure"]]] });
  fig(2, "Sorting desires", "Prudence means asking which box a desire belongs in. The last kind has no natural limit, so satisfying it never finishes the job.", {
    type: "tree", root: "Epicurus on desires", kids: [["Natural and necessary"], ["Natural, not necessary"], ["Empty", "", "b"]] });

  lesson("adv-earlymodern-01");
  fig(1, "How far each doubt reaches", "The inner doubt touches least. Each wider one takes in more, and the deceiver is a device for keeping assent suspended, not a rival explanation.", {
    type: "nest", rings: [["A powerful deceiver", "even arithmetic"], ["Dreaming", "what seems present before me"], ["Errors of the senses", "distant or unfavorable cases"]], points: [["a square tower that looks round", 2]] });
  fig(2, "What does the cogito secure?", "The certainty covers the left of this scale. Moving right calls for arguments that come later in the Meditations.", {
    type: "scale", ends: ["Secured in the act of thinking", "Needs further argument"], items: [[6, "I exist now, while I think it"], [45, "I am a lasting subject of many thoughts"], [70, "I am a substance whose nature is to think"], [96, "I am really distinct from my body"]] });
  fig(3, "The wax: what is given, what is judged", "Grant the right-hand column and an empiricist can still ask where its concepts came from.", {
    type: "lanes", list: true, cols: [["The senses present", ["this smell", "this shape", "this texture"]], ["Judgment grasps", ["one and the same wax", "something extended, flexible, changeable", "more shapes than can be pictured"]]] });

  lesson("adv-kant-01");
  fig(2, "Two contrasts that are easy to confuse", "A mirage and a mountain differ on the first line. Saying that a mountain is an appearance belongs to the second, and does not make it a mirage.", {
    type: "tree", root: "“Merely how it appears”", kids: [["Empirical contrast", "real object or illusion, drawn within experience"], ["Transcendental contrast", "things as given to us, or considered apart from our forms of intuition", "b"]] });
  fig(2, "One world or two?", "Both families of readings have textual support and an explanatory debt. The drawing shows the difference, not the winner.", {
    type: "graph", nodes: { t: [100, 28, "Two-world", "k", 160], a: [100, 98, "Appearances", "a", 160], b: [100, 178, "Things in themselves", "b", 160], u: [300, 28, "Two-aspect", "k", 160], o: [300, 98, "One and the same object", "n", 160], c: [256, 188, "as it appears", "a", 82], d: [346, 188, "apart from our forms", "b", 82] }, edges: [["o", "c"], ["o", "d"]] });
  fig(3, "The shape of a transcendental argument", "Critics seldom deny the first box. They press the middle one: is this the only way the starting fact could be possible?", {
    type: "flow", steps: ["Outer experience presents things beside and beyond one another", ["Only a form of intuition makes that possible", "the premise under pressure", "b"], ["Space is a form of our outer intuition", "", "k"]], links: ["what does this require?", "so"] });

  lesson("adv-kant-02");
  fig(0, "Criticism from outside and from within", "Both can be fair. Only the second gives the person criticized a reason they are already committed to recognize.", {
    type: "lanes", cols: [["External", ["bring our own standard", "measure the view by it", "“you are wrong by our lights”"]], ["Immanent", ["take the view’s own standard", "watch it try to meet it", "“you fall short by yours”"]]] });
  fig(1, "How one standpoint gives way to another", "The failure has content. It is a failure of this claim to know, so it shapes what comes next. This is not a fixed three-step recipe.", {
    type: "flow", steps: ["A claim about what knowing is", "The standard it sets for itself", ["Its practice falls short of that standard", "", "b"], "A new view of the object"], loop: "to be tested in its turn" });
  fig(2, "The note that goes stale", "The word “now” survives while the moment it caught does not. Hegel asks what this does to a knowledge that claims to be purely immediate.", {
    type: "flow", steps: [["At night, write: “Now it is night”", "true"], "Keep the note", ["At noon, read it again", "no longer true", "b"]] });

  lesson("adv-phenomenology-01");
  fig(0, "One table, many profiles", "No single look gives the whole table, yet you do not see a series of fragments. How the one thing is given through the many looks is Husserl’s question.", {
    type: "art", art: "table", alt: "A table drawn in the center with an eye on each of three sides. Each eye sees a different profile. One leg is hidden, drawn dashed: it is expected but not seen. The caption in the drawing reads, one table, given through all of them." });
  fig(1, "What the epoché changes", "Nothing on the left is denied. It is set aside as a premise so that a different question can be asked.", {
    type: "lanes", cols: [["Natural attitude", ["the table exists", "is it stable? what is it made of?", "facts about the world"]], ["After the epoché", ["existence is neither used nor denied", "how is it given as one table?", "structures of experience"]]] });
  fig(2, "Expectation meets the back of the cabinet", "The unseen back was part of the experience from the start. That is why finding only a painted flat comes as a disappointment and not just as news.", {
    type: "graph", nodes: { a: [200, 40, "Facing a cabinet", "n", 230, "its back is expected, not seen"], b: [96, 158, "Fulfilled", "a", 160, "there is the back"], c: [304, 158, "Disappointed", "b", 160, "it is a stage flat"] }, edges: [["a", "b", "walk round"], ["a", "c", "walk round"]] });

  lesson("adv-comparative-01");
  fig(0, "Looking for a self among the five aggregates", "SN 22.59 asks the same question of each in turn. Stopping after the body would leave it open to identify with consciousness instead.", {
    type: "tree", root: "Is this what I am, or own?", list: true, kids: ["Material form", "Feeling", "Perception", "Volitional formations", "Consciousness"] });
  fig(2, "Continuity can branch, identity cannot", "If you were each successor, they would be one another, and they are not. Parfit concludes that something other than identity may matter in survival.", {
    type: "graph", nodes: { y: [200, 36, "You, before", "k", 130], a: [90, 150, "Successor A", "a", 130], b: [310, 150, "Successor B", "a", 130] }, edges: [["y", "a", "continuous"], ["y", "b", "continuous"], ["a", "b", "", "no"]] });
  fig(3, "Answerable without an unchanging owner", "A continuity view can explain how a commitment lasts. Whether it also supports desert, and not only good reasons for the practice, is the real dispute.", {
    type: "flow", steps: ["A promise is made", "It lives on in memory, records and others’ reliance", "It shapes what the later person can do", ["The later person is held to it", "desert, or a useful practice?", "b"]] });

  lesson("adv-chinese-01");
  fig(0, "The order of the debate", "Dates are approximate. Mozi writes after Confucius, and Mencius answers the Mohists.", {
    type: "timeline", items: [["551–479 BCE", "Confucius"], ["c. 470–391 BCE", "Mozi", "inclusive care", "b"], ["c. 372–289 BCE", "Mencius", "defends the ethical weight of close relationships"]] });
  fig(1, "Two readings of inclusive care", "Only the first reading threatens family obligations. Work out what each would ask of a parent before you decide which one is being criticized.", {
    type: "quad", cols: ["Outsiders count?", "Special roles?"], rows: ["Identical concern", "Inclusive, with roles"], cells: [["yes, equally", ["no", "the same help for all", "b"]], [["yes", "their basic interests are never ignored"], ["yes", "parents and officials keep their duties"]]] });
  fig(2, "Care that begins at home", "A picture of the Mencian emphasis. Duties grow out of particular relationships, and being in an outer ring is not the same as not counting.", {
    type: "nest", rings: [["Strangers", "their value is not negligible"], ["Neighbors and community", ""], ["Parents and family", "a history of care and dependence"]] });

  lesson("adv-medieval-01");
  fig(0, "Two ways to be necessary", "For Ibn Sīnā, what something is does not by itself settle that it is. Only one kind of thing would exist through itself alone.", {
    type: "tree", root: "Whatever exists", kids: [["Necessary in itself", "its existence depends on nothing else", "k"], ["Possible in itself", "it exists through a sufficient cause, and so is necessary through another"]] });
  fig(2, "Three traditions in conversation", "Arabic philosophy shaped the later Jewish and Latin debates. Dates of birth are approximate in some cases.", {
    type: "timeline", items: [["980–1037", "Ibn Sīnā (Avicenna)", "essence and existence"], ["1138–1204", "Maimonides", "the Guide engages Arabic proofs", "b"], ["1225–1274", "Aquinas", "essence, existence and first causes"]] });
  fig(2, "First in time, or first in dependence?", "The hall would need its current even if it had always been lit. Whether existence as such is like that light is the point an opponent can deny.", {
    type: "art", art: "lights", alt: "On the left, a series of events runs back in time, each with an earlier cause and perhaps no first member. On the right, three lamps depend at every moment on one current. A note says that first need not mean earliest: it can mean what everything else depends on." });

  lesson("adv-indian-01");
  fig(0, "An inference made public", "Each member does a job. The example lets others inspect the connection, but one kitchen does not prove it holds everywhere.", {
    type: "flow", steps: [["Thesis", "There is fire on the hill"], ["Reason", "because there is smoke"], ["Example", "where there is smoke there is fire, as in a kitchen", "b"], ["Application", "the hill has smoke of that kind"], ["Conclusion", "so there is fire on the hill", "k"]] });
  fig(1, "Why the sign points one way", "Smoke supports an inference to fire. Fire does not support an inference to smoke, because some fires lie outside the inner region.", {
    type: "nest", rings: [["Places with fire", ""], ["Places with smoke", "wet fuel can explain the difference", "b"]], points: [["the kitchen, the hill", 1], ["a fire with no visible smoke", 0]] });
  fig(1, "Two ways the inference can fail", "The first takes away your reason. The second also tells you the conclusion is false.", {
    type: "tree", root: "“Fire on the hill”", kids: [["Undercut", "the plume may be dust, so the sign may be absent"], ["Rebutted", "there is direct evidence of no fire", "b"]] });

  lesson("adv-african-01");
  fig(0, "Where do they place personhood?", "A rough guide to emphasis, not a measurement. Both give community a formative role, and both need to be read in full.", {
    type: "scale", ends: ["Achieved through communal life", "Held apart from achievement"], items: [[14, "Menkiti", "personhood grows with moral responsibility in community"], [62, "Gyekye", "community forms us, and individual capacities and standing remain"]] });
  fig(1, "The missing bridge", "The first two steps can be granted. The last needs a premise of its own, since newborns and others may be owed protection they cannot return.", {
    type: "flow", steps: ["Relations with others form our abilities", "Those abilities make responsibility possible", ["So only those who fulfill obligations have rights", "does not follow without a bridge", "x"]] });
  fig(2, "Three claims to keep apart", "A liberal and a communitarian can agree on one of these and disagree on another.", {
    type: "tree", root: "Person and community", kids: [["How agency develops", "through relations"], ["What we honor", "moral achievement"], ["What is owed", "protection of basic standing", "b"]] });

  // ===== Volume IV · Knowledge, reality and mind =====
  lesson("adv-epistemology-01");
  fig(0, "Right by the skin of its teeth", "The librarian’s belief is true today. But the entry would have read the same yesterday, when it was false.", {
    type: "lanes", cols: [["The manuscript", ["in the archive", ["removed yesterday", "", "x"], "returned this morning"]], ["The catalog says", ["“in the archive”", ["“in the archive”", "", "x"], "“in the archive”"]]] });
  fig(2, "Which method did the driver use?", "Safety asks whether the same method could easily mislead. Describe the method too finely or too loosely and the question loses its point.", {
    type: "scale", ends: ["Too fine", "Too coarse"], items: [[5, "Looking at this very barn in these very conditions", "The truth is already built in"], [50, "Judging barns by their look from this road", "A façade next door would fool it"], [95, "Trusting any appearance whatsoever", "Too loose to tell us about this belief"]] });
  fig(3, "Three repairs and what each still owes", "Agreement about a case can hide disagreement about why. The notes are where to aim a new example.", {
    type: "tree", root: "Beyond justified true belief", list: true, kids: [["No false lemmas", "Blocks Smith’s Ford inference, but the façade case has no such premise"], ["A causal link to the fact", "What counts as appropriate? And what of mathematics?"], ["Success through competence", "How do skill and a lucky setting share the credit?"]] });

  lesson("adv-socialep-01");
  fig(0, "What makes it right to take your word?", "The views agree that competence and sincerity matter. They differ over whether the hearer needs separate positive reasons.", {
    type: "quad", cols: ["Warrant comes from", "The worry"], rows: ["Global reductionism", "Local reductionism", "Anti-reductionism"],
    cells: [[["", "evidence that testimony is generally reliable"], ["", "much of that evidence is itself testimony", "b"]], [["", "grounds for this speaker or report"], ["", "too demanding for everyday life", "b"]], [["", "an entitlement, unless defeated"], ["", "must not slide into blanket trust", "b"]]] });
  fig(1, "Three reports, one spreadsheet", "Counting reports gives three. Counting independent sources gives one. The spreadsheet may still be good evidence, but only once.", {
    type: "graph", nodes: { s: [200, 156, "One uncorrected spreadsheet", "b", 220], a: [70, 40, "Report 1", "a", 104, "“improved”"], b: [200, 40, "Report 2", "a", 104, "“improved”"], c: [330, 40, "Report 3", "a", 104, "“improved”"] }, edges: [["s", "a"], ["s", "b"], ["s", "c"]] });
  fig(2, "Two epistemic injustices", "The remedies differ. The first calls for fairer hearers, the second for fairer shared resources, or for taking up concepts a community already has.", {
    type: "tree", root: "Wronged as a knower", kids: [["Testimonial", "prejudice lowers the credibility a speaker is given"], ["Hermeneutical", "exclusion leaves an experience hard to make intelligible", "b"]] });

  lesson("adv-metaphysics-01");
  fig(1, "Always together is not yet because", "On the left neither varies without the other, but nothing here says which explains which. On the right the explanation has a direction.", {
    type: "graph", nodes: { a: [96, 40, "P", "a", 130], b: [96, 150, "¬¬P", "a", 130], c: [300, 40, "The contest rules, and the drink meets them", "b", 176], d: [300, 150, "It is worth exactly one dollar", "b", 176] }, edges: [["a", "b", "covary", "both"], ["c", "d", "grounds"]] });
  fig(2, "Partial grounds make a full ground together", "The signature helps to explain the document’s status. It does not follow that any signature would be enough.", {
    type: "graph", nodes: { a: [68, 40, "Signature", "a", 112], b: [200, 40, "Recognized authority", "a", 118], c: [332, 40, "Completed procedure", "a", 112], d: [200, 150, "The document is official", "k", 210] }, edges: [["a", "d"], ["b", "d"], ["c", "d"]] });

  lesson("adv-metaphysics-02");
  fig(0, "How can one rod be warm and cool?", "Both accept the two reports. They disagree about what in reality makes them true together.", {
    type: "art", art: "rod", alt: "Endurance: the whole rod is present twice, warm at noon and cool at one. Perdurance: one extended thing has a warm noon part and a cool one-o’clock part, as a road can vary in width along its length." });
  fig(1, "Which times exist?", "The moving spotlight agrees with eternalism about what exists and with presentism that the present is special.", {
    type: "quad", cols: ["Past", "Present", "Future"], rows: ["Presentism", "Eternalism", "Moving spotlight"], cells: [[["no", "", "x"], "exists", ["no", "", "x"]], ["exists", "exists", "exists"], ["exists", ["exists", "and is privileged", "k"], "exists"]] });
  fig(2, "The backup that never fired", "The red switch caused the shutdown. Yet without it there would still have been a shutdown, so “no cause, no effect” gives the wrong answer here.", {
    type: "graph", nodes: { r: [100, 40, "Red switch", "k", 140, "fires first"], s: [300, 40, "Standby switch", "x", 140, "would have fired"], e: [200, 158, "Shutdown", "b", 140] }, edges: [["r", "e", "causes"], ["s", "e", "only if needed", "dash"]] });

  lesson("adv-mind-01");
  fig(0, "The argument in four steps", "The third box is the bridge from what Mary learns to what there is. Most physicalist replies are aimed there or at the second.", {
    type: "flow", steps: ["Before release Mary knows every physical fact about color vision", "On release she learns something about seeing red", ["What she learns is a fact she lacked", "is it a fact, or a new grasp of one?", "b"], ["So not every fact is physical", "", "k"]] });
  fig(1, "What does Mary gain?", "Each reply keeps the surprise and denies that a new nonphysical fact explains it.", {
    type: "tree", root: "On seeing red", kids: [["Ability", "she can now recognize, imagine and remember it"], ["Acquaintance", "she is now directly aware of an instance"], ["New concept", "she thinks of an old property in a new way"]] });
  fig(2, "Two routes to one property", "If this picture is right, new knowledge does not need a new property. The critic asks why complete physical knowledge would leave the second route closed.", {
    type: "graph", nodes: { t: [100, 40, "Theoretical concept", "a", 160, "learned from science"], p: [300, 40, "Phenomenal concept", "b", 160, "needs the experience"], r: [200, 158, "One property", "k", 170, "what it is like to see red"] }, edges: [["t", "r"], ["p", "r"]] });

  lesson("adv-language-01");
  fig(0, "Three layers in one remark", "Disagreements often come from answering at different layers. A speaker can be right at the top and misleading at the bottom.", {
    type: "flow", steps: [["What the words encode", "at least one was approved"], ["What this use expresses", "at least one of this department’s proposals"], ["What the speaker conveys", "not all of them were", "b"]], links: ["add the setting", "add the speaker’s choice of words"] });
  fig(1, "From “some” to “not all”", "Take away the third step, say because the secretary has seen only two results, and the inference stops.", {
    type: "flow", steps: ["The secretary says “some”", "“All” would have been stronger and relevant", ["The secretary knows whether all passed", "", "b"], ["So probably not all passed", "defeasible, and can be cancelled", "k"]] });
  fig(1, "Where the two messages part", "Suppose five proposals. The literal claim and the suggestion agree in the first two rows and come apart in the last.", {
    type: "quad", cols: ["“Some” is true?", "“Not all” is true?"], rows: ["None approved", "1 to 4 approved", "All 5 approved"], cells: [[["no", "", "n"], ["yes", "", "a"]], ["yes", "yes"], ["yes", ["no", "", "x"]]] });

  lesson("adv-language-02");
  fig(0, "Two names, one planet", "The reference is the same, so the identity is true. The routes differ, so it could still be a discovery.", {
    type: "graph", nodes: { m: [100, 40, "“the morning star”", "a", 164, "seen before sunrise"], e: [300, 40, "“the evening star”", "b", 164, "seen after sunset"], v: [200, 150, "Venus", "k", 120] }, edges: [["m", "v"], ["e", "v"]] });
  fig(2, "How a name could survive false stories", "The chain of use, not the stories, connects us to the person. The account still owes a rule for which links count.", {
    type: "graph", nodes: { p: [104, 32, "A mathematician is named", "k", 176], u: [104, 122, "Others pick up the name", "a", 176], n: [104, 212, "We use it today", "a", 176], s: [318, 122, "The famous stories", "x", 134, "false of that person"] }, edges: [["p", "u"], ["u", "n"], ["s", "n", "", "dash"]] });
  fig(3, "Same inside, different outside", "Two speakers match in every inner respect. If their words still differ in content, what is in the head does not settle reference alone.", {
    type: "lanes", list: true, cols: [["On Earth", ["same inner state", "same look and taste", ["H₂O", "", "k"], "“water” picks out H₂O"]], ["On Twin Earth", ["same inner state", "same look and taste", ["another substance", "", "k"], "“water” picks out that"]]] });

  // ===== Volume V · Ethics, law and politics =====
  lesson("adv-metaethics-01");
  fig(1, "A first map of the views", "Follow the questions down. The map is a start: subjectivists also accept truth, and quasi-realists earn back much realist talk.", {
    type: "graph", nodes: { q: [200, 40, "Do moral sentences aim to state facts?", "n", 250], e: [330, 142, "Expressivism", "b", 120, "they voice attitudes or plans"], r: [130, 142, "Are any positive ones true?", "n", 180], a: [76, 252, "Realism", "a", 126, "in the minimal sense, yes"], m: [220, 252, "Error theory", "a", 126, "no, all are in error"] }, edges: [["q", "r", "yes"], ["q", "e", "no"], ["r", "a", "yes"], ["r", "m", "no"]] });
  fig(3, "An open question about words", "Two terms can differ in meaning and still pick out one property. That gap is where the synthetic naturalist answers Moore.", {
    type: "flow", steps: ["“Is what is pleasant good?” is a real question", "So “good” does not mean “pleasant”", ["So goodness is not pleasantness", "compare water and H₂O", "x"]], links: ["if the openness is genuine", "needs a further premise"] });
  fig(4, "The clause that is not asserted", "Someone can accept the conditional while undecided about its first half. An expressivist must explain why “deception is wrong” means the same in both places.", {
    type: "flow", steps: [["If deception is wrong, getting others to deceive is wrong", "here the clause is only supposed"], ["Deception is wrong", "here it is asserted", "b"], ["Getting others to deceive is wrong", "", "k"]] });
  fig(8, "No moral difference without some other difference", "Supervenience rules out only one box. It allows different acts to share a moral status, and it does not explain why any act has the status it has.", {
    type: "quad", cols: ["Same moral status", "Different moral status"], rows: ["Same base facts", "Different base facts"], cells: [["allowed", ["ruled out", "", "x"]], ["allowed", "allowed"]] });

  lesson("adv-normative-01");
  fig(1, "Do the numbers count?", "Both cases set one against many. Many people judge them differently, and the challenge is to say why without simply adding.", {
    type: "art", art: "rescue", alt: "Case one: a rescuer can prevent one death or five deaths, so the stakes for each person are equal. Case two: the rescuer can prevent one death or a mild, brief discomfort for very many people, so the stakes are unequal." });
  fig(2, "Before and after the draw", "The same lottery can look fair from one standpoint and hard to justify from the other. Say which one your argument uses, and stay with it.", {
    type: "lanes", cols: [["Ex ante", ["before the outcome", "everyone has the same chance", "equal prospects"]], ["Ex post", ["after the outcome", "one person bears the whole burden", "a severe complaint"]]] });
  fig(3, "Two theories with similar names", "Bargaining power can shape the left-hand agreement. The right-hand test asks what could be justified to each person whatever their power.", {
    type: "quad", cols: ["The basic test", "Whose standpoint"], rows: ["Contractarian", "Contractualist"], cells: [[["", "would it be rational to agree, for mutual advantage?"], ["", "agents with given interests in a bargain"]], [["", "could anyone reasonably reject the principle?", "b"], ["", "each person who would live under it", "b"]]] });

  lesson("adv-normative-02");
  fig(0, "What comes first?", "All three care about consequences, duties and character. They differ over which one explains the others.", {
    type: "tree", root: "What makes the choice right?", kids: [["Consequen\u00adtialism", "the value of outcomes"], ["Deontology", "duties, claims and permissions"], ["Virtue ethics", "character and practical wisdom"]] });
  fig(1, "Where the outcomes do their work", "Ask of a promise that would be slightly better broken. The left route judges that breach directly. The right route judges the code first.", {
    type: "lanes", cols: [["Act consequentialism", ["outcomes of this act", ["is it right?", "", "k"]]], ["Rule consequentialism", ["outcomes of a public code", "the code", ["is it right by the code?", "", "k"]]]] });
  fig(2, "Between two failures", "The mean is not the arithmetic middle, so the marker is off center on purpose. Where it falls depends on the danger, the purpose and the person.", {
    type: "scale", ends: ["Too much fear", "Too much boldness"], items: [[5, "Cowardice"], [62, "Courage", "the right response to this danger for a good end"], [95, "Rashness"]] });

  lesson("adv-law-01");
  fig(0, "Three questions about the park rule", "A resident can answer yes, unsure and no in that order without contradiction.", {
    type: "tree", root: "Parks close at dusk", kids: [["Is it valid law?", "enacted in the proper way?"], ["What does it cover?", "a community garden?"], ["Ought we to comply?", "a moral question", "b"]] });
  fig(1, "Where Hart’s chain of validity ends", "Every rule is checked against the one below until we reach a practice. The practice is not valid or invalid. It is simply what officials do and accept as a standard.", {
    type: "flow", steps: [["The park ordinance", "valid because the council enacted it"], ["The council’s power", "valid because a higher rule confers it"], ["The rule of recognition", "the ultimate test officials use", "b"], ["A shared practice of officials", "not validated by any further rule", "k"]] });
  fig(2, "Can morality be a test of law?", "The disagreement is about what makes something law. None of these views says that legality settles what we ought to do.", {
    type: "tree", root: "Moral principles and legal validity", list: true, kids: [["Exclusive positivism", "Sources alone identify the law. Moral clauses direct officials to go beyond it"], ["Inclusive positivism", "Moral tests can count, if official practice adopts them"], ["Dworkin’s interpretivism", "Law is what best fits and justifies the institutional history", "b"]] });

  lesson("adv-law-02");
  fig(0, "How wide is the ruling?", "The first case fits both statements of the rule, so it cannot choose between them. The later case can, because it lies between the lines.", {
    type: "nest", rings: [["Any change to announced rules is improper", "the broad reading"], ["Changes after reasonable reliance are unfair", "the narrow reading", "b"]], points: [["criteria changed after applications came in", 1], ["a deadline changed before anyone applied", 0]] });
  fig(2, "Dworkin’s two tests", "Fit comes first and limits what is eligible. Justification then chooses among the readings that remain.", {
    type: "flow", steps: [["Possible readings of the practice", "", "n"], ["Readings that fit it well enough"], ["The reading that shows it in its best moral light", "", "k"]], links: ["fit", "justification"] });
  fig(2, "Three claims that are not the same", "A realist who predicts rulings well has not yet said what the law requires, or what it should.", {
    type: "tree", root: "The earlier case", kids: [["What it supports", "a reading of the record"], ["What judges will do", "a forecast"], ["What law may demand", "a normative claim", "b"]] });

  lesson("adv-politics-01");
  fig(0, "What the veil lets through", "The point is to stop people tailoring principles to their own case. General knowledge stays, because institutions cannot be judged without it.", {
    type: "lanes", list: true, cols: [["The parties know", ["general facts about society", "general economics", "that they need primary goods"]], ["The veil hides", [["their social class", "", "x"], ["their talents", "", "x"], ["their conception of the good", "", "x"]]]] });
  fig(1, "The order of the principles", "A gain lower down cannot buy a loss higher up. More income for the worst off does not justify unequal basic liberties.", {
    type: "flow", steps: [["Equal basic liberties", "", "k"], ["Fair equality of opportunity"], ["The difference principle", "inequalities must benefit the least advantaged"]], links: ["comes before", "comes before"] });
  fig(3, "Three critics, three targets", "Each rejects something different, so no single reply answers them all.", {
    type: "tree", root: "Against the difference principle", list: true, kids: [["The libertarian", "Look at how holdings came about, not at the pattern they form"], ["The prioritarian", "Favor the worse off, but not absolutely"], ["The capability theorist", "Measure what people can do and be, not the goods they hold"]] });

  lesson("adv-bioethics-01");
  fig(1, "What authorization rests on", "Vary one at a time. A patient may have capacity and be uninformed, or understand perfectly and be coerced.", {
    type: "graph", nodes: { a: [74, 40, "Understanding", "a", 124, "of this decision"], b: [200, 40, "Capacity", "a", 110, "to weigh it"], c: [326, 40, "Voluntariness", "a", 124, "no controlling interference"], d: [200, 158, "Autonomous authorization", "k", 220] }, edges: [["a", "d"], ["b", "d"], ["c", "d"]] });
  fig(1, "From advice to control", "Position on this line is a judgment about mechanism and severity. The options may remain physically open all the way along.", {
    type: "scale", ends: ["Respects judgment", "Bypasses or overrides it"], items: [[6, "Advice", "a view, with the evidence, open to challenge"], [60, "Selective framing", "facts available, their relevance hidden"], [95, "Threat", "the baseline itself is changed"]] });
  fig(2, "The form and the permission", "Two corners are easy. The other two show why a signature is evidence of consent and not consent itself.", {
    type: "quad", cols: ["Authorized", "Not authorized"], rows: ["Form signed", "No form"], cells: [["both tests met", ["", "signed after a misleading explanation", "b"]], [["", "an informed choice made aloud", "b"], "neither test met"]] });

  lesson("adv-bioethics-02");
  fig(0, "What does each rule track?", "Different rules can choose different patients from the same facts. State the aim before you compare results.", {
    type: "tree", root: "One scarce resource", list: true, kids: [["Greatest expected benefit", "tracks the gain the treatment would bring"], ["Priority to the worse off", "tracks how badly someone fares without it"], ["Lottery", "expresses equal claims when differences are small or uncertain"], ["First come, first served", "often tracks who already had access", "b"]] });
  fig(1, "A fair process and a fair rule", "Transparency makes a bad criterion easier to spot. It does not make it a good one.", {
    type: "quad", cols: ["Just criterion", "Unjust criterion"], rows: ["Open to review", "Opaque"], cells: [[["both sound", "", "k"], ["", "easier to diagnose, still wrong", "b"]], [["", "exposed to arbitrary error", "b"], ["both fail", "", "x"]]] });
  fig(2, "Narrowing a disclosure", "“Share” and “never share” are not the only choices. Each question can stop the disclosure or shrink it.", {
    type: "flow", steps: [["Purpose", "what serious harm would this prevent?"], ["Necessity", "would something less intrusive do?"], ["Recipient", "who needs to know?"], ["Scope", "how little is enough?"], ["Correction", "can the person contest it?"]] });

  // ===== Volume VI · Special topics =====
  lesson("adv-science-01");
  fig(0, "How much do you believe when you accept a theory?", "Each step right commits you to more. Constructive empiricism stops at the second, realism goes on to the third.", {
    type: "scale", ends: ["Weaker commitment", "Stronger commitment"], items: [[5, "It fits the data we have recorded"], [38, "It is empirically adequate", "right about everything observable"], [72, "It is approximately true", "including much of what it says about unobservables"], [97, "It is literally true in every detail"]] });
  fig(1, "When the prediction fails", "Logic says that something above the line is wrong. It does not say what. Independent checks do the rest of the work.", {
    type: "graph", nodes: { a: [100, 34, "Main theory", "a", 164], b: [300, 34, "Calibration", "a", 164], c: [100, 100, "Initial conditions", "a", 164], d: [300, 100, "Background effects", "a", 164], p: [200, 200, "The prediction fails", "x", 200] }, edges: [["c", "p"], ["d", "p"], ["a", "c", "", "plain"], ["b", "d", "", "plain"]] });
  fig(2, "Success read two ways", "Selective realism tries to accept both, by crediting only the parts that did the work. Its risk is choosing those parts with hindsight.", {
    type: "lanes", cols: [["No miracles", ["theories succeed", "truth would best explain that", "so they are roughly true"]], ["Pessimistic history", ["past theories succeeded", "their central claims were given up", "so ours may be too"]]] });

  lesson("adv-religion-01");
  fig(0, "Two problems, two standards of reply", "A defense can answer the first without touching the second. Check which one a reply is meant to meet.", {
    type: "lanes", cols: [["Logical problem", ["God and evil cannot both exist", "reply: a coherent story in which both do", "a defense"]], ["Evidential problem", ["evil makes God unlikely", "reply: reasons to expect such evil", "closer to a theodicy"]]] });
  fig(2, "Rowe’s argument", "The step from “we see no point” to “there is no point” is where the skeptical theist objects.", {
    type: "flow", steps: [["We can find no good served by the fawn’s suffering"], ["Probably some suffering serves no such good", "", "b"], ["A wholly good, all-powerful, all-knowing being would prevent that suffering", "", "n"], ["So probably there is no such being", "", "k"]], links: ["the contested inference", "together with", "so"] });
  fig(2, "When does not seeing count?", "Absence of evidence is telling only if you would probably have noticed. The dispute is over which row our view of divine reasons belongs in.", {
    type: "quad", cols: ["If present, would you see it?", "So seeing nothing is"], rows: ["An elephant in a lit room", "An insect in a large dark room"], cells: [["almost surely", "strong evidence of absence"], [["probably not", "", "b"], ["weak evidence", "", "b"]]] });

  lesson("adv-aesthetics-01");
  fig(0, "Which one is the artwork?", "If one is art and the other is not, nothing you can see makes the difference. This is the pressure that leads Danto to the artworld.", {
    type: "art", art: "boxes", alt: "Two cartons that look exactly alike. One is in a storeroom and is packaging. The other stands on a plinth and is a sculpture. They share a look but differ in history, theory and setting." });
  fig(0, "Three questions about a work", "An ugly painting can still be art, and a sunset can be beautiful without being a work. Settle which question is being asked.", {
    type: "tree", root: "The object before you", kids: [["Classify", "is it a work of art?"], ["Interpret", "what is expressed or done through it?"], ["Evaluate", "does it succeed, and at what?"]] });
  fig(1, "Two uses of “the artworld”", "They are often run together. Danto’s point is about what makes a work intelligible, Dickie’s about what gives something its status.", {
    type: "lanes", list: true, cols: [["Danto", ["a setting of theory and history", "lets us see the object as art", "not a vote by officials"]], ["Dickie", ["a framework of roles and practices", "confers candidacy for appreciation", "status is not merit"]]] });

  lesson("adv-education-01");
  fig(0, "What you teach and how you teach it", "Indoctrination cannot be read off the topic. A true and well-supported claim can sit in the left column.", {
    type: "quad", cols: ["Shut off from objection", "Open to reasons"], rows: ["Well-supported view", "Controversial view"], cells: [[["", "taught as dogma", "b"], ["", "taught with its evidence"]], [["", "pressed on students", "b"], ["", "taught by weighing the best arguments"]]] });
  fig(1, "When experience becomes educative", "Dewey’s point is the connection between what was done and what followed. Repeating the conclusion would skip the whole middle.", {
    type: "flow", steps: [["A reaction", "“the transplant rescue is wrong”"], ["Find what differs from an accepted case"], ["State a principle"], ["Try it on an unfamiliar case", "", "b"]], loop: "revise and try again" });
  fig(2, "Neutral does not mean “everything is equal”", "A fair grader leaves the last box open. That is no reason to treat the first box as a matter of opinion.", {
    type: "tree", root: "What is in dispute?", kids: [["What follows", "a valid step is valid for everyone"], ["A premise", "ask for the grounds"], ["An open choice", "do not grade the conclusion", "b"]] });

  lesson("adv-ai-01");
  fig(0, "Two questions about one fluent answer", "The answers can come apart. An expert who understands can still be wrong, and a tool that understands nothing may be reliable on a task.", {
    type: "tree", root: "A fluent answer", kids: [["Does it understand?", "a question about minds and functions"], ["Should I believe this?", "a question about evidence and source", "b"]] });
  fig(2, "What does good performance show?", "Behavior on new cases supports the claims on the left more than those on the right. Each step right needs an argument of its own.", {
    type: "scale", ends: ["Better supported by behavior", "Needs further argument"], items: [[8, "It handles this task"], [35, "It has a competence that carries to new cases"], [70, "Its states are about trees, not just caused by them"], [96, "It is conscious"]] });
  fig(3, "Agreement from one source", "The second system repeats the first system’s citation, so the two answers count once. The archive is a separate route to the claim.", {
    type: "graph", nodes: { g: [96, 146, "A generated citation", "x", 150], a: [96, 40, "Second system’s paraphrase", "a", 150], c: [306, 146, "The archival record", "k", 150], d: [306, 40, "The page itself, checked", "a", 150] }, edges: [["g", "a", "repeats"], ["c", "d", "supports"]] });
  fig(3, "Who answers for the error?", "Responsibility can be shared without being the same. The last box waits on a theory of agency.", {
    type: "tree", root: "A false claim is published", kids: [["The user", "presented it unverified"], ["The designer", "described what the tool can do"], ["The system", "is it an agent at all?", "x"]] });

  lesson("adv-ai-02");
  fig(0, "Predicting success is not finding need", "The model estimates the box on the left. The program exists for the one on the right. The link between them has to be argued for.", {
    type: "graph", nodes: { m: [78, 40, "Predicted success", "a", 128], n: [322, 40, "Who ought to get support", "k", 128], b: [200, 152, "Barriers the program was meant to remove", "b", 220] }, edges: [["m", "n", "a just proxy?", "dash"], ["b", "m", "lower"], ["b", "n", "raise"]] });
  fig(1, "Two fairness measures ask different questions", "A score can satisfy the first row and fail the second. Neither tells you whether the outcome was the right thing to predict.", {
    type: "quad", cols: ["Look among", "And ask"], rows: ["Calibration", "False-positive rate"], cells: [[["", "people given the same score"], ["", "how many reach the outcome?"]], [["", "people who do not reach the outcome", "b"], ["", "how many were marked positive?", "b"]]] });
  fig(1, "A prediction that makes itself true", "The labels look like neutral facts about students. Some of them record what the earlier decision did.", {
    type: "flow", steps: ["The model predicts a student will leave", ["Support is withheld", "", "b"], "The student leaves", "The record says the model was right"], loop: "trains the next model" });
  fig(0, "What a real reviewer needs", "Naming a person is not oversight. Remove any one of these and the system is deciding in practice.", {
    type: "tree", root: "Meaningful human review", list: true, kids: ["Time to look", "Reasons that can be used", "Access to the records", "Freedom to disagree without penalty"] });

  lesson("adv-math-01");
  fig(0, "Same grammar, same kind of truth?", "Reading both sentences alike is simple and attractive. It also seems to commit us to a number as we are committed to a planet.", {
    type: "lanes", list: true, cols: [["Astronomy", ["“There is a planet between two orbits”", "true if some object fits", "a planet"]], ["Arithmetic", ["“There is a prime between 10 and 15”", "true if some object fits", "a number: 11, or 13"]]] });
  fig(1, "Benacerraf’s squeeze", "Each column is plausible alone. Together they make mathematical knowledge look impossible, unless one of the middle claims is given up.", {
    type: "lanes", cols: [["A good account of truth", ["mathematics is about numbers", "numbers are abstract and cause nothing", "no causal link to us"]], ["A good account of knowledge", ["to know is to be linked to the facts", "the link must be causal", "no link, no knowledge"]]] });
  fig(2, "Two ways to build the numbers from sets", "Both do all the arithmetic. They disagree about whether 0 is a member of 2, which no one thinks arithmetic should settle.", {
    type: "quad", cols: ["One construction", "Another"], rows: ["0", "1", "2"], cells: [["∅", ["∅", "", "b"]], ["{∅}", ["{∅}", "", "b"]], ["{{∅}}", ["{∅, {∅}}", "", "b"]]] });

  // ===== Volume VII · Research =====
  lesson("adv-research-01");
  fig(0, "From topic to burden", "Test the second box by naming someone who would answer it differently. If no one would, it is still a topic.", {
    type: "flow", steps: [["Topic", "legal authority", "n"], ["Question", "does authorization give members reasons whatever the rule says?"], ["Thesis", "only where the rule serves a common good", "b"], ["Burden", "what the paper must show for that to stand", "k"]] });
  fig(1, "Searching in three directions", "One phrase in a search box covers little of this. Earlier work may draw your distinction in other words.", {
    type: "graph", nodes: { o: [200, 34, "A reputable overview", "n", 190], c: [200, 124, "A central paper", "k", 150], b: [68, 226, "Backward", "a", 114, "its bibliography"], s: [200, 226, "Sideways", "b", 118, "near synonyms, rival terms"], f: [332, 226, "Forward", "a", 114, "papers that cite it"] }, edges: [["o", "c"], ["c", "b"], ["c", "s"], ["c", "f"]] });
  fig(2, "A counterexample that misses", "The author claims something about the inner region only. A coerced promise lies outside it, so it refutes a thesis no one defended.", {
    type: "nest", rings: [["Promises", ""], ["Knowing and voluntary promises", "each creates a reason, other things equal", "b"]], points: [["the case that would count: a voluntary promise that gives no reason", 1], ["a coerced promise", 0]] });

  lesson("adv-research-02");
  fig(0, "What the report is about", "A rejection can turn on the last box alone. It would then tell you little about the first two.", {
    type: "tree", root: "A referee’s report", kids: [["The claim", "is it true, or well supported?"], ["The evidence", "does it favor this reading over rivals?"], ["The venue", "does it fit here and now?", "b"]] });
  fig(2, "What each method settles", "A paper can combine these if it says where one stops and the next begins.", {
    type: "quad", cols: ["Can settle", "Leaves open"], rows: ["Comparing texts", "Thought experiment", "Empirical study"], cells: [[["", "what is explicitly said"], ["", "whether it is true", "x"]], [["", "what is possible under a description"], ["", "whether the description applies", "x"]], [["", "how people in fact respond"], ["", "which response is justified", "x"]]] });
  fig(2, "Two good ways to answer an objection", "Extra references do not help unless one of them supplies the missing case.", {
    type: "graph", nodes: { o: [200, 34, "“Your cases do not disprove the condition”", "b", 260], a: [98, 150, "Give the case", "a", 166, "an instance without the condition"], n: [302, 150, "Narrow the claim", "a", 166, "and say that the conclusion has changed"] }, edges: [["o", "a"], ["o", "n"]] });

  // ===== Volume VIII · Critical thinking =====
  lesson("critical-01");
  fig(0, "Defending a belief or examining it", "Both people may be equally clever and equally well read. The difference is what would count, for them, as a good result.", {
    type: "lanes", cols: [["Defending", ["start from the belief", "look for support", "stronger conviction, right or wrong"]], ["Examining", ["start from the question", "ask what would count against it", "a belief that can be corrected"]]] });
  fig(2, "Autonomy lies between two mistakes", "Trusting an expert can be an exercise of judgment. So can asking for more. The ends of the line are where judgment stops.", {
    type: "scale", ends: ["Trust no one", "Trust anyone"], items: [[4, "Verify everything yourself", "Little could ever be known"], [50, "Trust for reasons, and stay ready to revise", "Is this the right field? Are there warning signs?"], [96, "Accept whatever is said"]] });
  fig(3, "Matching confidence to grounds", "Humility is not low confidence. It is letting confidence match grounds, and that includes being sure when you have a proof.", {
    type: "quad", cols: ["Weak grounds", "Strong grounds"], rows: ["High confidence", "Low confidence"], cells: [[["overconfident", "", "x"], ["fitting", "", "k"]], [["fitting", "", "k"], ["too timid", "", "x"]]] });

  lesson("critical-02");
  fig(0, "True and justified are different things", "All four boxes can be filled. A good outcome does not repair poor grounds, which is Clifford’s point about the shipowner.", {
    type: "quad", cols: ["True", "False"], rows: ["Justified", "Not justified"], cells: [[["", "the answer you calculated"], ["", "the train on a reliable timetable, just cancelled", "b"]], [["", "a lucky guess", "b"], ["", "wishful thinking that turns out wrong", "n"]]] });
  fig(1, "Which observation tells you more?", "The first observation fits both stories. The second is hard for a sprinkler to explain, so it separates them.", {
    type: "quad", cols: ["This pavement is wet", "Every street is wet"], rows: ["It rained", "A sprinkler ran"], cells: [["expected", "expected"], ["expected", ["surprising", "", "x"]]] });
  fig(3, "Two ways to lose a reason", "After the first you should suspend judgment. After the second you have reason to believe the opposite.", {
    type: "graph", nodes: { p: [104, 40, "A delivery photograph", "a", 170], c: [104, 176, "“The letter went astray”", "k", 170], u: [312, 108, "Undercuts", "b", 150, "the archive was malfunctioning"], r: [312, 210, "Rebuts", "b", 150, "the recipient signed for it"] }, edges: [["p", "c", "supports"], ["u", "p", "", "dash"], ["r", "c", "", "dash"]] });

  lesson("critical-03");
  fig(1, "The step nobody stated", "Once the dashed box is written down you can question it. Advertising, price or lack of choice might also explain sales.", {
    type: "flow", steps: ["The product is popular", ["Popularity tracks good design in this market", "unstated", "x"], ["The product is well designed", "", "k"]], links: ["and", "so"] });
  fig(3, "Linked or convergent?", "Knock out one premise on the left and the support is gone. Knock out one on the right and the other still stands.", {
    type: "graph", nodes: { a: [56, 40, "Access is needed", "a", 88], b: [150, 40, "Opening adds little cost", "a", 88], c: [103, 164, "Open in the evening", "k", 150], d: [252, 40, "Workers need access", "b", 88], e: [346, 40, "Students need space", "b", 88], f: [299, 164, "Open in the evening", "k", 150], j: [103, 104, "+", "n", 30] },
    edges: [["a", "j", "", "plain"], ["b", "j", "", "plain"], ["j", "c"], ["d", "f"], ["e", "f"]] });
  fig(3, "A chain with a middle step", "The middle claim is a conclusion and then a premise. If the first link breaks, the second has nothing to carry.", {
    type: "flow", steps: ["Paths are inaccessible", ["Some residents cannot reach important services", "intermediate conclusion", "b"], ["Repair the paths before building the monument", "", "k"]], links: ["so", "so"] });

  lesson("critical-04");
  fig(0, "Four moves from one conditional", "“If the library is open, its lights are on.” Two moves are valid. The dashed two fail because the lights might be on for maintenance.", {
    type: "quad", cols: ["About the library", "About the lights"], rows: ["Affirm", "Deny"], cells: [[["Open, so lights on", "modus ponens", "k"], ["Lights on, so open", "affirming the consequent", "x"]], [["Closed, so lights off", "denying the antecedent", "x"], ["Lights off, so closed", "modus tollens", "k"]]] });
  fig(1, "Whom did you ask?", "Asking a hundred people in the same place would enlarge the innermost region without moving it.", {
    type: "nest", rings: [["The whole university", "the group the conclusion is about"], ["People in the library now", "more likely to want longer hours"], ["The ten you asked", "", "k"]] });
  fig(3, "Three kinds of reasoning in one inquiry", "Finding a puddle under the refrigerator, we use all three. A failed prediction sends us back to the first box.", {
    type: "flow", steps: [["Abduction", "a leaking line would explain the puddle"], ["Deduction", "then the connection should be wet"], ["Induction", "repeated checks support or weaken it", "b"]], loop: "revise the explanation" });

  lesson("critical-05");
  fig(1, "Hitting the wrong target", "The objection may be a good one. It is simply not an objection to what was proposed.", {
    type: "graph", nodes: { p: [100, 40, "What was proposed", "k", 160, "regulate one technology in examinations"], s: [300, 40, "What is attacked", "x", 160, "ban technology everywhere"], o: [200, 164, "“That would prevent useful learning”", "b", 230] }, edges: [["o", "s", "hits"], ["o", "p", "misses", "no", [-44, 14]]] });
  fig(1, "Is every step on the slope supported?", "Slippery slope arguments are not always bad. The arrows are what need defending, one at a time.", {
    type: "flow", steps: ["A minor change of policy", "A slightly larger one", ["…"], ["An unacceptable practice", "", "b"]], links: ["what mechanism leads on?", "what would stop it here?", "has this happened before?"] });
  fig(2, "Parts and wholes", "Some properties do carry over, so the direction alone does not prove a mistake. Ask whether this property does.", {
    type: "lanes", cols: [["Composition", ["each part is light", "so the whole machine is light?", ["it may be too heavy to lift", "", "x"]]], ["Division", ["the institution is wealthy", "so its members are wealthy?", ["they may be poor", "", "x"]]]] });
  fig(3, "What a bad argument proves", "Exposing a fallacy removes this support. It does not show that the claim is false.", {
    type: "graph", nodes: { a: [110, 40, "A fallacious argument", "x", 170], b: [110, 156, "A recommendation", "k", 170, "may still be sound"], c: [310, 98, "Other arguments", "a", 140, "not yet considered"] }, edges: [["a", "b", "", "no"], ["c", "b"]] });

  lesson("critical-06");
  fig(0, "Where confirmation bias gets in", "The stages call for different remedies. Finding contrary evidence is little use if it is then judged by a harsher standard.", {
    type: "flow", steps: [["Searching", "look for what would count against you"], ["Interpreting", "apply the same standard to both sides"], ["Remembering", "write down the misses as well as the hits"]] });
  fig(1, "Shortcuts and their price", "Each works well in many settings. Trouble starts when what is easy to use stands in for what is relevant.", {
    type: "tree", root: "Three heuristics", list: true, kids: [["Availability", "Easy to recall, so it seems common"], ["Representativeness", "Fits the stereotype, so it seems likely, whatever the numbers in each group"], ["Anchoring", "The first figure pulls later estimates toward it"]] });
  fig(2, "Building in correction", "None of these relies on the investigator being free of bias. That is why they help.", {
    type: "timeline", items: [["Before", "State what would count for and against", "so success cannot be redefined later"], ["During", "Ask a colleague who does not know your hopes", "independent examination", "b"], ["After", "Let someone repeat it", "was the first result a product of odd circumstances?"]] });

  lesson("critical-07");
  fig(0, "Which way does the influence run?", "Forum users report more difficulty. Both stories predict that, so the pattern alone cannot tell you which is true.", {
    type: "graph", nodes: { a: [100, 40, "Uses the forum", "a", 150], b: [100, 146, "Has difficulty", "a", 150], c: [300, 40, "Uses the forum", "b", 150], d: [300, 146, "Has difficulty", "b", 150] }, edges: [["a", "b", "confuses"], ["d", "c", "seeks help"]] });
  fig(1, "What do you actually see?", "Look hard at the middle picture. Hume’s question is where our idea of necessity comes from if it is not there.", {
    type: "art", art: "billiards", alt: "Three frames of two billiard balls: the first moves, they touch, the second moves. We see one event and then another. We do not see a bond that makes the second follow. For Hume, repetition gives us the expectation instead." });
  fig(2, "Good predictor, useless lever", "Umbrellas tell you that it is raining. Taking them away changes nothing about the weather.", {
    type: "graph", nodes: { r: [90, 44, "Rain", "k", 120], u: [310, 44, "Umbrellas", "a", 120], x: [310, 150, "Ban umbrellas", "x", 130], s: [90, 150, "Dry streets", "x", 120] }, edges: [["r", "u", "causes"], ["x", "s", "", "no"]] });
  fig(3, "Six points of what?", "The rise is a fact about scores. How much of it the study resource caused depends on what else changed, which these bars cannot show.", {
    type: "bars", max: 100, rows: [["Average score before the resource", 70, "70", "a"], ["Average score after the resource", 76, "76", "b"]] });

  lesson("critical-08");
  fig(1, "Every flagged document", "The tool flagged 108 of 1,000 documents. Count the filled marks. That is 9 in 108, or about 8.3 percent, although the tool catches 90 percent of errors.", {
    type: "dots", groups: [[9, "Flagged, and really in error", "k"], [99, "Flagged by mistake", "b"]] });
  fig(1, "Same tool, different population", "Sensitivity and false-positive rate are the same in both. Only the share of documents with errors has changed.", {
    type: "bars", max: 100, rows: [["Flagged documents that contain an error, when 1 in 100 does", 8.3, "about 8.3%", "a"], ["Flagged documents that contain an error, when 10 in 100 do", 50, "50%", "b"]] });
  fig(2, "One long wait moves the mean", "Four people waited 10 and one waited 60. The median describes the typical wait. The mean, multiplied by five, gives the total.", {
    type: "bars", rows: [["Median wait", 10, "10", "a"], ["Mean wait", 20, "20", "k"], ["The longest wait", 60, "60", "b"]] });

  lesson("critical-09");
  fig(0, "Three things one remark can carry", "Ask which layer you are answering. A loaded question hides its claim in the third.", {
    type: "tree", root: "“When did the committee stop ignoring this?”", list: true, kids: [["Said", "A date is requested"], ["Implied", "Something further, suggested by choosing these words here"], ["Presupposed", "The committee did ignore it. Challenge this before you answer", "b"]] });
  fig(1, "When does a heap stop being a heap?", "Each small step seems harmless, yet the ends are clearly different. That is the mark of a vague word, as opposed to an ambiguous one.", {
    type: "art", art: "heap", alt: "Four piles of sand, each smaller than the last. The first is clearly a heap and the last, one grain, is clearly not. Between them it is hard to say. No single grain seems to make the difference." });
  fig(3, "Aristotle’s three means of persuasion", "None is a fallacy in itself. The question is whether it bears on the claim being made.", {
    type: "tree", root: "Persuasion", kids: [["Logos", "the reasoning"], ["Ethos", "the speaker’s character"], ["Pathos", "the feelings of the audience"]] });

  lesson("critical-10");
  fig(1, "Follow the arrows back", "Three articles look like three confirmations. Trace them and there is one anonymous claim, repeated.", {
    type: "graph", nodes: { x: [200, 214, "An anonymous claim", "x", 170], e: [200, 132, "One earlier article", "b", 170], a: [70, 36, "Article 1", "a", 100], b: [200, 36, "Article 2", "a", 100], c: [330, 36, "Article 3", "a", 100] }, edges: [["x", "e"], ["e", "a"], ["e", "b"], ["e", "c"]] });
  fig(2, "Checking a claim to its source", "A citation can fail at any step. That a source exists is only the second.", {
    type: "flow", steps: ["Say exactly what is claimed", "Find the work that is cited", "Read the relevant passage", ["Does it support that claim?", "", "b"], "Look for independent evidence and criticism"] });
  fig(2, "Real picture, wrong caption", "Checking for digital tampering tests only the rows. A genuine photograph can still mislead.", {
    type: "quad", cols: ["Caption accurate", "Caption false"], rows: ["Image genuine", "Image altered"], cells: [[["sound", "", "k"], ["", "a real photo of another event", "b"]], [["", "true claim, unsound evidence", "b"], ["fails twice", "", "x"]]] });

  lesson("critical-11");
  fig(0, "Evidence about the bill, evidence about you", "Your colleague’s different total does not show where the error is. It gives you a reason to think there may be one.", {
    type: "lanes", list: true, cols: [["First-order", ["the items on the bill", "your own adding up", "bears on the total"]], ["Higher-order", ["a capable colleague disagrees", "worked independently", "bears on how well you judged"]]] });
  fig(1, "How far should you move?", "The views agree that disagreement can matter. Neither treats every dissenter as a peer, and neither says to split the difference between ten and twenty.", {
    type: "scale", ends: ["Hold your view", "Move toward your peer"], items: [[15, "Steadfast views", "your original reasons can still justify you"], [85, "Conciliationist views", "why should your judgment count more because it is yours?"]] });
  fig(2, "What exactly are we disagreeing about?", "Should the town close the facility? Evidence that settles one part can leave the others untouched.", {
    type: "tree", root: "Close the facility?", list: true, kids: [["Facts", "How much money would it save?"], ["Concepts", "What do we mean by access, or freedom?"], ["Standards", "How much evidence is enough to act on?"], ["Values", "Do savings justify reduced access?", "b"]] });

  lesson("critical-12");
  fig(0, "Four questions inside one decision", "Each calls for a different kind of evidence. The last cannot be read off the other three.", {
    type: "tree", root: "Should the city adopt the policy?", list: true, kids: [["Descriptive", "What are conditions like now?"], ["Causal", "What would the policy change?"], ["Epistemological", "How good is the evidence?"], ["Normative", "Which benefits and burdens should count, and how much?", "b"]] });
  fig(2, "How sure must we be?", "The same evidence can justify the first step and not the last. The probability has not changed. The cost of being wrong has.", {
    type: "scale", ends: ["Less evidence needed", "More evidence needed"], items: [[25, "Open a confidential review"], [92, "Impose a serious penalty", "independent evidence and a chance to respond"]] });
  fig(3, "Neither side is fixed", "When a principle and a judgment conflict, revise either one, or notice a fact that reconciles them.", {
    type: "graph", nodes: { j: [96, 40, "Judgments about cases", "a", 156, "serious penalties need adequate evidence"], p: [304, 40, "General principles", "a", 156, "treat like cases alike"], b: [200, 172, "Background knowledge and rival accounts", "b", 220] }, edges: [["j", "p", "", "both"], ["b", "j", "", "both"], ["b", "p", "", "both"]] });

  lesson("critical-13");
  fig(0, "Fair only if accessible", "F → A puts every fair assessment inside the accessible ones. It leaves room for the marked case, which A → F would rule out.", {
    type: "nest", rings: [["Accessible assessments", ""], ["Fair assessments", "", "b"]], points: [["accessible but unfair", 0]] });
  fig(1, "“Not both” is weaker than “neither”", "“Neither reliable nor transparent” leaves one box. “Not both” rules out only one box and leaves three.", {
    type: "quad", cols: ["Transparent", "Not transparent"], rows: ["Reliable", "Not reliable"], cells: [[["both", "ruled out by “not both”", "x"], ["allowed", "by “not both”"]], [["allowed", "by “not both”"], ["neither", "allowed by both statements", "k"]]] });
  fig(2, "The one way to break a conditional", "P → Q is false in a single case. Notice the lower row: with P false, the conditional is true whatever Q is.", {
    type: "quad", cols: ["Q true", "Q false"], rows: ["P true", "P false"], cells: [["true", ["false", "", "x"]], ["true", "true"]] });

  lesson("critical-14");
  fig(0, "Every square is a rectangle", "Being inside the inner line is enough for being inside the outer one, and being inside the outer one is required. The marked shape shows why the reverse fails.", {
    type: "nest", rings: [["Rectangles", "being one is necessary for being a square"], ["Squares", "being one is sufficient for being a rectangle", "b"]], points: [["a rectangle with unequal sides", 0]] });
  fig(1, "Which way does the arrow run?", "Little words do the work. “If” and “only if” send the arrow in opposite directions.", {
    type: "tree", root: "Phrase into formula", list: true, kids: [["P if Q", "Q → P", "b"], ["P only if Q", "P → Q"], ["P requires Q", "P → Q"], ["Q is enough for P", "Q → P", "b"], ["P if and only if Q", "P ↔ Q", "k"]] });
  fig(2, "Four relatives of one conditional", "Solid lines join equivalent forms. Moving across the picture is a change of claim, even though the words are the same.", {
    type: "graph", nodes: { a: [100, 40, "P → Q", "a", 140, "the original"], b: [300, 40, "Q → P", "b", 140, "converse"], c: [100, 160, "¬Q → ¬P", "a", 140, "contrapositive"], d: [300, 160, "¬P → ¬Q", "b", 140, "inverse"] }, edges: [["a", "c", "equivalent", "both"], ["b", "d", "equivalent", "both"], ["a", "b", "", "no"], ["c", "d", "", "no"]] });

  lesson("critical-15");
  fig(0, "What would refute it?", "Before you argue with a general claim, ask what single finding would sink it. “Some” and “not all” need only one case to be true.", {
    type: "quad", cols: ["Refuted by"], rows: ["All witnesses are reliable", "No witnesses are reliable", "Some witnesses are reliable", "Not all witnesses are reliable"], cells: [[["one unreliable witness"]], [["one reliable witness"]], [["finding that none is", "", "b"]], [["finding that every one is", "", "b"]]] });
  fig(1, "Each their own, or one for all?", "On the left every researcher has consulted some source. On the right there is one source they have all consulted. The right implies the left, not the reverse.", {
    type: "graph", nodes: { a: [40, 34, "Ana", "a", 54], b: [40, 88, "Ben", "a", 54], c: [40, 142, "Cho", "a", 54], x: [132, 34, "source 1", "b", 82], y: [132, 88, "source 2", "b", 82], z: [132, 142, "source 3", "b", 82], d: [246, 34, "Ana", "a", 54], e: [246, 88, "Ben", "a", 54], f: [246, 142, "Cho", "a", 54], s: [346, 88, "one source", "k", 82] },
    edges: [["a", "x"], ["b", "y"], ["c", "z"], ["d", "s"], ["e", "s"], ["f", "s"]] });
  fig(2, "Needed, or enough?", "Test the first by denying it: does this argument collapse? Test the second by adding it: does the conclusion now have to follow?", {
    type: "lanes", list: true, cols: [["Necessary assumption", ["the expert has some reliable basis", "deny it and the appeal loses its force", "may not be enough alone"]], ["Sufficient bridge", ["this study was responsibly conducted", "add it and transparency follows", "may not be needed"]]] });
  fig(3, "Evidence that helps, evidence that hurts", "Both kinds work on the gap between the test scores and the claim about the method. Neither one proves or disproves the claim.", {
    type: "graph", nodes: { p: [200, 32, "Taught group scored higher", "n", 210], c: [200, 196, "The method improves reasoning", "k", 220], a: [68, 114, "Strengthens", "a", 118, "groups matched at the start"], b: [332, 114, "Weakens", "b", 118, "one group had more experience"] }, edges: [["p", "c", "supports?"], ["a", "c"], ["b", "c", "", "dash"]] });

  // ===== Volume VIII · Applied courses =====
  lesson("critical-16");
  fig(0, "Choice and luck", "Only the columns are up to the weather. The row records how the choice was made, and it does not change when the result comes in.", {
    type: "quad", cols: ["Turns out well", "Turns out badly"], rows: ["Sound decision", "Poor decision"], cells: [[["deserved"], ["bad luck"]], [["good luck"], ["predictable"]]] });
  fig(1, "Laying out a choice", "Writing the steps in order keeps what you control apart from what you do not.", {
    type: "flow", steps: [["Options", "what you can do"], ["States", "what you cannot control"], ["Outcomes", "one for each pairing"], ["Weigh", "likelihood and worth"]] });

  lesson("critical-17");
  fig(1, "How much care does a choice need?", "Effort is best spent where an error is both costly and hard to undo.", {
    type: "quad", cols: ["Easy to undo", "Hard to undo"], rows: ["Low stakes", "High stakes"], cells: [[["just try it"], ["pause briefly"]], [["pilot first"], ["study with care"]]] });
  fig(2, "Is it worth finding out?", "A search that could not change the choice does not help to make it.", {
    type: "flow", steps: [["Name the finding", "what would change my mind?"], ["Compare cost", "against what the change is worth"], ["Look or decide", "waiting is also an option"]] });

  lesson("critical-18");
  fig(1, "How a cascade forms", "Four people agree, but only the first two judgments carry independent evidence.", {
    type: "flow", steps: [["First", "judges the evidence"], ["Second", "judges the evidence"], ["Third", "defers to two colleagues"], ["Fourth", "defers to three"]] });
  fig(2, "A discussion that keeps independence", "Views are recorded before anyone can be swayed, and failure is imagined before commitment.", {
    type: "flow", steps: [["Write alone", "judgments and reasons"], ["Share", "what only you know"], ["Premortem", "suppose it failed"], ["Decide", "record the dissent"]] });

  lesson("critical-19");
  fig(0, "Reading well and being true", "The two qualities vary separately, so the first cannot stand in for the second.", {
    type: "quad", cols: ["Accurate", "Inaccurate"], rows: ["Fluent", "Awkward"], cells: [[["useful"], ["the trap"]], [["easy to miss"], ["easy to doubt"]]] });
  fig(3, "Four kinds of claim", "Each kind of statement in an answer calls for a different kind of check.", {
    type: "lanes", cols: [["Reason it out", ["a proof step", "a calculation"]], ["Look it up", ["a date", "a quotation"]], ["Weigh it", ["a reading", "a recommendation"]]] });

  lesson("critical-20");
  fig(0, "Four questions about a citation", "Passing an earlier question does not answer a later one.", {
    type: "flow", steps: [["Exists?", "there is such a work"], ["Attributed?", "right authors and place"], ["Says it?", "the text contains it"], ["Supports?", "it bears your claim"]] });
  fig(1, "Two ways an aid misleads", "One error is visible on the page. The other is an absence.", {
    type: "lanes", cols: [["Commission", ["wrong advice", "you follow it"]], ["Omission", ["nothing flagged", "you miss it"]]] });

  lesson("critical-21");
  fig(1, "From score to action", "The step from the second box to the third is a moral choice that the score does not make.", {
    type: "flow", steps: [["Records", "what was measured"], ["Score", "an estimate"], ["Action", "help, refuse or ignore"]] });
  fig(2, "Two demands of fairness", "With unequal base rates and imperfect prediction, both cannot generally be met.", {
    type: "lanes", cols: [["Calibration", ["same score", "same frequency of outcome"]], ["Error balance", ["same false positive rate", "same false negative rate"]]] });

  lesson("critical-22");
  fig(0, "Said and suggested", "The decision usually needs the stronger claim, which was never made.", {
    type: "flow", steps: [["Said", "clinically tested"], ["Suggested", "shown to work"], ["Ask", "what did the test find?"]] });
  fig(1, "Three kinds of influence", "The boundaries are disputed, especially the boundary of manipulation.", {
    type: "lanes", cols: [["Persuade", ["gives reasons", "survives disclosure"]], ["Deceive", ["aims at false belief", "may use true words"]], ["Manipulate", ["evades judgment", "exploits weakness"]]] });

  lesson("critical-23");
  fig(1, "Put offers on one footing", "Restating each offer the same way removes much of the pull of its wording.", {
    type: "flow", steps: [["Total price", "with compulsory charges"], ["Period of use", "running costs included"], ["Alternative", "what else the money does"]] });
  fig(3, "Which nudges are defensible?", "Ask both questions. A favourable answer to one does not settle the other.", {
    type: "quad", cols: ["Easy to leave", "Hard to leave"], rows: ["Open", "Hidden"], cells: [[["most defensible"], ["obstructs"]], [["bypasses judgment"], ["least defensible"]]] });

  lesson("critical-24");
  fig(0, "The same doubling", "Relative change is identical in both rows. The number of people affected is not.", {
    type: "quad", cols: ["Before", "After", "Extra cases"], rows: ["Rare", "Common"], cells: [[["1 in 10,000"], ["2 in 10,000"], ["1 in 10,000"]], [["1 in 10"], ["2 in 10"], ["1 in 10"]]] });
  fig(1, "What reaches your eyes", "A filter between the whole group and the advertisement removes the cases that count against it.", {
    type: "flow", steps: [["All who tried", "winners and losers"], ["Filter", "success is selected"], ["Advertisement", "winners only"]] });

  lesson("critical-25");
  fig(1, "Three theories of well-being", "Each theory gives a different answer to what makes something good for a person.", {
    type: "lanes", cols: [["Hedonism", ["pleasure", "absence of pain"]], ["Desire", ["getting what you want", "felt or not"]], ["Objective list", ["knowledge", "friendship"]]] });
  fig(2, "Caring and worth", "A hybrid view asks for both conditions at once.", {
    type: "quad", cols: ["Worthwhile", "Not worthwhile"], rows: ["Cared about", "Not cared about"], cells: [[["flourishing"], ["contented waste"]], [["drudgery"], ["empty"]]] });

  lesson("critical-26");
  fig(0, "Sorting desires", "The test for the last group is that no amount would be enough.", {
    type: "lanes", cols: [["Necessary", ["food", "shelter"]], ["Natural only", ["fine dining", "variety"]], ["Neither", ["statues", "endless fame"]]] });
  fig(2, "Was it chosen or adapted?", "No single answer decides. The questions are best asked with the person concerned.", {
    type: "flow", steps: [["Known?", "what else is possible"], ["Tried?", "a real chance"], ["Endorsed?", "on learning its origin"], ["Sayable?", "without penalty"]] });

  lesson("critical-27");
  fig(1, "Rest or distraction?", "The same activity can be either. The difference lies in how it is entered and left.", {
    type: "lanes", cols: [["Rest", ["chosen", "can be finished", "restores"]], ["Distraction", ["drifted into", "hard to stop", "avoids something"]]] });
  fig(3, "A yearly review", "The account of a good life is treated as an argument that can change.", {
    type: "flow", steps: [["State", "what makes life go well"], ["Compare", "where best hours go"], ["Question", "what is merely inherited?"], ["Revise", "after a year"]] });

  window.PHILOSOPHY_FIGURES = all;
})();

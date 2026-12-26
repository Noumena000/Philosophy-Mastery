// Specifications for the teaching components in interactives.js, keyed by chapter ID. "section" is zero-based.
// Each component accompanies a section of its chapter and says only what that chapter says (or what the standard
// literature it cites says); nothing here is scored, saved or sent anywhere. Edit this file, not the renderer, to
// change content. tests/interactives.test.cjs validates every entry, including the truth tables.
window.PHILOSOPHY_INTERACTIVES = {

  "intro-01": [
    {
      id: "intro-01-euthyphro-dilemma", type: "argument", section: 3,
      title: "The argument against “what all the gods love”",
      lead: "Socrates does not simply declare Euthyphro wrong. He draws a consequence from something Euthyphro accepts. Select any premise to see where a reader could resist.",
      premises: [
        { id: "P1", text: "The pious is what all the gods love (Euthyphro’s proposal, 9e).",
          challenge: "Euthyphro had already given up an earlier proposal because the gods disagree. “All the gods” repairs that problem by demanding unanimity. Whether any act is loved by every god is a further question." },
        { id: "P2", text: "Either the gods love the pious because it is pious, or it is pious because the gods love it (10a).",
          challenge: "The question is about the direction of explanation, not about which comes first in time. It also assumes that these are the only two options, and a defender can ask whether a third is available." },
        { id: "P3", text: "Euthyphro accepts the first option: the gods love the pious because it is pious.",
          challenge: "This is where the argument turns. Someone who takes the other option keeps the proposal but must then answer the charge that what is pious has become a matter of divine say-so." },
        { id: "P4", text: "If something is loved because it is pious, being loved cannot be what makes it pious: love is a response to piety, not an account of it.", implicit: true,
          challenge: "A judge who awards a prize because a performance is excellent does not thereby make it excellent, and even a judge who never errs leaves open what excellence consists in. The premise turns that pattern into a general rule about explanation." }
      ],
      conclusion: { text: "Being loved by all the gods does not tell us what piety is. The proposal fails as an account of what makes pious things pious." },
      replies: [
        { name: "Take the other horn", target: "P3", text: "Hold that conduct is pious (or, in the modern version, obligatory) because God loves or commands it. Divine will then explains rightness, and the worry is that rightness becomes arbitrary." },
        { name: "Reject the dichotomy", target: "P2", text: "Locate the standard in the divine nature, so that it is neither a separate order of goodness nor a bare command. Robert Adams’s work is a well-known example. Whether this escapes the dilemma or only relocates it is disputed." }
      ]
    },
    {
      id: "intro-01-question-kinds", type: "grid", section: 4,
      title: "Sort the questions",
      lead: "Choose an example, then choose the column that describes the kind of answer it asks for. Some pairs look alike on purpose. Nothing here is scored or saved.",
      caption: "Where each example belongs, and why",
      cols: ["Descriptive: what is the case?", "Conceptual: what does it mean, or what does it consist in?", "Normative: what ought to be, or what is justified?"],
      rows: [""],
      items: [
        { text: "How often do people who make promises actually keep them?", where: [[0, 0]],
          why: "It asks what happens, so evidence about people’s behavior could settle it. Philosophers care about such facts but do not settle them by argument alone.",
          hint: "Ask what could answer it: a survey, an analysis of a concept, or a moral reason?" },
        { text: "What distinguishes a promise from a prediction?", where: [[0, 1]],
          why: "It asks what a promise is. A friend who says “I’ll be home at seven” may be predicting her movements without promising anything.",
          hint: "It does not ask how often anything happens or what anyone should do. It asks what something is." },
        { text: "When is it morally permissible to break a promise?", where: [[0, 2]],
          why: "It asks what ought to be done, so an answer needs moral reasons and not only facts about what people do.",
          hint: "Look for the part that asks for a justification and not a description." },
        { text: "Which neural processes are active when someone feels pain?", where: [[0, 0]],
          why: "Empirical research can answer it. Notice that it does not ask what pain is, only which processes occur.",
          hint: "Could a laboratory measurement settle it?" },
        { text: "Is the experience of pain identical to those neural processes?", where: [[0, 1]],
          why: "This asks what the experience consists in. Neuroscience supplies evidence, but it does not by itself say whether being in pain simply is being in that physical state.",
          hint: "It looks like the previous question, but it asks something different.",
          notes: { "0,0": "Not quite. Which processes occur is settled by research, but this asks whether the experience is the same thing as those processes." } },
        { text: "What do we owe to people who are suffering?", where: [[0, 2]],
          why: "It asks what we ought to do, which is a question for ethics.",
          hint: "Is it asking what happens, what something is, or what ought to be done?" },
        { text: "How many jurors voted to condemn Socrates?", where: [[0, 0]],
          why: "It asks what happened. Descriptive questions are not limited to science: history asks them too.",
          hint: "Is it asking what happened, what something means, or what should be?" },
        { text: "Does widespread approval of a practice show that the practice is morally right?", where: [[0, 2]],
          why: "It asks what justifies a moral verdict. Approval is a fact about a society, and getting from that fact to rightness needs a further moral reason, which may itself be controversial.",
          hint: "Which kind of reason would connect approval to rightness?" }
      ]
    }
  ],

  "intro-02": [
    {
      id: "intro-02-socratic-timeline", type: "timeline", section: 1,
      title: "Socrates, his sources and his city",
      lead: "Everything we know about Socrates comes from other people, and the city that tried him had just lived through war and civil strife. Select an entry to read about it, or filter to see only the writers or only the events.",
      items: [
        { sort: -469, when: "c. 469–399 BCE", label: "Socrates", kind: "person",
          text: "Athenian philosopher who wrote nothing. Every account of him comes from someone else.",
          profile: { tradition: "Athenian philosophy; the figure at the head of the Socratic tradition", works: ["None: he wrote nothing"],
            ideas: ["In Plato’s portrayal he questions his fellow citizens about courage, piety, justice and other virtues, and holds that an unexamined life is not worth living.", "How much of that portrait is the historical man is the Socratic problem, and it has no agreed solution."] } },
        { sort: -446, when: "c. 446–c. 386 BCE", label: "Aristophanes", kind: "person",
          text: "Comic playwright whose Clouds mocked Socrates.",
          profile: { tradition: "Athenian comic drama", works: ["Clouds (423 BCE)"],
            ideas: ["Presents Socrates as a teacher of verbal trickery. The portrait is a comic caricature, so it has to be read as comedy and not as a report."] } },
        { sort: -431, when: "431–404 BCE", label: "The Peloponnesian War", kind: "event",
          text: "Athens fought Sparta for decades and lost in 404 BCE. The defeat is the background to the political fears and grievances of Socrates’ later years." },
        { sort: -430, when: "c. 430–c. 354 BCE", label: "Xenophon", kind: "person",
          text: "Soldier and writer who knew Socrates and wrote about him.",
          profile: { tradition: "Athenian writer, a follower of Socrates", works: ["Memorabilia", "Apology", "Symposium"],
            ideas: ["His Socrates is more conventional than Plato’s and more given to practical advice. Where the two portraits differ, the Socratic problem begins."] } },
        { sort: -428, when: "c. 428/427–348/347 BCE", label: "Plato", kind: "person",
          text: "Philosopher whose dialogues are our richest source for Socrates.",
          profile: { tradition: "Athenian philosophy; founder of the Academy", works: ["Apology", "Crito", "Euthyphro", "Laches", "Republic"],
            ideas: ["Wrote dialogues in which Socrates is the leading speaker. Plato was present at the trial (Apology 34a, 38b), but the Apology is a literary work shaped by his purposes, not a transcript.", "This chapter speaks of “Socrates” as Plato presents him."] } },
        { sort: -423, when: "423 BCE", label: "Clouds is first performed", kind: "text",
          text: "Aristophanes’ comedy shows Socrates as a teacher of verbal trickery, twenty-four years before the trial." },
        { sort: -404, when: "404–403 BCE", label: "The Thirty", kind: "event",
          text: "After the defeat, a violent oligarchy known as the Thirty ruled Athens for about a year. Some of its members, including Critias, had been associates of Socrates." },
        { sort: -403, when: "403 BCE", label: "Democracy restored; amnesty", kind: "event",
          text: "An amnesty barred prosecutions for political acts committed under the Thirty. Political grievances therefore could not themselves be the formal charges, which is why some historians suspect they lay behind them." },
        { sort: -399, when: "399 BCE", label: "Trial and death of Socrates", kind: "event",
          text: "Meletus, Anytus and Lycon charged Socrates with impiety and with corrupting the young. A jury of several hundred citizens voted him guilty and condemned him to death." },
        { sort: -384, when: "384–322 BCE", label: "Aristotle", kind: "person",
          text: "Plato’s student, whose later remarks are a further source for Socrates.",
          profile: { tradition: "Plato’s student; taught at the Lyceum", works: ["Prior Analytics", "Nicomachean Ethics", "Rhetoric"],
            ideas: ["Wrote after Socrates’ death and never knew him, so his remarks depend on what he had read or been told."] } }
      ]
    },
    {
      id: "intro-02-crito-argument", type: "argument", section: 5,
      title: "Why the Laws say Socrates must stay",
      lead: "Socrates’ conclusion rests on a principle, three claims made by the Laws and one unstated step. Select any premise to see where a reader could part company with the argument.",
      premises: [
        { id: "P1", text: "One must never act unjustly, not even in return for injustice (49a–e).",
          challenge: "Socrates and Crito have long accepted this together. A reader can accept it and still reject the conclusion, because the principle alone does not say that escaping would be unjust." },
        { id: "P2", text: "The city gave Socrates birth, upbringing and education, so he stands to its laws almost as a child to a parent (50d–51c).",
          challenge: "The analogy does the work of a premise. It has to be argued that what a city provides creates a debt of obedience, and that the debt reaches this verdict." },
        { id: "P3", text: "A citizen who thinks a law or verdict wrong may try to persuade the city, but must obey if he fails (51b–c).",
          challenge: "In the Apology Socrates says he would obey the god rather than the jury (29c–d), and he went home when the Thirty ordered him to help arrest Leon (32c–d). One reconciliation counts open refusal and argument as persuasion within the city’s procedures, whereas secret flight evades them. Another notes that the Thirty were not a lawful government. Whether either removes the tension is a matter of interpretation." },
        { id: "P4", text: "By staying in Athens for seventy years, free to leave with his property, Socrates agreed to abide by its laws and verdicts (51d–53a).",
          challenge: "This is the argument from tacit consent: agreement expressed in conduct and not in words. A reply on behalf of the Laws is that Socrates was explicitly free to emigrate and could have proposed exile as his penalty (51d–52c). That may show his own obligation was strong without showing that tacit consent grounds political obligation in general." },
        { id: "P5", text: "Where a debt to the city, a failed attempt at persuasion and an agreement are all present, escaping even an unjust verdict is itself an injustice.", implicit: true,
          challenge: "The conclusion depends on this step, and it is where a reader can accept the principle and still disagree. Someone condemned by an unjust verdict may commit no injustice by refusing to cooperate with it." }
      ],
      conclusion: { text: "Socrates must not escape. He must accept the sentence." },
      replies: [
        { name: "Hume’s objection from unfree choice", target: "P4", text: "Remaining in a country shows agreement only if leaving was a real option. A poor craftsman who knows no foreign language and lives on small wages can hardly be said to choose freely to stay." },
        { name: "Accept the principle, deny the application", target: "P5", text: "Grant that one must never return injustice for injustice, but deny that refusing to cooperate with an unjust verdict is an injustice. The dispute is then about whether escaping is unjust, not about the principle." }
      ]
    }
  ],

  "intro-03": [
    {
      id: "intro-03-necessary-sufficient", type: "grid", section: 1,
      title: "Necessary, sufficient, both or neither?",
      lead: "Take the concept of a square, a flat four-sided figure in a plane. Decide how each feature stands to it. Use the test from this section: to show that a feature is not necessary, find a square without it; to show that it is not sufficient, find something with the feature that is not a square. Nothing here is scored or saved.",
      caption: "Each feature, sorted by its relation to being a square",
      cornerLabel: "The feature is…",
      rows: ["Necessary for being a square", "Not necessary"],
      cols: ["Sufficient", "Not sufficient"],
      items: [
        { text: "Having four sides", where: [[0, 1]],
          why: "Every square has four sides, so the feature is necessary. A trapezoid has four sides and is not a square, so it is not sufficient.",
          hint: "First look for a square without it, then for something that has it but is no square." },
        { text: "Being a figure with four equal sides (a rhombus)", where: [[0, 1]],
          why: "Every square is a rhombus, so the feature is necessary. A rhombus can lean over, with angles that are not right angles, and then it is not a square, so it is not sufficient.",
          hint: "Could a figure have four equal sides and still fail to be a square?",
          notes: { "0,0": "Not quite. A rhombus can lean over, with angles that are not right angles, and then it is not a square." } },
        { text: "Being a plane figure with four equal sides and four right angles", where: [[0, 0]],
          why: "A square is exactly such a figure. No square lacks the feature and nothing that has it fails to be a square, so it is both necessary and sufficient. Philosophers hope to find conditions like this when they analyze a concept.",
          hint: "Try to find a square without it, and then a non-square with it." },
        { text: "Being a rectangle whose sides are all 2 cm long", where: [[1, 0]],
          why: "Anything of that description is a square, so the feature is sufficient. Squares come in other sizes, so it is not necessary.",
          hint: "Is there a square that is not 2 cm on a side?" },
        { text: "Being a face of a cube", where: [[1, 0]],
          why: "Every face of a cube is a square, so the feature is sufficient. But a square drawn on paper is not a face of any cube, so it is not necessary.",
          hint: "Does being a square require being part of a cube?" },
        { text: "Having an area of exactly 4 square centimeters", where: [[1, 1]],
          why: "A rectangle 1 cm by 4 cm has that area without being a square, so the feature is not sufficient. A square with 3 cm sides has a different area, so it is not necessary.",
          hint: "Look for a non-square with that area, and a square with another area." },
        { text: "Being drawn in blue ink", where: [[1, 1]],
          why: "Squares can be drawn in any color, and blue ink draws circles as well. The feature is neither necessary nor sufficient.",
          hint: "Could a square be drawn in black ink? Could a circle be drawn in blue?" }
      ]
    }
  ],

  "intro-04": [
    {
      id: "intro-04-promise-enthymeme", type: "argument", section: 1,
      title: "Making an unstated premise explicit",
      lead: "Spelling out a missing premise clarifies an argument and can expose a problem. The aim is to record what the author needs, not to invent whatever would make the conclusion follow.",
      premises: [
        { id: "P1", text: "This action breaks a promise.",
          challenge: "Whether a promise was made, and whether it still binds, can itself be disputed. The argument treats it as settled." },
        { id: "P2", text: "Every action that breaks a promise is morally wrong.", implicit: true,
          challenge: "This is the premise that makes the argument deductively valid, and it is the one most open to objection. There may be circumstances in which breaking a promise is justified." }
      ],
      conclusion: { text: "This action is morally wrong." },
      replies: [
        { name: "Weaken it to a pro tanto reason", target: "P2", text: "Say instead that breaking a promise gives us a reason to consider an action wrong, without settling its moral status all things considered. The argument is then no longer deductive, and the dispute moves to how competing reasons are weighed." }
      ]
    },
    {
      id: "intro-04-modus-tollens", type: "truth", section: 3, mode: "argument",
      title: "Modus tollens: a valid pattern",
      lead: "Set P and Q true or false and watch the two premises and the conclusion. Then open the complete table and check every row. Let P be “the argument is sound” and Q “its conclusion is true.”",
      premises: ["P → Q", "¬Q"], conclusion: "¬P", expect: { valid: true },
      afterword: [
        "No row makes both premises true and the conclusion false. That is what it means for the pattern to be valid: whatever P and Q are about, the premises cannot be true while the conclusion is false.",
        "Read with the labels above, the table says that if an argument’s conclusion is false, the argument is not sound."
      ]
    },
    {
      id: "intro-04-affirming-the-consequent", type: "truth", section: 3, mode: "argument",
      title: "Affirming the consequent: a tempting mistake",
      lead: "Start with both letters true, then look for a valuation that makes both premises true and the conclusion false. Let P be “it rained” and Q “the street is wet.”",
      premises: ["P → Q", "Q"], conclusion: "P", expect: { valid: false }, start: { P: true, Q: true },
      afterword: [
        "The row where P is false and Q is true is a countermodel: if it rained the street is wet; the street is wet; but it did not rain, because a burst water main wet the street.",
        "One countermodel shows that the pattern is invalid. It does not show that every argument of this form has a false conclusion, only that the form does not guarantee a true one."
      ]
    }
  ],

  "intro-05": [
    {
      id: "intro-05-courage-map", type: "dialectic", section: 5,
      title: "A map of the Laches",
      lead: "Step through the conversation one move at a time. Before each new move, decide what you would say next. The line references are the ones given in this chapter.",
      steps: [
        { speaker: "Laches", kind: "proposal", text: "A courageous soldier stays at his post and faces the enemy instead of fleeing (190d–192b).",
          note: "A recognizable instance of courage is offered as the account of courage. Recognizing an instance is not yet understanding the quality." },
        { speaker: "Socrates", kind: "objection", text: "Soldiers can show courage by retreating strategically, and people show courage in illness, poverty and other hardships.",
          note: "This tests necessity. One genuine case of courageous retreat shows that standing firm is not necessary for courage. It does not show that standing firm is never brave." },
        { speaker: "Laches", kind: "revision", text: "Courage is a kind of endurance of the soul (192b–c).",
          note: "A more general account, which covers hardships as well as battle." },
        { speaker: "Socrates", kind: "objection", text: "Foolish endurance is harmful, not admirable, yet courage is admirable. If all endurance were courageous, all endurance would be admirable.",
          note: "The three commitments cannot all be true. The inconsistency does not say which should go; the most plausible response is to restrict the link between courage and endurance." },
        { speaker: "Laches", kind: "concession", text: "Agrees to a qualification: wise endurance.",
          note: "Persistence guided by wisdom looks promising, but cases of skilled and unskilled endurance pull the conversation back toward the earlier difficulty." },
        { speaker: "Nicias", kind: "proposal", text: "Courage is knowledge of what is to be feared and what gives grounds for confidence (194d–195a).",
          note: "This explains courage through judgment instead of through a pattern of conduct." },
        { speaker: "Socrates", kind: "objection", text: "Fear is directed at expected evils, but knowledge of good and evil cannot easily be limited to the future. Courage threatens to become knowledge of good and evil in general (198a–199e).",
          note: "Then courage is no longer a distinct part of virtue, which was the very thing the question asked about." },
        { speaker: "Laches, Nicias and Socrates", kind: "aporia", text: "No agreed definition is reached.",
          note: "Each failure still names a demand that a better account must meet. Refutation alone does not establish a replacement." }
      ],
      outcome: "The conversation does not produce a definition of courage. It produces a clearer problem: an account has to cover courage outside battle, separate admirable from reckless persistence, and keep courage distinct within virtue as a whole."
    }
  ],

  "intro-06": [
    {
      id: "intro-06-trolley-cases", type: "thought", section: 3,
      title: "Three rescue cases",
      lead: "Answer each case as it strikes you, then read what the answer commits you to. Nothing is saved, and no answer is marked right. The aim is to see which features of a case are doing the work in your reasons.",
      stages: [
        { text: "A runaway trolley will kill five people on the main track. A bystander can pull a lever that diverts it onto a side track, where it will kill one person instead.",
          question: "Is it permissible to pull the lever?",
          choices: [
            { label: "Yes, it is permissible", reply: "Many readers answer this way. Ask what is doing the work. One candidate is the numbers: five lives outweigh one. Keep that candidate in mind, because the next case tests it." },
            { label: "No, it is not permissible", reply: "Some people hold that no one may be sacrificed for others, or that killing is worse than letting die. If your reason does not depend on the numbers, the next case tests how far it extends." },
            { label: "I am not sure", reply: "That is a respectable answer. Notice which feature of the case unsettles you. The next cases change one feature at a time." }
          ] },
        { text: "Five people can be saved only by pushing a large stranger from a footbridge into the path of the trolley. His body will stop it, and he will be killed. The numbers are the same as before: one dies, five live.",
          question: "Is it permissible to push him?",
          choices: [
            { label: "Yes, since the numbers are the same", reply: "Then a principle that counts lives fits your judgments in both cases, and a consequentialist can accept that. You then owe an account of why many people find this case more troubling. Are their reactions mistaken? Contrasting judgments do not refute every consequentialist theory, but a principle that treats the immediate numbers as decisive has to explain them away." },
            { label: "No, although diverting was permissible", reply: "Your judgments differ although the numbers are equal, so the numbers cannot be the whole story. Candidates include the difference between harm as a means and harm as a side effect (the doctrine of double effect), limits on what may be done to an individual for others’ benefit, and a richer view of consequences." },
            { label: "No, and diverting was not permissible either", reply: "This is consistent: you hold a constraint that does not vary with the numbers. A critic will ask whether it holds however many people are at stake, and what it says about the lever case." }
          ] },
        { text: "The side track loops back toward the main track just before the five people. The one person on the side track is heavy enough to stop the trolley. If he were not there, it would loop around and kill the five. The bystander can divert it.",
          question: "Is it permissible to pull the lever in this case?",
          choices: [
            { label: "Yes, it is permissible", reply: "If you judge this permissible, then an explanation resting entirely on the difference between harm as a means and harm as a side effect may need revision: here his being hit is part of how the five are saved. Rights, intentions and other features could still be relevant." },
            { label: "No, it is not permissible", reply: "Then your pattern of judgments follows the means and side-effect contrast: the first case permissible, the footbridge and the loop not. That fits double effect, though its familiar versions have further conditions, and foreseeing a harm is not the same as intending it." },
            { label: "I am not sure", reply: "The loop is a hard case on purpose. A second thought experiment can matter as much as the first, because it tests whether an explanation of the first survives a change in the causal role of the person who dies." }
          ] }
      ],
      debrief: [
        "The cases are not just puzzles with surprising answers. Each variation changes one feature, so your answers show which features you treat as relevant. A principle that looks only at the immediate number of lives lost comes under pressure if your judgments differ across the cases.",
        "None of this settles which theory is correct. A moral theory should help us understand the relevant features and not merely reproduce first impressions. The next section asks the further question of when we should trust our responses to imagined circumstances."
      ]
    }
  ],

  "intro-07": [
    {
      id: "intro-07-theories-of-perception", type: "matrix", section: 4,
      title: "Three theories, three kinds of experience",
      lead: "Choose a case, then compare what each theory says is going on. Notice where the theories agree about the case and where they disagree about what makes the experience the experience it is.",
      caption: "What each theory says in each kind of case",
      rowHeading: "Case",
      cols: [
        { id: "sense", label: "Sense-datum theory" },
        { id: "intent", label: "Intentionalism" },
        { id: "relational", label: "Relational realism (naive realism)" }
      ],
      rows: [
        { label: "Veridical perception", scenario: "You see a red rose on the table in front of you, and it is a red rose.",
          cells: {
            sense: { verdict: "Aware of a red sense-datum", tone: "mixed", why: "You are immediately aware of a sense-datum with the qualities presented. The rose is known through it, perhaps as its cause or as the best explanation of it." },
            intent: { verdict: "Accurate representation", tone: "yes", why: "The experience presents a red rose as there, and the world is that way. Nothing stands between you and the rose except the experience’s content." },
            relational: { verdict: "The rose helps make up the experience", tone: "yes", why: "A real encounter with this rose is the event it is partly because the rose is present. Its nature cannot be fully described without mentioning the rose." }
          } },
        { label: "Illusion", scenario: "A white wall looks yellow under unusual light.",
          cells: {
            sense: { verdict: "Aware of a yellow sense-datum", tone: "mixed", why: "Whatever looks yellow must be something you are immediately aware of that is yellow. The wall is not, so it is a sense-datum. The argument depends on the assumption that appearing yellow requires something that really is yellow." },
            intent: { verdict: "Inaccurate representation", tone: "no", why: "The experience presents the wall as yellow and misdescribes it, much as a sentence can call a white surface yellow without containing anything yellow. No private yellow object is needed." },
            relational: { verdict: "Needs a further account", tone: "mixed", why: "The wall is still what you see, but it looks other than it is. Relational realists differ over how to explain that, and it is one of the places where the view is pressed." }
          } },
        { label: "Hallucination", scenario: "You have an experience as of a red rose that you cannot tell from a real one by introspection, but no rose is there.",
          cells: {
            sense: { verdict: "A sense-datum with no matching rose", tone: "mixed", why: "You are aware of a rose-like sense-datum even though no rose is present. The same kind of thing is present in the successful and the unsuccessful case." },
            intent: { verdict: "The same kind of content, wholly inaccurate", tone: "no", why: "The experience presents a rose as there and none is. It can have the same content as the veridical case, which explains why you cannot tell them apart." },
            relational: { verdict: "Not the same basic kind (disjunctivism)", tone: "mixed", why: "With no object to help make it up, the episode need not be basically the same as a real perception, though you cannot tell the difference. Critics ask why the two seem alike, and replies say that demanding one common explanation assumes the theory in dispute." }
          } }
      ]
    },
    {
      id: "intro-07-argument-from-illusion", type: "argument", section: 2,
      title: "The argument from illusion, step by step",
      lead: "The section sets out the argument in three steps. Select any step, including the unstated assumption, to see where a reader could resist and which replies press there.",
      premises: [
        { id: "P1", text: "In the yellow-wall case, what we are immediately aware of is not the wall, since the wall is not yellow.",
          challenge: "This step depends on the unstated assumption below. Without it, the wall can simply look other than it is, and nothing needs to be yellow." },
        { id: "P2", text: "There is no sharp line between illusory and ordinary experiences, so whatever account suits the illusion must suit ordinary perception too.",
          challenge: "This is the continuity step. Austin pressed here: showing that a special kind of object is needed in one case does not show that it is present in every case that feels similar. He also pointed out that cases like the coin that looks elliptical are not what ordinary speakers call illusions." },
        { id: "P3", text: "Whenever something appears to have a quality, we are immediately aware of something that really has that quality.", implicit: true,
          challenge: "The section flags this as a substantial assumption. Misleading experiences do not prove it: perhaps experience can present an ordinary object inaccurately without adding a second, private object." }
      ],
      conclusion: { text: "We are never immediately aware of ordinary objects themselves, only of items that have the qualities those objects appear to have." },
      replies: [
        { name: "Austin’s objection to continuity", target: "P2", text: "Even if a special object is needed in a clear case of illusion, it does not follow that one is present whenever an experience seems similar. Whether this refutes the argument or forces a more careful statement of it is debated." },
        { name: "Intentionalism", target: "P3", text: "An experience can misrepresent the wall as yellow in the way a sentence can misdescribe it, with no yellow object involved. Error is inaccurate representation." },
        { name: "Naive or relational realism", target: "P1", text: "In an illusion the wall is still what we see; it looks other than it is. Defenders of this view must then say what the looking consists in, and that is where the view is pressed." }
      ]
    }
  ],

  "intro-08": [
    {
      id:"intro-08-return", type:"thought", section:3,
      title:"The prisoner who predicts every shadow",
      lead:"Follow the light in Republic VII, 514a–517c. Change one condition at each step. These variations test a reading of the allegory and are not additional episodes in Plato.",
      stages:[
        {text:"1 · Facing the wall. A prisoner has learned the sequence of shadows so well that she wins every contest. She can say which outline comes next.",question:"What has she achieved?",choices:[
          {label:"Knowledge of a pattern",reply:"She might genuinely know a regularity. The case leaves open whether she knows why the pattern holds. Compare the honors for prediction at 516c–d."},
          {label:"Only an appearance of expertise",reply:"Her success may collapse when the order changes. But denying any knowledge at all requires a reason to discount her accurate observations."}]},
        {text:"2 · Turning toward the fire. She can now see the artifacts carried above the barrier. Glare makes them harder to distinguish than the familiar shadows.",question:"Which evidence should she trust?",choices:[
          {label:"The clearer image",reply:"Clarity is a useful guide under familiar conditions. Here it may measure adaptation to darkness. Compare 515c–e."},
          {label:"The object producing it",reply:"The object explains changes in the shadow. Seeing it once still leaves her to work out how the fire and barrier contribute."}]},
        {text:"3 · Outside. After studying reflections, things and the night sky, she reasons about the sun’s role in seasons and visibility (516a–c). Imagine she also carries a lamp.",question:"Could the lamp fill the same explanatory role?",choices:[
          {label:"For a nearby object",reply:"Yes, a lamp can illuminate a page. That qualification helps distinguish local illumination from the broader dependence on the sun that Socrates invokes."},
          {label:"For the whole cycle of seasons",reply:"A lamp cannot explain that cycle. In VI, 507b–509c the sun helps us think about how the Good makes truth and knowledge possible. Physical illumination alone cannot establish that metaphysical claim."}]},
        {text:"4 · Back in the cave. Her eyes adjust slowly. The old champion beats her at prediction. Compare 517a and 519c–521b.",question:"Should the city require her to return?",choices:[
          {label:"Yes, because the city educated her",reply:"This appeals to reciprocity. Ask whether it also binds a person who learned independently. Socrates distinguishes these cases at 520a–b."},
          {label:"No, because she could keep learning",reply:"Contemplation may benefit her more. Socrates asks what justice requires for the city as a whole. That reply needs a defense of the city’s claim on her time."}]}
      ],debrief:["The Sun concerns conditions of intelligibility. The Line (509d–511e) distinguishes cognitive activities. The Cave dramatizes education and political responsibility. A neat match between every location and one segment of the Line is an interpretation to defend. Try locating the expert predictor on the Line and explain why the object of her attention matters."]
    },
    {
      id: "intro-08-divided-line", type: "levels", section: 2,
      title: "The Divided Line",
      lead: "Socrates asks Glaucon to imagine a line cut into two unequal sections, each cut again in the same proportion (509d–511e). Select a segment to read about it.",
      stackLabel: "The four segments of the Divided Line, highest first",
      hint: "Segment lengths are illustrative. They assume the intelligible section is the longer one, as most diagrams do, and use a ratio of 3 to 2, so the two middle segments come out equal.",
      note: "The text says only that the two original sections are unequal and that each is cut in the same ratio. On that construction the two middle segments are equal in length. Whether the equality is meant to say something about how belief relates to mathematical thought is not settled, and a one-to-one mapping from the Line to the stages of the Cave needs further argument.",
      items: [
        { label: "Intellection (noesis)", subtitle: "Dialectic and first principles", size: 9,
          text: "The highest condition. Dialectical inquiry treats hypotheses not as final starting points but as steps toward a nonhypothetical principle, and aims to understand why the starting points have the authority they have. Plato’s dialectic should not be identified with any particular modern mathematical practice." },
        { label: "Discursive thought (dianoia)", subtitle: "Mathematical reasoning", size: 6,
          text: "Mathematical reasoning that begins from assumptions taken for granted within one investigation. A geometer’s drawn triangle helps thought without being its final object: the argument is about the geometrical triangle, not the marks on the page. Proving more theorems does not say what justifies the axioms or what mathematical objects are." },
        { label: "Belief (pistis)", subtitle: "Ordinary visible things", size: 6,
          text: "Concerns the ordinary visible things of which shadows and reflections are images. A reflection of a tree depends on the tree and on the conditions that produce it, which shows the kind of dependence that matters in the Cave." },
        { label: "Image-thinking (eikasia)", subtitle: "Shadows and reflections", size: 4,
          text: "The lowest condition, concerned with images such as shadows and reflections. Someone who sees a reflection of a tree need not be wrong about everything they see, but what they see depends on something else." }
      ]
    }
  ],

  "intro-09": [
    {
      id: "intro-09-analyses-and-cases", type: "matrix", section: 4,
      title: "Four analyses, four cases",
      lead: "Choose a case, then compare how four proposals about knowledge handle it. Look for the cases where an analysis gets the wrong answer, and for the cases where the analyses disagree with each other.",
      caption: "What each analysis of knowledge says about each case",
      rowHeading: "Case",
      cols: [
        { id: "jtb", label: "Justified true belief" },
        { id: "nfl", label: "No false lemmas" },
        { id: "sens", label: "Sensitivity" },
        { id: "safe", label: "Safety" }
      ],
      rows: [
        { label: "Smith’s disjunction", scenario: "Smith has good but misleading evidence that Jones owns a Ford, and infers that either Jones owns a Ford or Brown is in Barcelona. Jones does not own a Ford, but Brown happens to be in Barcelona.",
          cells: {
            jtb: { verdict: "Counts as knowledge", tone: "yes", why: "Smith’s belief is true and justified, so the analysis must count it as knowledge. That is Gettier’s objection, since it seems wrong." },
            nfl: { verdict: "Does not know", tone: "no", why: "Smith’s inference runs through the false belief that Jones owns a Ford, so the condition excludes the case." },
            sens: { verdict: "Does not know", tone: "no", why: "If the disjunction were false, Smith would still believe it, because he would still trust his evidence about Jones’s Ford. His belief does not track the truth." },
            safe: { verdict: "Does not know", tone: "no", why: "The belief is true only because Brown happens to be in Barcelona. Had Brown been elsewhere, Smith would have formed the same belief in the same way and been wrong." }
          } },
        { label: "The stopped clock", scenario: "A person checks a clock that seems to be working, at the exact moment when its stopped display shows the right time.",
          cells: {
            jtb: { verdict: "Counts as knowledge", tone: "yes", why: "The person is justified in trusting a clock that seems to work, and the time shown is correct." },
            nfl: { verdict: "Disputed", tone: "mixed", why: "A defender can say the person relies on the false belief that the clock is working. But it is debatable whether she reasons from any such premise, and redescribing every defective condition as a believed falsehood protects the theory too cheaply." },
            sens: { verdict: "Does not know", tone: "no", why: "If the time were a few minutes different, the person would look at the same display and go on believing the same wrong time." },
            safe: { verdict: "Does not know", tone: "no", why: "The belief could easily have been formed in the same way a minute earlier or later, and been false." }
          } },
        { label: "The barn-façade district", scenario: "A traveler passes through a district full of convincing barn façades. By chance he looks at the one real barn and forms the belief that it is a barn.",
          cells: {
            jtb: { verdict: "Counts as knowledge", tone: "yes", why: "The belief is true and rests on ordinary good vision." },
            nfl: { verdict: "Counts as knowledge", tone: "yes", why: "No false premise is involved, because the visual judgment is immediate. Unlike Smith, the traveler has made no identifiable inferential mistake, so the condition does not exclude the case, though many think he lacks knowledge." },
            sens: { verdict: "Depends on the nearest alternative", tone: "mixed", why: "The belief passes if, had that object not been a barn, he would not have believed it. In a district full of façades the nearest such situation may be one in which he looks at a façade and believes anyway. Which is nearer is what the theory needs an account of." },
            safe: { verdict: "Does not know", tone: "no", why: "The traveler could very easily have looked at a façade and formed the same kind of belief falsely." }
          } },
        { label: "Ordinary perception", scenario: "You see a cup on the table in good light, in an ordinary room, with nothing unusual going on.",
          cells: {
            jtb: { verdict: "Knows", tone: "yes", why: "The belief is true and justified." },
            nfl: { verdict: "Knows", tone: "yes", why: "No false premise is involved." },
            sens: { verdict: "Knows", tone: "yes", why: "If there were no cup, you would not believe there was one." },
            safe: { verdict: "Knows", tone: "yes", why: "In the nearby cases where you form the belief the same way, it is true." }
          } }
      ]
    }
  ],

  "intro-10": [
    {
      id: "intro-10-closure-argument", type: "argument", section: 7,
      title: "Where each reply to the skeptic pushes back",
      lead: "Let p be “I am looking at a real tree” and h the hypothesis that my experience is a perfect deception and no tree is there. Each reply in this chapter targets a different part of the skeptic’s argument. Select a premise to see which replies reject or weaken it.",
      premises: [
        { id: "P1", text: "Closure: if I know that p, I am in a position to know that h is false.",
          challenge: "Closure needs its conditions: the principle holds only if I competently deduce the consequence and accept it on that basis while still knowing p. Without them it is false, and the skeptic would be attacking a weaker target than claimed." },
        { id: "P2", text: "I do not know that h is false.",
          challenge: "The reason offered is that my experience would be the same if h were true. By itself that does not yield the premise, because a bridge principle is needed to get from the sameness of evidence to ignorance." },
        { id: "B", text: "Bridge principle: knowing that h is false would require a ground that discriminates the ordinary case from the deception case, or the ruling out of that alternative.", implicit: true,
          challenge: "Different bridge principles have different consequences, and a skeptic who only describes an imaginable deception has not yet supplied one. The skeptic also cannot appeal to probability: background information was gathered through the very faculties under challenge." }
      ],
      conclusion: { text: "I do not know that p: I do not know that I am looking at a real tree." },
      replies: [
        { name: "Fallibilism and relevant alternatives (Dretske, Lewis)", target: "B", text: "To know p one need only rule out the relevant alternatives, not every logically possible one. The theory owes an independent account of relevance and cannot label an alternative irrelevant merely because it is inconvenient to rule out." },
        { name: "Closure denial (Dretske, Nozick)", target: "P1", text: "One can know that an animal is a zebra without knowing it is not a cleverly disguised mule. On Nozick’s tracking account the ordinary belief is sensitive but the belief that I am not deceived is not. The cost is that it sounds odd to say “I know I have hands but I do not know I am not a handless victim of deception.”" },
        { name: "Safety", target: "P2", text: "If skeptical scenarios are remote, my belief that I am not deceived could not easily have been false, even though I cannot rule the scenario out by evidence. Whether this keeps closure depends on how method and nearness are specified." },
        { name: "Moore’s proof", target: "P2", text: "Run the argument in the other direction: I know I have hands, so by closure I know I am not deceived. Both arguments are valid, so validity cannot decide between them. The question is which commitment has the better claim to our confidence." },
        { name: "Contextualism (DeRose, Cohen, Lewis)", target: "P2", text: "“Know” is context-sensitive. P2 sounds right only where the standard is high, and ordinary claims sound right where it is modest. Closure holds within each context, and the skeptic’s conclusion may be true in the skeptic’s context." },
        { name: "Hinge commitments (Wittgenstein)", target: "B", text: "Doubt and inquiry presuppose commitments that stay fixed. A demand that every background commitment be tested at once misdescribes how evidence and doubt work. Interpreters disagree about what hinges are." }
      ]
    }
  ],

  "intro-11": [
    {
      id: "intro-11-necessity-and-apriority", type: "grid", section: 6,
      title: "Necessary or contingent? A priori or a posteriori?",
      lead: "This section separates three questions that earlier discussions ran together. Place each claim by asking two things separately: could it have been false, and how can it be known? Some of these placements are disputed, and the explanation says so. Nothing here is scored or saved.",
      caption: "Where each claim belongs, and why",
      cornerLabel: "The claim is…",
      rows: ["Necessary (could not have been false)", "Contingent (could have been false)"],
      cols: ["A priori (knowable without experience as evidence)", "A posteriori (known by experience as evidence)"],
      items: [
        { text: "The sum of any two even integers is even", where: [[0, 0]],
          why: "It can be proved from the definition of evenness, with no empirical premise, and it could not have been false.",
          hint: "Think of the proof in this chapter. Does it rely on observing anything?" },
        { text: "Every bachelor is unmarried", where: [[0, 0]],
          why: "It can be known by understanding the words, and it could not have been false. It is also analytic, which is a third question about whether it is true by meaning.",
          hint: "Could you find out that it is false by investigating bachelors?" },
        { text: "Water is H₂O", where: [[0, 1]],
          why: "Chemists discovered it, and no one could have worked it out by reflecting on the word “water,” so it is a posteriori. On Kripke’s view it is nonetheless necessary: nothing that was not H₂O would have been water. That conclusion rests on further theories of reference and essence, and it is disputed.",
          hint: "Was it discovered by reflection or by investigation? Then ask whether water could have been something else." },
        { text: "This garden has more than twenty trees", where: [[1, 1]],
          why: "Understanding the words does not settle it. We need counting or testimony. And it could have been false, because the garden might have had fewer trees.",
          hint: "Would understanding the sentence be enough to know whether it is true?" },
        { text: "“Stick S is one meter long,” said by the person who fixed the meter by that stick", where: [[1, 0]],
          why: "This is Kripke’s example of a contingent a priori truth. The person who fixes the unit by the stick can know without measuring that it has that length, yet the stick could have been longer or shorter. Many philosophers dispute whether the case really shows this.",
          hint: "Ask first how the person could know it, and then whether the stick’s length could have been otherwise." }
      ]
    }
  ],

  "intro-12": [
    {
      id: "intro-12-quine-criterion", type: "layers", section: 1,
      title: "What does a theory commit us to?",
      lead: "Quine’s criterion can be stated at three depths. Start wherever you like and move between them. They say the same thing, and each adds something the one before leaves out.",
      levels: [
        { label: "Intuitive", hint: "the idea in everyday terms", prose: [
          "Suppose someone says that some apples are red. Taken at face value, the sentence says that there are apples, and that some of them are red. It does not obviously say that there is a thing called Redness.",
          "Now suppose someone says that there is a property that two apples share. This sentence does say that there is such a thing as a property. Quine’s idea is that a theory commits us to whatever its sentences say there is, once we have set them out as plainly as we can."
        ] },
        { label: "Standard", hint: "Quine’s criterion", prose: [
          "In “On What There Is” (1948), Quine proposes that a theory is committed to the things that must be values of the bound variables of the theory, once it is set out in logical notation, for the theory to be true.",
          "Compare ∃x (Object(x) ∧ Red(x)) with ∃p (Property(p) ∧ Instantiates(a,p) ∧ Instantiates(b,p)). In the first, the variable ranges over objects that satisfy predicates. The second explicitly requires a property among the values of its variables. That difference is not the same as the difference between using the word “red” and leaving it out.",
          "The same device handles Pegasus. On Russell’s theory of descriptions the denial that anything fits the description is written ¬∃x P(x), which is true in an interpretation with no such object. The use of a name does not by itself commit us to a thing named."
        ] },
        { label: "Advanced", hint: "what the criterion does not do", prose: [
          "The criterion identifies a theory’s commitments. It does not vindicate them. Deciding whether to accept the theory takes further theoretical argument, and Quine ties the choice of an ontology to the broader choice of theories.",
          "The nominalist must show that an acceptable regimentation keeps the explanatory and inferential roles of property talk without property entities. A paraphrase that simply drops the explanatory claim does not do this. The realist must explain why the commitment is justified, and not rely on how the grammar looks.",
          "Carnap separates questions internal to a linguistic framework from practical questions about adopting a framework, which motivates a different view of what ontological inquiry is worth. Their disagreement cannot be reduced to answering yes or no to one question about numbers. The nature of the question is itself contested."
        ] }
      ]
    },
    {
      id: "intro-12-universals", type: "matrix", section: 2,
      title: "Three accounts of resemblance",
      lead: "Choose a problem, then compare how realism about universals, trope theory and nominalism handle it. For each, notice what the account takes as primitive and what it still owes an explanation of.",
      caption: "How each account handles each problem",
      rowHeading: "Problem",
      cols: [
        { id: "realism", label: "Realism about universals" },
        { id: "trope", label: "Trope theory" },
        { id: "nominalism", label: "Nominalism" }
      ],
      rows: [
        { label: "Two red apples resemble each other", scenario: "Two different apples resemble each other in color. What explains the resemblance?",
          cells: {
            realism: { verdict: "They share one universal", tone: "yes", why: "A repeatable property is a real entity that different particulars instantiate, so the apples share a single redness and not merely features grouped together." },
            trope: { verdict: "Two resembling tropes", tone: "yes", why: "Each apple has its own particular redness, and the two resemble each other. The theory must explain why distinct tropes resemble one another." },
            nominalism: { verdict: "Resemblance without a repeatable entity", tone: "mixed", why: "Nominalists can recognize objective resemblance without treating a repeatable as an entity. The challenge is to tell natural classifications from arbitrary groupings without bringing back the entities rejected." }
          } },
        { label: "Resemblance in several respects", scenario: "Apple A resembles B in color, C in shape and D in mass. The relations must be told apart.",
          cells: {
            realism: { verdict: "Different shared universals", tone: "yes", why: "The realist appeals to a different shared universal for each respect: a color, a shape and a mass." },
            trope: { verdict: "Different families of tropes", tone: "yes", why: "The trope theorist distinguishes families of resembling tropes, for color, for shape and for mass." },
            nominalism: { verdict: "A more structured account of similarity", tone: "mixed", why: "The nominalist builds a more structured account of natural similarity, using resemblance, classes, predicates or other resources." }
          } },
        { label: "How a thing has its property", scenario: "What connects a particular apple to its redness?",
          cells: {
            realism: { verdict: "Instantiation", tone: "mixed", why: "The realist must say what the relation of instantiation is. If it is an extra entity that must be connected to what it relates, a regress may arise. Some realists treat instantiation as primitive. The regress works only if its premises are warranted." },
            trope: { verdict: "Bundles, or bearers of tropes", tone: "mixed", why: "Some trope theories analyze ordinary objects as bundles of suitably related tropes. Others give a different account of what bears the tropes. Either way the theory must explain what unifies them." },
            nominalism: { verdict: "No repeatable entity is needed", tone: "mixed", why: "The nominalist appeals to natural resemblance, classes, predicates or other resources in place of a property entity. The explanatory machinery must not just reproduce the original problem." }
          } }
      ]
    }
  ]
};

window.PHILOSOPHY_INTERACTIVES["intro-12"].push({
  id:"intro-12-ship",type:"thought",section:3,title:"Which ship returns?",
  lead:"A museum lends its only ship to a working harbor. Vary what happens to the timbers. Keep a distinction between giving a vessel its old name and identifying one enduring object.",
  stages:[
    {text:"Each winter a few planks are replaced. After twenty winters every plank has changed, but the ship has served the same route throughout.",question:"What matters most for its persistence?",choices:[
      {label:"Continuity of operation",reply:"This explains why routine repairs do not end the ship’s career. Ask whether a long spell in dry dock would also break continuity."},
      {label:"Retention of material",reply:"This takes the loss of original parts seriously. Specify whether one missing plank suffices for loss of identity or where a threshold comes from."}]},
    {text:"Now learn that a conservator kept every removed plank and rebuilt the original arrangement in a second dock. Both vessels float.",question:"What follows if both have equally strong claims?",choices:[
      {label:"Both are the original in different respects",reply:"Qualify the respects carefully. Both can resemble the original, but if each is numerically identical to it, transitivity makes the two vessels identical to each other."},
      {label:"We need to choose a criterion",reply:"Choosing a standard settles a museum policy. Whether it settles an independent fact about persistence is a further question."}]}],
  debrief:["The second vessel tests a claim that was easy to overlook in the first case. Following a continuous career and following original material can lead to different docks. Which does your account track, and why?"]
});
window.PHILOSOPHY_INTERACTIVES["intro-16"]=[{
  id:"intro-16-bridge",type:"thought",section:2,title:"Is the bridge open?",
  lead:"Hold the visitor’s evidence fixed. Change the condition of the bridge first, then the reliability of the display.",
  stages:[
    {text:"A frozen display reads OPEN. The closed bridge has just reopened by coincidence.",question:"What changed when the gate lifted?",choices:[
      {label:"Truth of the current report",reply:"Correct at this moment, the display still fails to track the gate."},
      {label:"Quality of the sensor",reply:"The gate has moved. Nothing has repaired the sensor."}]},
    {text:"A technician restores continuous monitoring. The gate remains open and the sign looks identical. The visitor knows nothing of the repair.",question:"Does the repair improve the visitor’s position?",choices:[
      {label:"Yes, the report now tracks the gate",reply:"A reliability account can credit the new connection. It still needs a reason to treat the repaired system as dependable."},
      {label:"Her accessible reasons are unchanged",reply:"An internalist about justification can emphasize that experience is unchanged. Whether knowledge requires something more remains open."}]}],
  debrief:["Truth, a reliable route to truth and grounds accessible to a believer can vary separately. Compare the first stage with Gettier’s challenge in The Nature of Knowledge."]
}];

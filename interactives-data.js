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

// Static teaching plates. Each drawing uses the same coordinate system in the
// reader and in exports. All essential claims are also available as plain text.
(() => {
  const ink = "#18364a", sea = "#146763", ochre = "#9b481e", paper = "#fbf7ed";
  const mint = "#d2ebe2", sand = "#f5dfba", white = "#ffffff";
  const rect = (x,y,w,h,fill,r=8) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
  const dot = (x,y,r,fill) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const path = (d,fill="none",stroke="none",width=2) => '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const label = (x,y,s,size=17,color=ink,weight=600) =>
    '<text x="'+x+'" y="'+y+'" font-family="DejaVu Sans, sans-serif" text-anchor="middle" font-weight="'+weight+'" font-size="'+size+'" fill="'+color+'">'+s+'</text>';
  function arrow(x,y,u,v,color=ink) {
    const angle = Math.atan2(v-y,u-x)*180/Math.PI;
    return path('M'+x+' '+y+'L'+u+' '+v,"none",color,2.5) +
      '<g transform="translate('+u+' '+v+') rotate('+angle+')">'+path("M0 0L-10 -5V5Z",color)+'</g>';
  }
  const node = (x,y,w,s,fill=mint) => rect(x-w/2,y-21,w,42,fill)+label(x,y+6,s,16);
  const plates = [];
  function plate(chapter,section,title,description,caption,height,art) {
    plates.push({chapter,section,title,description,caption,height,
      svg:'<svg xmlns="http://www.w3.org/2000/svg" width="400" height="'+height+'" viewBox="0 0 400 '+height+'">'+
        rect(0,0,400,height,paper,0)+art+'</svg>'});
  }
  plate("intro-01",3,"Which fact explains the other?",
    "One account makes the gods’ love explain piety. The other makes piety explain the gods’ love.",
    "Read each arrow as “explains.” Even perfect agreement about which acts the gods love would leave the direction of explanation open.",212,
    label(200,29,"FIRST ACCOUNT",14,ochre)+node(92,67,162,"The gods love it",sand)+arrow(180,67,226,67)+node(308,67,150,"It is pious")+
    path("M20 106H380","none","#cfc9b7",1)+label(200,134,"SECOND ACCOUNT",14,sea)+
    node(92,172,162,"The gods love it",sand)+arrow(226,172,180,172)+node(308,172,150,"It is pious"));

  plate("intro-08",0,"What the prisoner can see",
    "Side view of the cave. A fire behind the prisoner casts the shadow of a carried vessel on the wall. The seated prisoner looks toward the shadow, away from its source.",
    "Trace the light from left to right. Now begin at the prisoner’s eye. Which parts of the causal story could the prisoner discover simply by watching the wall?",274,
    rect(0,0,400,274,ink,0)+path("M0 47L46 29 75 46 123 24 172 53 234 38 306 51 364 35 400 41V0H0Z","#0b2334")+
    path("M44 157L358 54V167Z","#eec686")+path("M44 157L358 83V142Z","#ffe7b1")+
    path("M358 44L379 33 400 46V236H357L351 210 358 177Z","#a7b7b3")+
    path("M132 129L358 57V158L132 157Z","#9c6238")+
    path("M0 192L47 181 77 188H125V160H144V198L185 222 212 232H358V225H400V274H0Z","#0c2534")+
    path("M26 173Q12 159 42 123Q39 146 54 138Q75 169 47 178Z","#f38d48")+
    path("M34 175Q27 161 44 147Q47 160 54 165L48 177Z","#ffe39b")+
    path("M20 180L65 174M23 174L62 181","none","#b67447",5)+
    path("M120 127H146L140 132V136Q155 142 139 158H127Q111 142 126 136V132Z",ink)+
    path("M354 56H377L371 76V88Q389 107 371 158H359Q342 107 359 88V76Z","#382e30")+
    dot(234,169,13,"#e9be8b")+path("M221 170Q215 150 238 154L241 163 231 162 226 173Z","#0b2334")+
    dot(242,168,1.8,ink)+path("M226 182Q213 197 212 224H248L253 209 269 228H281L258 195 240 202 239 184Z","#83bdb1")+
    path("M232 188L247 199 258 192","none","#e9be8b",6)+arrow(253,164,340,125,white)+
    label(93,100,"Vessel",16,white)+path("M113 105L130 122","none",white,1.5)+
    label(45,216,"Fire",16,white)+label(236,258,"Prisoner",16,white)+label(342,23,"Shadow",16,white)+path("M355 28L364 51","none",white,1.5));

  plate("intro-09",2,"The two routes to a true belief",
    "Smith’s evidence supports the false claim that Jones owns a Ford. Brown’s actual presence in Barcelona makes the disjunction true independently of Smith’s evidence.",
    "Smith reasons validly from the left. The fact on the right makes his conclusion true. What would happen to its truth if Brown had stayed in Madrid?",248,
    label(100,29,"SMITH’S EVIDENCE",14,sea)+label(300,29,"ACTUAL LOCATION",14,ochre)+
    rect(12,47,178,89,mint)+rect(210,47,178,89,sand)+label(101,75,"Jones owns",17)+label(101,96,"a Ford",17)+label(101,121,"False",15,sea)+
    label(299,75,"Brown is in",17)+label(299,96,"Barcelona",17)+label(299,121,"True",15,ochre)+
    arrow(101,140,151,181,sea)+arrow(299,140,249,181,ochre)+rect(49,186,302,45,ink)+label(200,215,"Ford or Barcelona • True",18,white));

  plate("adv-logic-03",1,"A witness for every row",
    "Arrows go from a to b, b to a and c to b. Each starting point has a target. No single target receives all three arrows.",
    "Try adding an arrow from b on the left to b on the right. That one change makes b a common witness without introducing another object.",258,
    label(80,31,"Choose x",17)+label(320,31,"Find y",17)+
    arrow(106,78,294,128,sea)+arrow(106,133,294,81,ochre)+arrow(106,208,294,146,sea)+
    ["a","b","c"].map((s,i)=>dot(80,74+68*i,23,ink)+label(80,81+68*i,s,22,white)+
      dot(320,74+68*i,23,i===2?sand:mint)+label(320,81+68*i,s,22)).join(""));

  plate("adv-logic-04",2,"When two steps reach farther than one",
    "The only arrows are w to v and v to u. P is true at v and false at u. From w, P holds at every immediate successor but fails two steps away.",
    "At w, □P holds and □□P fails. Adding the missing arrow from w to u would make □P false at w, removing this counterexample to axiom 4.",215,
    label(200,28,"ACCESSIBLE WORLDS",14,sea)+arrow(92,87,156,87)+arrow(244,87,308,87)+
    [52,200,348].map((x,i)=>dot(x,87,36,[ink,mint,sand][i])+label(x,95,["w","v","u"][i],25,i?ink:white)+
    label(x,151,["Start","P true","P false"][i],16)).join("")+
    label(200,190,"No direct arrow from w to u",16,ochre));
  plate("adv-indian-01",0,"How smoke becomes evidence",
    "A plume above a hill supplies a sign. A kitchen illustrates the proposed smoke–fire connection. Applying that connection to the hill supports the inference to fire.",
    "The fire on the hill is inferred. A familiar kitchen illustrates the connection, but one kitchen alone cannot establish it in every relevant case.",266,
    rect(15,15,178,167,mint)+rect(207,15,178,167,sand)+
    path("M15 137L57 91 80 110 117 76 193 137Z",sea)+path("M15 137L57 91 80 110 101 98 146 137Z",ink)+
    path("M117 79C92 60 147 57 121 33M126 76Q153 67 140 52","none","#58736d",5)+
    path("M239 136V78L295 37 352 78V136Z",ink)+rect(268,87,55,49,paper,2)+
    path("M277 136Q264 124 292 99L297 115 307 108Q324 132 311 136Z",ochre)+
    path("M317 55V30H330V66Z",ink)+path("M323 30Q311 20 332 12","none","#58736d",4)+
    label(104,163,"Hill • sign",16)+label(296,163,"Kitchen • case",16)+
    arrow(104,185,142,211)+arrow(296,185,258,211)+node(200,237,276,"Is there fire on the hill?"));

  plate("adv-mind-01",0,"Mary’s first experience of red",
    "A grayscale scene represents Mary before release. The same scene in color represents her first experience of red after learning all the physical facts about color vision.",
    "Keep Mary’s prior physical knowledge fixed. Does this change give her a new fact, a new ability, or a new way to grasp a familiar fact?",231,
    [0,1].map(i=>'<g transform="translate('+(12+192*i)+' 14)">'+rect(0,0,184,158,i?"#cce5e2":"#d5d5d5")+
      path("M0 104H184V158H0Z",i?"#ead3a8":"#bdbdbd")+path("M48 132Q95 108 157 123Q136 144 48 132",i?"#c2a677":"#969696")+
      path("M90 59Q54 42 44 74Q38 103 66 126L85 129Q93 124 104 129Q133 127 141 80Q138 45 103 54Z",i?"#b92f32":"#565656")+
      path("M92 61Q91 45 103 32","none",i?"#5c3b23":"#363636",4)+path("M93 49Q63 52 62 26Q91 26 93 49",i?sea:"#707070")+
      path("M56 89Q55 69 72 66","none",i?"#f69a72":"#b5b5b5",5)+label(92,193,i?"First sight":"Before release",17)+'</g>').join(""));
  const values = [[20,20,20],[24,33,55],[22,70,90]];
  plate("adv-politics-01",2,"Which distribution would you choose?",
    "A gives 20, 20, 20. B gives 24, 33, 55. C gives 22, 70, 90. B has the highest minimum. C has the greatest sum.",
    "Each bar represents one group on the same scale, starting at zero. Compare the shortest bars first, then the totals. Equal liberties and fair opportunity are held fixed.",339,
    label(200,27,"PROSPECTS BY GROUP",15,sea)+
    values.map((row,j)=>label(31,90+j*95,"ABC"[j],24)+row.map((v,i)=>{
      const y=44+j*95+i*25;
      return rect(60,y,v*3,18,[sea,ink,"#b75b2c"][i],2)+label(82+v*3,y+15,String(v),16);
    }).join("")).join("")+path("M58 42V305","none",ink,1.5)+label(200,327,"Minimums • A 20    B 24    C 22",16));

  plate("adv-ai-01",1,"Where would understanding reside?",
    "A question enters a room containing an operator and a rulebook. A fitting response leaves it. The systems reply evaluates the combined arrangement rather than the operator alone.",
    "The operator follows rules without understanding Chinese. The outer boundary marks the larger candidate proposed by the systems reply. What evidence could distinguish the two claims?",277,
    rect(69,47,262,181,ink)+label(200,73,"WHOLE SYSTEM",15,white)+
    label(200,25,"Question",17)+arrow(200,30,200,48,ochre)+
    dot(139,115,19,"#f4cd95")+path("M106 171Q110 136 139 136Q169 136 172 171Z",mint)+
    path("M218 103Q238 98 255 109Q270 98 292 103V165Q269 160 255 170Q238 160 218 165Z",paper)+path("M255 109V169M225 116L247 119M225 129L247 132M263 119L284 115M263 132L284 128","none",ink)+
    label(139,201,"Operator",16,white)+label(255,201,"Rulebook",16,white)+arrow(200,228,200,246,ochre)+label(200,265,"Response",17));

  plate("adv-research-02",1,"One passage, three readings",
    "A denial of obligation under coercion fits three hypotheses. The author changed views, restricted the original claim, or used obligation in a different sense.",
    "Look for a neighboring discussion of voluntary promises. Which reading would gain support if the author still said that those promises bind?",281,
    rect(30,13,340,65,ink)+label(200,40,"A coerced promise",18,white)+label(200,62,"does not bind.",18,white)+
    path("M54 78V242","none",ink,2)+
    ["Change of view","Restriction to voluntary acts","Shift in the sense of duty"].map((s,i)=>
    arrow(54,119+61*i,83,119+61*i)+node(232,119+61*i,286,s,i===1?sand:mint)).join(""));

  plate("critical-07",0,"Two effects of a common cause",
    "Warm weather may increase both cold drink sales and visits to the pool. There is no direct causal arrow between these two effects in this model.",
    "If drink sales increased during a winter discount, would pool attendance rise too? The proposed explanation gives us no reason to expect that result from the discount alone.",242,
    dot(200,48,22,"#e7a13a")+Array.from({length:12},(_,i)=>'<g transform="rotate('+30*i+' 200 48)">'+path("M200 17V8","none",ochre,3)+'</g>').join("")+
    label(200,106,"Warm weather",19)+arrow(167,116,93,164,sea)+arrow(233,116,307,164,sea)+
    node(99,193,176,"Cold drink sales")+node(301,193,176,"Pool visits"));
  plate("critical-14",3,"A lucky guess tests one direction",
    "The proposed necessity claim places knowledge inside true belief. A lucky true guess falls inside true belief but outside knowledge, challenging the converse.",
    "The outer region includes every true belief. The dot shows why truth and belief together may be insufficient. A challenge to necessity would require a case outside the outer region that still counts as knowledge.",234,
    rect(17,15,366,203,mint,25)+label(200,48,"True belief",20,sea)+
    rect(33,70,171,126,ink,63)+label(119,139,"Knowledge",18,white)+
    dot(291,110,10,ochre)+label(291,149,"Lucky true",17)+label(291,171,"guess",17));
  window.PHILOSOPHY_PLATES = plates;
})();

/* Expansion of the four short ethics chapters in Volume V (adv-normative-01 and -02, adv-bioethics-01 and -02).
   Loaded after editorial-logic.js. Earlier paragraphs stay in place and new ones follow them, so section
   numbers used by figures and earlier questions still hold. Earlier questions are unchanged and stay active.
   Each chapter is checked before it replaces the previous version; if a check fails, that chapter is left
   as it was and the error is logged. */
(() => {
  "use strict";
  const chapters = /*DATA*/ [
 {
  "id": "adv-normative-01",
  "at": 4,
  "objectives": [
   "Reconstruct the tie-breaking argument and test it against Taurek's challenge",
   "Explain what the individualist restriction rules out and what it costs",
   "Assess how risk changes what each person can complain of"
  ],
  "add": {
   "0": [
    "The motivating problem is an old one. A policy that serves a great many people well can do so by placing a crushing burden on a few. If rightness is settled by the largest sum of benefit, the few have no standing to object once the sum is large enough. Many people think this leaves something out: the burden is borne by someone, and the benefits that outweigh it may be spread so thinly that no one would much miss any of them. T. M. Scanlon's What We Owe to Each Other (1998) offers a theory built around that thought. In outline, an act is wrong if any set of principles that permitted it could reasonably be rejected by someone, as a basis for informed and unforced general agreement.",
    "Two words in that outline carry the weight. Rejection must be reasonable, which means it rests on reasons that can be compared with the reasons others have for rejecting the alternatives. Someone who refuses a fair rule because it is inconvenient to them may refuse sincerely and still not reasonably, if every other rule would impose far more on someone else. And the comparison is between principles, not between isolated acts. To ask whether I may break an appointment is to ask what a general permission to break appointments in circumstances like these would do to the people who rely on them.",
    "The theory is also limited in scope. Scanlon offers it as an account of one central part of morality, the part concerned with what we owe to one another. It need not explain every reason we have to care about animals, about wilderness or about our own excellence. A critic who objects that trees cannot reject principles has found a boundary of the theory, though whether the boundary is drawn in the right place is a further question, pressed especially by those who think animals are wronged and not merely harmed."
   ],
   "1": [
    "Taurek's 1977 paper pressed the question that the matching argument tries to answer. Suppose you have a supply of a drug. One person needs all of it to survive; five others each need a fifth. Taurek asks what makes five deaths worse than one death, if not worse for someone. Each of the five loses a life, but none of them loses five lives. There is no subject who suffers the sum. His proposal is that, where you have no special obligation to anyone, you might toss a coin and so give each person an even chance of being saved. The proposal is not that the numbers are unknown or unimportant to the people involved. It denies that there is an impersonal total whose size could outrank the claim of the single person.",
    "Scanlon's reply is known as the tie-breaking argument. Begin with a choice between saving one person and saving a different one. A fair procedure, such as a coin, is plausible. Now add a second person to one side. If the rule still says toss a coin, the added person can complain that their presence has made no difference: the principle treats the situation exactly as it did before they were in it. A principle that fails to respond to them can reasonably be rejected. The additional claim therefore breaks the tie. Notice what the argument does not do. It never adds two burdens into a larger burden felt by nobody. Each step appeals to the complaint of one identifiable individual.",
    "Michael Otsuka and others have asked whether this is really an argument from individual complaints. The second person on the larger side complains that they have not counted. But a coin toss between the two groups would give that person an even chance of rescue, and the lone person on the other side can reply that moving to certain rescue of the pair takes away the whole of their chance. To say that the pair's side wins seems to require that two claims together outweigh one, which is the conclusion that was to be derived. A defender may answer that balancing claims one against one, and letting the unbalanced remainder decide, is not the same as summing. Whether that difference is more than a matter of description is the live dispute."
   ],
   "2": [
    "Scanlon's example of the Transmitter Room makes the pull of the restriction vivid. A technician, Jones, has been trapped by fallen equipment in the transmitter room of a television station and is receiving painful electric shocks. A football match watched by a very large audience is being broadcast, and rescuing Jones at once would interrupt it for some time. May we leave Jones to suffer until the match ends, provided enough people are watching? Scanlon's verdict is that we may not, and that the number of viewers does not change this. The complaint to compare with Jones's is the complaint of one viewer who misses part of a match, and that is plainly weaker, however many times it recurs.",
    "The general idea, sometimes called the individualist restriction, is that only the reasons of single individuals count as grounds for rejecting a principle. It secures the verdict in the Transmitter Room and seems to protect each person against being sacrificed to a heap of trivial gains. It also threatens to deliver strange results elsewhere. If one person would suffer a harm slightly greater than the harm each of a million others would suffer, a strictly pairwise comparison favors sparing the one. Few people find that acceptable. This is why many writers seek a middle position: claims may be aggregated when they are close enough in seriousness to the strongest competing claim, and not otherwise. Alex Voorhoeve has defended a version under the name Aggregate Relevant Claims.",
    "A middle position owes an account of closeness. One proposal compares each claim with the strongest claim it competes against, so that whether the loss of a limb is relevant depends on whether it competes with a death or with a sprained wrist. This has intuitive support, since what is trivial beside one thing need not be trivial beside another. It also produces puzzles about choices among three or more options, where adding an option that will not be chosen can change which claims count. The puzzle does not show that relevance views are false. It shows that they must say whether relevance is settled pair by pair, or for the whole set of options at once."
   ],
   "3": [
    "The Scanlonian test therefore differs from agreement among bargainers. In David Gauthier's contractarian account in Morals by Agreement (1986), moral constraints are those it would be rational for mutually unconcerned agents to accept for the sake of the gains from cooperation. Those who can offer nothing, such as the severely dependent, sit awkwardly in such a scheme, because others gain nothing by conceding anything to them. On the reasonable-rejection test their reasons count whether or not they have anything to trade. The price is that the theory must supply its own standard of which reasons are strong, and cannot read that standard off what anyone would concede under pressure."
   ]
  },
  "sections": [
   [
    "Risk, statistical victims and the timing of complaints",
    [
     "Most public choices do not place a known person in the path of a known harm. A rule permitting construction, air travel or a vaccination programme will foreseeably injure someone, though nobody can say whom. If each person's complaint is measured by the harm that will in fact befall whoever turns out to be injured, then almost any large social undertaking can be rejected by that person, since the benefit to each of the others is modest. If the complaint is measured by the harm discounted by each person's small chance of suffering it, the complaint becomes slight and the activity is easily permitted.",
     "The first measure is called ex post and the second ex ante. Johann Frick is among those who defend an ex ante view for certain cases: where a policy offers each person a favorable prospect, and each could accept it for their own sake, it can be justified to each, even though we know some will lose. The attraction is that justification is addressed to people when they can still be addressed, with the information then available. The objection is that it can license concentrating risk. Imagine that the names of those who will be harmed are fixed already but not yet read. Nothing about the burden has changed, yet ignorance of who bears it has weakened every complaint.",
     "A further question is whether it matters how the risk is distributed when the outcome is the same. One rule exposes a single neighborhood to a serious risk; another spreads an equal total risk across a whole city, so that the expected number injured is identical. A view that attends only to outcomes sees little to choose between them unless distribution is itself counted as a value. A complaint-based view can say that residents of the neighborhood have a stronger individual reason to reject the first rule than any city dweller has to reject the second. This is one of the places where contractualism most clearly adds something to a count of expected casualties.",
     "Trolley cases, introduced by Philippa Foot in 1967 and developed by Judith Jarvis Thomson, can be read alongside these questions. Diverting a threat from five to one is often judged permissible, while pushing one person into its path to stop it is often judged impermissible, although the numbers match. Aggregation alone cannot explain the difference. A contractualist can argue that a general permission to use people's bodies as means leaves everyone exposed to a kind of treatment they have strong reason to reject. The argument needs that reason to be weightier than the reason of the five to be saved, and it cannot simply assert that it is."
    ]
   ],
   [
    "What the theory explains, and what it may presuppose",
    [
     "A common objection says that contractualism is redundant. If a principle permitting torture for amusement is reasonably rejectable because torture causes terrible suffering, then the suffering already explains why the act is wrong, and the detour through rejection adds nothing. Scanlon's answer is that the suffering explains why rejection is reasonable, while rejectability explains what it is for the act to be wrong: it is to be unjustifiable to others. Wrongness is then a higher-order property, and its special importance lies in the relationship of mutual recognition that we damage when we act in ways we cannot justify to those affected.",
     "A second objection says that the theory is circular, since judging which rejections are reasonable already requires moral judgment. Scanlon grants that judging reasonableness draws on judgments about the weight of reasons, including reasons of fairness and responsibility. The theory would be circular if it required us to know first that the act is wrong. It is not circular if we can assess the competing reasons without that verdict. In hard cases the line can be difficult to hold, and a good reconstruction should state which considerations it is treating as inputs.",
     "A consequentialist has a reply worth taking seriously. Rule consequentialism also evaluates general principles and also asks what living under them would be like. It differs in what it does with the answers: it sums them. The disagreement is therefore not about whether to attend to individuals, since a sum is made of individuals. It is about whether a principle must be justifiable to each one taken singly, or only justifiable by the total. The rescue cases are useful because they make the two requirements come apart.",
     "To apply the chapter, take a case and write down four things: the alternative principles; the strongest individual complaint against each, stated from that person's position; whether any claims are to be combined, and by what rule; and whether complaints are assessed before or after the risk resolves. Two reasoners who disagree about a case very often turn out to have answered the third or fourth question differently without saying so. Making the answer explicit does not settle the dispute, but it locates it."
    ]
   ]
  ],
  "summary": [
   "Contractualism asks whether a principle could be reasonably rejected, comparing the reasons individuals have against it and against its alternatives. It resists letting many trivial gains outweigh one grave loss, and it needs an argument, such as tie-breaking, to explain why numbers ever matter.",
   "The main pressures on the view are the choice between pairwise comparison and limited aggregation, the measurement of complaints under risk, and the charge that judgments of reasonableness already contain the verdicts the theory is meant to deliver."
  ],
  "references": [],
  "questions": [
   {
    "section": 0,
    "slug": "rejection",
    "concept": "Reasonable versus actual refusal",
    "question": "A resident sincerely refuses a rule because it costs them a minor inconvenience; every alternative costs a neighbor far more. What follows on the reasonable-rejection test?",
    "options": [
     "The refusal can be sincere yet fail to be reasonable",
     "The refusal settles the matter because it is sincere",
     "The rule must be put to a majority vote of residents",
     "The neighbor's burden drops out as it is not the refuser's"
    ],
    "feedback": [
     "Reasonableness depends on comparing the refuser's reasons with those of others.",
     "Sincerity shows what someone feels, not the strength of their reason.",
     "A vote records preferences and does not compare individual reasons.",
     "The test compares burdens precisely across the different people affected."
    ],
    "answer": 0,
    "hint": "Compare what each person could say against the alternatives.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "taurek",
    "concept": "Taurek's challenge",
    "question": "What is the core of Taurek's doubt about saving five rather than one?",
    "options": [
     "Nobody can know how many people need the drug",
     "No single subject suffers the sum of the five losses",
     "A death is not a serious loss to the person who dies",
     "Coins reliably save more people than deliberate choice"
    ],
    "feedback": [
     "His case stipulates that the numbers are known to the rescuer.",
     "He asks for whom the larger total is worse than the single death.",
     "His argument takes each death to be a very grave loss.",
     "A coin toss gives equal chances and does not raise survival."
    ],
    "answer": 1,
    "hint": "Ask who experiences the total.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "tiebreak",
    "concept": "Tie-breaking argument",
    "question": "In the tie-breaking argument, who complains against tossing a coin between one person and two?",
    "options": [
     "The rescuer, who prefers not to rely on chance at all",
     "The two on one side, speaking as a single body with one combined claim",
     "The added person, whose presence changes nothing in the procedure",
     "An impartial observer who wants the greatest total survival"
    ],
    "feedback": [
     "The rescuer's preference plays no part in the argument.",
     "The argument is designed to avoid attributing claims to groups.",
     "The complaint belongs to one individual whom the rule fails to register.",
     "No observer's standpoint is used; only affected individuals are consulted."
    ],
    "answer": 2,
    "hint": "Look for the individual who has not been counted.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "otsuka",
    "concept": "Objection to tie-breaking",
    "question": "What does the critic of the tie-breaking argument say it quietly assumes?",
    "options": [
     "That a coin toss is never a fair procedure",
     "That the single person has no claim to be saved",
     "That the rescuer has promised to help the pair",
     "That two claims together can outweigh one claim"
    ],
    "feedback": [
     "The argument accepts a coin toss in the one against one case.",
     "The single person's claim is what creates the initial tie.",
     "No promise or special obligation is part of the case.",
     "The verdict seems to need the very combination it set out to derive."
    ],
    "answer": 3,
    "hint": "Consider what the lone person can say in reply.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "transmitter",
    "concept": "Individualist restriction",
    "question": "Why does the number of viewers not change the verdict in the Transmitter Room?",
    "options": [
     "Each viewer's complaint is compared singly and remains weaker than Jones's",
     "Viewers have no interest at all in seeing the match uninterrupted",
     "The station has a standing contract that forbids leaving any equipment unrepaired during a broadcast",
     "Total viewer enjoyment is too small to be measured on any scale"
    ],
    "feedback": [
     "Recurrence of a weak complaint does not turn it into a strong one.",
     "Their interest is real but minor beside the technician's suffering.",
     "The argument does not depend on any institutional contract.",
     "The total could be enormous and the verdict would still hold."
    ],
    "answer": 0,
    "hint": "Compare one person with one person.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "pairwise",
    "concept": "Cost of strict pairwise comparison",
    "question": "Which case most embarrasses a strictly pairwise comparison of claims?",
    "options": [
     "Saving one person from death rather than one person from a scratch",
     "Sparing one a slightly greater harm than each of a million would bear",
     "Tossing a coin between two people with exactly matched claims",
     "Declining to harm anyone when no one stands to benefit"
    ],
    "feedback": [
     "Pairwise comparison and aggregation agree on this verdict.",
     "Pairwise comparison favors the one despite the vast number of near-equal claims.",
     "Matched claims of single persons raise no problem for the view.",
     "No claims compete here, so the restriction is never engaged."
    ],
    "answer": 1,
    "hint": "Find where many nearly equal claims lose to one.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "relevance",
    "concept": "Relative relevance",
    "question": "On a view where relevance is relative to the strongest competing claim, what may be true of losing a limb?",
    "options": [
     "It counts in every comparison, because it is a serious and permanent kind of injury",
     "It never counts against any claim whatever the alternative",
     "It may count beside a lesser injury and be silenced beside a death",
     "It counts only if the person affected actually complains"
    ],
    "feedback": [
     "A relative standard denies that seriousness alone fixes relevance.",
     "The view allows it to be decisive in many comparisons.",
     "Whether a claim is relevant depends on what it competes against.",
     "Relevance concerns reasons and not whether anyone voices them."
    ],
    "answer": 2,
    "hint": "The word relative is doing the work.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "gauthier",
    "concept": "Contractarian contrast",
    "question": "Why do severely dependent people pose a sharper problem for Gauthier's approach than for Scanlon's?",
    "options": [
     "Gauthier denies that anyone is able to experience harm",
     "Scanlon requires every affected person to sign an agreement",
     "Dependent people can never be affected by general rules",
     "Others may gain nothing by conceding them terms in a bargain"
    ],
    "feedback": [
     "His account takes interests and harms perfectly seriously.",
     "Scanlon's test concerns justifiability and needs no signature.",
     "General rules can affect them very severely indeed.",
     "Mutual advantage gives weak reasons to concede anything to them."
    ],
    "answer": 3,
    "hint": "Ask what each theory requires before someone counts.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "exante",
    "concept": "Ex ante and ex post",
    "question": "A policy improves everyone's prospects but will foreseeably kill some unknown person. Which view can reject it on that person's behalf most easily?",
    "options": [
     "One measuring complaints by the harm that actually befalls the loser",
     "One discounting every complaint by each person's small chance of ever suffering the harm",
     "One asking only whether each person gains in prospect",
     "One treating unknown victims as having no complaint"
    ],
    "feedback": [
     "Ex post measurement gives the eventual loser the full weight of the death.",
     "Discounting shrinks each complaint and tends to permit the policy.",
     "Favorable prospects for all would support the policy instead.",
     "Removing their complaint removes any ground for rejection on their behalf."
    ],
    "answer": 0,
    "hint": "Which measure leaves the harm at full size?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "concentration",
    "concept": "Distribution of risk",
    "question": "Two rules carry equal expected casualties; one concentrates the risk on one neighborhood. What can a complaint-based view add?",
    "options": [
     "The two rules must be treated as equivalent because their expected casualty totals match",
     "A resident has a stronger individual reason against the concentrating rule",
     "The concentrating rule is required whenever it is cheaper",
     "Risk that has not yet materialized cannot ground any reason"
    ],
    "feedback": [
     "Matching totals can hide very unequal individual burdens.",
     "It compares each person's exposure and not only the expected total.",
     "Cost alone does not answer the resident's complaint.",
     "People have reasons to object to being placed at risk."
    ],
    "answer": 1,
    "hint": "Look at one resident and one city dweller.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "redundancy",
    "concept": "Redundancy objection",
    "question": "How does Scanlon answer the charge that suffering, not rejectability, makes cruelty wrong?",
    "options": [
     "Suffering is irrelevant to whether any principle about cruelty can reasonably be rejected by anyone",
     "Wrongness is simply whatever most people reject in fact",
     "Suffering grounds reasonable rejection, and rejectability constitutes wrongness",
     "Cruelty is wrong only when a signed agreement forbids it"
    ],
    "feedback": [
     "Suffering is among the strongest reasons for rejecting a principle.",
     "The test is about reasonable and not actual rejection.",
     "The two play different explanatory roles in the account.",
     "No actual agreement is needed for an act to be wrong."
    ],
    "answer": 2,
    "hint": "Separate why rejection is reasonable from what wrongness is.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "circularity",
    "concept": "Circularity objection",
    "question": "When would the appeal to reasonableness be viciously circular?",
    "options": [
     "If assessing the reasons involved any judgment about their weight",
     "If two people reached different verdicts in a hard case",
     "If one of the reasons under consideration concerned whether others had been treated fairly",
     "If assessing the reasons required knowing already that the act is wrong"
    ],
    "feedback": [
     "Weighing reasons is expected and is not by itself circular.",
     "Disagreement shows difficulty and does not establish circularity.",
     "Fairness can be an input if it does not assume the verdict.",
     "The verdict would then be presupposed by the test meant to deliver it."
    ],
    "answer": 3,
    "hint": "Circularity means the conclusion is among the premises.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "rulec",
    "concept": "Contrast with rule consequentialism",
    "question": "Both contractualism and rule consequentialism assess general principles. Where do they chiefly part?",
    "options": [
     "Whether justification is owed to each singly or supplied by the total",
     "Whether general principles ever make any difference to the lives of individual people",
     "Whether the consequences of living under rules can be considered",
     "Whether anyone may ever be saved from death"
    ],
    "feedback": [
     "One compares individual reasons while the other sums the effects.",
     "Both theories take effects on individuals into account.",
     "Contractualist complaints often cite what a rule would bring about.",
     "Both readily permit and require rescue in ordinary cases."
    ],
    "answer": 0,
    "hint": "Ask what is done with the individual effects.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   }
  ]
 },
 {
  "id": "adv-normative-02",
  "at": 4,
  "objectives": [
   "Explain constraints, prerogatives and Ross's prima facie duties",
   "State virtue ethics' account of right action and its main difficulty",
   "Evaluate the charge that a theory is self-effacing or alienating"
  ],
  "add": {
   "0": [
    "Start with a case that puts pressure on every side. You promised a friend that you would help them move house on Saturday. On Friday you learn that a neighbor, recently out of hospital, has no one to sit with them that day, and you judge that sitting with the neighbor would do a little more good. Most people think the promise still binds. Most also think that if the neighbor were in danger, it would not. A moral theory should say what the promise contributes, why a slightly greater good does not displace it, why a much greater one can, and what kind of person would see this without having to calculate it.",
    "The three families of theory answer in different orders. A consequentialist begins with what is good, meaning which states of affairs are better than others, and then defines right action by reference to it. A deontologist holds that some of what we are required to do is not fixed by how good the resulting state of affairs is. A virtue ethicist begins with the question of what a good person is like and treats right action as expressive of that. Each must eventually speak about goodness, duty and character. The difference lies in which of these explains the others.",
    "G. E. M. Anscombe's Modern Moral Philosophy (1958) is often read as the spur to the modern revival of virtue ethics. She argued that talk of moral obligation had lost the framework of divine law that once gave it sense, and that philosophers would do better to examine notions such as justice as a virtue, together with an adequate account of human action and flourishing. One need not accept her diagnosis to see the challenge it poses. The words right and obligatory may not be the best place to begin."
   ],
   "1": [
    "Demandingness is one pressure on maximizing theories. A second concerns what they permit. If only outcomes matter, then breaking a promise, lying, or harming an innocent person is required whenever doing so produces even slightly more good. Judith Jarvis Thomson's transplant case sharpens this: a surgeon could save five patients by killing one healthy visitor and distributing the organs. Almost no one thinks this permissible. A consequentialist may argue that the case as described omits fear, distrust and error that would follow in any real hospital. The critic replies that the case can be stipulated to exclude those effects, and that the act still seems wrong. The consequentialist must then either find a further value that the killing destroys or reject the intuition, and say why it is unreliable.",
    "Henry Sidgwick observed that utilitarianism might recommend that most people not think like utilitarians. Peter Railton's defense of what he called sophisticated consequentialism develops the point: someone committed to promoting the good may have reason to become the sort of person who loves a partner without consulting a ledger, because such a person does more good and lives better. Critics ask whether a standard that advises us not to attend to it can still guide anyone. Defenders reply that a standard of rightness was never the same thing as a method of choosing, and that there is nothing incoherent in a truth that it is often better not to rehearse."
   ],
   "2": [
    "Kant distinguishes two ways a maxim can fail. Some cannot even be conceived as universal law without contradiction, as with the false promise, since universal false promising would leave nothing for anyone to rely on. Others can be conceived but cannot be willed, as with a policy of never helping anyone: such a world is possible, but an agent who will sometimes need help cannot consistently will it. The first failure is usually linked to perfect duties, which leave no latitude about whether to comply, and the second to imperfect duties, such as beneficence, which require an end while leaving room for judgment about when and how to pursue it.",
    "Virtue ethics faces a version of the request for guidance. Rosalind Hursthouse proposed that an action is right if it is what a virtuous agent would characteristically do in the circumstances. Critics answer that someone who is not virtuous, and who has landed in trouble through earlier vice, may face a choice no virtuous agent would ever face. Robert Johnson pressed a related point: a person who lacks self-control may rightly take steps to improve it, although an already virtuous person would have no need to. Hursthouse also observed that each virtue yields a rule, such as do what is honest and avoid what is cruel, so the theory is not silent. The difficulty returns when honesty and kindness pull apart, and then practical wisdom must do work that no list performs."
   ],
   "3": [
    "Return to the moving day and vary one thing at a time. Raise the neighbor's need from loneliness to a medical emergency. Make the friend's move easy to postpone, then impossible. Make the promise casual, then solemn. A theory that gives the same verdict through every variation is probably ignoring something, and a theory whose verdict changes should be able to name the feature that changed it. This method does not prove any theory, but it shows where each one locates the reason."
   ]
  },
  "sections": [
   [
    "Constraints, permissions and prima facie duties",
    [
     "Deontological views usually contain two structures that a simple maximizing theory lacks. A constraint forbids certain acts, such as killing the innocent, even when committing one would prevent several others from committing the same. Robert Nozick described rights as side constraints on action rather than goals to be promoted. A prerogative, or option, permits an agent to give their own projects more weight than an impartial tally would, so that one is not required to abandon a life's work whenever slightly more good could be done elsewhere. Samuel Scheffler explored a theory with prerogatives but without constraints, which shows that the two can be separated and must be defended separately.",
     "Constraints generate a puzzle that Scheffler and others have pressed. If violations of a right are so bad, why may I not commit one to prevent five? Refusing seems to show more concern for keeping my own hands clean than for the people whose rights will be violated. A defender can answer that a right is not a quantity to be minimized but a claim each person holds against each agent: the one I would harm has a claim against me that is not discharged by the claims the five hold against someone else. This locates the reason in the relation between two parties. It still has to explain why that relation should resist when the numbers become very large, and many deontologists accept thresholds beyond which a constraint gives way.",
     "W. D. Ross's The Right and the Good (1930) offers a pluralist version. He lists several prima facie duties, among them fidelity, reparation, gratitude, justice, beneficence, self-improvement and not injuring others. A prima facie duty is a consideration that would settle what to do if nothing else bore on the case. When duties conflict, one must judge which is weightier in this instance, and Ross holds that no formula supplies the answer, although the duty not to injure is in general more stringent than beneficence. In the moving-day case, fidelity and beneficence both apply. The slightly greater good leaves fidelity in command; an emergency reverses the order. The defeated duty does not vanish, which is why you owe your friend an explanation and perhaps another day.",
     "The strength of this account is that it describes moral experience closely. Its weakness is that a list without an ordering may seem to restate the problem. Ross can reply that the demand for a single supreme principle is a demand that the subject may not be able to meet, and that medicine and law also rely on trained judgment. The reply is stronger if disagreement in judgment can still be argued about, by comparing cases and asking what distinguishes them, rather than merely reported."
    ]
   ],
   [
    "Character, motive and alienation",
    [
     "Michael Stocker argued in 1976 that modern ethical theories can split a person between what moves them and what they believe justifies them. Imagine visiting a friend in hospital who is grateful until you explain that you came because duty, or the general good, required it. Something has gone wrong, since the friend hoped that you came for their sake. Bernard Williams made a related point about a man who can save only one of two people in danger and saves his wife: if his reasoning runs that she is his wife and that in such cases it is permissible to save one's wife, he has had, in Williams's phrase, one thought too many.",
     "The objection does not show that theories of duty or outcome are false. A Kantian may answer that the motive of duty operates as a limiting condition, ruling out what one may not do out of affection, without needing to be the thought that moves one to visit. Barbara Herman and others have developed readings of this kind. A consequentialist may give Railton's reply. A virtue ethicist can claim an advantage, since acting from care for the friend is part of what makes the act virtuous. The advantage has a limit: care can be partial in ways that wrong others, and the theory then needs justice to check it, and an account of how the virtues are to be weighed.",
     "Williams also raised an objection from integrity. In one of his cases a chemist opposed to weapons research is offered a job in it, knowing that if he refuses, a more zealous researcher will take it and push the work further. Williams did not claim that the chemist must refuse. He claimed that a theory which treats the chemist's convictions as merely one more quantity of satisfaction to enter into the sum cannot capture what it is for the decision to be his. A consequentialist can reply that integrity is valuable only if the commitments are good ones, and that a person's distress at doing what is right cannot settle what is right.",
     "Particularists such as Jonathan Dancy go further than pluralists. They deny that a reason must keep the same direction from case to case: that an act gives pleasure usually counts in its favor, but pleasure taken in another's humiliation may count against. If this is right, moral understanding is closer to perception than to applying rules. An opponent can reply that the apparent reversal shows the original principle was stated too broadly. The dispute matters for moral education, since it asks what a learner is acquiring when they learn to judge well: a set of principles, a sensitivity, or both."
    ]
   ]
  ],
  "summary": [
   "Consequentialism, deontology and virtue ethics differ mainly over explanatory order: whether value, duty or character comes first. Each can attend to what the others treat as central.",
   "Maximizing views must answer demandingness and the permission of serious wrongs; deontological views must explain constraints and order conflicting duties; virtue ethics must say what guides the agent who is not yet wise. Comparing carefully varied cases shows where each theory locates its reasons."
  ],
  "references": [
   [
    "Deontological Ethics — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/ethics-deontological/"
   ],
   [
    "Bernard Williams — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/williams-bernard/"
   ]
  ],
  "questions": [
   {
    "section": 0,
    "slug": "order",
    "concept": "Explanatory priority",
    "question": "What chiefly distinguishes the three families of moral theory in this chapter?",
    "options": [
     "Which of value, duty and character is used to explain the others",
     "Which is the only one that ever considers consequences",
     "Which is the only one that ever speaks about character",
     "Which of them has been accepted by the largest number of academic philosophers"
    ],
    "feedback": [
     "The difference is one of explanatory order among shared notions.",
     "All three can take consequences into account in some way.",
     "Every family can say something about traits and motives.",
     "Popularity is not how the theories are distinguished."
    ],
    "answer": 0,
    "hint": "All three use the same words; ask what grounds what.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 0,
    "slug": "anscombe",
    "concept": "Anscombe's challenge",
    "question": "What did Anscombe recommend in place of starting from moral obligation?",
    "options": [
     "Calculating the total happiness produced by each action",
     "Examining virtues together with action and human flourishing",
     "Deriving all duties from a single formula of universal law",
     "Putting disputed questions to the judgment of the majority"
    ],
    "feedback": [
     "That proposal belongs to utilitarian theory and not to her paper.",
     "She urged philosophers to look to virtues and an account of flourishing.",
     "A supreme formula is what a Kantian project would seek.",
     "Her argument does not appeal to majority opinion at all."
    ],
    "answer": 1,
    "hint": "Her paper is linked with a revival.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "transplant",
    "concept": "Outcomes and serious wrongs",
    "question": "A critic stipulates that the transplant killing would never be discovered. What is the point of the stipulation?",
    "options": [
     "To show that surgeons are in practice well able to keep serious secrets from the public",
     "To make the five patients' lives less valuable than the one",
     "To remove side effects and test whether the act still seems wrong",
     "To prove that consequentialism never permits any harm"
    ],
    "feedback": [
     "The case is a thought experiment and not a claim about surgeons.",
     "The five lives are taken to matter as much as before.",
     "It isolates the act from fear and distrust in order to test the verdict.",
     "The worry is that the theory may permit too much harm."
    ],
    "answer": 2,
    "hint": "Ask which explanation the stipulation takes away.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "selfeffacing",
    "concept": "Self-effacing standards",
    "question": "How can a sophisticated consequentialist advise someone not to deliberate like one?",
    "options": [
     "The theory gives up the value of outcomes entirely where personal life is concerned",
     "The advice shows the standard is true only for strangers",
     "The person is permitted to ignore any harm to friends",
     "The standard of rightness need not serve as the method of choosing"
    ],
    "feedback": [
     "Outcomes remain the ground for recommending the habit.",
     "The standard applies to acts toward friends as well.",
     "The advice concerns how to think and licenses no harm.",
     "A criterion can recommend a different habit of decision."
    ],
    "answer": 3,
    "hint": "Recall the distinction between criterion and procedure.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "contradiction",
    "concept": "Two failures of universalization",
    "question": "Why does a maxim of never helping others fail differently from a maxim of false promising?",
    "options": [
     "Its universal world is conceivable but cannot consistently be willed",
     "Its universal world cannot even be coherently conceived",
     "It passes every one of Kant's tests, since refusing to help involves no deception",
     "It fails only when somebody happens to be harmed by it"
    ],
    "feedback": [
     "An agent who will need help cannot will that none be given.",
     "That is the failure usually ascribed to the false promise.",
     "Absence of deception does not secure universalizability.",
     "The test concerns willing and not actual resulting harm."
    ],
    "answer": 0,
    "hint": "Can you picture the world, and could you choose it?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "vrules",
    "concept": "Guidance from virtue",
    "question": "What is the main force of saying that each virtue yields a rule?",
    "options": [
     "The theory turns into a form of maximizing consequentialism",
     "The theory can guide action with terms like honest and cruel",
     "Conflicts between virtues can now never arise for anyone",
     "A vicious person will automatically act well by reciting them"
    ],
    "feedback": [
     "Rules drawn from virtues do not rank outcomes for maximization.",
     "Virtue terms supply action guidance without a separate formula.",
     "Honesty and kindness can still pull in different directions.",
     "Applying the rules still needs understanding of the situation."
    ],
    "answer": 1,
    "hint": "The reply answers a charge of silence.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "johnson",
    "concept": "Right action for the imperfect",
    "question": "A person lacking self-control takes steps to improve it. Why does this trouble the virtuous-agent account of right action?",
    "options": [
     "Self-improvement is always forbidden by the virtues",
     "The account implies that only an act's consequences can ever make that act the right one",
     "An already virtuous agent would have no need to take those steps",
     "No virtuous agent has ever existed in any sense"
    ],
    "feedback": [
     "Nothing in the account forbids a person from improving.",
     "The account refers to character and not only to outcomes.",
     "The act seems right although the ideal agent would not do it.",
     "The objection does not depend on whether such agents exist."
    ],
    "answer": 2,
    "hint": "Compare what the two agents need.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "constraint",
    "concept": "Constraints",
    "question": "What does a constraint against killing the innocent rule out?",
    "options": [
     "Saving several people when no one needs to be harmed",
     "Giving any weight at all to the number of lives at risk",
     "Pursuing one's own projects when someone could be helped",
     "Killing one even to prevent others from killing several"
    ],
    "feedback": [
     "Rescue without harm is not touched by the constraint.",
     "Numbers can still matter where no constraint is crossed.",
     "That question concerns prerogatives rather than constraints.",
     "The restriction governs what the agent does, even to reduce violations."
    ],
    "answer": 3,
    "hint": "A constraint limits how good ends may be pursued.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "prerogative",
    "concept": "Prerogatives",
    "question": "Which case calls on a prerogative rather than a constraint?",
    "options": [
     "Keeping a weekend for one's own work although helping would do slightly more good",
     "Refusing to help frame an innocent person although doing so would calm an angry crowd and prevent disorder",
     "Declining to lie to a friend although the lie would please them",
     "Refusing to take an organ from a visitor to save five patients"
    ],
    "feedback": [
     "It permits weighting one's own life above an impartial tally.",
     "This forbids an act and is the work of a constraint.",
     "This concerns what may not be done to another person.",
     "This is the standard example of a constraint against harm."
    ],
    "answer": 0,
    "hint": "A prerogative permits; a constraint forbids.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "ross",
    "concept": "Prima facie duties",
    "question": "In Ross's account, what happens to a promise-keeping duty outweighed by an emergency?",
    "options": [
     "It turns out never to have applied to the case at all",
     "It still counts and may call for explanation or repair",
     "It is converted into a duty to maximize total welfare",
     "It remains the final verdict despite the emergency"
    ],
    "feedback": [
     "It applied all along but was not the weightiest consideration.",
     "A defeated consideration leaves something owed to the promisee.",
     "Ross keeps several distinct duties rather than one aim.",
     "Being outweighed means it does not settle what to do."
    ],
    "answer": 1,
    "hint": "Outweighed is not the same as cancelled.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "alienation",
    "concept": "Motive and justification",
    "question": "What troubles the hospital visit in Stocker's example?",
    "options": [
     "The visit produces less good than staying away would",
     "The friend did not consent to receiving any visitors",
     "The visitor is not moved by concern for the friend as such",
     "The visitor broke a promise in order to come at all"
    ],
    "feedback": [
     "The example grants that visiting may well do good.",
     "Consent to the visit is not what is at issue.",
     "The reason that moves the visitor bypasses the friend.",
     "No broken promise appears anywhere in the example."
    ],
    "answer": 2,
    "hint": "Listen to what the friend hoped.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "integrity",
    "concept": "Integrity objection",
    "question": "What did Williams claim about the chemist offered weapons work?",
    "options": [
     "He is certainly obliged to refuse the job whatever happens",
     "His convictions should be set aside because holding on to them causes him distress",
     "A more zealous researcher would in fact never be hired",
     "Summing satisfactions misses what it is for the choice to be his"
    ],
    "feedback": [
     "Williams did not claim that refusal was the required choice.",
     "That would deepen the worry rather than state it.",
     "The case stipulates that the other researcher would take it.",
     "The complaint is about how the theory represents his commitments."
    ],
    "answer": 3,
    "hint": "The objection is about representation, not the verdict.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 5,
    "slug": "particularism",
    "concept": "Particularism",
    "question": "What does a particularist deny?",
    "options": [
     "That a consideration must count the same way in every case",
     "That there are ever reasons for or against any action",
     "That anyone can judge one action better than another",
     "That the features of a situation bear on what to do"
    ],
    "feedback": [
     "A feature that usually favors an act may count against it elsewhere.",
     "Particularists hold that there are reasons in particular cases.",
     "Good judgment about cases is central to their view.",
     "They hold that features matter and that context shapes how."
    ],
    "answer": 0,
    "hint": "Think of pleasure at another's humiliation.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   }
  ]
 },
 {
  "id": "adv-bioethics-01",
  "at": 3,
  "objectives": [
   "Explain the historical and moral grounds of informed consent",
   "Compare standards of disclosure and accounts of capacity",
   "Assess consent given in advance or by another"
  ],
  "add": {
   "0": [
    "Why should a patient's permission matter at all, if a clinician knows better what will help? One answer is protective: people usually guard their own interests well, so requiring consent prevents harm. Another is that a person has authority over what is done to their body whether or not their choice is wise. The two answers come apart when a competent patient refuses a treatment that would plainly benefit them. A purely protective account has little reason to respect the refusal. An account grounded in authority does, and it holds that the clinician who proceeds wrongs the patient even if the patient ends up healthier.",
    "The requirement has a history that shows what was at stake. In Schloendorff v. Society of New York Hospital (1914), Judge Cardozo stated that an adult of sound mind has a right to determine what shall be done with their own body. The Nuremberg Code (1947), produced after experiments carried out on prisoners without their agreement, places voluntary consent first among the conditions of permissible research. In the United States Public Health Service study at Tuskegee, which ran from 1932 to 1972, Black men with syphilis were observed and deceived while effective treatment was withheld from them. The Belmont Report (1979) then set out respect for persons, beneficence and justice as principles for research.",
    "These episodes are not all alike. Some concern force, some deception, some neglect, and some concern who was thought fit to be used. A philosophical account should be able to say which wrong occurred in each, and should not suppose that a signature would have repaired them."
   ],
   "1": [
    "Capacity is assessed for a particular decision at a particular time. Paul Appelbaum and Thomas Grisso describe four abilities: communicating a choice, understanding the relevant information, appreciating how it applies to one's own situation, and reasoning with it. Appreciation is the least obvious. A patient may correctly repeat that untreated infection in a wound can lead to loss of a limb while firmly believing, on no evidence, that this could never happen to them. They understand the sentence and fail to apply it.",
    "An unwise choice is not by itself evidence of incapacity. If it were, the right to decide would be only a right to agree. Yet the content of a choice can reasonably prompt a closer look. Allen Buchanan and Dan Brock proposed that the level of ability required should rise with the seriousness of the risk, so that refusing a lifesaving treatment calls for more than accepting a routine one. Critics reply that this lets an assessor's disagreement raise the bar, and that it has the odd result that someone may be capable of consenting to a treatment but not of refusing it. A defender can answer that the standard tracks what is at stake if the assessment is mistaken. The critic can answer that this may justify checking more carefully without justifying a higher bar."
   ],
   "2": [
    "How much must be said? A professional standard asks what clinicians customarily disclose; in English law the Bolam decision of 1957 gave professional practice great weight. A reasonable-patient standard asks what a reasonable person in the patient's position would want to know, as in Canterbury v. Spence (1972) in the United States and, in the United Kingdom, Montgomery v. Lanarkshire Health Board (2015). A subjective standard asks what this particular patient would want to know. The first risks letting a profession set the limits of its own candor. The second may miss an unusual concern that matters greatly to one person. The third fits autonomy best and is hardest to apply after the fact, when the patient's account of what they would have wanted is shaped by what happened.",
    "Onora O'Neill and Neil Manson have argued in Rethinking Informed Consent in Bioethics (2007) that consent is poorly understood as the transfer of ever more information. On their account consent is a communicative act by which a person waives certain norms, permitting what would otherwise be a wrong. What matters is that both parties understand what is and is not being waived, and that the communication is honest and intelligible. This relieves the impossible demand for complete disclosure. It also means that a long form nobody can follow may achieve less than a short and candid conversation."
   ]
  },
  "sections": [
   [
    "Pressure, offers and relationships",
    [
     "A threat proposes to make someone worse off unless they comply. An offer proposes to make them better off if they do. The distinction depends on a baseline: what the person is already entitled to. If a clinic says that it will stop a patient's existing care unless they join a study, that is a threat, because the care is owed. If a study offers payment for time and discomfort, it is an offer. Offers can still raise concern. A large payment to someone in severe need may lead them to accept risks they would otherwise refuse. Whether this invalidates consent is disputed: the person may be responding quite rationally, and forbidding the offer may leave them worse off while doing nothing about the need. The complaint may be one of exploitation, that the terms are unfair, which is different from a complaint that the choice was not the chooser's.",
     "Research adds a particular difficulty. Appelbaum and colleagues named the therapeutic misconception: participants may assume that what happens to them in a study is chosen for their individual benefit, when treatment is in fact assigned by a protocol designed to produce knowledge. Someone can sign after reading every line and still hold this belief. The remedy is not more text but a check on what the person takes the relationship to be.",
     "Writers on relational autonomy, including Catriona Mackenzie and Natalie Stoljar, argue that abilities to choose are formed and sustained within relationships. A patient who consults family before deciding is not thereby less autonomous, and a patient who has been taught all their life that their questions are a nuisance may be formally free and practically silenced. The insight supports better conditions for choosing. It should be used with care, since a suspicion that someone's values were shaped by upbringing applies to everyone, including the clinician who holds the suspicion.",
     "Manipulation sits between persuasion and coercion and is harder to define than either. One account says that it bypasses the person's reasoning; another that it aims to produce a belief or choice by means the manipulator would not wish to disclose. Consider listing the preferred option first and in larger type. Every arrangement of options has some effect, so effect alone cannot be the test. The better question is whether the design exploits a weakness in attention to get a result that the person's own considered judgment might not reach, and whether it could be openly defended to them."
    ]
   ],
   [
    "Deciding in advance and deciding for another",
    [
     "Some people cannot consent when a decision must be made. Three standards are commonly discussed. An advance directive records what the person chose while capable. Substituted judgment asks a surrogate to decide as the person would have decided. A best-interests standard asks what would most benefit the person now. They are often arranged in that order of priority, on the ground that the first two extend the person's own authority. The third applies where there is no reliable evidence of what they wanted, or where they never had the capacity to form such wishes.",
     "The order is not beyond dispute. Studies comparing surrogates' predictions with patients' own answers have found substantial error, so substituted judgment can attribute to a patient the surrogate's own preferences. Advance directives raise a deeper problem. Ronald Dworkin discussed a woman with advanced dementia who appears contented, and asked what is owed if she had earlier refused treatment that would prolong such a life. Dworkin held that her earlier judgment about the shape of her life as a whole retains authority. Rebecca Dresser and others reply that the present person has interests of her own, which should not be sacrificed to the values of someone who did not and perhaps could not imagine this experience.",
     "The dispute turns on two questions that should be kept apart. One concerns identity: is the person who now needs care the same subject as the one who wrote the directive? The other concerns authority: even if the same, may an earlier choice bind against present interests that the chooser can no longer revise? One can answer yes to the first and no to the second. Children raise a different case, since they have no earlier capable self to consult. Their developing abilities are a reason to seek their assent and to take their refusals seriously even where a parent's permission is what authorizes."
    ]
   ]
  ],
  "summary": [
   "Informed consent is an authorization, not a signature. It can rest on protection from harm or on a person's authority over themself, and only the second explains why a capable refusal binds.",
   "Capacity, disclosure and voluntariness can each fail separately. Standards of disclosure, the line between offers and threats, and the authority of past choices over a present person remain contested."
  ],
  "references": [
   [
    "Decision-Making Capacity — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/decision-capacity/"
   ],
   [
    "Advance Directives — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/advance-directives/"
   ]
  ],
  "questions": [
   {
    "section": 0,
    "slug": "grounds",
    "concept": "Grounds of consent",
    "question": "Which case best separates a protective account of consent from an account based on personal authority?",
    "options": [
     "A capable patient refuses a treatment that would clearly help them",
     "A patient gladly accepts a treatment that is very likely to help them a great deal",
     "A patient refuses a treatment that would certainly harm them",
     "A clinician explains a treatment that the patient then accepts"
    ],
    "feedback": [
     "Protection favors treating, while authority requires respecting the refusal.",
     "Both accounts support proceeding when benefit and permission agree.",
     "Both accounts support not treating in this situation.",
     "Nothing here forces a choice between the two grounds."
    ],
    "answer": 0,
    "hint": "Find where benefit and choice point in opposite directions.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 0,
    "slug": "history",
    "concept": "Distinct wrongs",
    "question": "Why would signatures not have repaired the wrong done in the Tuskegee study?",
    "options": [
     "Signatures could not lawfully have been collected from anyone at any time during the study",
     "Deception and withheld treatment would have remained whatever was signed",
     "The men had already been given every effective treatment",
     "The study involved no risk to any of its participants"
    ],
    "feedback": [
     "No such legal impossibility is part of the account.",
     "A signature gained through deception authorizes nothing.",
     "Effective treatment was withheld from the participants.",
     "The men were exposed to very serious harm."
    ],
    "answer": 1,
    "hint": "Ask what the signature would have been based on.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "appreciation",
    "concept": "Appreciation",
    "question": "A patient repeats a risk accurately but is sure, without grounds, that it cannot happen to them. Which ability is in question?",
    "options": [
     "Communicating a choice clearly to the clinical team",
     "Repeating the information that has been disclosed",
     "Appreciating how the information applies to their own case",
     "Remembering which member of the clinical team first explained the options"
    ],
    "feedback": [
     "Nothing suggests the patient cannot express a decision.",
     "The case stipulates that they repeat it accurately.",
     "They grasp the general claim and fail to apply it to themself.",
     "Recognizing staff is not among the four abilities."
    ],
    "answer": 2,
    "hint": "Distinguish knowing a fact from applying it.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "sliding",
    "concept": "Sliding standard of capacity",
    "question": "What odd result do critics draw from a risk-relative standard of capacity?",
    "options": [
     "No person could ever be judged capable of any decision",
     "Every unwise choice would have to be respected at once and without any further inquiry",
     "Capacity could no longer vary from one decision to another",
     "A person may be able to accept a treatment yet unable to refuse it"
    ],
    "feedback": [
     "The standard allows many judgments of capacity.",
     "The worry is that unwise choices face closer scrutiny.",
     "A sliding standard makes capacity vary even more.",
     "The bar differs with the risk attached to each answer."
    ],
    "answer": 3,
    "hint": "Accepting and refusing may carry different risks.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "standards",
    "concept": "Standards of disclosure",
    "question": "A rare risk is one most patients would ignore but this patient, a musician, cares about intensely. Which standard most directly requires mentioning it?",
    "options": [
     "A subjective standard keyed to this particular patient",
     "A professional standard keyed to customary practice",
     "A standard requiring only what appears on the form",
     "A standard keyed to the typical reasonable patient"
    ],
    "feedback": [
     "It asks what this person would want to know.",
     "Custom may well omit a risk rarely discussed.",
     "The form's contents do not track the patient's concerns.",
     "The typical patient is stipulated to be unconcerned."
    ],
    "answer": 0,
    "hint": "Whose interest in knowing sets the bar?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "waiver",
    "concept": "Consent as waiver",
    "question": "On Manson and O'Neill's account, what does consent chiefly do?",
    "options": [
     "It transfers all the clinician's knowledge to the patient",
     "It waives norms so that specified acts are no longer wrongs",
     "It guarantees that the outcome will benefit the patient",
     "It moves legal title over the patient to the institution"
    ],
    "feedback": [
     "They reject the demand for ever fuller transfer of information.",
     "Consent is a communicative act with a limited and specific scope.",
     "Permission cannot guarantee how things will turn out.",
     "Nothing about ownership is involved in the account."
    ],
    "answer": 1,
    "hint": "Think about what becomes permissible.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "baseline",
    "concept": "Offers and threats",
    "question": "A clinic will end a patient's owed care unless they enroll in a study. Why is this a threat?",
    "options": [
     "It involves research and every research invitation threatens",
     "It offers too small a payment for the patient's time",
     "It proposes to leave them worse than they are entitled to be",
     "It describes the study in terms the patient cannot follow"
    ],
    "feedback": [
     "Many research invitations are ordinary offers and threaten nothing.",
     "The case proposes no payment of any size at all.",
     "The baseline of entitlement is what the proposal attacks.",
     "Comprehension is a separate condition from voluntariness."
    ],
    "answer": 2,
    "hint": "Compare the proposal with what is already owed.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "misconception",
    "concept": "Therapeutic misconception",
    "question": "A participant believes a randomized assignment was picked as best for them personally. What has gone wrong?",
    "options": [
     "They lack the general capacity that is needed to make any medical decision at all",
     "They have been coerced by an explicit threat of harm",
     "They have refused to take part in the research study",
     "They misunderstand the nature of the relationship they entered"
    ],
    "feedback": [
     "A capable adult can hold this mistaken belief.",
     "No threat is described anywhere in the case.",
     "The participant has in fact enrolled in the study.",
     "The protocol assigns treatment to produce knowledge."
    ],
    "answer": 3,
    "hint": "Ask what the person thinks is happening.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "manipulation",
    "concept": "Manipulation",
    "question": "Why is the bare fact that a layout influences choice not enough to show manipulation?",
    "options": [
     "Every arrangement of options influences choice to some degree",
     "No arrangement of options can ever influence a choice",
     "Influence of any kind is permissible provided that the designer of the layout means well",
     "Only spoken words are capable of manipulating anyone"
    ],
    "feedback": [
     "A test must separate objectionable influence from unavoidable influence.",
     "Order and emphasis plainly can affect what people pick.",
     "Good intentions do not settle whether reasoning is bypassed.",
     "Visual design can steer people as effectively as speech."
    ],
    "answer": 0,
    "hint": "Is there any neutral way to present options?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "surrogate",
    "concept": "Surrogate standards",
    "question": "What does substituted judgment ask the surrogate to decide?",
    "options": [
     "What the surrogate would choose for themself today",
     "What the patient would have chosen if able to choose",
     "What would most benefit the patient, whatever their values",
     "What the institution finds least costly to provide"
    ],
    "feedback": [
     "That is the error the standard is meant to avoid.",
     "It aims to extend the patient's own authority.",
     "That describes the best-interests standard, which is a different test.",
     "Institutional cost plays no part in the standard being described."
    ],
    "answer": 1,
    "hint": "Whose judgment is being reconstructed?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "dresser",
    "concept": "Past choice and present interests",
    "question": "Which claim belongs to the reply to Dworkin in the dementia case?",
    "options": [
     "An earlier refusal always outweighs any present contentment",
     "People with advanced dementia can no longer be said to have interests of any kind whatever",
     "The present person's interests should not yield to an earlier self's values",
     "Directives bind only when a surrogate agrees with them"
    ],
    "feedback": [
     "That is closer to the position being answered.",
     "The reply insists that such interests remain real.",
     "The reply gives weight to the experience of the person now.",
     "The dispute is not about the surrogate's agreement."
    ],
    "answer": 2,
    "hint": "The reply speaks for the person as she is now.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "twoquestions",
    "concept": "Identity and authority",
    "question": "Someone holds that the patient is the same person who signed, yet the directive should not bind. Is this coherent?",
    "options": [
     "No, since sameness of person settles every question of authority",
     "No, since a directive could not have been written unless the person's identity had later changed",
     "Yes, but only if the patient never had capacity at any time",
     "Yes, since identity and the authority of past choice are separate questions"
    ],
    "feedback": [
     "Authority needs a further premise beyond identity.",
     "Directives are written precisely to apply to oneself later.",
     "The signer in the case is stipulated to have been capable.",
     "One may grant identity and still weigh present interests."
    ],
    "answer": 3,
    "hint": "Count the premises needed to reach a binding directive.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   }
  ]
 },
 {
  "id": "adv-bioethics-02",
  "at": 3,
  "objectives": [
   "Compare egalitarian, prioritarian, sufficientarian and maximizing principles",
   "State the objections to quality-adjusted measures and the replies",
   "Explain competing grounds of confidentiality and models of disability"
  ],
  "add": {
   "0": [
    "Healthcare is a sharp test for theories of justice because need is unequal, uncertain and often no one's fault, and because meeting one need can leave another unmet. Scarcity is not only a matter of emergencies. Every budget that funds one treatment declines to fund something else, usually for people who cannot be named. The choice between funding an expensive therapy for a few and a cheap preventive measure for many is as much a distributive choice as the choice of who receives an organ.",
    "Four families of principle give different answers. A maximizing principle directs resources to where they produce the most health. An egalitarian principle counts inequality between people as itself a reason. Prioritarianism, discussed by Derek Parfit, holds that a benefit matters more the worse off its recipient is, without valuing equality for its own sake. A sufficientarian view, associated with Harry Frankfurt, holds that what matters most is that each person has enough. The differences show in particular cases. An egalitarian may see something good in reducing a gap even by lowering the better-off person, which is the force of the levelling-down objection. A prioritarian does not. A sufficientarian must say where enough lies, and what to do among people who are all below it or all above.",
    "Norman Daniels argues that health has special moral importance because disease and disability restrict the range of opportunities open to a person, and that a principle of fair equality of opportunity, drawn from John Rawls, therefore governs healthcare. He pairs this with an account of fair process, developed with James Sabin and called accountability for reasonableness. Its conditions are that decisions and their grounds be public, that the grounds be ones fair-minded people can accept as relevant, that there be means to challenge and revise decisions, and that these conditions be enforced. The need for a process arises because reasonable people who accept the opportunity principle still disagree about how it applies."
   ],
   "1": [
    "The quality-adjusted life year combines length of life with a weight for its quality, on a scale where full health is 1 and death is 0. It lets planners compare a treatment that extends life with one that relieves suffering. John Harris and others have objected that maximizing such units favors the young over the old and those who can be restored to full health over those who cannot, and so fails to treat each person's wish to go on living as equally important. Saving the life of someone whose health weight is 0.6 counts for less than saving someone whose weight is 1, although each stands to lose everything.",
    "A defender can reply that a measure without quality weights cannot register that relieving severe pain is a benefit when it adds no time. One proposal counts a year of life saved as equal for everyone whose life they themselves value, while still counting improvements in health. This protects equal claims to rescue at the cost of some odd comparisons, since curing a condition can then be worth something while the life of the person who has it is weighted as if it made no difference. No single number answers every question at once, which is a reason to say which question a measure is being used to answer."
   ],
   "2": [
    "Mark Siegler argued in 1982 that confidentiality in modern hospital medicine had become a decrepit concept, since a great many people had legitimate access to a single patient's record. The point is not that privacy is obsolete but that a promise that only your doctor will know misdescribes what happens. Helen Nissenbaum's account of contextual integrity offers a way to say what is owed: information carries norms from the setting in which it was given, and a flow is appropriate when it respects them. The same fact may move properly from patient to nurse and improperly from nurse to employer.",
    "The best-known legal test of the limits is Tarasoff v. Regents of the University of California (1976). A patient had told a therapist of an intention to kill a woman, Tatiana Tarasoff, and later did so. The California Supreme Court held that a therapist who determines, or should determine, that a patient poses a serious danger of violence to another has a duty to use reasonable care to protect the intended victim. The case states a legal duty in one jurisdiction and does not settle the moral question. Supporters emphasize that the person at risk has a claim of her own. Critics worry that patients who fear disclosure will stay silent or stay away, leaving potential victims no safer."
   ]
  },
  "sections": [
   [
    "Fair chances, best outcomes and who is worse off",
    [
     "Suppose two patients need one organ. One is expected to gain slightly more years than the other. Giving it to that patient produces the best outcome, but it gives the other no chance at all, on account of a small difference. This is often called the problem of fair chances and best outcomes. A weighted lottery gives each patient a chance in proportion to the strength of their claim. It can be defended as respecting both claims, and criticized because a lottery, once run, still gives the whole organ to one and may give it to the one who gains less. Dan Brock distinguished this from two further problems: how much priority to give the worse off, and when many small benefits may outweigh a large benefit to a few.",
     "Worse off can mean several things. It may refer to how ill someone is now, to how much health they have had over a lifetime, or to how bad their prospects are without treatment. A young person with a moderate condition may be worse off over a lifetime than an old person who is at present more ill. The argument for attending to lifetime health, sometimes called the fair innings argument, holds that those who have had fewer years have a stronger claim to more. The objection is that a person's claim to be rescued now is not reduced by having been fortunate before. Any policy that says it gives priority to the worst off has chosen among these readings, whether or not it says so.",
     "Responsibility is another contested input. It may seem fair that someone whose need arose from their own risky choices should rank behind someone whose need did not. The argument faces difficulties of fact and of principle. Choices are shaped by circumstances that people did not choose; risky activities include many that are admired; and applying the rule requires judging lives in detail. A defender may restrict it to cases where the choice was informed, voluntary and avoidable, the same conditions that govern consent. Under those conditions the rule would apply far less often than the initial intuition suggests."
    ]
   ],
   [
    "Models of disability",
    [
     "A medical model locates disability in an impairment of an individual's body or mind. A social model, developed by disability activists in the 1970s and by Michael Oliver among others, distinguishes impairment from disability and locates the latter in barriers: stairs without ramps, information without accessible formats, workplaces organized around one kind of body. The model has changed what counts as a remedy. Its critics, some of them within disability studies, answer that some impairments involve pain or fatigue that no redesign would remove. An interactional view holds that disadvantage arises from features of the person and of the environment together.",
     "Elizabeth Barnes, in The Minority Body (2016), defends the view that having a physical disability is not by itself something that makes a person worse off. It is a way of being different, which can be bad for someone in combination with other things and good in combination with others. Those who disagree point out that people reasonably seek to prevent or cure many impairments. Researchers have also described a disability paradox: many people with serious disabilities report a high quality of life, which outside observers do not predict. Taking the reports seriously counts against weights drawn from the imagination of people without the condition. Some caution that people can adapt their expectations to poor conditions, so satisfaction alone cannot show that no injustice remains.",
     "These views bear directly on allocation. If a measure assigns low weight to a life with a disability because of barriers that could be removed, then an unjust environment is used to justify giving that person less. This is the double disadvantage seen earlier. It also bears on process. Accountability for reasonableness requires grounds that fair-minded people can accept as relevant, and that requirement is hard to meet if the people whose lives are being weighted had no part in saying what those lives are like. Participation does not settle every dispute, since people who share a condition disagree with one another, but it corrects errors of fact that no amount of abstract argument will find."
    ]
   ]
  ],
  "summary": [
   "Distributive principles differ over whether to maximize health, reduce inequality, favor the worse off or secure enough for all. Fair process is needed where they leave reasonable disagreement, though process cannot redeem an unjust criterion.",
   "Quality-adjusted measures, confidentiality and disability each show that a general rule needs a stated purpose: what is being measured, what norms a piece of information carries, and whether a disadvantage lies in a body, an environment or both."
  ],
  "references": [
   [
    "Egalitarianism — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/egalitarianism/"
   ],
   [
    "Tarasoff v. Regents (1976), text of the opinion",
    "https://scocal.stanford.edu/opinion/tarasoff-v-regents-university-california-30278"
   ]
  ],
  "questions": [
   {
    "section": 0,
    "slug": "levelling",
    "concept": "Levelling down",
    "question": "The levelling-down objection is aimed most directly at which view?",
    "options": [
     "One that values equality between people for its own sake",
     "One that gives more weight to benefits for the worse off",
     "One that asks only that each person should have enough",
     "One that directs resources to the largest total of health"
    ],
    "feedback": [
     "Such a view finds something good in lowering the better off.",
     "Priority attaches to benefits and never praises a pure loss.",
     "Sufficiency does not call for reducing those above the line.",
     "A maximizer counts a pure loss as simply worse."
    ],
    "answer": 0,
    "hint": "Who could welcome a loss that helps no one?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 0,
    "slug": "priority",
    "concept": "Priority versus equality",
    "question": "How does prioritarianism differ from egalitarianism?",
    "options": [
     "It counts only the total amount of benefit and pays no attention to who receives it",
     "It weights benefits by how badly off recipients are, not by gaps",
     "It requires that everyone end up with exactly equal health",
     "It holds that nothing matters once a threshold has been met"
    ],
    "feedback": [
     "Priority is sensitive to who receives a given benefit.",
     "The concern is each person's level rather than the comparison.",
     "Equal outcomes are not something it values for themselves.",
     "That description fits a threshold view of sufficiency."
    ],
    "answer": 1,
    "hint": "One view is comparative and the other is not.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 0,
    "slug": "process",
    "concept": "Accountability for reasonableness",
    "question": "Which decision fails a condition of accountability for reasonableness most clearly?",
    "options": [
     "A coverage rule that some informed people still disagree with",
     "A coverage rule revised after a successful appeal was heard",
     "A coverage rule whose grounds are kept secret from those affected",
     "A coverage rule that denies a treatment for stated evidence"
    ],
    "feedback": [
     "Disagreement is expected and is why a process is needed.",
     "Revision on appeal is something the conditions call for.",
     "The publicity condition is plainly not met in this case.",
     "A refusal with public and relevant grounds may satisfy them."
    ],
    "answer": 2,
    "hint": "Check the four conditions one at a time.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "qaly",
    "concept": "Quality-adjusted life years",
    "question": "What is Harris's central complaint against maximizing quality-adjusted life years?",
    "options": [
     "It cannot be used to compare any two different treatments with one another at all",
     "It ignores how long a treatment is expected to extend a life",
     "It gives every person's rescue exactly the same numerical value",
     "It can give less weight to saving people whose health weight is lower"
    ],
    "feedback": [
     "Comparison of treatments is exactly what the measure allows.",
     "Length of life is one of its two components.",
     "His objection is that rescues are not valued equally.",
     "People who stand to lose everything are ranked unequally."
    ],
    "answer": 3,
    "hint": "Compare two people with different health weights.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 1,
    "slug": "defence",
    "concept": "Point of quality weights",
    "question": "Which benefit would a measure counting only years of life saved fail to register?",
    "options": [
     "Relieving severe chronic pain without changing how long someone lives",
     "Preventing a death that would otherwise occur within a week",
     "Adding ten further years of life to a patient who is otherwise in ordinary good health",
     "Rescuing several people from a fatal but curable infection"
    ],
    "feedback": [
     "No years are added, so the gain is invisible to the measure.",
     "This adds survival and is counted by such a measure.",
     "Added years are exactly what the measure records.",
     "Lives saved translate into additional years of life."
    ],
    "answer": 0,
    "hint": "Find a gain with no added time.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "context",
    "concept": "Contextual integrity",
    "question": "On Nissenbaum's account, when is a flow of health information appropriate?",
    "options": [
     "When the information happens to be accurate and up to date",
     "When it respects the norms of the setting in which it was given",
     "When whoever receives the information happens to work somewhere within the same hospital",
     "When the patient is not likely to find out that it was shared"
    ],
    "feedback": [
     "Accurate information can still travel to the wrong person.",
     "Appropriateness depends on the context and its expectations.",
     "Employment at a hospital does not by itself give a role.",
     "Secrecy from the patient does not make a flow proper."
    ],
    "answer": 1,
    "hint": "The same fact can be fine in one direction and not another.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 2,
    "slug": "tarasoff",
    "concept": "Scope of Tarasoff",
    "question": "What can the Tarasoff ruling establish by itself?",
    "options": [
     "That confidentiality may rightly be set aside whenever doing so serves a useful purpose",
     "That every ethical theory requires warning in every such case",
     "A legal duty in one jurisdiction, leaving the moral question open",
     "That patients who fear disclosure will seek more treatment"
    ],
    "feedback": [
     "The duty is limited to serious danger of violence.",
     "Theories may still disagree about when disclosure is right.",
     "A court's holding is not yet a moral argument for its rule.",
     "The worry raised by critics runs in the opposite direction."
    ],
    "answer": 2,
    "hint": "Separate what is legally required from what is justified.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "lottery",
    "concept": "Weighted lottery",
    "question": "What is a weighted lottery between two patients meant to respect?",
    "options": [
     "Only the claim of the patient who would gain most",
     "Only the order in which the two patients arrived",
     "The preference of staff for avoiding hard choices",
     "Both claims, including the somewhat weaker one"
    ],
    "feedback": [
     "Choosing the larger gain outright would do that instead.",
     "Arrival order is the basis of a different rule.",
     "The defence appeals to the patients and not the staff.",
     "Each gets a chance in proportion to the strength of the claim."
    ],
    "answer": 3,
    "hint": "Ask who would get no chance under a strict ranking.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "worseoff",
    "concept": "Meanings of worse off",
    "question": "A young patient is moderately ill; an old patient is severely ill now. Why is it unclear who is worse off?",
    "options": [
     "Present illness and lifetime health can rank them differently",
     "Severity of illness can never be compared between people",
     "Age makes a person's present suffering morally unreal",
     "Priority to the worse off applies only to equal ages"
    ],
    "feedback": [
     "Each reading of worse off may pick a different patient.",
     "Comparisons of severity are made routinely and coherently.",
     "Present suffering counts on every reading discussed.",
     "The principle is meant to apply to unequal cases."
    ],
    "answer": 0,
    "hint": "Over what span of time is the comparison made?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 3,
    "slug": "responsibility",
    "concept": "Responsibility in allocation",
    "question": "Why would requiring informed, voluntary and avoidable choice narrow a responsibility rule?",
    "options": [
     "No one ever makes any choice that affects their health",
     "Many risky histories fail at least one of those conditions",
     "The conditions apply only to people who take part in research",
     "Admired activities carry no risk to anybody's health"
    ],
    "feedback": [
     "Some choices do meet all three of the conditions.",
     "Circumstance and ignorance often defeat one of the conditions.",
     "The conditions are general tests of responsible choice.",
     "Many admired activities are in fact quite risky."
    ],
    "answer": 1,
    "hint": "Apply the three tests to a real history.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "social",
    "concept": "Social model",
    "question": "On the social model, what is the difference between impairment and disability?",
    "options": [
     "Impairment is always temporary while disability is always permanent",
     "Impairment is what doctors are able to report, and disability is what patients themselves deny",
     "Impairment is a bodily or mental trait; disability arises from barriers",
     "Impairment and disability are two names for the very same thing"
    ],
    "feedback": [
     "Duration is not what separates the two notions here.",
     "Neither term is defined by what patients accept or deny.",
     "The model places the disadvantage in how surroundings are arranged.",
     "Separating the two is the central move of the model."
    ],
    "answer": 2,
    "hint": "Where does the model put the disadvantage?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "interaction",
    "concept": "Objection and interaction",
    "question": "Which example presses hardest against a purely social model?",
    "options": [
     "A building that a wheelchair user cannot enter because of steps",
     "A form that a blind reader cannot use because it is only printed",
     "A job that excludes a deaf worker by relying on phone calls",
     "Severe pain that would persist in a fully accessible environment"
    ],
    "feedback": [
     "This is a barrier that the model explains very well.",
     "An accessible format would remove this disadvantage.",
     "A change in how work is organized would address it.",
     "The disadvantage remains after the barriers are removed."
    ],
    "answer": 3,
    "hint": "Which problem survives a perfect redesign?",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   },
   {
    "section": 4,
    "slug": "adaptive",
    "concept": "Self-reports",
    "question": "Why can high reported satisfaction not by itself show that no injustice remains?",
    "options": [
     "People may adjust expectations to conditions that are still unfair",
     "Reports from disabled people are never accurate about anything",
     "Outside observers can always predict another person's quality of life with accuracy",
     "Satisfaction and justice are defined to mean the same thing"
    ],
    "feedback": [
     "Adaptation can leave an unfair arrangement in place.",
     "The chapter treats their reports as important evidence.",
     "Observers often fail to predict what people report.",
     "The two are distinct, which is why the caution arises."
    ],
    "answer": 0,
    "hint": "Consider how expectations can change.",
    "difficulty": "advanced",
    "cumulative": false,
    "cross": false
   }
  ]
 }
] /*END DATA*/;
  const revisions = window.PHILOSOPHY_REVISIONS;
  const baseline = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED, ...(window.PHILOSOPHY_NEW_CHAPTERS || [])];

  for (const D of chapters) {
    try {
      const previous = { ...baseline.find(c => c.id === D.id), ...(revisions[D.id] || {}) };
      if (!previous.sections) throw new Error("chapter not found");
      const sections = previous.sections.map(([title, paragraphs], i) => [title, [...paragraphs, ...(D.add[i] || [])]]);
      sections.splice(D.at, 0, ...D.sections);
      const known = new Set([...previous.checks, ...(previous.retiredChecks || [])].map(q => q.id));
      const added = D.questions.map(({ slug, ...q }) => ({ id: D.id + "-ed1-" + slug, ...q }));
      for (const q of added) {
        if (known.has(q.id)) throw new Error("duplicate question id " + q.id);
        known.add(q.id);
        if (q.section >= sections.length || q.options.length !== 4 || q.feedback.length !== 4) throw new Error("malformed question " + q.id);
      }
      revisions[D.id] = {
        ...(revisions[D.id] || {}),
        objectives: [...previous.objectives, ...D.objectives],
        sections,
        summary: D.summary,
        references: [...previous.references, ...D.references],
        checks: [...previous.checks, ...added].sort((a, b) => a.section - b.section)
      };
    } catch (error) {
      console.error("The " + D.id + " expansion was not applied; the earlier version remains.", error);
    }
  }
})();

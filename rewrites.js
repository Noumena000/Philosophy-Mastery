// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
(() => {
  "use strict";
  const revisions = window.PHILOSOPHY_REVISIONS;
  const originals = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED];
  const sep = (label, slug) => [label + " — Stanford Encyclopedia of Philosophy",
    "https://plato.stanford.edu/entries/" + slug + "/"];

  // Move only teaching-section pointers when a legacy item's supporting explanation moves.
  const teachingSections = {
    "intro-01": [0, 4], "intro-02": [0, 2], "intro-03": [1, 2], "intro-05": [3, 4],
    "intro-06": [3, 5], "intro-07": [0, 2], "intro-08": [2, 5], "intro-09": [0, 3],
    "intro-10": [1, 1], "intro-11": [0, 6], "intro-12": [0, 5],
    "adv-method-02": [0, 2], "adv-method-03": [0, 2], "adv-earlymodern-01": [1, 2],
    "adv-kant-01": [3, 2], "adv-phenomenology-01": [1, 0], "adv-comparative-01": [2, 3],
    "adv-socialep-01": [1, 2], "adv-mind-01": [0, 2], "adv-metaethics-01": [1, 3],
    "adv-normative-01": [0, 1], "adv-politics-01": [0, 1], "adv-religion-01": [0, 2],
    "adv-aesthetics-01": [0, 1], "adv-education-01": [0, 2]
  };

  function rewrite(id, objectives, reading, commentary, references, units) {
    const original = originals.find(c => c.id === id);
    const sections = units.map(([title, prose]) => [title, prose.trim().split(/\n\s*\n/)]);
    const added = units.flatMap(([, , checks], section) => checks.map(
      ([slug, concept, hint, question, answer, pairs], index) => ({
        id: id + "-" + slug, section, concept, hint, question, answer,
        difficulty: id.startsWith("intro-") ? "intermediate" : "advanced",
        options: pairs.map(pair => pair[0]), feedback: pairs.map(pair => pair[1]),
        cumulative: section === units.length - 1,
        cross: section === units.length - 1 && index === 0
      })));
    const primaryReading = { citation: reading[0], ...(reading[1] && { url: reading[1] }) };
    const legacy = original.checks.map((q, index) => ({ ...q, section: teachingSections[id][index] }));
    revisions[id] = { objectives, sections, primaryReading,
      readingAnalysis: commentary, references, checks: [...legacy, ...added] };
  }

  rewrite("adv-method-02", ["Distinguish necessity tests from sufficiency tests", "Evaluate counterexamples and repairs to proposed analyses"],
    ["Edmund Gettier, “Is Justified True Belief Knowledge?” (1963), Case II.", "https://doi.org/10.1093/analys/23.6.121"],
    "Write out Gettier’s three proposed conditions while reading Case II. Locate the inference that preserves justification and the distinct fact that makes the conclusion true. The case targets sufficiency. Compare that local result with the much broader claim that analysis of knowledge is impossible.",
    [sep("Analysis", "analysis"), sep("The Analysis of Knowledge", "knowledge-analysis")], [
    ["Three purposes of analysis", `
A philosopher asks what a promise is. They might want an account of how competent speakers use the word, a theory of what actually makes an undertaking a promise, or a replacement concept suitable for a new institution. Success differs across these projects. Reports of usage can support a descriptive analysis. Cases suggesting that a promise can survive certain changes in usage bear on a theory of its grounds. A designed concept can deserve adoption because it solves a coordination problem even when it departs from customary usage.

A reductive proposal typically gives conditions intended to explain or characterize the target without simply invoking it again. In the standard form, x is F if and only if x is G. Necessity says that every F is G. Sufficiency says that every G is F. A biconditional can express only extension across a stipulated class, or extension through a range of relevant possibilities. Two conditions may pick out the same actual cases while differing when institutions or motives change. The theorist should specify which range matters and why their conditions are explanatory. Stipulating a test for use in one laboratory does not establish that it captures the ordinary or theoretical concept everywhere.`,
    [["direction", "Necessary and sufficient conditions", "A counterexample must meet the antecedent of the conditional it defeats.",
      "A genuine promise is made without explicitly saying ‘I promise’. Which requirement does this case directly defeat?", 2, [
        ["The requirement that explicit wording suffices for promising.", "The case has no explicit wording and therefore does not test this sufficiency claim."],
        ["The requirement that some promises use explicit wording.", "One counterexample to a universal does not show that no other cases have the property."],
        ["The requirement that explicit wording is necessary for promising.", "A case of F without G defeats the claim that every F is G."],
        ["The claim that implicit promises can create obligations.", "The scenario supplies a candidate implicit promise. It does not challenge whether it can obligate."]]]]],
    ["How to build a genuine counterexample", `
Suppose the proposed analysis is that a promise is exactly an undertaking that creates a new obligation. A lawful administrative assignment can create a duty even where the employee undertakes nothing. That case may be irrelevant if the proposal explicitly requires an undertaking. A stronger challenge would stipulate an undertaking that creates a duty but does so on grounds other than promising, such as voluntarily accepting a regulated role. Even there, someone can argue that a promise is implicit in the acceptance. The debate has moved from sheer verbal disagreement to identifying the feature that makes the undertaking binding.

Three questions make a counterexample stronger. First, does it satisfy the candidate conditions as their defender understands them? Second, does the verdict about the target survive a clear and coherent description of the case? Third, does it show that the explanatory structure fails, or only that the formulation omitted an independently motivated qualifier? The third question matters when repairing analyses. Adding a clause named after a single counterexample can save the extension at the cost of predictive and explanatory power. A repair earns its place when it diagnoses the case and makes other distinctions intelligible.`, []],
    ["Worked reconstruction: epistemic luck", `
Gettier’s second case starts with Smith’s justified but false belief that Jones owns a Ford. From it Smith infers a disjunction whose other disjunct concerns Brown being in Barcelona. Smith has no evidence for the second disjunct, but Brown happens to be there. If a reasonable deductive inference transmits justification in the stipulated case, Smith justifiably believes a true disjunction. The very fact that makes it true is unrelated to the route by which Smith reached it. The knowledge judgment is that this disconnection leaves too much luck.

Treat this as a two-level argument. The disjunction itself is true if either disjunct is true. The philosophical conclusion, that justified true belief does not suffice for knowledge, requires a further verdict about Smith. Rejecting the transmission assumption is one defense, as is insisting that Smith knows the disjunction in unusually attenuated form. A more common reply to the case is to accept its verdict and revise the account. One revision rules out reliance on false lemmas. Then environmental cases matter: a driver happens to see the only real barn in a landscape of façades. If visual judgment involves no false explanatory premise in this case, a no-false-lemmas condition can be satisfied while the possibility of being wrong remains troubling. Different repairs therefore invite different tests.

The stopped-clock case offers a parallel sufficiency test. A clock has stopped at seven, and someone reads it at seven on a later cycle. On the stipulated reading the person reasonably trusts an apparently functioning clock, so they have a justified true belief. The chance timing nevertheless severs the normal link between the source and truth. If the observer counts as lacking knowledge, the case defeats sufficiency while leaving the proposed necessary conditions open.`,
    [["get-tier", "Explanatory repair", "Ask whether the new case needs the specific feature the repair excludes.",
      "What makes a barn-façade case a targeted challenge to a no-false-lemmas repair?", 1, [
        ["The true belief rests on an explicitly false premise.", "That would be screened out by the repair."],
        ["The judge can form the true belief without using any false premise, yet accuracy seems environmentally lucky.", "A condition about inferential premises can miss a risk created by nearby environments."],
        ["The real barn is merely stipulated to be a façade.", "That makes the belief false and never tests a sufficient condition requiring truth."],
        ["The driver can identify every real barn in the county.", "Such reliable discrimination would change the epistemic problem."]]]]],
    ["Objections, empirical variation and explication", `
Experimental philosophy asks whether case verdicts are as stable as theorists suppose. Ordering effects, linguistic ambiguity and sampling choices can matter. A variation in responses might undermine a claim about unanimous usage or reveal readers answering distinct questions. It does not mechanically decide whether the relevant philosophical principle holds. For example, if readers alternate between blaming an agent and classifying an action, their responses can diverge even if they agree on the intended concept once the question is controlled. Experiments are strongest when they discriminate rival diagnoses.

Explication makes room for a different defense. A theorist specifies a replacement for an imprecise term and evaluates the replacement by clarity, similarity to central uses, fruitfulness and simplicity. Scientific probability and legal standards of proof need fully stated interpretations rather than intuitive judgments about a word. A counterexample based on ordinary usage can still matter because it exposes a practical tradeoff. The author should say which uses the new account sacrifices and why. In seminar discussion, ask what the proposed account is for, identify the direction under attack, then use a contrasting case to test the proposed repair. The strongest outcome may be a map of distinct properties once treated as one.`,
    [["explication", "Choice of method", "Distinguish the aim of reconstructing use from designing a tool.",
      "A proposed evidential concept deliberately excludes some ordinary uses of ‘certainty’ to support consistent reporting. What is the first relevant test?", 3, [
        ["Whether every speaker already uses the word that way.", "That tests a descriptive analysis and is not a requirement for a replacement proposal."],
        ["Whether the new definition makes certainty identical to truth.", "A replacement still needs a purpose; there is no general reason for this particular identity."],
        ["Whether it is immune to revision by stipulation.", "Stipulations can fail as instruments even if internally coherent."],
        ["Whether the departure improves the reporting task while preserving the distinctions the task needs.", "Fruitfulness and explicit tradeoffs assess a designed concept."]]]]]
  ]);

  rewrite("adv-method-03", ["Reconstruct wide reflective equilibrium", "Assess underdetermination, circularity and bias objections"],
    ["John Rawls, A Theory of Justice, rev. ed. (1999), §§4 and 9 on provisional judgments and justification."],
    "Compare Rawls’s account of revising provisional judgments against the conditions of the original position with the later method of justification. Note which elements Rawls allows to move and why thinking about historical alternatives changes the test.",
    [sep("Reflective Equilibrium", "reflective-equilibrium"), sep("Original Position", "original-position")], [
    ["A comparison among distinct kinds of commitment", `
A university awards priority for subsidized transport to older learners because its organizers think age approximates mobility need. Some students reject that principle in a case where a younger student can travel only with assistance. Their reaction does not itself prove what a just policy is. A candidate replacement, priority according to access barriers, must be tested against difficult cases and evaluated alongside the background explanations of why access matters. When one commitment strains another, the deliberator can refine the judgment, change the principle, or alter the background account.

Considered judgments are provisional judgments formed under conditions the investigator has reason to think favorable: adequate information, absence of immediate stakes that distort evaluation, and attention to the details of the case. This screening is imperfect and contestable. The point of the method is mutual adjustment, where intuitions are neither untouchable foundations nor expendable whenever a favorite theory conflicts with them. Justification depends on how reasons across levels support one another and survive examination of rivals.

Narrow equilibrium seeks coherence in a set of judgments and principles with a limited range of theoretical considerations. Wide equilibrium adds relevant background theories and takes serious alternatives into account. Width matters where the same initial judgments can be codified in several ways. A coherent code can simply recapitulate the judgment patterns it started from. A wider procedure asks whether their shared origins offer independent reasons to trust them.`, []],
    ["Worked comparison: allocating study resources", `
Imagine a scarce pool of quiet rooms. Principle A gives equal booking time regardless of circumstances. Principle B prioritizes significant barriers to study outside the library. An easy initial judgment favors B in a case where some learners lack any other quiet space. A difficult judgment concerns a learner who has access elsewhere but only after midnight. Under A, the practical opportunities remain unequal. Under B, the treatment depends on how barriers are measured. Background views of opportunity and responsibility can sharpen the meaning of the relevant disadvantage.

Compare a third policy: guarantee every learner a baseline, then prioritize remaining slots according to the seriousness of barriers. This combines different reasons, but it is not justified simply because it splits the difference. Some cases test the threshold. If the baseline is too small for everyone to complete a major task, prioritizing only above it could defeat its purpose. If an individual requests almost every available hour, helping that one person may crowd out substantial access for others. An equilibrium becomes wider as these cases are checked against rival accounts of entitlement, institutional purpose, and consequences. A transparent principle can have force even if it requires revising a first impression.`,
    [["wide", "Wide versus narrow equilibrium", "Look beyond consistency with the initial judgments.",
      "Which step makes the inquiry wider in the relevant sense?", 2, [
        ["Count the number of learners who favor B.", "A vote can supply social evidence without testing the normative reasons."],
        ["Restate each existing preference as a separate rule.", "That reproduces the cases without assessing alternative theories."],
        ["Compare the competing accounts of opportunity and institutional purpose that explain why cases with unequal access matter.", "Background theories and defensible rivals can change which judgments survive."],
        ["Hold the initial reaction fixed and reject every principle that conflicts with it.", "That removes the possibility of mutual adjustment."]]]]],
    ["Objection: coherence can preserve injustice", `
Two people could each achieve a stable position with very different judgments. Suppose one population has formed its responses in institutions that systematically discount outsiders. Its principles and judgments may cohere because they share that history. Coherence alone gives no reason to regard their claims as reliable. The objection is strongest when the method is presented as an automatic procedure yielding a unique truth, and it remains serious when equilibrium is presented as better-supported acceptance rather than proof.

A response is to treat causal histories as evidentially relevant. If a judgment was generated by an unreliable distinction and its support disappears once that distinction is controlled, it deserves less weight. Consider matched cases that vary a background marker thought irrelevant to fair allocation, holding costs and access constant. A change in judgment then invites a diagnosis. The auxiliary claim that the marker is irrelevant itself needs argument. One must avoid pronouncing any uncomfortable judgment biased merely because it impedes convergence.

A coherent system may expose contradictions, reveal unmotivated exceptions and articulate stable reasons without demonstrating uniqueness. Those results are important even to a theorist who thinks moral facts are ultimately independent of any action of reflection. Conversely, a constructivist who treats certain procedures as constitutively significant still owes a defense of the procedure’s starting points and revision standards.`,
    [["debunk", "Debunking versus disagreement", "Compare what caused the belief with the considerations that might warrant it.",
      "Which finding most directly supports reopening a considered allocation judgment?", 0, [
        ["A factor independently shown irrelevant to access explains the judgment in matched cases, and no other reason has been offered.", "The finding identifies a defect in the judgment’s support while leaving open a defense."],
        ["A reflective rival disagrees after considering different background conditions.", "Disagreement merits inquiry but is not by itself a diagnosis of bias."],
        ["The judgment fits a simple code.", "Coherence is compatible with several causal histories."],
        ["The conclusion could be made unpopular in a survey.", "Popularity alone does not settle its warrant."]]]]],
    ["Limits, Rawls and application", `
Rawls uses an idealized choice situation to illuminate which restrictions on reasons seem fair. The conditions of that situation can themselves be revised in light of defensible judgments. The resulting justification is neither a deduction from unalterable intuition nor an opinion poll. One can distinguish individual equilibrium from overlap across people who adjust different commitments. Agreement on an institutional norm can coexist with disagreement about the deeper moral theory used to support it.

Apply the method to a new question by recording the principle that supports a judgment, a case that pressures it and the background reason that explains why the countercase matters. Compare an alternative principle on a case not used to construct it. If both systems can accommodate every considered case with nearly identical explanatory costs, local underdetermination is the appropriate conclusion. The next move is either to seek a discriminating consideration or to express the limits of the claim. This is an epistemic outcome and not an instruction to discard all practical judgment.`,
    [["transfer", "Underdetermination and practical warrant", "Failure to select one theory does not show they have no shared implications.",
      "Two warranted reflective equilibria support the same accommodation policy for different reasons. What can this agreement support?", 1, [
        ["The conclusion that one entire moral theory has uniquely been established.", "Convergence on a policy is compatible with theoretical disagreement."],
        ["A provisional case for the policy that is robust across those two defended starting points.", "The policy has independent support within each equilibrium even where the methods diverge."],
        ["The conclusion that neither equilibrium contains substantive reasons.", "Agreement can arise from distinct reasons."],
        ["The claim that any intuitively attractive accommodation has equal warrant.", "The shared verdict is local and depends on the arguments supplied."]]]]]
  ]);

  rewrite("adv-earlymodern-01", ["Separate stages of methodic doubt", "Distinguish first-person certainty from a theory of substance"],
    ["René Descartes, Meditations on First Philosophy (1641), Meditations I–II, AT VII 17–34.",
      "https://www.earlymoderntexts.com/assets/pdfs/descartes1641.pdf"],
    "Track the progression from sensory error to dreaming and then to the possibility of radical deception. In Meditation II, distinguish what is certain when ‘I am, I exist’ is thought from the further description of oneself as a thinking thing. This linked adaptation is for orientation. Consult a scholarly translation for exact wording and AT references.",
    [sep("Descartes’ Epistemology", "descartes-epistemology"), sep("Descartes", "descartes")], [
    ["The goal and the first challenge", `
Descartes opens the Meditations by examining foundations on which many beliefs depend. A believer can suspend a whole class of judgments by identifying a defect in their common basis, without enumerating every judgment. The standard is deliberately stronger than reasonable belief for ordinary action. A possibility that is insufficient to change a travel plan can nevertheless matter to a project seeking something immune to doubt.

Occasional sensory errors pressure trust in especially unfavorable conditions. A distant tower can look round although it is square. This does not yet undermine an ordinary perceptual judgment about what is immediately before one in good light. A principle that a source which ever errs is never reliable would be too strong for the purpose of locating epistemic differences. The argumentative role of the initial stage is to motivate a larger probe, rather than to derive global skepticism from one misperception.`, []],
    ["Dreaming, simple elements and deception", `
A vivid dream can resemble waking experience closely enough to make immediate sensory appearance inadequate as a guarantee of wakefulness. The further thought that dreams are composed of simpler elements leaves open arithmetic and properties such as shape or extension. A dreamed picture need not correspond to a present object, and the thought that two plus three is five is not obviously undone by the dream hypothesis. One should distinguish which proposition a skeptical scenario attacks and what standards of warrant the meditator is applying.

The radical deception stage presses the apparently secure remainder. A powerful deceiver—or the suspicion that one's own cognitive nature is defective—could generate confidence even in ordinary reasoning. The deceiver is a device for keeping habitual assent suspended. It need not be accepted as the best explanation of one's experience. If the exercise showed the falsity of arithmetic merely by supposing a deceiver, the eventual recovery of mathematical knowledge could not proceed as intended.`,
    [["doubt-order", "Scope of a skeptical hypothesis", "Identify what can remain fixed even if a scene is dreamed.",
      "Why introduce a radical deception hypothesis after the dream argument?", 2, [
        ["To show that dreams contain no judgments about numbers.", "Dreams can include mathematical thoughts."],
        ["To establish that the external world does not exist.", "The method suspends judgment rather than settling the question."],
        ["To put rational judgments under pressure that dreaming alone did not discredit.", "The meditator widens doubt to the apparently secure remainder."],
        ["To identify the most likely cause of ordinary perceptions.", "The hypothesis is used to test certainty, not endorsed as an empirical explanation."]]]]],
    ["The cogito and its limits", `
Suppose every judgment of an external object is produced by deception. Even then, deception requires that the present episode of thinking occur. Attempting to think that I do not exist reenacts the condition that makes the attempt self-undermining. This is why the meditation locates certainty in the act of conceiving the proposition rather than in an indefinitely permanent belief independent of exercise. One influential reading treats the certainty as immediate or performative. Another reconstructs the reasoning as a short inference that need not be justified by rehearsing a general syllogism.

The step from present thought to a substantial self is contentious. Someone might grant that thinking occurs while disputing whether the first-person expression already carries a theory of the subject who thinks. A Cartesian reply can point to the first-person character of the episode and distinguish the modest claim that this thinker exists now from later arguments about what kind of thing the thinker is. A critic can still ask whether the subject is substantial, enduring and separable from a body. Attributing the real distinction between mind and body to the cogito alone collapses claims made at different stages of the Meditations.`,
    [["what-follows", "Cogito versus metaphysical theory", "Compare certainty now with what would require modal premises.",
      "What can an opponent concede while disputing the later substance-dualist conclusion?", 0, [
        ["The thinker exists as the present episode of thinking is occurring.", "Present first-person existence leaves endurance and separability open."],
        ["The thinker can exist independently of every physical realization.", "This grants much of the disputed separability claim."],
        ["Every perception of a body is certainly false.", "Being dubitable does not entail being false."],
        ["Logic can prove no conclusions from premises.", "The objection targets the scope of this argument rather than all inference."]]]]],
    ["Wax, judgment and philosophical contrast", `
The wax changes its familiar shape, smell and texture when heated. The meditator continues to judge that this is the same wax. The example invites a distinction between particular sensible presentations and the judgment of an extended, flexible, mutable thing that can undergo indefinitely many changes. Imagination can picture particular shapes but does not exhaust the range. That is a reason to attribute a role to the intellect in recognizing sameness, even though the sensory episode supplies the occasion for the judgment.

An empiricist can accept the role of judgment and still argue that the concepts used in the judgment have experiential origins. The inference from ‘our senses do not present identity separately as one more quality’ to ‘experience plays no role in justification of the identity judgment’ needs premises the example does not supply. Compare Buddhist analyses of a person, which may put pressure on what grounds an enduring identity while pursuing a different account of appropriation and suffering. The shared structural lesson is to state exactly what kind of unity the evidence supports.`,
    [["wax", "Scope of the wax example", "Identify the work judgment performs even when perception contributes.",
      "Which interpretation captures the immediate force of the changing-wax example?", 1, [
        ["Wax is identified by one immutable sensory quality.", "The case varies the listed sensory qualities."],
        ["Recognizing the same object through changes involves a judgment beyond listing current qualities.", "Comparison across the changes identifies the role of judgment."],
        ["Learning that wax exists requires no sensory occasion.", "The example starts with perception and does not establish that stronger claim."],
        ["The only coherent judgment is that the wax has ceased to exist.", "That is precisely the identity verdict the meditator investigates rather than assumes." ]]]]]
  ]);

  rewrite("adv-kant-01", ["Reconstruct the argument about space’s source", "Evaluate the relationship between empirical realism and transcendental idealism"],
    ["Immanuel Kant, Critique of Pure Reason, Transcendental Aesthetic, §§2–4, A22–A30/B37–B45."],
    "Distinguish the claim that outer representation already involves space from the claim that space is a pure intuition rather than a discursive concept. At A28/B44, identify the shift from theses about outer experience to the qualification about things in themselves.",
    [sep("Kant’s Transcendental Idealism", "kant-transcendental-idealism"), sep("Immanuel Kant", "kant")], [
    ["Why a question about space becomes a question about experience", `
Outer experience presents things as beside, beyond, or nearer than others. Kant asks what makes such presentation possible. The question is transcendental in the sense that it concerns conditions of possible experience, rather than a psychological account of how young children acquire spatial vocabulary. His answer treats space as a form of outer intuition. A form structures how objects are given to us. It is not one more object alongside the objects seen.

One candidate explanation holds that space is abstracted from repetitions of spatial experience. Kant argues that recognizing perceptions as outside or alongside one another already meets the relevant spatial condition. A collection of already-spatial episodes could refine one's empirical judgments without supplying the first basis of outer spatial presentation. This is a claim about dependence in the order of representation, not a claim that a person explicitly thinks Euclidean propositions before any sensation.`, []],
    ["Two steps in the Aesthetic", `
First, the metaphysical exposition presents space as a priori in the relevant sense: it is presupposed in outer intuition. It also presents it as intuition rather than a general concept. Particular spaces are represented as regions or limitations within one space. They are not independent instances that precede and compose space in the way individual objects can precede their classification under a general concept. This part of the argument connects singular presentation with an ordering whole.

Second, the transcendental exposition asks what makes the relevant kind of geometrical cognition possible. Kant considers geometry both substantive and knowable a priori, and treats pure spatial intuition as explaining how it can have that status. Modern non-Euclidean geometry and physics press on historical assumptions about geometry. An interpreter must distinguish the claim that some form of spatial ordering structures experience from the stronger claim that a particular geometry has unrevisable substantive application to physical space. The first insight alone does not prove the second.`,
    [["steps", "Metaphysical and transcendental exposition", "Distinguish representational source from an explanation of a kind of judgment.",
      "Which claim belongs most directly to the metaphysical exposition’s account of intuition?", 1, [
        ["Kant offers a laboratory history of how children learn maps.", "This is an empirical-developmental question."],
        ["Regions are presented as limitations of one space rather than as independently given instances of a general concept.", "This concerns the structure of the representation of space."],
        ["Any consistent mathematical geometry must describe physical measurements.", "That would collapse diverse mathematical systems into a claim about one physical domain."],
        ["Everything represented as spatial must be a private dream.", "Kant maintains empirical objectivity within spatial experience."]]]]],
    ["Appearances and the two-level distinction", `
Empirical realism says that objects in space are real as objects of possible experience. A mountain is publicly locatable and can exist without anyone now looking at it. Transcendental idealism limits the ground and application of spatial predicates: their warranted use concerns things as given under our forms of intuition rather than things considered independently of such conditions. Empirical contrast between an object and an illusion is made within experience. It should not be confused with transcendental contrast between appearances and things in themselves.

Two-world readings find a contrast between distinct domains of appearances and things in themselves. Two-aspect readings emphasize the same objects considered under different standpoints, as they appear and as they are considered apart from sensible conditions. These families admit variants. An interpreter who favors the second must still explain why Kant limits knowledge and how talk of affection should be understood. An interpreter who favors the first must explain the status of experienced objects without turning ordinary objects into mere private representations. Specific passages may support different elements of each reading.`,
    [["two-senses", "Empirical reality and transcendental status", "Separate disagreement about an object from the limits of spatial predicates.",
      "Which combination is coherent on Kant’s stated distinction?", 2, [
        ["A mountain is empirically real only when actually perceived.", "Empirical realism allows public objects beyond any present perception."],
        ["Space is a form of presentation, so measurements within experience are arbitrary.", "Shared conditions of experience can underwrite objective measurement."],
        ["A mountain is truly located in empirical space while spatial predicates are not warranted of it considered apart from sensible conditions.", "The claims operate at different levels."],
        ["The existence of hallucinations establishes the two-world interpretation.", "Ordinary perceptual errors do not choose an interpretation of transcendental idealism."]]]]],
    ["Objections to a transcendental inference", `
The characteristic inference moves from a feature of experience to a supposed necessary condition of it. Grant the starting fact: outer experience encodes an ordered relation. The critic can challenge uniqueness: perhaps a rival account of representation can explain the distinction between outer objects without appealing to a single pure intuition in Kant's sense. A good defense must show why that alternative still presupposes the same structure, or state a more limited conclusion. No purely verbal distinction between condition and conditioned resolves the challenge.

A second objection asks how one can assert the role of whatever affects us while denying access to things considered in themselves. Some interpretations distinguish a limiting notion from a positive account of how noumena cause experiences. Others locate the explanatory role of affection within empirical discourse. The important skill is to say which readings support empirical objectivity and what each owes at the boundary of explanation. Philological evidence and philosophical coherence can pull in different directions. Compare Descartes, who seeks an assured starting judgment, and Hegel, who asks why attempts to capture immediacy involve mediation.`,
    [["unique", "Burden of a transcendental explanation", "A condition can be successful without being uniquely necessary.",
      "A critic grants that spatial experience has order but proposes an independent model that explains that order. Which premise is under pressure?", 1, [
        ["The premise that humans have some outer experience.", "That premise is expressly granted."],
        ["The premise that Kant’s proposed form is required for any such experience.", "The alternative targets the claimed necessity of the explanatory condition."],
        ["The claim that a single experienced map can be accurate.", "The objection is about conditions rather than local accuracy."],
        ["The definition of outer as a grammatical adjective.", "No inference depends on the grammatical category."]]]]]
  ]);

  rewrite("adv-phenomenology-01", ["Distinguish intentionality, epoché and reduction", "Analyze profiles and horizons without inferring idealism from method alone"],
    ["Edmund Husserl, Ideas I (1913), §§27, 30–32 and §§41–44, in a scholarly translation."],
    "Read §§30–32 before the discussion of perception and adumbration. Notice what happens to the natural attitude’s general thesis and what descriptions are still possible. Compare bracketing a claim with asserting its negation.",
    [sep("Phenomenology", "phenomenology"), sep("Edmund Husserl", "husserl")], [
    ["Objects as given", `
Walk around a table. Different profiles appear as you move, yet you perceive one coherent object with more sides than are currently seen. A description of the stimulation reaching your eyes and an inventory of the table's physical properties answer legitimate questions. Husserl asks an additional one: how is that unity given through changing appearances? Phenomenology investigates organized experience as it presents something, including the contribution of expectation, memory and practical orientation.

Intentionality means directedness or aboutness. Perceiving a tree, remembering a route and fearing a mistake are directed acts with different manners of presentation. A subject can imagine a centaur without there being a centaur to stand as an ordinary external relatum. Thus intentionality is not captured by counting external things causally interacting with a subject. Phenomenological description distinguishes what is intended from the act and its mode of intending, without deriving metaphysical conclusions from that distinction alone.`, []],
    ["The suspension and the shift in inquiry", `
In the natural attitude, worldly existence is normally presupposed. I examine the table to see whether it is stable. In adopting the epoché I withhold using the general thesis of worldly existence as a premise for this inquiry. I can still articulate the perceptual expectation that the table will have a back. The shift does not require doubting that tables exist or believing that the world is fictional. It changes what counts as an explanatory starting point.

In Ideas I, suspension opens the way for the phenomenological reduction, a redirection toward experience and the object as given in it. Scholars differ about exactly how the epoché and reduction are related in Husserl's many presentations. Ordinary introspection can still treat an experience as a psychological event in nature, asking when it began or what caused it. Reduction asks about how its direction and manner of givenness are constituted. One can describe both a veridical perception and a deceptive one without pretending that their worldly status is the same.`,
    [["bracket", "Bracketing versus negation", "Suspending a thesis leaves room to analyze how it was in play.",
      "A researcher suspends judgment about whether a distant figure exists and describes its appearance as approachable. Which interpretation fits the method?", 0, [
        ["The researcher can analyze the experience’s directedness while leaving the existence judgment unused.", "This changes the explanatory standpoint while preserving the experiential description."],
        ["The researcher has proved that the figure is imaginary.", "Suspension licenses no such negative conclusion."],
        ["Directed experience can be described only once the external cause is scientifically established.", "This would preclude the stipulated redirection."],
        ["Description after suspension requires removing every reference to objects.", "The object as intended remains central."]]]]],
    ["Horizons, fulfillment and correction", `
A perceived object is given through profiles or adumbrations. Facing a cabinet, the concealed back is present as expected or co-intended, rather than seen in the same way as the handle. An expectation can be fulfilled by movement or disappointed if the supposed cabinet turns out to be a theatrical flat. The disappointing encounter does not show there was no intentional object earlier. It helps distinguish the organized prior experience from the thing one now has reason to identify.

The horizon is a structured range of further presentations and possibilities, not just a collection of explicit predictions. I need not silently enumerate every side of the cabinet to experience it as a three-dimensional thing. An anticipation may become explicit only when a profile breaks with what preceded it. This relates to empirical accounts of prediction, but the phenomenological claim about experienced unity does not identify a neural mechanism. A scientific theory about one mechanism and a phenomenological clarification of what it can explain can constrain each other without being interchangeable.`,
    [["profile", "Profile and horizon", "Consider what was expected without being directly seen.",
      "A cabinet turns out to be a painted flat. Which component of the earlier experience did walking around disconfirm?", 2, [
        ["The fact that there was an earlier visual presentation.", "The later correction assumes there was a presentation to reinterpret."],
        ["Every aspect of its front-facing color.", "A misidentified object can have exactly the color presented."],
        ["The anticipatory horizon of further spatial profiles characteristic of a cabinet.", "The mismatch concerns the organization as a three-dimensional object."],
        ["The possibility of intentionally imagining a cabinet.", "That is independent of the exploratory movement."]]]]],
    ["Constitution and rival explanations", `
Constitution concerns the manner in which coherent objects or meanings are disclosed through experience. It need not mean that a mind physically manufactures what it encounters. The object resists some anticipated appearances, and that resistance matters to the description. Intersubjectivity adds that other subjects can approach the object from orientations that are inaccessible to me at the moment. Objectivity deserves analysis partly through the possibility of such confirmation and correction, while stronger idealist claims require further argument.

Compare a computational model that learns to identify cabinets by successfully predicting succeeding images. It could fit some aspects of fulfillment. It still leaves open what kind of experience the system has, or whether predictive success occurs without an apparent world. Conversely, a careful phenomenological account cannot replace an experiment needed to decide how prediction is implemented. The constructive comparison targets a specific explanatory burden on each approach rather than presuming that either vocabulary supersedes the other.`,
    [["constitute", "Constitution as explanatory level", "Look for the claim that descriptions of givenness do not identify a physical mechanism.",
      "Which inference goes beyond what the chapter’s account of constitution establishes?", 3, [
        ["A single object can be presented in multiple ways.", "That is the organizing problem."],
        ["Movement can correct a prior perceptual anticipation.", "The cabinet example exhibits correction."],
        ["Different explanatory levels might be jointly relevant.", "This is compatible with the account's limited claim."],
        ["The act that organizes profiles physically creates the presented object.", "A thesis about manifestation does not entail physical production."]]]]]
  ]);

  rewrite("adv-comparative-01", ["Reconstruct a Buddhist argument against identifying the aggregates as self", "Compare continuity views without flattening their purposes"],
    ["Anattalakkhaṇa Sutta, SN 22.59, translation by Bhikkhu Sujato.", "https://suttacentral.net/sn22.59/en/sujato"],
    "Mark the control argument and the sequence from impermanence to a judgment about appropriation. The teaching applies repeatedly to form, feeling, perception, volitional formations and consciousness. Distinguish this practice-oriented conclusion from a claim that ordinary statements about persons are all false.",
    [sep("Buddha", "buddha"), sep("Personal Identity", "identity-personal")], [
    ["The target of the analysis", `
Yesterday you decided to learn a language. Today you remember part of that decision and continue its project. This case involves conventional personal identity and a causal connection between stages of a life. Neither feature alone tells us whether there is an invariant possessor of every experience. Buddhist no-self analyses ask what in a person could deserve appropriation as a permanent, dependable self. A contemporary reductionist asks whether facts about persons depend on physical and psychological continuities without any further fact. The overlap is substantial and the projects have different motivating questions.

In the discourse SN 22.59, the five aggregates organize the relevant phenomena: material form, feeling, perception, volitional formations and consciousness. These categories are an analytic framework for reflection on embodied and mental life, not a modern taxonomy of neural mechanisms. The discourse asks how each fares if treated as what one is or owns in the relevant strong sense. Repeating the test across aggregates matters because rejecting only the body as self could otherwise invite an unexamined identification with consciousness.`, []],
    ["Two argumentative strands in the discourse", `
One strand concerns inability to exercise reliable mastery. If form were self in the relevant sense, the passage presses, form would not lead to affliction and one could require it to be as one wished. In experience form does lead to affliction and cannot be fully commanded. Read the conditional carefully. A modern opponent can claim that a genuine self need not control its condition. That objection targets the conception of a self that makes self-appropriation seem a route to security. It may miss a practical argument against an ideal of mastery while challenging a universal metaphysical one.

Another strand links impermanence and vulnerability: what changes and is liable to suffering is unsuitable for the kind of identification under examination. Both arguments are repeatedly applied to each aggregate and culminate in a stance toward experience rather than merely a new label. An argument map should distinguish the descriptive premises about impermanence and control, the evaluative bridge about fitting objects of appropriation, and the resulting refusal to identify. The bridge can be argued about directly instead of assuming that change and existence are incompatible.`,
    [["mastery", "Target of the control argument", "The objection challenges the standard for counting as self.",
      "A critic says a self could suffer and have limited control. Which part of the control argument is challenged?", 1, [
        ["The observation that bodily conditions sometimes cause suffering.", "The critic grants that a self could suffer."],
        ["The conditional linking being self with immunity from affliction or mastery.", "The critic proposes a less demanding conception of self."],
        ["The classification of perception as mental.", "The challenge concerns control, not this classification."],
        ["Every practical value of acknowledging impermanence.", "One can challenge an inference about self while accepting that practical value."]]]]],
    ["Continuity without an invariant owner", `
Imagine making a commitment whose fulfillment depends on actions years later. An invariant substance could be offered as one account of why the later person is answerable. A continuity account instead appeals to an organized causal history: commitments generate expectations, are represented in memory or records and shape later capacities. Temporary forgetting can interrupt one kind of access without erasing every link. Social practices of accountability can appeal to the conventional person without deciding every question about the ultimate status of the underlying phenomena.

Parfit uses cases of branching psychological continuity to pressure the idea that identity must track everything that matters in survival. If two successors are each continuous with one earlier person, numerical identity cannot relate both successors to that person on pain of violating transitivity. Continuity can be present twice even though identity cannot. That is an argument about the structure of relations and practical concern. The Buddhist discourse's critique of identification is not a disguised version of the branching argument. Comparison is fruitful because each can reveal assumptions invisible in the other.`,
    [["branch", "Identity versus continuity", "Strict identity is transitive, whereas the stipulated continuities can branch.",
      "Both successors are psychologically continuous with one earlier person and are distinct from each other. What follows?", 3, [
        ["Psychological continuity is logically impossible.", "The stipulation does not conflict with the formal properties of continuity."],
        ["The successors must have one shared body.", "No bodily claim is needed for this argument."],
        ["Neither successor matters practically to anyone.", "The argument leaves practical concern open."],
        ["At most one successor can be numerically identical to the earlier person.", "If both were identical to the earlier person, transitivity would make them identical to each other."]]]]],
    ["Comparative care and accountability", `
Annihilationist and eternalist readings represent different risks in interpreting Buddhist discussions of self. A conventional first-person claim, such as an admission of responsibility, need not posit a changeless owner. Conversely, saying that ordinary language is usable does not by itself settle which explanatory or ethical purposes it can secure. Different Buddhist sources and philosophical schools analyze persons and conventions differently. A precise comparison should identify the passage and its argumentative purpose before assimilating it to a contemporary metaphysical theory.

The objection from accountability asks how someone can owe repair for a past action if a permanent self is absent. A causal-continuity view can make consequences and commitments last through change. A critic can then ask whether that kind of relation entails moral desert or only supplies good reasons for accountability practices. This is the genuine point of contention. It connects personal identity research with normative theories of what repair, sanction and responsibility are for. Arguments about the coherence of identity leave those normative premises to be defended.`,
    [["repair", "Descriptive and normative bridges", "An account of connected stages does not itself settle what treatment is justified.",
      "What would a continuity theorist need in order to derive a current duty to repair from a past harmful action?", 2, [
        ["A demonstration that none of the aggregates changes.", "That would replace the account’s own premise."],
        ["An argument that the word ‘I’ is unusable.", "Conventional reference is available."],
        ["A normative principle explaining why the relevant continuity and past harm support a duty now.", "Causal history identifies a connection; a normative bridge establishes its moral significance."],
        ["A premise that memories of the event are always accurate.", "Memory accuracy is neither required by every continuity account nor sufficient for a duty."]]]]]
  ]);

  rewrite("adv-mind-01", ["Reconstruct the knowledge argument", "Distinguish ability, acquaintance and phenomenal-concept replies"],
    ["Frank Jackson, “Epiphenomenal Qualia” (1982), Mary example.", "https://doi.org/10.2307/2960077"],
    "Locate the transition from what Mary can learn in confinement to what she learns on release. Mark the additional claim that makes the reasoning a challenge to physicalism. Jackson later abandoned the anti-physicalist conclusion; read the 1982 argument as a position under examination.",
    [sep("The Knowledge Argument", "qualia-knowledge"), sep("Physicalism", "physicalism")], [
    ["A test of explanatory completeness", `
Physicalism is an ontological thesis about the place of mental facts in a physical world. It does not entail that speakers must use only physical vocabulary, or that cognitive science can dispense with descriptions of representation and experience. Jackson’s Mary case challenges an especially strong connection between physical completeness and informational completeness. Mary grows up without ordinary color experience while learning all the physical facts about color vision. On seeing red, she appears to discover what seeing red is like.

Specify the quantifier. The case does not say Mary has memorized current neuroscience or has learned everything one professor can teach. It idealizes complete physical information. Then the inference is: if physicalism is true and Mary knows all the physical facts, she knows all facts about color experience. Before release she lacks some fact about color experience. Therefore physicalism is false. The first conditional is a bridge. It becomes plausible if complete fact knowledge is closed under the relevant ways of presentation, but that is precisely what many physicalists deny.

The case presupposes more than the obvious change in Mary's psychology. For an ontological conclusion, her new epistemic position must involve a fact that was absent from the physical description in a sufficiently strong sense. If all she gains is a recognition skill, the indicated counterexample to physicalism is not yet secured.`, []],
    ["Abilities and acquaintance", `
On an ability reply, Mary acquires capacities to recognize, imagine and remember red experiences. Someone can learn to identify a chord by ear after studying acoustics without adding an independently existing property to what acoustics explains. A criticism of this reply stresses that Mary seems able to make new truth-evaluable judgments, such as ‘this is the kind of experience people typically have when seeing a ripe tomato’. How does an ability account explain this declarative gain? A supporter can allow new applications of previously available facts, supported by newly acquired recognition skills, rather than claim that every consequence of release is merely a practical knack.

An acquaintance reply distinguishes knowing a complete description of a kind from firsthand awareness of an instance. It can grant the epistemic importance of experiencing red while questioning the assumption that knowledge by acquaintance adds a new nonphysical fact. Direct acquaintance with someone remembered in a dossier can improve understanding without adding a second person. That analogy does not settle the issue: the critic can ask what exactly acquaintance reveals and which claims were expressible before it. It identifies a distinct reply rather than a proof.`,
    [["ability", "How abilities answer the argument", "Ask which premise requires a new fact rather than a new capacity.",
      "Mary acquires the capacity to recognize red experiences by memory. Which conclusion follows from this acquisition alone?", 2, [
        ["All physical truths are analytically derivable from introspection.", "No such claim is established."],
        ["The experience realizes no physical property.", "The capacity could be physically realized."],
        ["Mary’s epistemic condition changes, while the acquisition alone does not entail a new nonphysical fact.", "Ability, acquaintance and propositional fact knowledge need separate treatment."],
        ["Before release she knew ordinary red experiences from the inside.", "The case stipulates the opposite."]]]]],
    ["A new concept of an old property", `
A phenomenal-concept reply allows a proposition or piece of information to be available under a theoretical concept and newly thinkable under an experience-based concept. Consider a person who knows two routes from descriptions but only later recognizes inside the building that the doors terminate at the same corridor. New representational integration does not require a new corridor. The analogy suggests that demonstrative or recognitional access can alter the subject's knowledge without multiplying properties.

A criticism asks why the conceptual gap should persist under complete physical knowledge and whether the defender can explain phenomenal concepts without presupposing the irreducible phenomenal features in question. Merely naming ‘two modes’ is incomplete. A satisfactory reply specifies which knowledge is old, which cognitive achievement is new and why the new mode of thought depends on an experience. Some philosophers also dispute whether Mary could know all physical facts about recognitional capacities without thereby somehow anticipating the content. These disputes concern conceivability and epistemic norms as well as metaphysics.`,
    [["mode", "Modes of presentation and ontology", "Compare what is newly available to Mary with what there is in the world.",
      "A defender says Mary applies a recognitional concept unavailable to her earlier to the very property already described physically. Which reply is this?", 0, [
        ["A phenomenal-concept reply.", "It offers a new way of thinking of an old property."],
        ["A denial of experience.", "The argument expressly gives experience a role."],
        ["A proof of substance dualism.", "It offers one property under two modes."],
        ["An accusation that the room case lacks idealization.", "The claim grants the setup and disputes the inference."]]]]],
    ["Why the dispute travels to machine consciousness", `
A system could accurately report the neural or functional conditions under which humans describe pain. The knowledge argument raises a separate question about what linguistic or theoretical mastery would show concerning its access to experience. Neither the case about Mary nor fluency at describing experience warrants a blanket verdict about machine consciousness. A functionalist will ask what causal roles and discriminations are implemented. A theorist who treats experience as a further property will give functional success different evidential weight. The competence of the system is a shared datum; the explanatory interpretation is disputed.

In a new knowledge argument, write the fact-completeness assumption, the learning claim and the bridge to ontology separately. Then test whether the favored reply preserves a genuine epistemic change. A successful defense must explain why that change is compatible with physical completeness, not merely assert it. A successful anti-physicalist argument must show why the available distinctions fail, not merely redescribe the surprise.`,
    [["machine", "Transfer to computational claims", "Identify the premise needed to infer an experience from a description.",
      "An artificial system reliably describes what observers say about colors. What further burden remains before concluding that it has color experience?", 3, [
        ["Its reports must all be syntactically meaningless.", "Accurate reports need not be meaningless."],
        ["The word ‘color’ must be physically printed.", "A representation can be implemented in many forms."],
        ["Humans must fail to distinguish any colors.", "The question grants ordinary human experience."],
        ["A defended bridge from this functional or linguistic competence to phenomenology is needed.", "Behavioral description does not resolve the theory-dependent inferential bridge by itself."]]]]]
  ]);

  rewrite("adv-socialep-01", ["Distinguish positive reasons from defeaters for testimony", "Diagnose testimonial and hermeneutical injustice"],
    ["Miranda Fricker, Epistemic Injustice (2007), ch. 1 on testimonial injustice and ch. 7 on hermeneutical injustice."],
    "Read the definitions alongside their examples. In the first, identify what the hearer is doing with a speaker’s credibility. In the second, look for a shared interpretive gap and an unequal role in shaping the resources that could close it.",
    [sep("Epistemological Problems of Testimony", "testimony-episprob"), sep("Social Epistemology", "epistemology-social")], [
    ["What another person’s word can give us", `
Most warranted beliefs depend on other people. A student verifies a historical date through an editor and archivist whose underlying work she cannot independently repeat. Reductionist accounts of testimony ground its epistemic status in positive reasons such as the hearer's evidence of a source's reliability. Anti-reductionist accounts allow an entitlement to accept testimony in suitable conditions unless defeated. These views can agree that source competence, sincerity and setting matter. The dispute is whether warranted acceptance always requires separate positive grounds of the relevant kind.

A global reductionist strategy relies broadly on an inductively supported reliability of testimony. Local versions require positive grounds suited to a particular speaker or report. The worry for global strategies is that much of the evidence about reliability itself arrives through testimony. The worry for local strategies is excessive demandingness in routine knowledge acquisition. An entitlement account can explain ordinary learning more readily but should identify cases where the entitlement is absent or undermined. Confusing absence of evidence of wrongdoing with unconditional warrant turns a defeasible view into blanket trust.`, []],
    ["Reasoning about multiple sources", `
A committee reads three reports saying the same course evaluation improved. All three use the same uncorrected spreadsheet. Agreement here is not three independent confirmations. Distinguish dependence of the reports from reliability of their common source. An institutional record may be strong evidence even without multiple confirmations. Conversely associated reports can be weak if shared vulnerabilities explain agreement.

A rebutting defeater supports the falsity of the reported proposition. An undercutting defeater attacks the connection between the report and its alleged warrant. A reliable observation that the figure declined is rebutting for the claim that it increased. Discovering that three reporters copied a file whose provenance is unknown undercuts the inference from unanimity to independent support, even if the reported result happens to be true. The appropriate response to an undercutter may be to go back to the original measurements rather than believe the opposite result.`,
    [["copies", "Undercutting versus rebutting", "Distinguish a discovery about reliability from evidence about the result itself.",
      "All three apparently independent reports trace back to the same spreadsheet. What does that fact directly do?", 1, [
        ["It proves the spreadsheet's result false.", "Common provenance can occur for true as well as false reports."],
        ["It undermines the claimed independence of the confirmations.", "It targets the support relation rather than establishing the opposite conclusion."],
        ["It demonstrates that testimony can never give knowledge.", "The defect is local and concerns this support structure."],
        ["It creates three more independent sources.", "Copying preserves dependence."]]]]],
    ["Credibility and interpretive resources", `
In Fricker’s account, testimonial injustice involves a credibility deficit due to identity prejudice. The wrong is epistemic because it wrongs someone in their capacity as a giver of knowledge. Justified caution about someone reporting outside their competence can lower credibility without constituting that kind of injustice. Conversely a truthful speaker can be wronged even if a lucky outcome later corrects the institution's belief. We should ask which criteria were used, whether comparable contributions received comparable uptake, and whose testimony could change the result.

Hermeneutical injustice concerns structural disadvantage in the shared resources used to understand experience. When a group is excluded from shaping those resources, its members can be unable to communicate an experience in terms that institutions recognize. Lack of a concept for any novel event is not sufficient; the social pattern matters. Later critics have emphasized that marginalized communities can possess useful concepts that dominant hearers refuse to recognize. This shifts some diagnoses from an outright collective gap to a failure of uptake. The two possibilities recommend different responses.`,
    [["diagnose", "Two mechanisms of epistemic injustice", "Identify whether the evaluative resource exists and where the failure occurs.",
      "A recognized complaint category fits a report, but evaluators discount the speaker because of a stereotype. Which mechanism is directly illustrated?", 0, [
        ["Testimonial injustice.", "The evaluator prejudicially deflates credibility despite having the interpretive resource."],
        ["A structural lack of concepts shared by everyone.", "The case supplies a recognized category."],
        ["A positive reason to deny the reported event.", "Stereotyping is not such evidence."],
        ["An absence of testimony.", "The speaker made a report."]]]]],
    ["Institutional design and professional judgment", `
In a clinical team, a caregiver may notice a change that individual measurements miss. Professional authority warrants many judgments, but credentials do not settle which witness is best placed to report each kind of event. A good structure distinguishes competence to observe, competence to interpret and authority to make a decision. A report can warrant investigation or a change of hypothesis without yet warranting a medical conclusion. Record what the person says in their own terms, compare independent observations, and provide a route for contesting dismissals.

A policy that anonymizes names may reduce certain identity cues and remove useful contextual information about firsthand access. A policy that simply counts opinions can give disproportionate weight to correlated reports or entrenched authority. Compare interventions against the precise epistemic failure they address. If a group already has the vocabulary to communicate its experiences, include its members in shaping definitions and reviewing their uptake rather than insisting that the institution invent new terms without them.`,
    [["authority", "Role differentiation in testimony", "A source can be highly placed to observe even without decision authority.",
      "Which response best separates evidence from formal authority when a caregiver reports an intermittent change?", 2, [
        ["Treat the report as conclusive diagnosis because it is firsthand.", "Observation and clinical interpretation carry distinct burdens."],
        ["Exclude the report because the caregiver cannot order an intervention.", "Decision authority does not establish unique access to observations."],
        ["Document the firsthand report, seek independent corroboration and assign clinical interpretation to the appropriate expertise.", "Each role is given evidential weight without conflating the tasks."],
        ["Count each copy of the report as independent confirmation.", "Repetition preserves the source dependence."]]]]]
  ]);

  rewrite("adv-metaethics-01", ["Separate moral semantics, metaphysics and epistemology", "Compare naturalism, error theory and expressivism under matched tests"],
    ["J. L. Mackie, Ethics: Inventing Right and Wrong (1977), ch. 1, especially the arguments from relativity and queerness."],
    "Locate the difference between attributing a purported commitment to ordinary moral discourse and arguing that nothing meets it. In the queerness argument, distinguish the claim about what properties would have to be from the claim about how we would know them.",
    [sep("Moral Realism", "moral-realism"), sep("Moral Cognitivism vs. Non-Cognitivism", "moral-cognitivism"), sep("Moral Naturalism", "naturalism-moral")], [
    ["Three axes that cut across labels", `
When someone says a policy is unjust, ask three separate questions. Is the judgment the kind of thing that accurately or inaccurately represents something? If it is, what would make it true? What could warrant a person's acceptance of it? Cognitivism answers the first question affirmatively in the usual sense. A realist ordinarily takes at least some moral judgments to be true and their truth not merely a report of individual approval. Neither correctness of reasoning nor reliable perception of the property can simply be inferred from the fact that a judgment is truth-evaluable.

Naturalist realists locate moral properties within the natural world, by identity, reduction or a nonreductive account compatible with scientific understanding. A non-naturalist defends irreducibly normative facts or truths. Constructivist families explain normative standing through some appropriately specified constructive procedure or standpoint, and vary over whether this is best classified as realist or anti-realist. A first-order commitment that cruelty is wrong therefore underdetermines all three metaethical answers.`, []],
    ["The error-theoretic argument and realist replies", `
An error theorist can say that ordinary positive moral assertions aim to represent objective requirements while arguing that the world contains no properties matching that commitment. Its critical structure has two premises: a semantic claim about what the discourse purports to do, and a metaphysical claim about why the purported requirements are absent. It differs from a view on which people mostly happen to have false convictions while normativity exists. It also differs from making moral judgments a report of approval.

Mackie presses whether objective values would be metaphysically and epistemologically unusual. A naturalist can deny that any weird additional properties are needed, arguing that facts about human needs, relationships and social institutions explain the relevant moral truths. Such a reply must defend its moral-to-natural bridge. The open-question challenge notes that it can seem intelligible to grant some natural description and still ask whether it is good. An identity can be informative, so this seeming openness does not by itself refute all naturalist identities. A non-naturalist instead denies that irreducible normativity is disqualifying and develops an account of rational access. The burden is to show why this is not a mere label for unexplained authority.`,
    [["error", "Semantic versus metaphysical argument", "The move from what speakers purport to represent to what exists is an additional step.",
      "Which reply can grant that ordinary moral assertions purport to report objective requirements and still reject error theory?", 2, [
        ["They always express personal preferences and have no such purport.", "This directly denies the shared semantic premise."],
        ["Moral sentences do not have any syntactic structure.", "Nothing suggests this, and it would not answer the metaphysics."],
        ["Some objective requirements exist and can appropriately explain true moral judgments.", "The reply rejects the negative metaphysical thesis while granting the purport."],
        ["Every moral assertion is false because no one has ever uttered one.", "This is inconsistent with the described discourse."]]]]],
    ["Expressivism and the embedding problem", `
Expressivist strategies explain a moral judgment through an attitude or practical commitment rather than treating its basic function as representing an independently characterized moral property. A naive account of ‘lying is wrong’ as just an exclamation of disapproval faces the Frege–Geach problem. In ‘If lying is wrong, inducing someone else to lie is wrong’, the antecedent occurs without being asserted. The speaker can accept the conditional while doubting its antecedent. Valid modus ponens still requires the same contribution of the antecedent when asserted separately and when embedded. A semantic theory must explain this stability and the inconsistency of accepting the premises while rejecting the conclusion.

Sophisticated expressivists develop compositional accounts based on constraints on attitudes, norms or plans. A combination of commitments can fail to fit together even when assent to its parts is not analyzed as representation of an independently constituted property. Critics ask whether such accounts adequately model conditionals, negation and disagreement without quietly relying on realist semantics. Success on this problem would answer a semantic objection. It would not independently prove the failure of every realist metaphysics.`,
    [["embedded", "Frege–Geach pressure", "The semantic contribution of a clause must work under connectives.",
      "Which use shows why a simple ‘boo to lying’ account needs elaboration?", 1, [
        ["An isolated emphatic condemnation of lying.", "An isolated expression motivates the account rather than testing embedding."],
        ["A conditional whose antecedent says lying is wrong, uttered by someone at present undecided about that antecedent.", "The antecedent must contribute meaning without asserting disapproval."],
        ["A synonym for the ordinary word ‘lie’.", "Lexical substitution does not present the distinctive challenge."],
        ["An unrelated physical warning.", "This supplies no moral embedding case."]]]]],
    ["Disagreement, motivation and cross-checking", `
People disagree about factual conditions, about moral principles and about whether they face the same practical question. A disagreement across institutions can arise from different empirical assumptions about harms, even when values converge. A realist can explain some stubborn disagreements through distortion, complexity or poor access. An anti-realist can explain disagreement as a clash in practical commitments. The mere presence of disagreement therefore fails to discriminate. A comparative test asks which account best explains its persistence after specific evidential and conceptual controls.

Motivation is a separate test. An internalist thesis might say that sincere moral judgment normally connects with motivation under suitable rational conditions. Cases of alleged amoralists test the scope of that connection. Expressivists can draw on attitude in explaining motivation, but a cognitivist can build a connection through rational agency or combine belief with a desire. Before treating motivation as decisive, specify whether the proposed connection is necessary, normal, or conditional on rationality. This same distinction between claims about discourse, truth, and access helps interpret debates about legal obligation and aesthetic judgment.`,
    [["disagreement", "Underdetermination by disagreement", "The same observation may fit multiple causal or semantic accounts.",
      "Persistent disagreement remains after both parties settle the relevant facts. What does this establish by itself?", 3, [
        ["Moral facts do not exist.", "Several theories of disagreement remain compatible with the observation."],
        ["Both parties are necessarily mistaken.", "At most their conflicting judgments cannot both be right in the same qualified respect."],
        ["The dispute is only about word usage.", "Genuine normative conflict remains possible."],
        ["A successful account should explain the remaining normative conflict, and more argument is required to choose among metaethical theories.", "The datum constrains explanations without selecting one."]]]]]
  ]);

  rewrite("adv-normative-01", ["Distinguish contractualist rejection from aggregation", "Compare competing rescue rules under controlled cases"],
    ["T. M. Scanlon, What We Owe to Each Other (1998), ch. 5 on contractualism; John M. Taurek, “Should the Numbers Count?” (1977), opening rescue cases."],
    "Trace how a principle can be rejected from an individual standpoint in Scanlon and how Taurek contrasts the losses of persons who would die under rival rescue decisions. Ask whether the two authors reject the same kinds of aggregation and why the label ‘contractualist’ answers less than the reasons offered.",
    [sep("Contractualism", "contractualism"), sep("Consequentialism", "consequentialism")], [
    ["Reasonable rejection as a comparative test", `
Contractualism about what we owe to one another evaluates principles for general regulation by asking whether anyone could reasonably reject them. A principle is assessed in light of rival principles and the reasons individuals have for rejecting them. The question is not whether everyone would actually consent, nor whether an official survey could locate a majority. A person can reasonably reject a rule that would leave them exposed to a severe foreseeable burden even if many others welcome it.

A generic reason is a reason people have in virtue of a position that a policy creates or affects. It can concern reliance, assurance or personal burden. Comparing generic complaints does not require predicting exact utility scores for specific individuals. At the same time, declaring a reason generic does not make it weightless. The difficulty is explaining which kinds and magnitudes of complaint are comparable across principles. In rescue, a candidate rule can give advantages to a group through the number of comparable complaints without simply summing all heterogeneous benefits.`, []],
    ["Two rescue problems", `
In the first case a rescuer chooses between preventing one death and preventing five deaths, with equal stakes, probabilities and claim strengths. A strict lottery position can argue that each person must get an equal chance, which is easy to achieve by a fair draw over the two rescue options. A sequential matching argument instead pairs one person's strong complaint in each group and asks what additional reason the four unmatched claims supply. That argument favors numbers among comparable claims. Neither position treats one death as a smaller loss for the person who dies.

In the second case the same rescuer can prevent a death or avert short, mild discomfort for a very large number. Simple summative consequentialism allows sufficiently many small benefits to outweigh a fixed large loss if all are finite and positive on its scale. A contractualist relevance restriction may deny that these small complaints can decide against the serious complaint in that comparison. A prioritarian consequentialist can give extra weight to improvements for the worse off, while still permitting the sum to overcome that weight under some conditions. To block the result for every possible number using a sum, the theory would need more than a finite fixed weighting of the severe case.`,
    [["aggregation", "Comparable and heterogeneous complaints", "Compare the severity of one individual claim across the two scenarios.",
      "Which result can a relevance-restricted principle consistently endorse?", 3, [
        ["A very large number of mild discomforts must always take priority over death.", "That is the effect the restriction blocks."],
        ["The number of comparable claims can never matter under any view.", "Some contractualist arguments allow numbers in matched serious cases."],
        ["One death has less individual significance whenever five other deaths are at stake.", "Matching claims need not change any one person's loss."],
        ["Save five rather than one when claims match, yet save one life over any given number of stipulated minor discomforts under the relevance restriction.", "The theory separates aggregation among comparable stakes from trade-offs with complaints it excludes as insufficiently serious."]]]]],
    ["Objections: thresholds and claims in expectation", `
Relevance restrictions can face a discontinuity objection. Suppose a modest worsening of one burden moves it from irrelevant to relevant. If aggregating relevant claims is allowed, a minute change in individual stakes can flip the policy when many individuals are affected. This may make the threshold seem arbitrary. A defender can seek a principled comparison based on the relevant kinds of interests rather than a universal numerical threshold. Gradual weighting avoids abrupt changes but can reintroduce the result that very many small interests overwhelm a major one. Both strategies need to state their cost.

When choices are made under uncertainty, compare complaint strengths before and after outcomes are known. A rule can give everyone the same ex ante chance yet concentrate the resulting severe burden on whoever loses. Conversely a rule that reduces the worst realized loss may assign ex ante prospects asymmetrically. An argument that changes from equal chances to equal realized protection midstream has changed standards. This distinction matters to research consent and fair allocation, where people may reject a risky rule even if they have not yet suffered its worst possible outcome.`,
    [["threshold", "Threshold objection", "Look for a sudden policy change induced by a tiny individual change.",
      "Which comparison most sharply tests a relevance threshold?", 0, [
        ["Changing each mild harm slightly across the cutoff flips the choice against preventing a death when the affected group is very large.", "This isolates discontinuity caused by the cutoff and aggregation."],
        ["Comparing certain death with no harm to anyone.", "This presents no near-threshold contrast."],
        ["Learning that a supposed benefit has no beneficiaries.", "This changes whether any complaint exists."],
        ["Making all options identical.", "There is no evaluative difference to explain."]]]]],
    ["Contract, impartiality and institutional application", `
Contractarian approaches can ground principles in advantages of agreement among agents with specified interests and bargaining conditions. Scanlonian contractualism evaluates justifiability to each person in terms of reasonable rejection rather than taking rational agreement for mutual advantage as the basic test. A practical application should therefore identify both the varied stakes and the envisioned standpoint. Actual disparities in bargaining power should not be allowed to decide what one owes to a person whose interests are weighty.

For an institutional comparison, ask what rule would be public, who has the strongest complaint if it is implemented, and what happens when uncertainty or severe recurring burdens are included. One-time rescue analogies can illuminate the logic of aggregation without fully capturing repeated distributions or rights of consultation. A defender of consequentialism may care about those effects as components of outcomes. A contractualist may treat an individual's assurance against exposure under a public rule as part of the justification. Neither position follows simply from the shared case description.`,
    [["policy", "Individual justifiability versus bargaining", "Consent obtained through weak bargaining power may fail to answer an individual complaint.",
      "Which question is specifically apt for the reasonable-rejection test?", 2, [
        ["Which option attracts more signatures in an unregulated vote?", "Actual agreement can reflect arbitrary power."],
        ["Which option maximizes the total regardless of how losses fall?", "This is a different aggregative criterion."],
        ["What could the most seriously burdened individual reasonably say against this rule when compared with a feasible alternative?", "The comparison supplies the personal standpoint the procedure investigates."],
        ["Which option would happen if no one adopted a principle?", "Prediction is different from justifiability."]]]]]
  ]);

  rewrite("adv-politics-01", ["Reconstruct Rawls's choice architecture", "Apply lexical priority and distinguish maximin from average utility"],
    ["John Rawls, A Theory of Justice, rev. ed. (1999), §§3–4, 11–17, 24–26 and 46."],
    "Compare the conditions on information in §24 with the decision argument in §26. In §46 check the priority rules. Follow the move from principles adopted for the basic structure to judgments about institutional schemes, rather than reading them as a rule for each private transaction.",
    [sep("Original Position", "original-position"), sep("John Rawls", "rawls")], [
    ["The device and its informational design", `
Rawls asks what principles appropriately regulate a society's basic structure: its main institutions and their distribution of rights, opportunities and advantages. The original position is a device of representation. Its parties know general social and economic facts but do not know particulars such as their own social class, talents or conception of the good. The veil excludes information that could allow parties to tailor rules to their unearned advantages. It does not erase every fact needed to reason about institutions.

Primary goods are all-purpose social means that individuals are generally presumed to need across many reasonable plans of life. They include liberties and opportunities as well as income, wealth and the social bases of self-respect. A system allocating the same income to everyone could still be objectionable if groups have systematically different liberties or exclusions. Moreover, the focus on general means invites the capability objection that equally allocated goods can yield very unequal effective opportunities, for example when people require different resources to act. The choice of metric is a substantive part of the theory.`, []],
    ["Priority and fair terms", `
Rawls places equal basic liberties first. The second principle regulates inequalities by requiring that offices be open under fair equality of opportunity and that inequalities benefit the least advantaged under the difference principle. Fair equality of opportunity has priority within the second principle. A rule that gives externally equal access to a hiring form but leaves social background to govern preparation may satisfy formal access while violating fair equality of opportunity. An increase in income does not by itself justify infringements of priority requirements.

The difference principle compares feasible institutional schemes by their prospects for the least advantaged. When inequalities improve those prospects, it can permit them. That differs from maximizing total gains, from limiting inequalities by a fixed cap, and from holding every holding equal regardless of incentive or institutional effects. Use fully specified alternatives. It is not enough to show that the least advantaged benefit relative to the status quo if there is a feasible just scheme under which they would do better. Assess the enduring distribution of background institutions rather than ranking isolated gifts.`,
    [["priority", "Lexical priority", "A gain under the second principle cannot automatically purchase a loss under the first.",
      "Plan X raises the minimum income but deprives one group of an equal basic political liberty. Plan Y preserves that liberty. How does Rawls’s priority structure handle the proposed trade?", 0, [
        ["Higher minimum income cannot by itself justify the infringement.", "It is a gain under a later principle given after a prior requirement was breached."],
        ["The plans are ranked simply by their average incomes.", "This bypasses both priority and the separate distributive criterion."],
        ["X wins whenever a majority votes for it.", "Actual majority preference does not nullify a priority constraint."],
        ["The structure selects X if total welfare is higher.", "This is a utilitarian ranking rule, not Rawls's." ]]]]],
    ["Worked comparison and the status of maximin", `
Consider three schemes that equally protect liberties and fair opportunity, with stipulated indices for three representative groups. Scheme A offers 20, 20, 20. Scheme B offers 24, 33, 55. Scheme C offers 22, 70, 90. The difference principle favors B in this comparison because its lowest prospect is 24, which is higher than the lowest in A or C. A sum or average favors C. A view that gives equal outcomes intrinsic priority could choose A. This stylized example excludes real controversies about how to identify groups and construct the index in order to isolate the difference in ranking.

Maximin in a decision problem selects the option with the largest minimum outcome. Rawls does not offer it as a universal rule for risky decisions. The unusual conditions of choice impose serious stakes, delimit information about probabilities, and make it especially important to avoid outcomes below an acceptable level. Harsanyi's line of criticism asks why parties should not reason with equal probabilities of occupying each social position and maximize expected utility. Rawlsians can challenge that model's probability or aggregation assumptions and stress the parties' responsibility to secure acceptable terms. Lack of knowledge of identity is insufficient on its own to establish either decision rule.`,
    [["scheme", "Comparing feasible schemes", "Rank the minimum, given the stipulation that both priority requirements are equally satisfied.",
      "Which plan wins under the difference principle among A = (18,18,18), B = (23,27,49) and C = (20,61,90)?", 1, [
        ["A, because the difference principle requires equality in every holding.", "It permits unequal shares when the worst prospects are best under the qualifying scheme."],
        ["B, because its least advantaged group has 23, exceeding the minima in A and C.", "The calculation applies once the prior requirements are stipulated."],
        ["C, because it offers the greatest sum.", "Summation implements a different objective."],
        ["They tie because all offer someone more than 17.", "A common floor does not settle which minimum is highest."]]]]],
    ["Reciprocity and rival tests", `
A libertarian critic can challenge the focus on patterned distributions by arguing that holdings are just when produced by just acquisition and transfer. A prioritarian critic can value benefits to the worse off without treating every increment at the very bottom as decisive once priority constraints are met. A capability critique argues that the metric should attend to real freedoms and resource-conversion differences. The comparisons test different commitments. None of them is just a correction of the arithmetic of the example.

One objection to an institutional version of the difference principle concerns incentives. An inequality might improve the minimum only because advantaged people will choose to contribute less without it. A critic can ask why that response belongs among the fixed constraints rather than being governed by an egalitarian ethos. A reply distinguishes political principles for institutions from the ethical expectations applicable to choices within them. Comparison of feasible schemes accordingly requires a defended account of which behavioral facts to treat as given. Connect this question to reflective equilibrium: the ideal description of choice and the considered judgments about reciprocity can each be revised in light of pressure from the other.`,
    [["metric", "Limits of a metric", "Separate allocation of resources from opportunities to convert them to action.",
      "Two people receive identical primary-goods bundles but one cannot use several nominal opportunities without an extra accommodation. Which objection directly uses this contrast?", 2, [
        ["No political liberties are ever meaningful.", "The case can grant the importance of liberty."],
        ["Any inequality maximizes total welfare.", "This is an unsupported generalization."],
        ["Equal resources need not mean equal effective capability, so the metric can miss relevant disadvantage.", "Variation in conversion illustrates the capability objection."],
        ["The original position supplies the parties' personal identities.", "The example raises a measurement issue, not a disclosure issue."]]]]]
  ]);

  rewrite("adv-religion-01", ["Reconstruct a logical and an evidential argument from evil", "Assess the free-will defense and skeptical-theist objection"],
    ["William L. Rowe, “The Problem of Evil and Some Varieties of Atheism” (1979), pp. 335–341.", "https://www.jstor.org/stable/20009775"],
    "Compare Rowe’s description of an instance of intense suffering with his premise concerning gratuitous suffering. Then compare his conclusion about theism with his discussion of whether a reasonable person can think someone who disagrees is also rational.",
    [sep("The Problem of Evil", "evil"), sep("Skeptical Theism", "skeptical-theism")], [
    ["Consistency and evidential force", `
The classical problem treats evil as a challenge to a deity with the relevant omnipotence, knowledge and goodness. Existence of suffering and existence of such a being are not an explicit formal contradiction. To derive inconsistency one must add a bridge, such as perfect goodness eliminates all evil it can eliminate, and a premise about ability, such as any evil can be eliminated without loss of an equal or greater good. Restrictions on moral reasons or logically possible powers can block that formulation. Whether those restrictions are credible is a further question.

A defense seeks epistemic or logical room for compatibility. A theodicy proposes what God's actual justifying reasons are, or aims at a stronger explanatory account. A merely possible explanation can defeat a claim of inconsistency if the possibility is coherent with the theistic hypothesis. Its ability to change a posterior judgment depends on further evidential considerations. Conflating the two tasks makes any bare coherent possibility appear sufficient to settle questions about probability.`, []],
    ["Free will and the difference made by natural evil", `
A free-will defense can argue that significant freedom is good and that guaranteeing the right outcomes of choices by determining them would undermine that good on the relevant account of freedom. Plantinga offers a more technical defense involving possible transworld depravity. Its role is to give a possible circumstance in which creating significantly free creatures without any wrongdoing is not feasible for God, while the description of creatures always doing right remains possible in a broader sense. This distinction between possible and feasible under specified conditions does argumentative work.

A critic who is a compatibilist about freedom can challenge the claim that divine determination and morally significant free action are incompatible. A critic can also point to apparently non-agential suffering, such as an animal’s prolonged suffering in a fire. Moving from the value of freedom to the permissibility of this case requires a different connection. A theist might point to the value of a stable law-governed world. That does not by itself show why a particular instance is necessary for stability, or why that value cannot be secured at less cost. Logical consistency and actual justification remain separate even when both inquiries discuss freedom.`,
    [["defense", "Defense and theodicy", "A logical argument has a stronger target than a probability argument.",
      "A coherent scenario shows how moral wrongdoing could coexist with the relevant divine attributes. What has this scenario, by itself, achieved?", 1, [
        ["It establishes God's actual reason for every evil.", "A possible scenario leaves actual reasons unsettled."],
        ["It blocks a pure incompatibility claim for the specified case while leaving evidential weight open.", "Joint possibility and probability are distinct achievements."],
        ["It proves compatibility with any additional doctrine whatsoever.", "The result is relative to the stipulated premises."],
        ["It explains every form of natural suffering.", "A case focused on wrongdoing may not address natural suffering."]]]]],
    ["Rowe and the inference from apparent gratuity", `
Rowe’s argument supposes there are instances of intense suffering that an omnipotent, omniscient being could have prevented without losing a greater good or permitting an evil as bad or worse. A wholly good being would prevent any such suffering it could prevent. Together these premises imply there is no being with the relevant attributes. One contested point is whether the apparent pointlessness of the observed suffering is evidence that any instance satisfies the first premise. Rowe’s familiar case of a badly burned fawn supplies an example where a justifying good seems especially hard to discern.

A skeptical theist questions how likely observers are to recognize divine reasons, if any. Absence of observed reason is powerful evidence when there is a good chance of detecting a reason if present. To see this, compare looking for an elephant in a well-lit room with looking for a tiny insect in a large dark room. Absence of detection is evidentially different in the two cases. The skeptical theist argues that the proposed evidence has too little sensitivity to justify the inference. A critic argues that a generalized lack of access could also undermine trust in positive claims about divine goodness or in practical judgments about intervention. A defense must locate a principled limit to the skepticism, rather than selectively invoke it against one conclusion.`,
    [["evidence", "Undercutting the evidential step", "Ask what our access would be if there were a reason.",
      "Which premise does the skeptical-theist reply primarily pressure?", 2, [
        ["Animals sometimes experience suffering.", "The reply can grant this."],
        ["If an instance is gratuitous in the stated sense, a perfect being would prevent it.", "The reply need not dispute this normative bridge."],
        ["Failure to identify a justifying reason is strong evidence that none exists in this case.", "The reply challenges the expected detectability of the reason."],
        ["Someone used a word with more than one syllable.", "This has no role in the inference."]]]]],
    ["Likelihoods, total evidence and disagreement", `
A probabilistic approach asks whether some distribution of suffering should be expected less under a specified theistic hypothesis than under a competitor. It compares likelihoods. An assessment of posterior plausibility must additionally consider starting credences and other evidence. If both hypotheses predict substantial suffering but differ on the distribution of seemingly preventable cases, the distribution may be more diagnostic than the bare existence of suffering. A broad hypothesis can be difficult to test if predictions change freely after each observation. Similar concerns arise elsewhere in scientific explanation when permissions are introduced only to save a theory from a counterexample.

An investigator can distinguish logical compatibility, evidential relevance, all-things-considered rationality and the ethics of responding to suffering. A person can consistently hold that an argument raises evidential pressure and that disagreement can be reasonable. Likewise one need not settle the cosmic explanation to have urgent ordinary grounds to prevent harm. A response to this chapter should identify which type of challenge is offered and mark the premise on which its strength depends.`,
    [["likelihood", "Likelihood versus total evidence", "Evidence can favor one hypothesis even if another still has a higher posterior probability.",
      "Suppose evidence E is likelier under H₂ than H₁, but unrelated background evidence strongly favors H₁. What follows from the likelihood contrast alone?", 0, [
        ["E favors H₂ over H₁ in that comparison, though it need not make H₂ more probable overall.", "A likelihood ratio changes odds without setting their starting point."],
        ["E deductively entails H₂.", "A likelihood contrast need not exclude H₁."],
        ["Considering prior evidence is incoherent.", "Posterior inference requires a prior or background assessment."],
        ["E has no evidential bearing in either direction.", "The differing likelihoods make it relevant."]]]]]
  ]);

  rewrite("adv-aesthetics-01", ["Distinguish perceptual indiscernibility from artistic identity", "Compare institutional, historical and evaluative questions"],
    ["Arthur Danto, “The Artworld” (1964), pp. 571–584.", "https://doi.org/10.2307/2022937"],
    "Compare the discussion of visually indiscernible items with the role art theory plays in seeing a thing as art. Look for a claim about intelligibility rather than substituting the later institutional theory of George Dickie for Danto’s argument.",
    [sep("The Definition of Art", "art-definition"), sep("The Concept of the Aesthetic", "aesthetic-concept")], [
    ["The indiscernibility problem", `
Place an ordinary carton beside a meticulous facsimile presented as a sculpture. An observer without the relevant history could report identical visible shapes and colors. If one item is a work and the other is packaging, a theory that classifies by perceptually accessible features alone faces a problem. Different histories and intentions can give the same visible surface different artistic significance. This test presupposes the contrast in the relevant setting; it does not prove every object called art is art.

At least three questions are at issue. Classificatory inquiry asks what makes an item a work. Interpretation asks what is expressed, represented or done through it. Evaluation asks whether and in what respect it succeeds. An unattractive work can still be art, and a naturally beautiful object need not be a work. A theory of art that works by naming aesthetic merit alone would have to explain both cases. Distinguishing the questions also allows an artist to make something that fits a category but is unsuccessfully realized.`, []],
    ["Danto and Dickie", `
Danto uses the artworld to highlight the historically situated setting of artistic theory and knowledge that makes an object intelligible as art. A viewer can see a carton visually and fail to see a sculpture as making a point about art, commercial culture or the boundary between objects. The significance does not supervene on the visible surface alone. That is naturally read as an argument about enabling conditions for interpretation and identification. It should not be flattened into a vote by authorized officials.

Dickie's institutional accounts give a larger classificatory role to artworld practices. In one formulation, something receives the status of a candidate for appreciation within an institutional framework. The candidate's status and how much appreciation it merits can diverge. Theories framed around institutional roles face questions about circularity, outsider art and critical distance. If the only account of an authorized agent invokes their relation to art, the theory may appear to explain the category through itself. A proponent can describe a system of mutually supporting roles embedded in practice, but must say what work this characterization actually does.`,
    [["indiscernible", "The burden set by indiscernibles", "If two visible surfaces match, ask where a difference in status can be grounded.",
      "A facsimile is intelligible as commenting on consumer objects while its visual twin serves as packaging. What does this contrast most directly challenge?", 1, [
        ["There can be art that uses recognizable objects.", "The contrast gives an example."],
        ["Perceptual properties alone are sufficient to distinguish these artistic and ordinary statuses.", "The properties are held fixed while the history and role vary."],
        ["Commercial artifacts can have color.", "The example specifically relies on their surfaces."],
        ["Every institutional account is true.", "The case suggests some wider context matters without settling the correct theory."]]]]],
    ["Interpretive evidence and rivals", `
Intentionalist approaches give evidential or constitutive weight to the maker's intentions. Other approaches allow public conventions, features of the item and its reception to constrain interpretation independently of private plans. Imagine an artist claiming that a parody contains no reference to a genre despite its visible replication of genre conventions. A strict actual-intention account needs to explain whether that denial controls. A contextualist can acknowledge multiple publicly supported readings, yet faces the risk that creative associations supersede the work's relevant history. A strong interpretation specifies why selected details support one view over a rival.

A historical account might classify a work using intentions to relate it appropriately to prior artistic practices. This can illuminate activity outside prominent institutions. The analyst still owes accounts of what counts as an appropriate relation and how tradition begins. A cluster theory looks for several recurring features without requiring any one to be universally necessary. It may handle variation but needs a principled account of which features and combinations matter. The indiscernibility case helps test these approaches because it preserves surface character while varying history, invitation and role.`,
    [["rivals", "Interpretation versus classification", "The case grants work status and disputes what the work is doing.",
      "Two critics agree that a collage is a work but disagree over whether it satirizes its subject. Which question is open between them?", 0, [
        ["Which interpretation is best supported by conventions, intentions and features.", "The contested point is the work's expressive or representational content."],
        ["Whether anything was made at all.", "The existence of a work is granted."],
        ["Whether all collages have identical value.", "Neither critic needs this general claim."],
        ["Whether formal status requires universal approval.", "Classification is shared."]]]]],
    ["Moral criticism and aesthetic success", `
A narrative invites sympathy with an unreliable character. Some critics say its moral orientation compromises the experience when the sympathy it prescribes rests on a caricature of others. Others distinguish the ethical problem from successful construction of an unsettling viewpoint. To evaluate either claim, identify whether a moral defect helps or frustrates the imaginative or expressive goal. It is too quick to reason that a morally objectionable depiction is aesthetically defective simply because the verdict is sound at a different level.

The same care aids teaching with art. A student can explain a reading that they find morally unappealing, identify what evidence would support it and see why an artistic success need not endorse its subject. A question about art's status, a question about a work's stance and a question about the morality of that stance can use the same evidence differently. State the target before choosing a theory.`,
    [["merit", "Moral and aesthetic bridges", "Ask how a feature affects the specific imaginative achievement.",
      "Which claim supplies a premise that could connect a moral defect to an artistic defect in this particular work?", 3, [
        ["The work is recognized by a museum.", "Recognized status does not establish its success."],
        ["Some observers feel intense disapproval.", "Their response alone gives no mechanism of artistic failure."],
        ["A moral judgment and an aesthetic judgment may both concern one object.", "Co-application is not an explanatory bridge."],
        ["The caricature blocks the emotionally credible response that the work itself makes essential to its dramatic aim.", "It identifies a way the ethically deficient presentation can impair a specified artistic achievement."]]]]]
  ]);

  rewrite("adv-education-01", ["Distinguish indoctrination from defensible educational authority", "Use Dewey’s account of reflection to audit assessment design"],
    ["John Dewey, Democracy and Education (1916), chs. 11–12, “Experience and Thinking” and “Thinking in Education.”", "https://www.gutenberg.org/ebooks/852"],
    "Follow Dewey’s sequence from a problematic situation to suggestion, inquiry and testing. Compare a learner’s change of expectation after testing with a learner’s reproduction of the instructor’s initial answer.",
    [sep("Philosophy of Education", "education-philosophy"), sep("John Dewey", "dewey")], [
    ["The instructional authority problem", `
A novice often has sound reason to trust an instructor's expertise. An instructor can model reasoning the learner is not yet able to reconstruct, require prerequisite exercises and correct misconceptions. That authority is educational partly because it is answerable to standards the learner can increasingly understand. It can also be abused to shield a preferred conclusion. Distinguishing those uses requires more than counting how firmly the instructor speaks.

Accounts of indoctrination focus on several dimensions: the content of the belief, the methods used, the aim of closing inquiry, or the outcomes in a learner's capacity to consider reasons. None is equivalent to simply teaching something controversial. A well-supported conclusion can be taught dogmatically. A controversial proposal can be taught by comparing the best arguments for and against it. A more credible diagnosis combines evidence about classroom method, opportunities for critical revision and the teacher's response when a student offers a serious objection.`, []],
    ["Experience and reflective inquiry", `
Dewey distinguishes mere occurrence from educative experience. The relevant difference is whether a learner can connect what they did with what happened, develop a plausible hypothesis, and test it against further experience. In a philosophy class a learner has an immediate reaction that a transplant rescue is impermissible. That reaction becomes an object of inquiry when they identify what differs from an accepted allocation case, formulate a principle, and try it on a less familiar contrast. A carefully chosen case can reveal that the initial formulation was too broad.

Reflection is not busywork. Repeating a conclusion after reading it or explaining why one likes it can leave the support relation untouched. Designers can structure a sequence so one question diagnoses the key classification, another reconstructs the strongest objection, and a final one tests transfer. Feedback should identify which premise a choice grants or which standard it changes. For instance, a learner selecting a merely valid argument in response to a request for soundness needs to see why truth of premises is a separate test. Such diagnosis is possible in multiple-choice assessment, although it does not measure every skill relevant to original philosophical composition.`,
    [["reflect", "Dewey and feedback design", "Look for a learner relating a reason to a result and testing an alternative.",
      "Which task best realizes the role of reflective inquiry described here?", 2, [
        ["Copy an instructor's approved verdict exactly.", "Reproduction by itself does not assess the relation to reasons."],
        ["Report whether a case felt vivid.", "Vividness need not serve the relevant test."],
        ["Choose the principle that explains two contrasting cases, then test it on a new countercase and compare explanations.", "The sequence draws out a hypothesis and subjects it to further evidence."],
        ["Finish the exercise before anyone else.", "Speed is independent of the inquiry's structure."]]]]],
    ["Neutrality without false balance", `
Neutrality can mean that grading does not require affirming a disputed conclusion. It need not mean presenting every view as equally credible. An instructor should distinguish consensus about a formal consequence, disagreement about a premise, and genuinely open interpretive choices. A learner who provides powerful evidence against the assigned reconstruction should be able to earn credit. A learner who ignores a valid inference cannot appeal to diversity of views to remove the technical error.

A threat to this approach is hidden framing. A course can permit objections in theory while offering straw figures of opposing positions or always using unattractive agents to articulate a rival. Align scenarios across views when possible. Vary one feature at a time and supply a rationale for the scoring key. If an answer is correct only given a stated theory, make that premise explicit. Assessment fairness involves the target skill, the quality of the inference, and whether reasons considered relevant were made available.`,
    [["rubric", "Grade the reasoning", "Keep correctness of reconstruction separate from agreement.",
      "A learner rejects the instructor’s moral verdict but accurately reconstructs the strongest argument for it and identifies an independently defensible objection. What should a reconstruction rubric reward?", 0, [
        ["The accurate reconstruction and warranted objection.", "Those are the stated competencies."],
        ["Only endorsement of the instructor’s conclusion.", "That substitutes agreement for assessment of reasoning."],
        ["Only the novelty of the student's language.", "Novel phrasing is irrelevant to whether the analysis is defensible."],
        ["Only the certainty expressed by the student.", "Confidence and warranted analysis are distinct."]]]]],
    ["Autonomy, scaffolding and epistemic access", `
Independence in inquiry is compatible with reliance on testimony. A graduate learner can appropriately defer about a language they cannot yet read, then compare translations and learn how rival interpretations use the relevant passages. Access matters to autonomy: an expectation to contest arguments is hollow without accessible materials, time and explicit opportunities for response. Scaffolding can expand the possibilities for criticism by opening background knowledge rather than determining the outcome.

To audit a module, find where a learner can state a rival, recognize the relevant evidence and apply a method outside the practice examples. If the course has a single acceptable philosophical conclusion, ask whether that is a technical entailment relative to premises or an unnoticed grading preference. If you need to identify a curricular limitation, distinguish accomplishments the assessments can certify from those they leave open. This same distinction applies to claims about confidence and professional expertise.`,
    [["access", "Scaffolding and autonomy", "A resource can make criticism feasible without determining what the learner eventually thinks.",
      "Which policy best preserves pedagogical authority and cultivates autonomy?", 1, [
        ["Replace every expert source with unguided speculation.", "Learners lose access to valuable grounds for inquiry."],
        ["Explain the basis of expert judgments, provide rival sources and assess a learner's ability to test the reasons on a fresh case.", "Defensible scaffolding supports informed criticism and transfer."],
        ["Forbid challenges until students endorse the principal doctrine.", "This makes agreement a barrier to critical participation."],
        ["Treat all challenges as sound once expressed confidently.", "This abandons the evidential standards autonomy requires."]]]]]
  ]);

  function refresher(id, objectives, reading, analysis, refs, sections, checks) {
    rewrite(id, objectives, reading, analysis, refs,
      sections.map(([title, prose], index) => [title, prose, checks.filter(q => q[0] === index).map(q => q.slice(1))]));
  }

  refresher("intro-01", ["Explain competing conceptions of philosophy and its major branches", "Distinguish philosophical questions, arguments and methods", "Evaluate the relation between philosophical inquiry and other disciplines"],
    ["Plato, Euthyphro, 5d–6e and 10a–11b.", "https://www.gutenberg.org/ebooks/1642"],
    "At 5d–6e Socrates distinguishes examples of piety from an account of what makes them pious. At 10a–11b he distinguishes being loved by the gods from the grounds of piety. Consider whether the argument targets a definition, a theory of normative dependence, or both. Its immediate conclusion concerns Euthyphro’s proposed account, not the impossibility of every theological ethics.",
    [sep("Socrates", "socrates"), sep("Analysis", "analysis"), sep("Metaphysics", "metaphysics"), sep("Epistemology", "epistemology")], [
    ["Philosophy begins with a problem", `We ordinarily experience a world of objects, other persons and events. Yet what makes an object the same object through change? How do we know that other people are conscious? Is a moral obligation something we discover or something human beings construct? These questions arise from familiar experience but ask about its underlying conditions. A person can competently recognize a promise without possessing a theory of obligation, just as a person can reliably perceive a tree without having settled the nature of perception.

The Greek term philosophia conventionally means love of wisdom. That etymology does not delimit the discipline: wisdom can refer to practical judgment, theoretical understanding or an examined way of life. Aristotle associates the beginning of philosophy with wonder in Metaphysics I.2 (982b). Wonder here is not mere admiration; it is recognition that something apparently familiar requires explanation. In Plato’s Apology (38a), Socrates connects inquiry with examination of one's life. Philosophy can therefore be both an intellectual investigation and a practice of critically examining commitments.

No single definition commands agreement. Philosophy investigates fundamental questions about reality, knowledge, reasoning and value, but also critically examines what counts as an adequate answer to those questions. Some philosophers aim to construct theories; others seek to dissolve confused questions, illuminate experience or expose inherited assumptions. The disagreement over philosophy’s purpose is itself philosophical.`],
    ["The historical plurality of philosophy", `In ancient Greek philosophy, thinkers conventionally grouped as Presocratics investigated change, unity and the principles of nature. Parmenides challenged the intelligibility of becoming, while Heraclitus is associated with an account of a changing world ordered by intelligible relations. Plato subsequently dramatized inquiry through dialogues in which definitions and arguments are tested; Aristotle developed systematic investigations of logic, nature, being and ethical life. These developments did not constitute the unique worldwide origin of philosophical reflection.

In South Asia, the Upanishadic traditions explored selfhood and ultimate reality; Buddhist traditions challenged conceptions of a permanent self and analyzed suffering and dependent arising; Nyāya developed sophisticated accounts of inference, perception and testimony. In classical China, Confucian thinkers investigated ethical cultivation, ritual and political order, while Mohist thinkers defended standards for assessing conduct and criticized partiality. The Zhuangzi challenges confidence in fixed distinctions and perspectives. These traditions contain internal disagreements and cannot be reduced to a single regional worldview.

Medieval Jewish, Christian and Islamic philosophers investigated divine attributes, universals, intellect and the relation of reason to revelation. Early modern European philosophy transformed debates over knowledge, mind and nature amid developments in mathematics and natural science. Later movements including German idealism, pragmatism, phenomenology, analytic philosophy and existentialism developed contrasting conceptions of philosophical practice. African philosophical traditions and contemporary debates about conceptual decolonization further challenge assumptions about the canon and the authority of inherited categories. A global history of philosophy must attend to texts, languages and historical contexts rather than force every tradition into a Greek-derived taxonomy.`],
    ["The branches of philosophy", `Metaphysics concerns the nature and structure of reality: existence, identity, causation, modality, time and the relation between mind and matter. Ontology is especially concerned with what exists and the categories of being. The question whether numbers exist independently of thinkers is metaphysical, even when mathematical practice proceeds without settling it.

Epistemology investigates knowledge, justification, rational belief and intellectual agency. A person might possess a true belief through coincidence. Does that person know? Gettier’s 1963 counterexamples challenge the sufficiency of justified true belief by introducing epistemic luck. The problem is not whether beliefs can be true, but what relation between a believer and the truth constitutes knowledge.

Logic studies consequence and the standards of inference. Deductive validity concerns whether premises can be true while their conclusion is false, under a specified interpretation of consequence. Soundness adds truth of the premises. Inductive and abductive reasoning raise different questions about support and explanation. Logic is both a philosophical discipline and a tool used throughout philosophy.

Ethics includes metaethics, normative ethics and applied ethics. Metaethics asks what moral judgments mean and whether moral facts exist; normative ethics investigates what makes actions right, persons virtuous or lives good; applied ethics examines concrete problems in light of these debates. Political philosophy investigates authority, justice, liberty and legitimacy. Aesthetics addresses art, interpretation and aesthetic value. Philosophy of mind investigates consciousness, intentionality and mental causation. These branches overlap: moral responsibility, for example, draws on ethics, metaphysics and philosophy of mind.`],
    ["A philosophical argument: the Euthyphro", `In Plato’s Euthyphro, Socrates encounters a man who claims expertise concerning piety. An example of pious action is not yet a general account of piety. Socrates seeks a feature by virtue of which pious acts are pious. This distinction between an instance and its defining or explanatory ground remains central to philosophical analysis.

Euthyphro eventually proposes that the pious is what all the gods love. Socrates asks whether the gods love it because it is pious or whether it is pious because they love it. Euthyphro accepts the former direction. On that assumption, divine love is explained by piety rather than constituting its ground. If a definition is meant to identify the explanatory nature of piety, identifying it with the property of being loved has not answered the question.

A contemporary analogue asks whether actions are right because God commands them or commanded because they are right. The analogy is not an exact reproduction of Plato’s dialogue. A divine command theorist might distinguish goodness from obligation or ground commands in a necessarily good divine nature. Such responses require further argument about dependence, necessity and the meaning of goodness. Socratic inquiry does not license dismissing those positions without examining them.

The episode illustrates why philosophical reasoning is more than expressing an opinion: competing accounts must explain the same phenomena, withstand objections and make their assumptions explicit.`],
    ["Philosophy and the special sciences", `Philosophy is not defined by an opposition to empirical inquiry. Psychology can investigate how people form moral judgments; neuroscience can investigate neural activity associated with pain; physics can model temporal relations. Philosophers may use those results while asking whether moral judgments are truth-apt, whether conscious experience is identical to neural activity, or what physical theories imply about time.

The distinction is not that science deals exclusively with facts while philosophy deals exclusively with values. Metaphysics advances claims about reality; philosophy of science examines evidence and explanation; ethical reasoning depends partly on empirical facts. Some philosophers defend naturalism, according to which philosophical inquiry is continuous with scientific inquiry. Others argue that conceptual or transcendental investigation cannot be replaced by experiments.

A useful distinction is between descriptive claims about what occurs, conceptual claims about the nature or application of a concept, and normative claims about what ought to occur. Knowing that most people approve of punishment does not by itself establish that punishment is justified. An additional normative premise connecting approval to justification is required. Its acceptability remains a philosophical issue. This is not a prohibition on reasoning from facts in ethics; it is a demand to make the evaluative assumptions explicit.`],
    ["Competing philosophical methods", `Socratic dialectic tests commitments through questioning and contradiction. Conceptual analysis investigates conditions under which concepts apply, often testing proposed accounts against counterexamples. A thought experiment isolates features of a possible case to investigate a principle. These methods can expose an inadequacy without immediately supplying a satisfactory replacement.

Kant’s transcendental inquiry asks about conditions that make experience or knowledge possible. In the Critique of Pure Reason, his account of the conditions of possible experience is not simply an empirical account of how particular beliefs arise. Phenomenology, especially in Husserl, investigates structures of experience and intentionality through disciplined description. Hermeneutics emphasizes interpretation and the historical conditions of understanding. Pragmatist traditions investigate the role of inquiry, practice and consequences in understanding concepts and beliefs.

These methods are not mutually exclusive and each has limits. Intuitions about thought experiments may vary with background assumptions; conceptual distinctions may preserve inherited prejudices; historical interpretation can be uncertain; empirical evidence can underdetermine metaphysical conclusions. Methodological rigor involves explaining why a method is appropriate to the question rather than treating one technique as the universal essence of philosophy.`],
    ["Does philosophy make progress?", `Persistent disagreement does not entail that philosophical inquiry is arbitrary. A theory may be rejected because it is inconsistent, relies on a false premise or cannot explain a case that a rival handles successfully. Distinctions may clarify a debate even without producing consensus. Gettier’s challenge to a familiar account of knowledge is a clear example of progress through identifying a specific theoretical inadequacy, despite continued disagreement about the correct replacement.

Bertrand Russell, in The Problems of Philosophy, chapter XV, emphasizes philosophy’s capacity to expand our conception of possibilities and loosen unexamined convictions. Wittgenstein, in Philosophical Investigations §§109–133, develops a conception of philosophical work centered on clarifying confusions rather than constructing explanatory theories in the manner of natural science. These positions exemplify different standards of success. Neither should be taken as an uncontested definition of the discipline.

Philosophy demands intellectual humility without requiring indiscriminate skepticism. Arguments may be valid yet unsound, conclusions may be justified without being certain, and disagreement may persist among capable thinkers. The appropriate response is to examine reasons, background assumptions and alternatives rather than infer that every position is equally defensible.`],
    ["Synthesis: a discipline of fundamental inquiry", `Philosophy is best approached here as a family of historically diverse practices directed toward fundamental questions and the critical examination of reasons. It includes theoretical investigation, interpretation, formal reasoning and practical reflection. Its objects are not exhausted by everyday dilemmas, nor is its value exhausted by producing decisions.

The distinction between descriptive, conceptual and normative questions remains useful, but these categories are instruments for investigating substantive problems rather than substitutes for those problems. The following chapters develop the examined life, philosophical method, argument, knowledge and reality in greater detail. Their purpose is to understand why philosophical positions arise, what supports them, what challenges them and what remains unresolved.`]
    ], [
    [3, "grounding-v2", "Explanatory dependence", "Distinguish a consequence from its ground.", "If the gods love pious actions because they are pious, what difficulty arises for the proposed explanatory definition of piety as being loved?", 1, [["It establishes that the gods disagree about every action.", "The proposal stipulates agreement; disagreement is not the objection here."], ["The proposed defining property appears to depend on the very property it is meant to explain.", "The direction of explanation undermines the proposed explanatory definition."], ["It shows that no necessary connection between piety and divine love is possible.", "A necessary connection could hold without identifying explanatory grounds."], ["It proves that moral obligations cannot depend on divine commands.", "That broader conclusion requires additional premises."]]],
    [2, "branches-v2", "Epistemology and metaphysics", "Separate what exists from what constitutes knowing.", "Which question is primarily epistemological?", 2, [["Do abstract objects exist independently of minds?", "This is an ontological question."], ["Is personal identity constituted by psychological continuity?", "This is primarily a metaphysical question."], ["Can a justified true belief fail to be knowledge because its truth is accidental?", "This concerns the conditions of knowledge."], ["Are moral properties reducible to natural properties?", "This is primarily metaethical and metaphysical."]]],
    [4, "bridge-v2", "Normative inference", "Ask which premise connects the fact to the obligation.", "A philosopher argues that a practice is widely approved and therefore ought to be preserved. What is required to make the inference deductively valid?", 0, [["A suitable normative premise linking widespread approval to a duty to preserve the practice.", "A bridge principle can make the inference valid, though its truth remains contested."], ["A larger sample showing that approval is widespread.", "More evidence strengthens the descriptive premise but does not supply the normative link."], ["A definition of approval as a psychological attitude.", "This alone does not connect approval to obligation."], ["A demonstration that the practice has existed for centuries.", "Longevity is another descriptive claim unless linked to a normative principle."]]],
    [5, "methods-v2", "Transcendental inquiry", "Distinguish conditions of possibility from causal history.", "Which investigation most closely resembles a Kantian transcendental question?", 3, [["Which neural events precede a perceptual judgment?", "This investigates empirical causal mechanisms."], ["How did the word experience acquire its current meaning?", "This is a historical linguistic question."], ["How frequently do observers misidentify an object?", "This asks for an empirical frequency."], ["What conditions must obtain for experience of objects as such to be possible?", "This asks about enabling conditions of possible experience."]]],
    [6, "progress-v2", "Philosophical progress", "Distinguish defeating an account from solving an entire problem.", "Suppose a convincing counterexample defeats a proposed sufficient condition for knowledge. What follows?", 1, [["No analysis of knowledge is possible.", "The local result does not establish this global conclusion."], ["The proposed sufficiency claim needs rejection or revision.", "The counterexample establishes a specific inadequacy if its premises are accepted."], ["All necessary conditions in the original theory are false.", "Defeating sufficiency does not by itself defeat necessity."], ["The rival theory favored by the critic is established.", "A rival requires independent defense."]]],
    [7, "plurality-v2", "Methodological pluralism", "Consider the relationship between a question and its method.", "Which claim best captures the methodological position developed in this chapter?", 2, [["Empirical evidence cannot bear on philosophical arguments.", "Many philosophical claims depend on empirical premises."], ["All philosophical questions are disguised requests for definitions.", "This excludes substantive metaphysical, normative and interpretive inquiry."], ["Different philosophical problems may require different methods, whose appropriateness must be defended.", "This preserves methodological pluralism without abandoning rigor."], ["Persistent disagreement makes competing accounts equally justified.", "Disagreement does not entail equal evidential or argumentative support."]]]
  ]);

  refresher("intro-02", ["Reconstruct the value of examination", "Distinguish humility from suspension of every commitment"],
    ["Plato, Apology, 21b–23b, 29d–30b and 38a.", "https://www.gutenberg.org/ebooks/1656"],
    "Compare Socrates’ account of testing the oracle with his defense of continued examination. Distinguish the claim that he sees limits to his wisdom from a claim that he knows absolutely nothing.",
    [sep("Socrates", "socrates"), sep("Epistemic Virtue", "epistemology-virtue")], [
    ["Unexamined practical premises", `A mentor says that a worthwhile career is one visibly admired by people in the field. A learner can ask whether admiration is evidence of worthwhile activity, part of what makes it worthwhile, or merely a frequent result. Those answers imply different reactions to an excellent teacher whose work goes unrecognized. Examination is the task of making a premise that guides practical judgment answerable to reasons, including cases where a familiar proxy comes apart from the thing valued.`],
    ["The oracle and purported expertise", `In Plato’s Apology, Socrates investigates the oracle’s claim by questioning people reputed wise. A person may have real expertise in an activity while extending that confidence into matters for which the activity provides no warrant. The contrast is between the scope of knowledge and the scope of claimed competence. Examining an expert does not require diminishing their genuine achievements. It can identify the point where deserving authority gives way to unsupported assumption.`],
    ["Worked reconstruction of the recognition premise", `Read ‘recognition is necessary for worth’ as Worth → Recognition. Now consider isolated but careful life-saving work that no one else discovers. If the work is worthwhile before discovery, the proposed necessity fails. A defender can instead say that recognition is evidence that work is worthwhile, or that recognition partly constitutes a particular public honor. Neither revision is equivalent to the initial claim. Clarifying which role recognition has lets the interlocutors know what they still disagree about.`],
    ["Can inquiry itself be excessive?", `An objection observes that endless suspicion can block action and trust. It targets a strong version according to which no practical commitment is permissible while any doubt remains. A less demanding defense is that high-stakes or foundational commitments warrant proportionate scrutiny and openness to revision. The disagreement then turns on when examination is due and what a responsible stopping point looks like, not on whether every ordinary belief must be suspended.`],
    ["Humility and intellectual responsibility", `Intellectual humility includes noticing the limits and fallibility of one’s cognitive position. It is not a rule to defer to anyone else. Consider an expert who honestly reports the narrow scope of their evidence and confidently rejects a demonstrable error within it. Such confidence is compatible with humility if it is calibrated to evidence and answerable to correction. One practical measure of humility is whether the agent can identify a genuine condition under which they would change their mind.`],
    ["Synthesis: a defensible belief after review", `State the original premise, present the strongest apparent countercase, and decide whether to retain the premise, qualify it or replace it. Record what has been gained even when the conclusion survives: a clarified scope, a better reason or an identified limit. Examination has intellectual value when it improves the relationship between commitments and evidence. It need not end in rejection.`]
    ], [
    [2, "recognition", "Necessary condition versus evidence", "A fact can be evidence even though there are cases that lack it.",
      "If anonymous excellent work is worthwhile, what can still be true of public recognition?", 0, [
        ["It is defeasible evidence of worth in some contexts.", "The countercase defeats necessity without excluding an evidential role."],
        ["It is necessary for every instance of worth.", "The countercase is an instance without recognition."],
        ["It is the only constituent of worth.", "That would rule out the stipulated case."],
        ["It follows from anything publicly announced.", "Publicity and favorable recognition are not equivalent."]]],
    [5, "humility", "Calibration", "The important contrast concerns evidence and responsiveness.",
      "Which response combines humility and warranted confidence?", 2, [
        ["Treat one’s domain expertise as proof about every topic.", "This overextends the grounds for confidence."],
        ["Always abandon one’s view when an interlocutor disagrees.", "Disagreement does not automatically defeat strong evidence."],
        ["State the strongest conclusion the evidence supports and what would lead to revision.", "This is calibrated and receptive to contrary grounds."],
        ["Maintain doubt even after every relevant challenge has been answered.", "Indiscriminate doubt need not reflect the warrant."]]]
  ]);

  refresher("intro-03", ["Match a philosophical method to its question", "Distinguish descriptive analysis from explication"],
    ["Plato, Euthyphro, 5d–6e and 7a–8b.", "https://www.gutenberg.org/ebooks/1642"],
    "Trace the difference between supplying an example and giving a criterion. Then ask how a disagreement among the gods functions as a counterexample to the next proposal rather than as a substitute definition.",
    [sep("Analysis", "analysis"), sep("Reflective Equilibrium", "reflective-equilibrium")], [
    ["What would settle this question?", `A department asks whether a student’s spoken commitment constitutes a promise. Observation can establish which words were said. Ordinary-language inquiry can compare how those words function across cases. Normative inquiry asks why the commitment generates an obligation. Each inquiry can pressure the others, but an answer about frequency of usage need not settle what anyone owes.`],
    ["Analyzing a candidate rule", `One proposal says that a promise is an utterance forecasting one’s own future act. For it to be an analysis, forecasting must be both necessary and sufficient. A forecast that I will probably catch a train can be accurate without undertaking a commitment. That challenges sufficiency. Conversely an explicit assurance described in terms of accepting responsibility may be a commitment even if the speaker never forecasts success. That can pressure necessity once the formulation of forecasting is settled.`],
    ["Test the case before rejecting the rule", `For the forecast example, ask whether the speaker's context implied undertaking a commitment. If a listener reasonably heard it as a definite undertaking because arrangements depended on it, the original case is ambiguous. Now stipulate that both parties know the statement offers a personal prediction only. The controlled rewrite improves the example by preserving the proposed condition and clarifying the verdict it supposedly fails to ensure.`],
    ["Thought experiments as structured comparisons", `A thought experiment can make a feature salient, exhibit a counterexample or stage a conflict between principles. A useful contrast changes the feature alleged to matter while controlling for principal alternatives. If a promise case varies both the speaker's intentions and the consequences of failing, a changed verdict cannot isolate either feature without additional work. The exercise can suggest a hypothesis, which further cases and evidence then test.`],
    ["Mutual revision", `If a first principle condemns every broken promise while a case of urgent rescue looks permissible, the conflict is not resolved simply by declaring the case decisive. A reply can treat the rescue as overriding the reason from promising, retaining the reason while changing its role in the final decision. A wider assessment compares theories about whether obligations can conflict and whether one always determines what must be done overall. This illustrates reflective equilibrium.`],
    ["Explication and purpose", `An organization could stipulate a precise definition for commitments that warrant an entry in its compliance register. Ordinary promises not meeting this test might remain genuine promises. The introduced rule serves a purpose and should be judged by whether it improves the intended practice, captures its important cases and avoids costly exclusions. A successful replacement earns adoption for that task rather than becoming a description of all speech by declaration.`]
    ], [
    [2, "forecast", "Counterexample direction", "Find the condition present in the countercase.",
      "A statement forecasts conduct but is clearly understood as no undertaking. What does it show?", 1, [
        ["No promise is ever a forecast.", "A single forecast without a promise allows cases with both."],
        ["Forecasting is not sufficient for promising under the stated interpretation.", "The proposed condition holds while the target does not."],
        ["Forecasting is not necessary.", "That would require a promise without a forecast."],
        ["The utterance is false.", "It can correctly predict future behavior."]]],
    [5, "purpose", "Choosing a method", "Is the writer reporting prior use or improving an institutional tool?",
      "How should a specialized replacement definition be evaluated first?", 3, [
        ["By counting commas in it.", "Punctuation does not establish suitability."],
        ["By requiring exact agreement with every existing use.", "That is a descriptive aim and defeats the point of revision."],
        ["By treating its stipulation as proof of good policy.", "A stipulated tool can still produce undesirable exclusion."],
        ["By checking whether it classifies what the institutional task needs at acceptable cost.", "The proposed use supplies the standard for explication."]]]
  ]);

  refresher("intro-05", ["Trace the elenchus from definition to tension", "Separate local refutation from a replacement theory"],
    ["Plato, Laches, 190d–193d, in a translation with Stephanus numbers."],
    "Follow the proposal that courage is endurance of soul and the subsequent use of wise and foolish endurance. List which commitment would have to be withdrawn to preserve the definition unqualified.",
    [sep("Socrates", "socrates"), sep("Plato’s Shorter Ethical Works", "plato-ethics-shorter")], [
    ["Questioning a general claim", `A clinical student offers ‘following instructions despite fear’ as the definition of courage. A teacher can ask whether a person courageously refusing a harmful order counts, and whether someone following an obviously pointless order because it is risky counts. Those two questions target different directions. The first seeks a case of courage without obedience. The second seeks obedience under fear without courage. Socratic questioning converts a broad claim into constraints a counterpart can inspect.`],
    ["Elenchus and assent", `In an elenchus, a proposal is tested through further commitments accepted by the interlocutor. When the commitments jointly conflict, the resulting diagnosis is conditional on accepting those answers and inferences. The examiner has reason to press for revision. The examiner does not yet have reason to treat every remaining belief as false. An audience can question whether one of the subsidiary answers was accepted through pressure or whether two uses of a term remained ambiguous.`],
    ["Laches and endurance", `Laches moves from a military example to courage as endurance of soul. Socrates presses that courage is fine or noble and that foolish persistence can be harmful. If all endurance counted as courage, foolish endurance would count as a fine thing even where it is harmful and foolish. Qualifying the answer as wise endurance creates new tests. Deliberate exposure by an expert who controls most of the risk might seem less courageous than risk faced by someone without that expertise. This problem forces the discussion beyond adding a single honorific modifier.`],
    ["What an inconsistency defeats", `If a proposed analysis entails an unwanted verdict only in combination with another accepted principle, the refutation shows that all these commitments cannot be held together. It does not specify which premise must go. The definition might change, a judgment about expertise might be qualified, or a general premise about what is noble might be reexamined. Aporia is an intellectually meaningful result when it identifies where the commitments diverge.`],
    ["Charity in a learned dispute", `There is a difference between taking an efficient route to a contradiction and testing what a person has reason to maintain. Repeating a term after quietly changing its meaning manufactures a conflict. Before deriving a contradiction, ask whether the premises use the same sense, whether their scope is stable, and whether the opponent accepts the interpretation used. A professional discussion can be rigorous and respectful at once when everyone can inspect how the conflict was generated.`],
    ["Synthesis: a refutation is directional", `Give the initial generalization and the contrary case, then state which assumption links the case to the proposition. If the interlocutor withdraws that assumption, determine the price. A definition narrowed to dangerous conduct recognizes the original countercase, but it can now miss moral courage under social rather than immediate bodily danger. Questions can advance inquiry without compelling adoption of the questioner’s own theory.`]
    ], [
    [2, "endurance", "Elenctic reconstruction", "The proposed definition grants courage to all endurance.",
      "What supplies the direct pressure on the unqualified endurance definition?", 2, [
        ["Some courageous activity requires patient persistence.", "That is compatible with the definition."],
        ["All dangerous work occurs outdoors.", "This is irrelevant to the generalization."],
        ["Some foolish endurance fails a standard of courage the interlocutor already accepts.", "The other commitment blocks a case the definition includes."],
        ["Every expert is courageous simply by having knowledge.", "That is a further disputed premise."]]],
    [5, "local", "Commitments after refutation", "A diagnosis of inconsistency does not choose its unique repair.",
      "A contradiction is derived from a definition and two granted premises. What is secured if the derivation is valid?", 0, [
        ["The three commitments cannot all hold simultaneously.", "That is what the contradiction establishes."],
        ["The proposed replacement is already proved.", "There may be multiple repairs."],
        ["All of the premises must individually be false.", "Joint inconsistency requires at least one to fail."],
        ["No inquiry can be productive after this result.", "The location of the conflict supports further testing."]]]
  ]);

  refresher("intro-06", ["Identify the argumentative role of an imagined case", "Control for competing explanations of a verdict"],
    ["Judith Jarvis Thomson, “The Trolley Problem” (1985), opening comparisons.", "https://doi.org/10.2307/796133"],
    "In the opening cases, track what is changed about the agent and the means of rescue. Compare a case used to test a rule with an argument offered to motivate a ranking of competing rules.",
    [sep("Thought Experiments", "thought-experiment"), sep("Doctrine of Double Effect", "double-effect")], [
    ["Imagination and evidence", `A theorist says every avoidable harm that is foreseen is intended. Imagine giving news that the recipient needs, knowing it will upset them. If the aim is to inform and one would be pleased if the recipient stayed calm, this may be a case of foreseen without intended distress. The imagined situation does not establish who in fact acted this way. Its force is to make a candidate distinction clear enough to test a general claim.`],
    ["Roles of a thought experiment", `A case can supply a counterexample if it describes a coherent way for a claim to fail. It can illuminate a concept by varying a boundary condition. It can also form part of an abductive argument: a principle’s capacity to explain a cluster of judgments may support it over a rival. These uses have different burdens. One counterinstance can defeat necessity. One favorable illustration does little to establish that a principle explains the entire domain.`],
    ["Worked pair: a means and a side effect", `Compare a permissible process that achieves a goal independently of a foreseeable harm with one where the harm is the means by which the goal is achieved. A diagnostic contrast is to ask whether the plan would still work if the harm were suppressed but other features were held fixed. In an actual causal model, this counterfactual can be contested. The adviser should state the mechanism rather than infer from the agent’s description alone that the effect is merely incidental.`],
    ["From a verdict to an argument", `If case A is judged permissible and B impermissible, a proposed explanation identifies a difference D and a principle explaining the direction of the change. A rival explanation might identify the existence of a right or a reversal in who originally faces danger. To distinguish them, construct another pair varying D while controlling for the rival feature. If the judgment remains stable, reassess the first diagnosis rather than postulating an invisible version of D.`],
    ["Deceptive control and empirical assumptions", `Verbal matching is not causal matching. Two descriptions can assign different physical opportunities or knowledge of outcomes while appearing to vary only whether an agent intended a result. Vivid phrasing can also make one harm easier to imagine. Neither observation proves every intuition unreliable. It supplies reasons to examine which features readers perceived and how explicitly the case stipulated them.`],
    ["Synthesis: identify what would answer a criticism", `A critic can deny that the case is coherent, deny the proposed verdict, or agree on the verdict while disputing its explanation. Respond at the same level. Adding detail can address coherence, providing a matched case can test an explanation, and an explicit principle can defend a verdict. The best thought experiments help locate disagreement rather than claiming that any immediate reaction must be decisive.`]
    ], [
    [2, "contrast", "Causal role", "Ask whether the goal can still be reached even if the harm does not occur.",
      "Under the stipulated model, a plan succeeds exactly because an undesired event produces the needed change. What does this show?", 1, [
        ["It proves the event was unforeseen.", "The role in the plan is compatible with foresight."],
        ["The event functions as a means in that model.", "The goal is achieved through it."],
        ["Every means is morally forbidden.", "That is a separate normative claim."],
        ["The event has no causal connection to the goal.", "The stipulation says the opposite."]]],
    [5, "challenge", "Competing explanations", "Find the test that varies one candidate while the other stays fixed.",
      "Two principles predict opposite results only when consent is varied with all major harms unchanged. Which case best discriminates them?", 3, [
        ["A case where both harms and consent change.", "This can obscure which change did the explanatory work."],
        ["The initial case where both predict the same result.", "It gives no comparative advantage."],
        ["A vignette that ignores consent entirely.", "It may erase the condition that generates the divergence."],
        ["A matched contrast that varies informed consent while preserving the harm and other relevant features.", "The pair isolates the competing predictions."]]]
  ]);

  refresher("intro-07", ["Distinguish perceptual appearances, objects and judgments", "Compare explanations without equating observational overlap with equal credibility"],
    ["René Descartes, Meditations on First Philosophy, Meditation I, AT VII 18–20, and Meditation II’s wax case, AT VII 30–32."],
    "Compare a mistaken sensory judgment and the problem of identifying the wax through changes. Ask whether either case undermines the truth of every ordinary appearance claim or instead puts pressure on a particular inference.",
    [sep("The Problem of Perception", "perception-problem"), sep("Epistemological Problems of Perception", "perception-episprob")], [
    ["Two claims about an immersed object", `A straight straw partly in water looks bent. ‘It looks bent from here’ can be true even when ‘it is physically bent’ is false. Accurate communication therefore distinguishes the appearance from a judgment about the object. One philosophical challenge asks what experience gives access to. Another asks how it supplies warrant for the second kind of claim.`],
    ["Illusion and hallucination", `In an illusion the relevant object is present but presented as having a property it lacks, on a familiar way of drawing the distinction. In hallucination there is no corresponding external object of the intended kind. Both can challenge an unqualified inference from how things seem to how they are. A veridical perception and a deceptively similar experience may nevertheless differ in their relations to objects. Given the controversy about whether their fundamental experiential kind is the same, avoid assuming that subjective indiscriminability settles their metaphysics.`],
    ["Discriminating explanations", `A repeating sound could come from a squirrel in the attic or a loose fitting moved by the wind. Both explain a first episode. If the sound recurs at a precise phase of a fan, the fitting hypothesis gains some support; hearing it after the fan is disconnected may require revision. The key is a difference in expected observations. Overlap on initial evidence does not entail equally reasonable belief once background conditions and new tests are considered.`],
    ["Arguments about common factors", `One argument moves from a matching deceptive case to the claim that veridical and deceptive experience must have a common intrinsic nature, then uses the deceptive case to limit what is directly present in the veridical one. A disjunctivist can deny the common-kind premise. The two can be subjectively indiscriminable while the veridical relation to an object makes a difference to the kind of experience. This illustrates why the original phenomenological description and the further metaphysical premise are distinct steps.`],
    ["Correcting a judgment", `Corroboration works when the second source is sensitive to a feature the first cannot distinguish. Looking at the straw from another angle may change, rather than eliminate, refraction. Removing it from water or comparing it with a straightedge supplies a stronger check on shape. A group of observers placed identically can share the same error. More independent checks do better than simply counting confirmations.`],
    ["Synthesis: preserve what was established", `An apparent mismatch can show that this judgment exceeds what these conditions warrant. It is also evidence about how experience and belief function. A general skeptical conclusion needs a bridge about the reliability of relevant methods or the standards for knowledge. The ability to find and explain this perceptual error can itself be evidence that some alternative measurements are better in the relevant situation.`]
    ], [
    [2, "test", "Discriminating evidence", "Ask which hypothesis predicts persistence when a factor is removed.",
      "If the sound continues exactly as before after the fan is stopped, which claim is most directly challenged?", 1, [
        ["There was originally a sound.", "The new observation confirms its recurrence."],
        ["Vibration from the operating fan was necessary for this sound.", "The recurrence lacks the proposed necessary explanation."],
        ["The sound has an ordinary physical source.", "Both rival hypotheses propose a physical source."],
        ["People sometimes make perceptual errors.", "No general perceptual thesis is decided."]]],
    [5, "indiscriminate", "Phenomenology versus metaphysics", "Indistinguishability for the subject leaves open different relations to the world.",
      "What does the subjective similarity of two episodes establish by itself?", 2, [
        ["They have exactly the same cause.", "Different causes can yield similar reports."],
        ["No object was present in either case.", "Similarity permits different external conditions."],
        ["The subject cannot distinguish them by the specified introspective evidence alone.", "This is the scope of the stipulated similarity."],
        ["They are either both veridical or both illusory.", "Similarity does not impose matching correctness."]]]
  ]);

  refresher("intro-08", ["Distinguish narrative detail from interpretive claim", "Explain the return to the cave in the Republic’s political design"],
    ["Plato, Republic VII, 514a–521b, especially the turn of the soul at 518b–d and the return at 519c–520e."],
    "Read the narrative and Socrates’ interpretation together. Notice the adjustment of sight in both directions. Then ask why those who have been educated are required to return, despite the benefit of staying in contemplation.",
    [sep("Plato’s Ethics and Politics in the Republic", "plato-ethics-politics"), sep("Plato", "plato")], [
    ["Evidence inside an information system", `Confined prisoners can make accurate predictions about shadows while remaining ignorant of how the shadows are produced. Accuracy inside a restricted system need not confer knowledge of its sources. At the same time it would be unfair to call every discrimination the prisoners make useless or false. The allegory concerns the reach and organization of understanding, rather than a simple division between agents with no beliefs and an agent who suddenly receives all truth.`],
    ["The narrative has two adjustments", `One prisoner is released, turns toward objects and fire, and is eventually led outside. The change initially hurts and disorients. With preparation the prisoner sees better and can draw conclusions about the role of the sun. On returning, the prisoner’s sight again needs adjustment, this time to darkness. The two adjustments explain why peers may discount the returning prisoner and why having reached a standpoint does not automatically make someone eloquent or immediately persuasive in another setting.`],
    ["Allegory with textual constraints", `An allegorical reading links a narrative detail to a philosophical role. It should rely on the sequence and Socrates’ accompanying explanation, rather than assigning arbitrary political meanings to each object. The visible turning helps represent a reorientation of inquiry. The later description of education presents the relevant capacity as something redirected rather than knowledge deposited into an empty recipient. That makes gradual transition intelligible.`],
    ["Sun, understanding and explanatory order", `The sun makes things visible and is linked to their generation in the analogy preceding the cave. The Good figures as a condition for intelligibility and knowledge, with a broader explanatory role in the dialogue. One cannot infer that because the sun is a physical body the Good is another physical body. Analogies select relations to carry over. The reader should state whether the claim is about epistemic accessibility, explanatory priority or an obligation that follows from knowledge.`],
    ["Return, obligation and political context", `Socrates says those educated by the city should return rather than spend all their time in contemplation. The justification appeals to the good of the whole city and to a debt of upbringing under its institutions. Whether these premises support an obligation to govern is a distinct normative question. A critic could accept the account of intellectual advancement while challenging compelled return. A response might point to the public investment that made the opportunity possible and limits on private exit under a just arrangement.`],
    ["Synthesis: use a modern analogy with care", `An information silo can resemble the cave in offering limited structured evidence. To use that analogy responsibly, identify what plays the role of the source, what makes a wider standpoint credible, and where the political settings diverge. Online disagreement by itself does not prove that one interlocutor has seen the Good. The chapter’s interpretive method is to trace the explanatory structure, preserve textual constraints and leave separate arguments open to criticism.`]
    ], [
    [4, "return", "Normative bridge in the allegory", "Improved understanding is one premise; the city’s claim adds another.",
      "Which premise supports the obligation to return rather than just the claim of superior understanding?", 1, [
        ["The philosopher needs time for their eyes to adjust.", "Adjustment explains a practical difficulty without establishing obligation."],
        ["People educated through just public institutions owe a contribution to the whole that made their education possible.", "This connects institutional benefits to a duty of service."],
        ["The sunlight is brighter than the fire.", "A narrative contrast alone supplies no political obligation."],
        ["The prisoners can identify some shadows.", "That descriptive fact leaves a duty to return open."]]],
    [5, "analogy", "Limits of an analogy", "An analogy carries over specified relationships, not each literal feature.",
      "Which conclusion would misuse the cave’s relation to a modern information silo?", 3, [
        ["A restricted source environment can impair knowledge of how evidence is produced.", "This is a plausible structural comparison."],
        ["Adjustment to a new source environment can take time.", "The comparison can illustrate a gradual change of understanding."],
        ["The comparison should be checked against the analogue's differences.", "A responsible analogy explicitly considers disanalogies."],
        ["A person who rejects one dominant feed thereby has philosophical authority over everyone else.", "Leaving one stream by itself supplies no warranted standpoint or authority."]]]
  ]);

  refresher("intro-09", ["Distinguish belief, truth and justification", "Test an epistemic account against two kinds of luck"],
    ["Edmund Gettier, “Is Justified True Belief Knowledge?” (1963), Case II.", "https://doi.org/10.1093/analys/23.6.121"],
    "Identify the premise Smith accepts and the independent source of the disjunction’s truth. Compare the resulting failure with the stopped-clock case and decide which type of evidence was apparently reliable in each.",
    [sep("The Analysis of Knowledge", "knowledge-analysis"), sep("Epistemology", "epistemology")], [
    ["Success and warrant are distinct", `A learner answers a factual question correctly by selecting at random. If they do not even believe their answer they lack belief. If they believe it on a whim they still lack a basis for treating it as fact. The intuitive pressure is that knowledge should include an appropriate connection between being right and the reason one was right. Separate belief, truth and warrant to make that connection discussable.`],
    ["A traditional account", `A traditional proposal says that a person knows that p when p is true, the person believes p, and they are justified in believing it. This supplies three putatively necessary conditions and says that jointly they suffice. An apparent violation can be tested in either direction. If knowledge is factive, no one knows something false. A critic can accept this necessity while disputing whether the full trio guarantees knowledge.`],
    ["Worked case: a stopped clock", `A reliable-looking clock stopped exactly twelve hours ago at seven. A subject has no evidence of malfunction and reads it at the coincidentally correct time. A standard interpretation grants reasonable grounds, truth and belief but questions knowledge. Nearby situations matter: a minute later the same clock and method would yield error. The illustration depends on how justification is understood, not on treating an unwarranted guess and a normal method in a bad environment as identical.`],
    ["Gettier’s disjunctive inference", `Smith reasonably believes Jones owns a Ford, and infers that Jones owns a Ford or Brown is in Barcelona. The ownership belief is false. As it happens Brown is in Barcelona. Deductively inferring the disjunction transmits justification if the assumptions of the case hold. The disjunction’s truth comes from the disjunct Smith did not use to accept it. This is a failure of sufficiency if the response that Smith lacks knowledge is defensible.`],
    ["Where necessity and sufficiency divide", `The disjunction case does not show that justification is unnecessary or that knowledge tolerates falsity. To show that justification is unnecessary, one would need a knowledge case without justification or a theory establishing a different requirement. A counterexample to sufficiency establishes that the proposed package admits an unwanted case. It does not choose which condition to replace or add.`],
    ["Repairs and their burdens", `A no-false-lemma rule excludes Smith’s inference but may not exclude a driver who happens to see the only real barn among many façades without inferring from a false lemma. A safety approach asks whether the same relevant way of believing could easily produce error. The account then needs a theory of which methods and nearby circumstances count. Knowledge-first approaches can treat knowledge as a primitive explanatory state rather than revising a reductive analysis. This changes what the theory promises to explain.`],
    ["Synthesis and transfer", `Compare a published answer with a system’s right answer produced by an unstable correlation. One can test whether the answer changes when the actual evidence changes and whether superficial alterations in irrelevant features break it. Such tests do not automatically settle whether artificial systems know anything. They expose which inference from correctness to reliable understanding needs further warrant.`]
    ], [
    [3, "disjunction", "Source of correctness", "Ask which disjunct makes the conclusion true.",
      "Smith’s disjunction is true because Brown is in Barcelona. What was Smith’s stated inferential basis?", 0, [
        ["The different, justified but false belief that Jones owns a Ford.", "This is what creates separation between reason and truth-maker."],
        ["An independent report of Brown’s location.", "That would defeat the stipulation that the result is lucky in the relevant way."],
        ["The proof that a disjunction can never be false.", "A disjunction can be false if both disjuncts are false."],
        ["No belief of any kind.", "The case grants the acceptance of the conclusion."]]],
    [6, "safety", "Modal test for luck", "A method that easily yields error can be accurate on this occasion.",
      "Which added fact most directly threatens the safety of the stated judgment?", 2, [
        ["The answer is factually true.", "Safety concerns easily made errors in alternatives."],
        ["The agent reports low anxiety.", "Emotional state does not settle modal reliability."],
        ["Small changes in the environment leave the agent making the same judgment where it is false.", "The method is fragile across relevant nearby cases."],
        ["The answer is recorded in a large file.", "Storage size provides no safety condition."]]]
  ]);

  refresher("intro-10", ["Reconstruct a closure-based skeptical argument", "Distinguish a Moorean reply, fallibilism and contextualism"],
    ["G. E. Moore, “Proof of an External World” (1939), closing demonstration; René Descartes, Meditations I–II."],
    "Compare Moore’s order of reasons with Descartes’ starting demand for certainty. Identify what the ordinary proposition is supposed to entail, and distinguish showing that an argument has valid form from satisfying a skeptic who disputes its first premise.",
    [sep("Skepticism", "skepticism"), sep("Epistemic Contextualism", "contextualism-epistemology")], [
    ["An ordinary belief and a skeptical alternative", `Suppose I see and feel a desk. A skeptical scenario says that the matching experiences arise in an elaborate deception while there is no desk before me. This is a philosophical test of the claim to know, and need not be a remotely likely empirical explanation. State the scenario so that it entails the falsity of the ordinary proposition. A dream about sitting at a desk could coincide with really sitting at one, so ‘I am merely dreaming that I am at a desk while not actually at one’ is the relevant stronger alternative.`],
    ["Fallible evidence can do work", `The mere logical possibility of error differs from positive evidence that a particular belief is wrong. Complete exclusion of every error possibility is an unusually strong condition. A fallibilist can hold that sufficiently strong evidence warrants knowledge even where it does not entail the proposition. This position owes an account of relevant alternatives and of why an error possibility ceases to be defeating. Simply treating skepticism as unlikely does not answer a version that challenges entitlement to make the probability assessment in the first place.`],
    ["Reconstruction through closure", `Let P be ‘I am at a desk’ and H the incompatible skeptical alternative. If I know P and competently recognize that P entails ¬H, a suitable closure principle says I can know ¬H by this inference. The skeptic adds that I do not know ¬H and concludes by modus tollens that I do not know P. Make explicit the competent deduction condition rather than saying knowledge of P implies knowledge of every logically related statement a person has never considered.`],
    ["Changing the order of commitment", `A Moorean response starts from knowing P and uses closure to support knowing ¬H. This has valid form given the same bridge. It does not provide an independent premise acceptable to the skeptic. A Moorean may hold that the ordinary belief is more secure than the skeptical premise once one compares the arguments. A closure critic preserves ordinary knowledge while challenging the transfer to ¬H. The two responses locate the disagreement at different premises.`],
    ["Contextualism and standards", `Epistemic contextualism concerns variation in the truth conditions of knowledge ascriptions with conversational context. In an ordinary setting the practical alternatives the speaker needs to rule out might be limited. A philosophical discussion can make more demanding alternatives relevant. The controversial claim is that the epistemic standards attached to the ascription change in the relevant way. A fallibilist need not accept contextualism: they can instead argue that the ordinary warrant remains knowledge even in a skeptical discussion.`],
    ["Cartesian and ordinary tasks", `Descartes seeks a starting point that survives directed doubt, whereas the defender of ordinary knowledge can challenge that standard as a general prerequisite. The same possibility of deception matters differently if the question is whether one has a defeasible entitlement now or whether an inference is absolutely error-proof. This is a disagreement about epistemic ambitions and the bridge from error possibilities to failure of knowledge.`],
    ["Synthesis: evaluate the selected pressure point", `An assessment of a skeptical argument should specify the ordinary proposition, the incompatible situation, the closure scheme, and the reason one allegedly cannot know the alternative is false. Then compare whether a reply denies an inference rule, changes an epistemic premise, or diagnoses a shift in standards. Clearing up that structure is progress even without settling whether Moore or the skeptic has the better starting point.`]
    ], [
    [2, "closure", "Closure and modus tollens", "Keep the antecedent and consequent in their original order.",
      "Given K(P) → K(¬H) and ¬K(¬H), which follows?", 3, [
        ["K(H).", "Failure to know ¬H is not knowledge of H."],
        ["H.", "A conclusion about knowledge of an alternative does not establish its truth."],
        ["¬P.", "Not knowing P would not entail that P is false."],
        ["¬K(P).", "This is modus tollens with K(P) as the antecedent."]]],
    [6, "context", "Contextualism versus fallibilism", "Contextualism concerns what changes across attributions.",
      "What does the contextualist response add to the bare claim that knowledge can be fallible?", 1, [
        ["All knowledge assertions are false.", "The response allows true knowledge attributions."],
        ["Which standards govern a knowledge ascription can depend on conversational context.", "This is a semantic thesis about attributions, in addition to fallibility."],
        ["Every premise of any possible skeptical argument is true.", "No such general concession is needed."],
        ["The world changes whenever a philosopher raises a question.", "The change concerns standards rather than external events."]]]
  ]);

  refresher("intro-11", ["Classify grounds of justification independently of concept acquisition", "Compare Descartes’s and Hume’s different evidential aims"],
    ["René Descartes, Meditations II, wax passage (AT VII 30–32); David Hume, Enquiry concerning Human Understanding §§2, 4–5.", "https://www.gutenberg.org/ebooks/9662"],
    "Read Hume’s comparison of relations of ideas and matters of fact, then his treatment of expectation from experience. The linked text is Hume. Use a numbered edition of Descartes for the wax case, then ask which parts of the dispute concern the origin of ideas and which concern justification.",
    [sep("Rationalism vs. Empiricism", "rationalism-empiricism"), sep("A Priori Justification and Knowledge", "apriori")], [
    ["Learning and warrant", `Learning what a triangle is may require seeing drawn examples. It does not follow that every justified conclusion in geometry depends on measuring diagrams. The origin of a concept, the source of someone's confidence, and what justifies a proposition are different issues. Historical rationalist and empiricist programs often address more than one of them, so a label alone cannot classify an author's view on every domain.`],
    ["What a priori means here", `A priori warrant is characteristically independent of substantive empirical evidence for the proposition, though having the relevant concepts can depend on experience. A posteriori warrant depends in the relevant way on experience. Both types can involve inference and testimony. A person can learn a mathematical result on authority without that becoming a proof, and a scientist can reason deductively from an empirical premise without turning the overall warrant into an a priori result.`],
    ["Two routes to an apparently similar claim", `A surveyor measures a particular field and reports that it encloses a certain area. An instructor derives a conditional from stipulated shapes and their mathematical relations. They can both use mathematics, but whether the field actually has the stated shape and dimensions is empirical. The proof establishes the conditional connection. Certainty or uncertainty attaches to a stated proposition and the route taken, rather than to the mere presence of a diagram.`],
    ["Rationalist pressure on phenomena", `Descartes’s wax changes in qualities as it is heated. Recognition through alteration involves judgment that the object is extended and capable of many changes, far more than can be pictured one at a time. The argument pressures the view that ordinary object knowledge is a mere aggregate of current sensible attributes. It does not directly settle whether the relevant concepts were learned through experience. An empiricist can grant that thought organizes evidence without granting an independent source of all object knowledge.`],
    ["Hume on expectation and induction", `Hume distinguishes relations of ideas from matters of fact. A future event contrary to a past pattern can be conceived without contradiction. To justify induction by saying it has worked in the past uses a move from past success to future reliability, the very kind of move challenged. Hume’s account of custom explains why expectation arises from repeated conjunction. An argument about whether that explanation also provides a normative answer requires a further account of justification.`],
    ["Contingency and necessity are additional dimensions", `Necessity is concerned with whether a proposition could have been false under a relevant modality. The a priori is concerned with warrant. Kripke’s discussion of identities such as water being H₂O offers a classical invitation to distinguish the dimensions: determining the identity requires investigation, while identity given rigid reference can be necessary. Whether and how the example succeeds depends on a theory of reference, and cannot be decided by checking how a person first learned each term.`],
    ["Synthesis: disaggregate the dispute", `When comparing early modern positions, ask whether they disagree about conceptual origin, sources of evidence, the reach of demonstration, or whether an object has mind-independent features. Then state which passage supports the particular attribution. This prevents the mistake of assigning every theorist to one side of a single empirical-versus-rational split.`]
    ], [
    [2, "ground", "Warrant versus acquisition", "Ask whether observation supports the conclusion or merely makes its terms learnable.",
      "What shows the difference between the origin of a concept and justification of a proposition?", 0, [
        ["Learning number words from examples while later warranting a general claim through proof.", "The experience aids acquisition, while the proof gives grounds for the proposition."],
        ["Observing rain to find whether it is raining.", "This is ordinary empirical justification, not the intended separation."],
        ["Remembering an answer with no idea why it is right.", "This does not demonstrate proof-based warrant."],
        ["Assigning a new name to a familiar chair.", "The case supplies no contrast in justification."]]],
    [6, "induction", "Hume and the normative question", "Past performance and a principle projecting it forward are separate premises.",
      "What is the circularity challenge to proving induction from past successes?", 2, [
        ["There are no past successes.", "The challenge can grant them."],
        ["The future has already been observed.", "The point is that future cases are unobserved."],
        ["The argument assumes that past success supports future reliability, which is the very kind of transition being defended.", "The premise imports the disputed inferential practice."],
        ["Every conclusion from experience is necessarily false.", "The challenge concerns rational grounding, not automatic falsity."]]]
  ]);

  refresher("intro-12", ["Separate ontology, explanation and fundamentality", "Compare alternative accounts of shared properties"],
    ["W. V. Quine, “On What There Is” (1948), the discussion of bound variables and ontological commitment.", "https://doi.org/10.2307/410550"],
    "Locate the move from what a sentence names to what the best regimented theory quantifies over. Then ask whether settling a commitment by this test also settles whether the object is fundamental.",
    [sep("Metaphysics", "metaphysics"), sep("Metaphysical Grounding", "grounding"), sep("Nominalism in Metaphysics", "nominalism-metaphysics")], [
    ["Existence and vocabulary", `A botanist and a poet both say there is red in a garden. A philosopher can ask whether this is just a claim about colored plants or also commits the speaker to a property that can recur in different objects. Ontology investigates what exists or what a theory needs to quantify over. Metaontology asks how such questions should be framed and how substantive their disputes are. Neither inquiry is resolved by counting all nouns in a sentence.`],
    ["What a theory is committed to", `Quine’s test focuses on what must be values of bound variables for an appropriately regimented theory to be true. ‘Some plants are red’ can be expressed by existentially quantifying over plants and predicating being red. It does not straightforwardly quantify over redness. A theory that says ‘there is a property shared by these plants’ may have a different commitment on a literal reading. Paraphrase can affect this diagnosis, but must preserve the explanatory or inferential work of the original sentence.`],
    ["Rivals about repeatable properties", `Realists about universals may explain similarity by saying distinct particulars instantiate one repeatable property. A trope theory can instead appeal to distinct instances of redness that resemble one another. A nominalist can attempt to retain ordinary classifications without reifying properties as abstract entities. The comparison requires more than checking how many entities receive names. Ask what each theory takes as primitive, whether it explains resemblance rather than relabeling it, and how it handles variation and resemblance in many respects.`],
    ["Existence and fundamentality", `A derivative entity can exist on a view that denies it is basic. A schedule exists and governs deadlines, though its existence and status depend on decisions, records and institutional practices. Metaphysical grounding theories seek to describe such patterns of dependence, often by distinguishing them from causal history and from evidence. Whether dependence takes the same form in social and physical cases remains a philosophical question.`],
    ["Identity and necessity", `Numerical identity is being one and the same thing. Qualitative similarity is sharing properties and does not imply identity. Two perfectly matching loan forms may be different physical tokens. A claim about an object's essential properties asks which properties it has in all relevant possibilities in which it exists, under one familiar modal characterization. This is different from asking whether an observer can identify it with certainty or whether an institution would keep using the same label.`],
    ["Theory comparison and economy", `Parsimony can support a theory when explanatory adequacy is comparable and the account avoids extra commitments. Fewer kinds and fewer individual objects are different notions of economy. A theory that posits one type of relation but must posit countless primitive facts might be less explanatory than a theory with a larger ontology and more illuminating principles. Explain the intended economy and what is gained rather than treating a count as decisive.`],
    ["Synthesis: separate three questions", `When faced with a new disputed category, ask whether using its vocabulary commits us to entities of that kind, what could warrant accepting those entities, and whether their status is explained by more basic facts. A debate about one of these may leave the others open. The chapter on grounding applies the distinction to constitution, explanation and metaphysical dependence.`]
    ], [
    [2, "similarity", "Theory discrimination", "An identical visible pattern does not decide how similarity is grounded.",
      "Two red surfaces match perfectly. What can that observation support without additional metaphysical premises?", 1, [
        ["They are numerically identical.", "Matching qualities do not identify distinct tokens."],
        ["They resemble each other in a relevant respect, while the metaphysics of that resemblance remains open.", "Universals, tropes and nominalist accounts can accommodate the comparison in different ways."],
        ["They necessarily share one universal.", "That assumes a theory of properties."],
        ["Redness cannot figure in any explanation.", "An observation of resemblance has no such implication."]]],
    [6, "priority", "Existence versus dependence", "A thing can be real and have a derivative status.",
      "A schedule exists wholly in virtue of institutional practices and records, on a stipulated view. What is compatible with that thesis?", 3, [
        ["It must exist independently of any practices.", "That is incompatible with the dependence assumption."],
        ["Its recognized deadlines are literally identical to every ink mark that records them.", "Identity with particular inscriptions does not follow."],
        ["Its existence was disproved by showing its dependence.", "Dependence does not establish nonexistence."],
        ["It exists as a derivative institutional entity.", "Existence and being metaphysically basic are distinct."]]]
  ]);

  function add(id, title, ...content) {
    const chapter = { id, title, checks: [] };
    originals.push(chapter);
    window.PHILOSOPHY_NEW_CHAPTERS.push(chapter);
    rewrite(id, ...content);
  }

  add("adv-logic-06", "Probability, Bayesian confirmation and dependent evidence",
    ["Derive posterior odds from prior odds and likelihoods", "Identify base-rate errors and dependency among evidence sources"],
    ["Thomas Bayes and Richard Price, “An Essay towards Solving a Problem in the Doctrine of Chances” (1763), sections on the inverse problem.", "https://doi.org/10.1098/rstl.1763.0053"],
    "Read the statement of the inverse problem. The modern notation here is not Bayes’s notation. Compare the probability of data conditional on a parameter with inference toward the parameter after observing data. State where a distribution over alternatives enters.",
    [sep("Bayesian Epistemology", "epistemology-bayesian"), sep("Probability Interpretations", "probability-interpret")], [
    ["Conditional probability and the direction of inference", `
Numbering degrees of confidence can expose assumptions that verbal assessments conceal. In a probability model, mutually exclusive possibilities receive nonnegative weights whose sum is one. For P(E) > 0, P(H | E) = P(H ∧ E) / P(E). The same joint event can be written P(E | H)P(H), assuming P(H) > 0. Substitution yields Bayes's theorem. If H and ¬H exhaust the space, partition the evidence rate into P(E | H)P(H) + P(E | ¬H)P(¬H). The denominator normalizes because instances of E can arise in either group.

Take a library catalog audit. Prior to seeing a flag, one record in 100 is incorrect. The rule flags 90% of incorrect records and 9% of correct ones. Under these rates, 0.009 of all records are both incorrect and flagged, and 0.0891 are both correct and flagged. So a flagged record has about a 9.17% probability of being incorrect, given the model. The flag is strong evidence relative to the prior, yet the flagged set is mostly correct. In a repeated audit population of 10,000, expect 90 flagged errors and 891 flagged correct records. Counts clarify why sensitivity, P(flag | error), differs from the inverse probability.`,
    [["base", "Base rate and inverse probability", "Identify the denominator as all flagged records.",
      "What explains why most flagged records are correct despite high sensitivity?", 1, [
        ["Conditional probability is symmetric.", "The calculation shows exactly why the two conditionals differ."],
        ["There are many more correct records on which the smaller false-positive rate can act.", "The correct group’s size matters to the number of flags it contributes."],
        ["Any flag reduces the probability of error.", "The posterior rises compared with the prior."],
        ["The event of flagging has probability zero.", "The flag occurs in both groups."]]]]],
    ["Odds, confirmation and expected evidence", `
Prior odds H:¬H are P(H)/P(¬H). Posterior odds multiply them by the likelihood ratio P(E | H)/P(E | ¬H) when the denominators are positive. The ratio here is 10, so prior odds 1:99 become 10:99 and probability 10/109. Evidence confirms H relative to the initial model when it raises P(H), even if H remains less likely than ¬H. The distinction prevents two opposite mistakes: dismissing evidence because it does not make a hypothesis probable, and accepting a hypothesis simply because it is confirmed.

A background prediction should be made explicit before the evidence is counted. An explanation constructed after the event can have high fit by adapting many assumptions to the result. Compare the predictive probability of the evidence under the whole model with the maximum fit selected after seeing it. In explanations of observed patterns, comparable models and relevant alternatives matter at least as much as rhetorical confidence. Bayes's identity alone does not choose the hypotheses, their priors or the empirical process used to estimate likelihoods.`,
    [["odds", "Evidence with contrary prior odds", "Multiply odds before converting to probability.",
      "Prior odds for H are 1:4 and the likelihood ratio is 3. What are the posterior odds?", 2, [
        ["3:1.", "This discards the prior odds."],
        ["1:12.", "The likelihood favors H, so it increases H’s odds."],
        ["3:4.", "Multiply the prior odds by three."],
        ["3:7.", "Three out of seven is the corresponding probability, not the odds."]]]]],
    ["Dependency and conditional independence", `
To update on E₁ and then E₂, use the second likelihood ratio conditional on E₁. A simple multiplication of the two marginal likelihood ratios requires conditional independence of the evidence events under both hypotheses. Three reports copied from one original are a limiting case of dependency. Once you know what the first report says and that the others copy it perfectly, its two copies provide no new discrimination: the second conditional likelihood ratio is one as long as the observation is supported by both hypotheses.

Independent causal channels can still yield dependent evidence when a common condition affects both. Two inspectors seeing the same fog may separately report a similar shadow, with agreement linked to weather. Reassessing the likelihoods after learning this relation is not invalidating the theorem. It repairs the model supplying the numerical inputs. Conversely, genuinely separate measurements with unrelated error processes can substantially increase evidential support.`,
    [["dependency", "Sequential updating under copying", "Condition on having already seen the first report.",
      "A second journal note is a deterministic copy of the first under both hypotheses. After learning the first, what likelihood ratio does its expected copy supply?", 0, [
        ["One.", "The copy is guaranteed once the first is known on both hypotheses."],
        ["Exactly the likelihood ratio of the first report.", "That would count the same information twice."],
        ["Zero.", "The copy was expected under both hypotheses."],
        ["Infinity.", "The observation does not eliminate the competitor."]]]]],
    ["Limits of probabilistic epistemology", `
Conditionalization sets new credence equal to earlier P(H | E) when an agent learns E with certainty and the relevant model and its treatment of background information remain fixed. If evidence is uncertain, variants such as Jeffrey updating can change credences across an evidential partition rather than treating one observation as certain. Logical coherence is only one norm. Disagreement over priors, empirical adequacy of models, and whether certain hypotheses are omitted will still matter.

Take assessment accuracy. Getting a question right can favor having understood the concept, but recognition of a memorized distractor, cues in the wording and prior familiarity also affect the chance of a correct guess. Unfamiliar transfer cases and delayed retrieval help change that evidential comparison. A score alone is a data point, not a direct reading of knowledge. This chapter’s numerical tools make the bridge from evidence to a hypothesis explicit enough to test.`,
    [["transfer", "Separate model assumptions from mathematical validity", "The theorem is exact given inputs. The empirical quality of the inputs remains open.",
      "Two reviewers use Bayes correctly but disagree about how often E occurs under the alternative. What would help resolve their disagreement?", 3, [
        ["A different formula for logical negation.", "The difference concerns an input probability."],
        ["Applying the same evidence twice.", "Repetition does not test either likelihood assumption."],
        ["Replacing the model with certainty as a convention.", "This obscures the contested input."],
        ["Independent evidence about how the observation is generated under that alternative.", "It bears on the precise likelihood they dispute."]]]]]
  ]);

  add("adv-language-02", "Reference, descriptions and semantic externalism",
    ["Analyze wide and narrow scope readings of a definite description", "Distinguish sense, reference and rigid designation"],
    ["Bertrand Russell, “On Denoting” (1905), the treatment of the present king of France, and Saul Kripke, Naming and Necessity, lectures I–II.",
      "https://doi.org/10.1093/mind/XIV.4.479"],
    "In Russell, locate the existence and uniqueness components of a definite description and the scope contrast with negation. Then use Kripke’s lectures to ask a distinct question about reference across counterfactual possibilities. The link is to Russell’s article.",
    [sep("Reference", "reference"), sep("Descriptions", "descriptions"), sep("Rigid Designators", "rigid-designators")], [
    ["Sense and reference solve different problems", `
Two names can refer to the same object and still convey different cognitive significance. Someone who accepts ‘the morning star is the morning star’ can discover that the morning star is the evening star. The expressions track Venus but can guide identification differently. Frege's contrast between sense and reference explains why sameness of reference need not make identity statements equally informative. This motivates a semantic investigation, though a theorist might instead give pragmatic or cognitive explanations of the different routes to belief.

Substitution in an extensional claim can preserve truth despite a difference in cognitive presentation. In a belief report it can appear to change the information communicated: someone might believe a proposition expressed using one name without recognizing it under the other. To diagnose the case, state whether the proposed semantics preserves a truth value, a way of thinking, or a speaker’s intended report. These are not interchangeable tests.`, []],
    ["Russell: existence, uniqueness and predication", `
‘The F is G’ receives a quantificational analysis: ∃x(Fx ∧ ∀y(Fy → y=x) ∧ Gx). It says that there is at least one F, at most one F and that individual is G. If a seminar has no chair, the statement ‘The chair has resigned’ is false under this analysis. This does not require an entity corresponding to ‘the chair’ in the failed case. A presuppositional rival can instead hold that proper evaluation or ordinary use assumes that exactly one chair exists and that neither the affirmation nor its ordinary internal denial is straightforwardly successful without that assumption.

Scope yields a crucial contrast. An external denial, ¬∃x(Fx ∧ ∀y(Fy → y=x) ∧ Gx), is true if there is no F. An internal denial that the unique F lacks G still requires existence and uniqueness. Ordinary wording can invite either reading. The Russellian needs to explain how speakers settle the intended scope; the rival needs to explain uses in which denial naturally rejects the assumption as well as the predication.`,
    [["scope", "Negation scope and failed descriptions", "Only one formula places the existence claim inside the denial.",
      "No F exists. Which claim is true on Russell’s analysis?", 1, [
        ["The unique F fails to be G, with the description outside the negation.", "That reading still requires one F."],
        ["It is false that there exists exactly one F that is G, taking ‘the F is G’ to require exactly one F.", "External negation is satisfied when the existential assertion fails."],
        ["Exactly one F is G.", "The premise excludes a witness."],
        ["All of the statements must be truth-value gaps.", "The question stipulates Russell’s bivalent quantificational analysis."]]]]],
    ["Rigidity and the error test", `
A rigid designator picks out the same object across possible worlds in which that object exists, under a standard characterization. ‘The winner of the election’ can pick out different people across worlds. A name used for the actual winner can rigidly designate that person even in a world where somebody else wins. A contingent description may help fix a name’s reference without giving its meaning or equating it with that description across possibilities.

An associated-description theory faces an error case. Imagine the community's principal stories about a historical mathematician turn out to be false, yet its current uses are linked by an appropriate history to one actual person. The causal-historical proposal can explain why reference can persist across substantial misinformation. It still owes a theory of appropriate links, multiple chains and reference shifts. For example, deliberate renaming or a community’s gradual shift in usage can undermine the assumption that a chain transmits one reference unchanged.`,
    [["rigid", "Reference fixing versus modal role", "Ask whom the name denotes in the world where someone else holds the role.",
      "A name was introduced using ‘the first presenter,’ after which it rigidly names Ali. In a world where Bao presents first and Ali exists, what follows?", 0, [
        ["The name can still denote Ali while the description denotes Bao.", "A contingent reference-fixing description need not be a synonymous rigid designator."],
        ["Both expressions denote Bao in every possible world.", "This replaces the stipulated rigidity with descriptional equivalence."],
        ["Ali must present first in every world.", "Successful reference fixing does not make the original fact necessary."],
        ["No identity statement about either person can be informative.", "Cognitive significance is a different issue."]]]]],
    ["Beyond naming: linguistic division of labor", `
Semantic externalism investigates how linguistic and physical environments help determine content. A speaker can correctly defer to experts when applying a natural-kind term with incomplete classificatory knowledge. This supports a division of linguistic labor. A Twin Earth style case varies the substance encountered by qualitatively similar speakers in otherwise similar environments. If the content differs, internal states alone are insufficient to determine reference. The argument needs a premise about which external history or kind controls the designation, and philosophers disagree about how far the result generalizes.

Reference, composition, presupposition and pragmatics can all help explain one conversation. A user saying ‘the author corrected the draft’ may presuppose one salient author, use conversational context to pick a restricted domain and imply the correction was adequate. The truth-conditional contribution of the description is not the same as everything communicated. Compare the implicature chapter to see how a pragmatic theory can explain an inference without building it into lexical meaning.`,
    [["environment", "Externalism and access", "Compare conditions determining content with what an individual can identify alone.",
      "An ordinary speaker uses a mineral term competently while deferring to specialists about borderline samples. Which conclusion is most directly supported?", 2, [
        ["Every competent use requires exhaustive internal classification knowledge.", "This is exactly what the example puts under pressure."],
        ["The term can never refer to any sample.", "Dependence on others is compatible with successful reference."],
        ["Reference can be sustained through a community’s practices even when one speaker lacks a complete identifying description.", "The division of labor separates use from autonomous expertise."],
        ["Everyone using the term must know all semantic facts.", "Nothing in the example supports this stronger condition."]]]]]
  ]);

  add("adv-law-02", "Precedent, analogy and competing accounts of interpretation",
    ["Reconstruct a proposed ratio and test its scope", "Distinguish fit, justification and prediction in legal reasoning"],
    ["Frederick Schauer, “Precedent” (1987), Harvard Law Review 100, 571–605, on constraint and the choice of description."],
    "Identify what gives a precedent force beyond whatever persuaded its first decision maker. Then compare competing descriptions of the earlier case for their implications in the later one.",
    [sep("Precedent and Analogy in Legal Reasoning", "legal-reas-prec"), sep("Legal Interpretivism", "law-interpretivist")], [
    ["From an outcome to a reason", `
A court rules that an office acted improperly when it changed announced scholarship criteria after accepting applications. Later applicants challenge a deadline change made before applications opened. Quoting the earlier outcome is insufficient. A later reasoner must identify a legal basis that supported the result and decide how differences affect its relevance. The question is philosophical and uses a fictional example rather than jurisdiction-specific legal guidance.

Ratio decidendi is roughly the legally operative ground or principle of an earlier decision. Dicta are statements not carrying that binding role, though they may persuade. Courts and theorists differ over how to extract the ratio and which distinctions count as material. ‘The previous applicants won’ states an outcome. ‘Changing rules after reasonable reliance is unfair’ locates a possible ratio narrower than ‘any revision to announced rules is invalid’. Read the reasons, procedural context and authority hierarchy before asserting which version governs.`, []],
    ["Constrained analogy", `
Analogical reasoning says that a later case should receive similar treatment because the legally relevant reasons for the earlier treatment recur. Both scholarship cases involve a public announcement. They differ in whether applicants had already acted in reliance on it. If the earlier rationale concerned reliance, the new case may be distinguishable. If it concerned clarity and fair preparation even before filing, the distinction may matter less. Every pair of cases can be described to share many features. Analogy earns its force through a defended account of why particular similarities control.

A later decision maker may also consider whether a narrower rule merely fits the result or gives a coherent explanation across lines of decisions. Exception-by-exception redescription can preserve unconstrained discretion while claiming respect for precedent. Conversely extending an earlier rule to every fact resembling the older case can ignore important reasons. A careful argument shows how a characterization handles hard contrasts outside the pair initially selected.`,
    [["ratio", "Relevant features and distinguishing", "A difference matters when it bears on the prior rationale.",
      "If the earlier decision was expressly based on irreversible reliance after filing, which difference most directly supports distinguishing?", 1, [
        ["The applicant’s surname differs.", "The fact is not tied to irreversible reliance."],
        ["No applicant could act in reliance before the later change, on the given facts.", "This removes the feature the prior reason made central."],
        ["Both decisions relate to education.", "That is a similarity too general to answer the stated rationale."],
        ["The printer used different ink.", "The reason provides no link to this feature."]]]]],
    ["Positivism, interpretivism and legal realism", `
Theorists can agree that prior decisions matter and disagree about the grounds and extent of constraint. Positivist accounts stress the social bases of legal validity and institutional source criteria. This leaves room to distinguish whether a legal system incorporates moral criteria under conditions it sets or leaves discretion where its sources run out. Interpretivist approaches associated with Dworkin ask which interpretation fits legal practice and justifies it through the best political morality. Fit constrains eligible accounts; justification can distinguish among accounts that fit sufficiently well. The method does not license ignoring settled practice in favor of private moral taste.

Legal realist critiques ask how doctrine and judicial behavior actually interact. A description that norms sometimes fail to determine outcome is different from a prediction that judges will decide a particular way, and both differ from the normative claim that hierarchy should have little force. In constitutional reasoning, text, original public meaning, precedent and structural principle can play different roles under rival methods. A compelling objection states which account is under scrutiny and whether the objection challenges its evidence, its normative commitment or its description of practice.`,
    [["fit", "Fit and justification", "Two accounts can both fit sufficiently well while differing in political rationale.",
      "Which claim is characteristic of the interpretivist comparison described here?", 2, [
        ["Any morally attractive policy is already the law.", "The theory still asks for fit with institutional practice."],
        ["Only predicting the next outcome gives an account legal force.", "Prediction is different from the account’s justificatory role."],
        ["Among interpretations that fit the practice sufficiently well, compare which principles best justify it.", "This explicitly gives both dimensions a role."],
        ["A court’s institutional position is irrelevant to every case.", "The standing practice is central to the comparison."]]]]],
    ["Worked audit: strongest rival grounds", `
Describe a precedent narrowly as forbidding retroactive revisions that disrupt justified reliance, and broadly as protecting all applicants against changed public conditions. The broader account protects preparation before filing but could prohibit minor publicly advertised adjustments. The narrower account permits flexible administration but may leave costly preparatory reliance unprotected. A principled middle position needs a threshold: perhaps the rule protects reasonable substantial reliance regardless of whether filing occurred. It then owes an account of evidence and notice. Construct a third case where the outcomes diverge to expose the criterion being used.

Jurisprudence requires separating what precedents support, what a judge will likely do, and what a legal system is justified in requiring. The three projects can interact. They should not be made interchangeable when evidence changes from a record of judgments to a normative principle or an empirical forecast.`,
    [["third", "Design of comparative legal cases", "A useful countercase makes rival principles yield different outcomes.",
      "Which follow-up best separates a filing rule from a reasonable-substantial-reliance rule?", 3, [
        ["An applicant filed and relied substantially before an undisclosed retroactive change.", "Both rules likely protect them."],
        ["An unrelated action by a different authority.", "The comparison may change too much."],
        ["A case with neither filing nor any reliance.", "Both rules may permit the change."],
        ["Before filing, applicants reasonably spent substantial resources in response to the announced criteria.", "The reliance standard can protect this case while a strict filing rule does not."]]]]]
  ]);

  add("adv-normative-02", "Consequences, duties and virtue in practical judgment",
    ["Separate action criteria from decision procedures", "Compare structured criticisms across three families of moral theory"],
    ["Aristotle, Nicomachean Ethics I.7 and II.1–6; Immanuel Kant, Groundwork of the Metaphysics of Morals, Ak. 4:421–429; John Stuart Mill, Utilitarianism, ch. 2.",
      "https://www.gutenberg.org/ebooks/11224"],
    "Use the linked edition for Aristotle. In the other works compare Kant's tests for maxims with Mill's proposed standard of rightness. Identify which passages offer a standard of evaluation and which concern how an agent actually deliberates.",
    [sep("Consequentialism", "consequentialism"), sep("Kant’s Moral Philosophy", "kant-moral"), sep("Virtue Ethics", "ethics-virtue")], [
    ["Why the criteria differ", `
A teacher can keep a confidence or disclose information to prevent a serious avoidable harm. Different moral theories identify different features as fundamental. Consequentialists rank available outcomes by an account of value, and relate right choice to that ranking. A theory can treat freedom, rights protection, equality or multiple goods as relevant consequences. Utilitarianism is a more specific family emphasizing utility or well-being. A deontological account can give duties, claims or permissions a kind of normative force that is not exhausted by aggregate outcomes. Virtue ethics gives explanatory priority to character, practical wisdom and living well.

These distinctions do not classify who cares about consequences. Every plausible approach can attend to consequences, while disagreeing over how they matter. A Kantian can object to using someone merely as a means and still consider the benefit of available alternatives. A virtue ethicist can find that compassion is sensitive to urgency rather than measuring virtue by a fixed ritual. A consequentialist can argue that stable promises generally improve outcomes and that counterintuitive exceptions are rare or difficult to identify. A useful comparison tests what happens when the different grounding features come apart.`, []],
    ["Criteria, rules and decision procedures", `
Act consequentialism evaluates particular actions by outcomes. Rule consequentialism can ask which publicly accepted code would have the best consequences and then assess an act by the code. A rule of thumb used by an act consequentialist because people have limited information is still a decision procedure rather than necessarily the underlying standard. This matters for objections involving a single beneficial promise breach: a defender of a code can ask why general permission to break such promises has good consequences, while a defender of the act standard must give a different answer.

Consider objections about demandingness. A maximizing theory can appear to leave little moral space for personal projects. A satisficing alternative can permit actions sufficiently good without requiring an optimum. An indirect decision procedure can recommend personal projects to protect well-being or reliability while leaving the standard maximizing. These are distinct replies. The first changes the criterion and owes an account of what counts as enough. The second preserves the criterion and must explain how following the decision procedure helps produce better outcomes under real information limits.`,
    [["criterion", "Decision procedure and criterion", "Ask whether the advice changes what makes an act right.",
      "A maximizing act consequentialist recommends normally following promise rules because case-by-case prediction is error-prone. What is being changed?", 1, [
        ["The ultimate criterion is necessarily replaced by rule compliance.", "The recommendation can leave the criterion intact."],
        ["The guidance used in deliberation, without necessarily changing the standard evaluating the act.", "An epistemically good strategy need not be the evaluative criterion."],
        ["The definition of a promise becomes an empirical outcome.", "Nothing in the decision strategy redefines promising."],
        ["Everyone must calculate the consequences of every available act in practice.", "The advice explicitly responds to limits on calculation."]]]]],
    ["Universalizing maxims and cultivating judgment", `
Kant asks whether a maxim, roughly a principle of action containing circumstances, action and end, can be willed as universal law. A maxim of making false promises to gain assistance can undermine the practice on which its success relies if universalized. Another formulation treats humanity in oneself and others as an end and never merely as a means. Misleading someone can block their capacity to assess the plan in which they are enlisted. To apply either test, state the maxim at a defensible level of generality. An ad hoc description tailored to one person or one hour can make the analysis empty.

In Aristotle’s account, virtues of character develop through habituation and are exercised under practical wisdom. The doctrine of the mean does not make virtue the numerical midpoint of every option. Courage responds appropriately to danger and purpose between cowardice and rashness, with the proper response relative to the situation and agent. An objection asks how a novice can tell genuine practical wisdom from conventional approval if the account points to exemplary people. A reply can draw on reasons for conceiving well-being, comparative cases and patterns of stable response. Exemplars can guide without making justification reducible to imitation.`,
    [["maxim", "Maxim formulation", "A universalization test needs the action and its reason.",
      "What is wrong with specifying a false-promise maxim as ‘I alone may make this exact promise at 9:05’ solely to pass the test?", 2, [
        ["A maxim can never contain circumstances.", "Circumstances can sometimes be morally relevant."],
        ["Universality requires that every action be generous.", "No such premise is given."],
        ["The indexical restrictions disguise rather than state the agent’s reason for exempting themself.", "They prevent meaningful evaluation of the underlying policy."],
        ["The resulting overdetailed case proves all maxim tests are useless.", "It identifies a misuse rather than resolving every formulation."]]]]],
    ["A controlled comparison", `
In the confidence case, change the facts. The recipient agreed beforehand to disclosure under a specified emergency, the information can be shared narrowly, and the benefits are serious. A consequentialist can now include effects on trust and the likelihood of harm; a deontologist can ask whether a permission was built into the promise; a virtue ethicist can compare tact, compassion and integrity. Agreement across approaches under these conditions may be robust without showing the theories equivalent. To distinguish them, construct a case without permission, with stable good expected outcomes and a separate complaint by the person whose information is used.

A pluralist may recognize several irreducible reasons whose conflicts need to be ordered or judged. A particularist questions whether a feature’s valence is invariant across contexts. A fact that someone is in pain normally gives a reason to help, but details can alter what counts as helping or how apparent urgent pain relates to other reasons. Cross-case comparisons should explain the change rather than assuming a new verdict means no principle is ever informative.`,
    [["plural", "Convergence across theories", "Agreement in this case is compatible with different grounds.",
      "What does a shared verdict under emergency consent establish by itself?", 0, [
        ["The verdict can be supported by distinct theories in the stipulated conditions.", "Overlap tests the case but does not identify a single standard."],
        ["All approaches agree on every disclosure.", "Cases without consent or with different consequences may divide the theories."],
        ["The decision procedure and criterion are always identical.", "That is a separate distinction."],
        ["The case eliminates the need to examine a person's complaint.", "The theories can assign the complaint different roles."]]]]]
  ]);

  add("adv-metaphysics-02", "Persistence, time and causal dependence",
    ["Differentiate persistence, temporal existence and causal dependence", "Identify problems for a simple counterfactual test"],
    ["David Lewis, “Causation” (1973), Journal of Philosophy 70, 556–567, on counterfactual dependence and chains."],
    "Track the difference between a direct absence test and a causal chain, then compare a case where the backup makes the absence test insensitive. The persistence material is an extension of the lesson, rather than an attribution to that article.",
    [sep("Time", "time"), sep("Temporal Parts", "temporal-parts"), sep("Counterfactual Theories of Causation", "causation-counterfactual")], [
    ["Change and the temporary-intrinsics problem", `
A metal rod is warm at noon and cool at one. Endurantists usually take an ordinary persisting object to be wholly present at different times. Perdurantists describe extended continuants with temporal parts. A warm noon part and a cool one-o’clock part do not exemplify incompatible properties at the same part. An endurantist can instead analyze predication as having a property at a time, or pursue a different account of temporally qualified exemplification. The problem of temporary intrinsics asks how one object can have incompatible intrinsic features at different times without one solution simply denying that change occurs.

The rivalry is about metaphysical structure, not the formal possibility of writing the two reports. ‘The rod is warm at noon’ and ‘the rod is cool at one’ are compatible because time qualifications differ. What remains is which features of reality ground the compatible claims. An endurantist can press that ordinary objects themselves, rather than only parts, change. A perdurantist can answer that the whole changes in virtue of having unlike parts, as a road varies in width across locations without loss of one extended whole. The road analogy needs a defense of the relevant similarity between spatial and temporal extension.`, []],
    ["Existence, temporal passage and the moving present", `
Presentism holds that only present things exist in the relevant unrestricted sense. Eternalism grants existence to past and future things as well. Neither thesis by itself tells us that clocks work or which events caused which outcomes. One challenge for presentism concerns truthmakers for true past-tense claims if dinosaurs and their events no longer exist. A presentist can appeal to primitive tensed facts, present records or a different theory of truthmaking. Present records alone raise a problem for unrecorded past events.

Theories of persistence and time should not be conflated. A theorist might accept existence at different times and still maintain that the same complete object exists at each time. A moving-spotlight view can combine an ontologically populated past and future with an objectively privileged present. The contrast with a tenseless order shows why claims about which times exist and claims about temporal passage need separate support. A physical model’s representation of time is relevant without automatically answering how far those metaphysical distinctions are warranted.`,
    [["time", "Persistence and temporal ontology", "The two debates ask what exists and how persisting objects are constituted.",
      "Which pair is not ruled out merely by the definitions used here?", 3, [
        ["Presentism and the claim that past objects exist in exactly the same unrestricted sense as present objects.", "These are incompatible stipulations."],
        ["The same rod is both warm and not warm simultaneously in the same respect, solely because it later cools.", "Different times do not yield that contradiction."],
        ["Eternalism and denial that any temporal order exists at all, by definition.", "Existence across different times does not itself entail this denial."],
        ["Eternalism and endurantism about ordinary objects.", "Granting existence across times does not settle whether objects have temporal parts."]]]]],
    ["Difference making and preemption", `
A simple counterfactual analysis says C causes E when E would not have occurred if C had not occurred, subject to a specification of the relevant alternative. A branch falling and severing a powerless wire might leave a later outage unchanged even if their sequence is regular. Holding background conditions fixed allows the counterfactual to discriminate. However, backups complicate the test. A red switch triggers a shutdown immediately. If it had not fired, a standby switch would have produced the same shutdown moments later. The red switch can intuitively be an actual cause even though the broadly described shutdown would still occur.

Refining the effect to its exact time can distinguish this case. Other versions can align timing or use redundant sufficient causes, so mere refinement is not a general solution. Causal models can distinguish actual production from the counterfactual availability of an alternative mechanism. They still need a defensible specification of interventions and variables. Modelling a trigger by changing it without changing its usual causes can be useful for identifying direction of dependence, but the specification might erase part of the process the investigator means to explain.`,
    [["preemption", "Backup and causal contribution", "The backup affects what would occur if the actual trigger were removed.",
      "Why is the statement ‘the shutdown would occur without the red switch’ insufficient to deny that switch’s causal role?", 1, [
        ["Effects never have causes in mechanical systems.", "The case presupposes a real mechanism."],
        ["A backup could produce the outcome in the counterfactual case while the red switch actually produces it.", "Counterfactual redundancy can mask actual production."],
        ["The red switch cannot be removed from any model.", "The counterfactual is the test the example grants."],
        ["The shutdown is actually earlier than every possible trigger.", "Nothing in the description entails this."]]]]],
    ["Relation to explanation and responsibility", `
A finding about what happened first is not by itself an answer about causal priority. A finding about what caused an event is not yet an assignment of moral responsibility. Two agents may influence an outcome, one deliberately and one unwittingly. The relevant causal structure helps restrict plausible accounts of responsibility, but expectations, duties and available alternatives must also be defended. Likewise a later person can owe repair for a past action without the ease of explaining how temporal stages relate deciding every question of personal identity.

For transfer, distinguish the explanandum: the fact that any outage occurred, the event at that time and through that pathway, or an institution’s responsibility for failing to maintain backup. Each makes different conditions relevant. Comparisons between grounding, causation and temporal persistence are strongest when they state which target changes across the cases.`,
    [["explanandum", "Causation versus responsibility", "Identify what the causal result supplies and what is still required.",
      "Which premise is additionally needed to infer negligence from causal influence on an outage?", 2, [
        ["The signal path can be described.", "Description alone does not define a duty."],
        ["Someone else also influenced the outage.", "Sharing causation does not establish any agent’s obligation."],
        ["A relevant standard of care applied and the responsible party fell below it under the stated conditions.", "This supplies the normative bridge from causal history to negligence."],
        ["Every causal contribution is voluntary.", "That is false in general and not required."]]]]]
  ]);

  add("adv-ai-02", "AI governance, measurement and accountable delegation",
    ["Distinguish accurate prediction from legitimate delegation", "Compare fairness criteria and locate responsibilities across a system"],
    ["NIST, Artificial Intelligence Risk Management Framework 1.0 (2023), §§1.1–1.2 and the Govern, Map, Measure and Manage functions.",
      "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10"],
    "Distinguish measuring performance from deciding acceptable use. Find where responsibility, documentation and feedback enter across the lifecycle. Read the framework as a governance model rather than a philosophical proof or binding legal requirement.",
    [sep("Ethics of Artificial Intelligence and Robotics", "ethics-ai"), sep("Epistemological Problems of Testimony", "testimony-episprob")], [
    ["Delegation changes claims and responsibilities", `
A college uses a model to rank applications for a support program. The model can estimate an outcome, while the college still owes an account of why the outcome is a just proxy for need. Predicting who will use the program is different from determining who ought to receive it. A low predicted chance of success might reflect barriers the program is designed to remove, in which case ranking by predicted ease of success can frustrate the stated aim. Analyze the target, the evidence linking it to the objective and who bears mistakes.

A model can provide an input without having decisional authority. An accountable institution specifies who owns the policy, who can evaluate and revise it, and how an affected person can challenge the grounds of an adverse decision. Simply naming one human reviewer is not enough. A reviewer needs time, usable reasons, access to records and meaningful discretion. If supervisors penalize deviations from the recommendation, nominal human oversight can preserve the system's practical authority.`, []],
    ["A worked contrast among fairness measures", `
Suppose a hypothetical score of 0.8 is calibrated within each group: about 80% of recipients in each group with that score achieve a stated outcome under the observed institutional conditions. Equal false-positive rates compare a different quantity, the proportion among those who would not achieve the outcome that are given a positive classification. Calibration does not entail equal false-positive rates at a threshold. Groups may have different distributions of scores and outcome rates. Even perfect measurement of several metrics could leave open whether the underlying outcome is a legitimate basis of allocation.

For clarity, separate the sense of ‘positive’ in the data from whether receiving the intervention is good. A positive label might bring support, suspicion or no further action. The same classification rate can impose different burdens in these settings. When decisions themselves affect later outcomes, the target may encode a feedback loop. A model that predicts retention might be judged by outcomes that change because earlier decisions withheld assistance. Compare counterfactual outcomes under alternative decision policies instead of treating the collected labels as timeless ground truth.`,
    [["calibration", "Fairness metrics and target validity", "A score can predict the recorded event while the event is a poor proxy for the decision’s aim.",
      "A score is calibrated within every measured group. What question remains open?", 3, [
        ["Whether the expected frequency matches the stated score within the sampled groups, under the stipulation.", "This is what calibration grants."],
        ["Whether every applicant necessarily has the same score.", "Calibration neither assumes nor requires that."],
        ["Whether the system can output a number.", "It has done so in the scenario."],
        ["Whether the measured outcome is appropriate for deciding eligibility and whether errors impose unequal burdens.", "Calibration addresses a narrower statistical relation."]]]]],
    ["Explanation, appeal and monitoring", `
Transparency can mean disclosure of inputs and processes, interpretability of outputs, or intelligibility of institutional reasons. Revealing an exhaustive list of feature weights can be useless if the affected person cannot tell what record was wrong or which policy authorized its use. An appeal can be meaningful without revealing sensitive records of other people. Provide the relevant grounds for the decision, a correction process and a reviewer able to act. Explanation is a route to contestability when the evidence and institutional standard are both in view.

Performance monitoring should compare the approved use case with actual deployment, detect drift, examine errors and document the response. A reviewer could restrict use if the data no longer resemble the validation sample or if adjustments produce serious new harms. Governance also concerns incentives around documentation. Suppliers can disclose known limits, deployers can evaluate suitability in context, and institutional leaders can allocate time and authority for challenge. The distribution should be explicit enough to avoid diffusion of responsibility.`,
    [["appeal", "Contestability as institutional capability", "Find a channel that can receive evidence and change an outcome.",
      "Which policy gives effective rather than nominal oversight?", 1, [
        ["A person signs every decision immediately without seeing its grounds.", "The signature supplies no practical review."],
        ["A reviewer can access relevant records, hear corrections, override outputs and document the basis for revisions.", "The mechanism links reasons and corrective authority."],
        ["Publish model weights with no process for contesting records or decisions.", "Disclosure alone does not make an appeal available."],
        ["Allow complaints only if they prove the entire model inaccurate.", "This excludes correctable individual and policy-specific errors."]]]]],
    ["A transferable ethical audit", `
Identify who sets the target and retains duty of care, how factual estimates are checked, how the decision rule is justified for the people it affects, and which evidence can trigger correction. Then consider rival approaches: replace the proxy, limit the system to identifying cases for positive support, or withdraw use where harms outweigh any satisfactory gain. These alternatives vary the power delegated rather than treating automation as all-or-nothing.

Some evaluations appeal to expected benefit and harm, others to rights of participation, informed authorization or justifiability to individuals. In a hard case, identify the actual premise the views dispute. They can agree that prediction quality matters while differing on what cannot be traded away. Technical evaluation and ethical justification are complementary aspects of responsible design.`,
    [["primary", "Evaluating delegation", "Consider evidence about both the objective and the consequences of routing decisions through the system.",
      "What before-and-after result would challenge using predicted participation as a need-based allocation rule?", 2, [
        ["The program’s written title was shortened.", "This does not test either the proxy or the intervention."],
        ["The prediction contains a decimal fraction.", "Format says nothing about the objective."],
        ["People with the greatest avoidable barriers are scored low, and offering support substantially improves their access.", "The proxy can rank against the aims the intervention serves."],
        ["The model and staff both make predictions.", "That alone gives no comparative result about who should receive help."]]]]]
  ]);

  add("adv-medieval-01", "Medieval arguments about existence and dependence",
    ["Reconstruct the distinction between essence and existential status", "Compare Ibn Sīnā, Aquinas and medieval methods of arguing about a first principle"],
    ["Ibn Sīnā, The Metaphysics of The Healing, I.5–7 and VIII.1–3; Thomas Aquinas, On Being and Essence, ch. 4; Maimonides, Guide of the Perplexed II.1."],
    "Compare the arguments about dependent existence in Ibn Sīnā and Aquinas. Then consult the opening of Guide II.1 and distinguish a presented demonstration from Maimonides’ larger project of organizing rival proofs. The connections are conceptual and historical, not a claim that one argument appears unchanged in all three authors.",
    [sep("Ibn Sina’s Metaphysics", "ibn-sina-metaphysics"), sep("Medieval Philosophy", "medieval-philosophy"), sep("Maimonides", "maimonides")], [
    ["Intelligibility and existence", `
One can understand what a geometrical structure would be without establishing that anything concretely realizes it. A medieval analysis can use the contrast to distinguish an essence or whatness from the existential status of a thing described. For Ibn Sīnā, a thing possible in itself, considered with respect to its essence, does not owe its existence to that essence alone. If it exists through a sufficient cause it is necessary through another, rather than necessary in itself. The point of this terminology is to keep an actual dependence relation distinct from the question whether a cause could have failed to exist.

One argument proceeds from existent things and asks what explains things whose existence depends on another. It cannot simply infer an independent first cause from the fact that each member of a collection depends on a distinct member. A critic can allow a network or an endless series. A defense must state a principle requiring explanation of the dependent collection or denying that the wider dependent structure can explain itself. The philosophical issue concerns dependence and explanation, not how long ago the first event occurred.`, []],
    ["Aquinas and the bridge from thought to reality", `
Aquinas observes that one can understand a thing’s essence without knowing whether it exists. This motivates a distinction, but the move from distinguishability in thought to a real distinction in what exists needs argument. For example, one might understand someone to be an author and independently discover that they are a neighbor, without inferring two concrete people. Aquinas is not merely claiming we use two words. The substantive explanation appeals to a creature's actuality not being guaranteed by what it is and to existence received rather than self-explanatory.

An objection says concepts and existential quantification already explain why the thinker can entertain something without demonstrating that it exists. A reply can insist that the metaphysical claim accounts for why contingent being depends on a cause or ground. This invites comparison with rival theories of dependence, rather than direct derivation from a linguistic fact. When reading, keep the illustration, its claimed metaphysical significance and the further argument to something independent apart.`,
    [["real", "Conceivability and real distinction", "Conceptual separation alone can occur without two things.",
      "Which premise would strengthen the move from grasping an essence without proving existence to a real dependence claim?", 2, [
        ["All expressions with two words denote two objects.", "Differences in expression do not establish real distinction."],
        ["All theories of grounding prohibit causation.", "Dependence theories need not assume this."],
        ["In the relevant cases, nothing about the thing’s nature suffices for its actuality and an independent explanation is required.", "This adds the disputed metaphysical bridge rather than deriving it from language alone."],
        ["A concept cannot be entertained at all unless it is realized.", "That denies the starting distinction."]]]]],
    ["Comparative method and a common test", `
The transmission of Greek philosophy through Arabic, Jewish and Latin traditions produced reconstructions with different intellectual commitments. Maimonides’ Guide engages Arabic philosophical proofs and assesses their relation to claims about divinity, unity and world order. Aquinas does not infer a temporal beginning from every argument for a first cause. Ibn Sīnā’s necessary existent is likewise characterized through independence in existence. One fair cross-tradition question is whether each argument requires a first moment or instead pursues a relation that would require explanation even in an everlasting world.

Imagine a hall whose light depends continuously on an array receiving current. Even if the history is unbounded, an explanation of why light is present now can be sought in ongoing dependence. An opponent can deny that the analogy transfers to existence as such. The case isolates two claims about explanatory priority. A reading that attributes temporal priority on the basis of ‘first’ alone misses the distinction.`,
    [["first", "Temporal versus explanatory priority", "A cause or ground can be invoked without locating it before all other events in time.",
      "What could a defender of atemporal dependence consistently grant?", 0, [
        ["The cosmos has no earliest moment, while its dependent status could still require an explanation.", "An explanatory requirement differs from a first event."],
        ["An explanation can never favor any dependence claim.", "The defender makes an explanatory claim."],
        ["Every dependent thing causes itself.", "This denies the role of another source of actuality."],
        ["Necessary existence is identical to being older.", "Duration and modal status are different."]]]]]
  ]);

  add("adv-indian-01", "Nyāya inference and the regulation of testimony",
    ["Reconstruct an inference through its reason and pervasion", "Evaluate defeaters and compare epistemic roles across traditions"],
    ["Nyāya-sūtra 1.1.3–7 and 1.1.32–39, on knowledge sources and members of a demonstration."],
    "Use a scholarly translation. Compare the enumeration of means of knowledge with the sequence of a public inference. Distinguish a source of knowledge from a premise presented to convince someone else.",
    [sep("Epistemology in Classical Indian Philosophy", "epistemology-india"), sep("Logic in Classical Indian Philosophy", "logic-india")], [
    ["Sources of knowledge and public demonstration", `
Nyāya treats perception, inference, comparison and testimony as sources or means of knowledge, with accounts of their proper operation and failure. Using the familiar smoke-and-fire pattern, an inquirer perceives what appears to be smoke on a distant hill and infers fire. The object under consideration is the hill, the sign is smoke and the inferred property is fire. Inference depends on more than having encountered two features together. There must be an appropriate pervasion connecting the sign to the inferred property and a warrant for taking the sign to be present in this case.

A public presentation can give the thesis, the reason, an example involving the concomitance, an application to the subject, and the conclusion. The example is not ornamental. It helps make the inferential connection inspectable in a known case, such as the familiar occurrence of smoke with fire in a kitchen. A single observed kitchen does not by itself establish an unrestricted universal. Separate the role of the public example from the work needed to warrant pervasion and screen off limiting conditions. Translating the result as a material conditional can clarify one aspect while losing the epistemic responsibilities these components articulate.`, []],
    ["Directional conditions and defeat", `
A smoky fire can exemplify the sign-to-property relation in the original argument. The inverse inference from fire to smoke faces a clear problem: some fires produce no visible smoke. Wet fuel can explain why some familiar fires generate smoke whereas others do not. A limiting condition that accounts for apparent correlations is relevant to the credibility of pervasion. Identifying one favorable experience while ignoring cases in which the sign can occur without the target confuses testimony to an example with justification of the general inference.

Uncertainty can also concern whether the sign is present. From afar a witness cannot distinguish dust from smoke. Evidence that the plume might be dust undercuts the application step even if the sign-to-property relation is granted. Evidence that there is no fire would directly rebut the conclusion and motivate a search for error in either the pervasion or the application. This distinction gives substance to comparison with modern types of defeater rather than treating historical argument forms as primitive versions of ours.`,
    [["direction", "Application versus pervasion", "Identify which premise concerns this particular hill.",
      "A reliable observer reports that the purported smoke is windborne dust. Which part of the argument is directly undercut?", 0, [
        ["The application claiming that smoke is present on this hill.", "The proposed sign may not be instantiated in the case."],
        ["The thesis that no puff of dust has ever been seen.", "That is irrelevant to the inference."],
        ["The definition of fire.", "No change in the target property is made."],
        ["Every possible general connection between smoke and a source of combustion.", "The local evidence does not settle the general pervasion."]]]]],
    ["Testimony and contemporary comparison", `
Testimony from a competent and sincere speaker can transmit knowledge, but the way of identifying competence matters. A report can fail because the source lacks relevant access, because the content was misunderstood or because a later defeater breaks the support relation. Reliance need not be inferentially reconstructed as making an explicit probabilistic argument on every occasion. The distinctive standing of testimony as a source can be compared with modern disagreements about reductionism. The comparison should not force classical categories into a debate formulated around different conceptions of generation and warrant.

For transfer, consider a public health researcher relying on a local expert’s observation. A warranted statement that the observer saw sediment is different from a justified inference about which process produced it. One can grant testimony at the first level and challenge pervasion at the second. This is an interdisciplinary payoff of treating the tradition as a contributor to contemporary arguments about evidence rather than only an item of chronology.`,
    [["transfer", "Different routes to a conclusion", "A reliable report of a sign does not identify its unique explanation.",
      "A competent witness describes sediment but two mechanisms could produce it. What remains open?", 2, [
        ["Whether testimony of any kind was offered.", "The example stipulates a report."],
        ["Whether the witness must be lying.", "The observation can be accurate under either mechanism."],
        ["Whether the descriptive sign is sufficiently connected to one proposed mechanism rather than the rival.", "Credible observation and the inferential bridge require different grounds."],
        ["Whether inferential warrant can ever use perception.", "This is a general question not decided by the comparison."]]]]]
  ]);

  add("adv-african-01", "Personhood, community and moral standing",
    ["Distinguish descriptive personhood from achieved moral standing", "Compare communitarian arguments and their implications for rights"],
    ["Ifeanyi Menkiti, “Person and Community in African Traditional Thought” (1984); Kwame Gyekye, Tradition and Modernity (1997), ch. 2 on person and community."],
    "Compare the grounds each author gives for community’s role. Identify where the argument concerns development or social recognition and where it could be taken to affect independent rights. Avoid treating either reading as representative of all African philosophy.",
    [sep("African Ethics", "african-ethics"), sep("Communitarianism", "communitarianism")], [
    ["Several meanings of ‘person’", `
A community may say that someone becomes a person through taking responsibility for others. This can describe social achievement, commend a kind of character or state a view about the conditions of full moral standing. The possible interpretations have different consequences. A newborn lacks many capacities for moral achievement while still being someone toward whom others have obligations. The question is whether social attainment determines basic status or instead marks an additional evaluative sense of being a person.

Menkiti’s influential account emphasizes a process in which communal life and moral responsibility contribute to personhood. Gyekye’s moderate communitarianism gives community a crucial formative role while preserving genuine individual capacities and standing. Reading their disagreement requires care. It is possible to emphasize community in an account of ethical maturity without holding that a community can erase basic moral standing simply by excluding someone. The argument should identify which thesis is historical interpretation and which is defended moral theory.`, []],
    ["Formation, recognition and rights", `
One argument starts from dependency: children learn language, agency and norms through relations to others. Those relations help constitute the abilities that underpin responsibility. The next proposed step says that rights are conferred entirely by performing recognized obligations. That step needs a bridge. The role of relationships in developing capacities is compatible with rights that protect people even while they are unable to act on them. Reciprocity is an important moral value without obviously supplying the only ground of claims.

A strong communitarian reply can argue that abstract rights theories sometimes ignore the practices that make rights usable and the social goods that sustain agency. For example, formal permission to take part is hollow without education, access and norms that make a person’s voice consequential. A theorist can accept this concern and still resist making basic treatment depend on compliance. An adjudicating case compares someone intentionally exploiting a shared institution with a vulnerable member unable to contribute. Both can have basic standing while different responsibilities arise from their choices and capacities.`,
    [["standing", "Formation and standing", "A source of capacities need not be the sole source of everyone's rights.",
      "Which conclusion requires a further normative premise after showing that a community helps develop agency?", 1, [
        ["Human development often relies on social relations.", "This restates the observation."],
        ["Someone who cannot presently contribute loses basic moral claims.", "An account of development does not by itself establish a condition for basic standing."],
        ["Recognition can support practical opportunities.", "This is compatible with the observation."],
        ["Particular communities can influence language learning.", "This is an example of the developmental claim."]]]]],
    ["A comparative test for institutional justice", `
Connect the debate to questions of justice and disability. A program recognizes contributions only when they take a conventionally visible form. A member whose participation needs accommodation performs forms of support others overlook. One response changes the practices that assign recognition. Another insists that protection should never depend on contribution in the first place, while retaining social achievement as morally valuable. They can agree in opposing exclusion and yet support different reasons and remedies.

Likewise a liberal can acknowledge that autonomy develops socially, and a communitarian can argue for rights against harmful social practices. The useful comparative result is a distinction among the genesis of agency, the practice of recognizing moral achievement and the normative protections owed to people. Testing those claims makes both approaches more precise.`,
    [["audit", "Rights and socially recognized achievement", "Consider who could need rights even in the absence of socially visible recognition.",
      "An institution owes fair procedural treatment to a member even if it never recognizes their achievements. What conceptual distinction supports this claim?", 3, [
        ["All institutional procedures are causally independent of social practice.", "A procedural right can depend on a practice for implementation."],
        ["Social recognition is always worthless.", "It can be valuable while distinct from the right."],
        ["A person is responsible for everything that others do.", "No such attribution is required."],
        ["Achievement-based recognition is separable from entitlement to basic treatment.", "The protection can persist when the achievement judgment does not."]]]]]
  ]);

  add("adv-logic-07", "Semantic tableaux and the model behind an open branch",
    ["Use tableau expansion rules to test consequence", "Explain what termination, soundness and completeness guarantee"],
    ["Raymond Smullyan, First-Order Logic (1968), sections on analytical tableaux."],
    "Compare the classification of one-branch and branching formulas with the truth conditions used here. For quantified formulas, keep track of when a witness is new and when a universal must be reapplied.",
    [sep("Classical Logic", "logic-classical"), ["The Open Logic Project", "https://openlogicproject.org/"]], [
    ["A systematic search for a countermodel", `
To test whether Γ entails C, start with Γ and ¬C. A tableau decomposes compound claims while preserving whether some branch can be satisfied. A conjunction adds both conjuncts to the same branch because both must hold. A disjunction creates two branches, one with each disjunct, because at least one must hold and either could supply a model. On a branch, inherited premises are shared with each child. The entire tree asks whether at least one live branch can describe a countermodel.

For P → Q, Q ⊨ P, start with P → Q, Q and ¬P. Expand the conditional into branches ¬P and Q, since P → Q is equivalent to ¬P ∨ Q in classical logic. The branch with ¬P still contains the inherited Q. Assign P false and Q true to satisfy every original formula in the initial set. Therefore the candidate entailment is invalid. An open branch with work left merely has no visible contradiction yet. This particular branch is saturated because all nonliteral formulas have been treated.`, []],
    ["A closure proof and two directional guarantees", `
To test P → Q, ¬Q ⊨ ¬P, start with P → Q, ¬Q and ¬¬P. Double negation adds P. Split the conditional into ¬P and Q. One branch has both P and ¬P, and the other both Q and ¬Q. Every branch closes. In the intended truth conditions each model of the parent must satisfy at least one child, so if both children are impossible the parent set is impossible. The result establishes validity. It does not independently establish soundness of the original argument's premises.

Local preservation arguments justify a sound procedure: no satisfiable set can have all its branches properly closed by steps of these kinds. To get a completeness argument for finite propositional inputs, show that systematic expansion terminates and that an open saturated branch supplies a valuation satisfying all branch formulas. Assign forced literals their indicated values and choose freely for atoms absent from the branch. Verified decomposition and induction on formula complexity show compound formulas satisfied. Then a set with no model cannot have an open saturated branch. Soundness and completeness are claims about a method, not assertions that every formula is provable.`,
    [["open", "Open versus saturated", "An undecomposed compound can force a later contradiction.",
      "A branch contains P, ¬Q and P → Q, but the conditional has not been expanded. What can you conclude immediately?", 2, [
        ["The branch describes a countermodel.", "This would assign a false conditional to a set that requires it."],
        ["The conditional must be true because P is true.", "Its consequent is false, so it requires expansion."],
        ["The visible literals do not conflict, but expanding the conditional makes the branch close on both subbranches.", "Neither ¬P nor Q is compatible with the inherited literals."],
        ["Soundness has failed because the open literals are compatible.", "The procedure has not finished."]]]]],
    ["Quantified branches and fairness", `
For a standard first-order tableau with parameters, expand ∃x A(x) on a branch using a fresh parameter a, then add A(a). The fresh name represents some witness and does not force it to be the same as an already named object. If an existing witness is known to work, it can be used in a model, but reusing its name as a rule would wrongly discard models in which another object is needed. A universal ∀x A(x) must be considered at all relevant parameters on the branch, including those subsequently introduced. If there are no names on a branch, a fresh choice of parameter supports the usual nonempty-domain assumption.

For ∀x(Fx → Gx), ∃x Fx ⊨ ∃x Gx, include ¬∃x Gx as the denied conclusion. Open the existential using Fa, then instantiate the first universal at a to get Fa → Ga. Negated existence gives ∀x ¬Gx and hence ¬Ga. Splitting the conditional closes either on Fa and ¬Fa or on Ga and ¬Ga. Quantified expansion can fail to terminate on satisfiable inputs. For full first-order validity, fair expansion is a refutation method, not a general terminating decision procedure. A finished countermodel needs a fully specified model or an appropriate saturated branch construction, not simply a long unresolved search.`,
    [["witness", "Fresh witnesses and repeated universals", "A new name is a new parameter, not a guarantee of a distinct object in every model.",
      "A branch gained Fa from ∃x Fx after an earlier universal had been instantiated only at b. Which step is now required to exploit ∀x(Fx → Gx)?", 1, [
        ["Discard the universal because it was already treated once.", "New parameters can require additional instances."],
        ["Add Fa → Ga by instantiating the universal at a.", "The new witness must satisfy the universal too."],
        ["Assume that a=b from the existence rule.", "Freshness does not assert that identity."],
        ["Infer Ga with no reference to the universal.", "Fa alone does not warrant Ga."]]]]],
    ["Choosing proofs and recognizing limits", `
A natural deduction proof is usually better for showing dependence on explicit premises through transparent intermediate steps. A tableau is useful for a systematic search for an inconsistency or countermodel. The two methods can agree on the same classical consequence relation while giving different explanations of why an investigator found the result. A program that closes every branch of a well-formed tableau certifies unsatisfiability under the indicated rules. A program that times out certifies nothing about validity or invalidity without more evidence. Keep proof search performance distinct from formal metatheory.`,
    [["failure", "Failure to find versus negative result", "Nontermination or a resource limit is compatible with different semantic statuses.",
      "A first-order tableau search reaches a time limit while branches remain expandable. What follows?", 3, [
        ["The initial set is satisfiable.", "The branches were not shown to be model-describing."],
        ["The consequence has been proven.", "No closure certificate has been obtained."],
        ["Classical first-order logic is unsound.", "Search performance does not contradict soundness."],
        ["The computation is inconclusive without a completed proof or explicit countermodel.", "The result is a limit of the search, not an established answer."]]]]]
  ]);

  add("adv-ancient-02", "Aristotle, Stoicism and Epicurean value",
    ["Compare three accounts of a good life without collapsing their standards", "Distinguish virtue as sufficient from virtue as necessary"],
    ["Aristotle, Nicomachean Ethics I.7–10; Epictetus, Encheiridion §1; Epicurus, Letter to Menoeceus §§122–135 (Diogenes Laertius X)."],
    "Compare Aristotle’s attention to fortune and complete activity with Epictetus’s distinction between what is up to us and what is not, and Epicurus’s hierarchy of desires. Identify what each view treats as intrinsically valuable, conditionally useful or mistakenly pursued.",
    [sep("Ancient Ethical Theory", "ethics-ancient"), sep("Stoicism", "stoicism"), sep("Epicurus", "epicurus")], [
    ["What makes a life go well?", `
Ancient debates about eudaimonia concern the shape of a flourishing life, rather than the rate at which pleasant feelings occur. Aristotle reasons from a characteristic human activity involving reason to good performance of that activity in accordance with virtue over a complete life. To be persuasive, the function argument must establish both that there is a human function in the relevant evaluative sense and that performing it well supplies a plausible account of flourishing. The fact that a capacity distinguishes humans does not by itself prove it gives the normative measure of a life.

Aristotle grants roles to friendship, external conditions and fortune. A person can retain fine character under serious misfortune while facing severe constraints on activity. This gives the theory sensitivity to loss and social conditions. It also raises a concern: if flourishing depends partly on fortune, how much control does virtuous agency have over what matters most? The Stoic treatment of virtue presses a rival answer.`, []],
    ["Virtue, indifferents and control", `
On a characteristic Stoic view, virtue is sufficient for happiness. Health and external success can be preferred indifferents: normally worth selecting, yet not good in the strict sense that virtue is. Choosing well among these matters can itself manifest virtue. It is a mistake to infer that a Stoic must neglect a patient because health is indifferent in this technical sense. Taking appropriate action can be part of excellent agency even where success does not determine its value.

Epictetus contrasts what is up to us with what is not, including how one responds to impressions versus the external outcomes others influence. The distinction can aid practical attention without a guarantee that a person has effortless control over each feeling or impression. The important structural claim is about which responses or commitments the agent can cultivate and which outcomes cannot be secured merely by right choice. A critic can ask whether the value of friendship or justice is fully captured when the loss of its external object does not diminish flourishing in the strict sense.`,
    [["indifferent", "Technical indifference versus neglect", "A rational selection can matter without its outcome constituting happiness.",
      "Which action is consistent with health as a preferred indifferent?", 2, [
        ["Conclude that health cannot supply any reason for a choice.", "A preferred indifferent can be an appropriate object of selection."],
        ["Treat recovery as sufficient for being virtuous.", "A clinical outcome does not establish excellent agency."],
        ["Care carefully for a patient while judging that the outcome does not constitute the agent’s virtue.", "The theory distinguishes appropriate selection from the final standard of good."],
        ["Treat all opposed actions as equally appropriate.", "Stoic classification does not erase practical distinctions."]]]]],
    ["Epicurean desire and prudence", `
Epicurus gives pleasure a basic place but does not recommend indiscriminate indulgence. A particular pleasure may bring worse consequences, and a short discomfort may sustain greater well-being. The distinction among natural and necessary desires, natural but unnecessary desires, and empty desires helps explain why some pursuits make lives needlessly fragile. Freedom from bodily pain and disturbance, together with durable practical goods such as friendship, matters more to the account than accumulating intense stimulation. Assess it by the account’s stated conception of pleasure rather than identifying it with impulsive enjoyment.

A critic can grant that prudence about desires improves experience while asking whether justice and friendship matter only through their relation to pleasant living. A defender can point to the integral role of trustworthy relationships in a stable life. The remaining question concerns moral priority: are they parts of, necessary means to, or independently basic contributors to the good? These alternative explanations can predict agreement in ordinary cases and diverge when fidelity to a friend is costly.`,
    [["distinct", "Comparing grounds of a verdict", "The same conduct can express virtue on one account and secure a stable life on another.",
      "Aristotelian, Stoic and Epicurean agents all reject a risky honor-seeking scheme. What does the shared verdict establish?", 1, [
        ["All three theories take honor as the highest good.", "Their agreement can arise for reasons unrelated to maximizing honor."],
        ["This case can be supported under more than one account of practical judgment.", "Virtue, selection among indifferents and prudent management of desire can converge."],
        ["They rank external losses and pleasures identically.", "Different central standards remain possible."],
        ["None has a theory of good action.", "Different grounds are not absent grounds."]]]]]
  ]);

  add("adv-bioethics-02", "Healthcare justice, confidentiality and disability inclusion",
    ["Distinguish benefits, priority, equal status and fair process", "Explain why confidentiality and disability fairness need separate justification"],
    ["Norman Daniels, Just Health: Meeting Health Needs Fairly (2008), chs. 2–4, on opportunity and fair process."],
    "Identify the bridge between health needs and fair opportunity. Compare who benefits under a proposed policy with the procedure used to justify scarce-resource decisions. The allocation examples are philosophical comparisons rather than clinical protocols.",
    [sep("Disability and Health Care Rationing", "disability-care-rationing"), sep("Justice and Access to Health Care", "justice-healthcareaccess")], [
    ["Which fact should guide distribution?", `
Two patients seek one scarce resource. One would gain more years by the modeled intervention, while the other is worse off without it. The conflict isolates benefit maximization and priority to the worse off. A lottery might acknowledge equal claims when the morally relevant differences are too uncertain or too small to justify ranking. A rule giving priority to severe need protects a different value than first arrival, which can track existing access rather than merit. Before ranking, state the evidence, the objective and the relevant comparator. These examples describe policy structures, not a clinical procedure.

Health can matter to opportunity because illness or a disabling environment can restrict what a person can do. A benefits estimate can use survival, functional changes or preference-based valuations, and different metrics can rank options differently. A decision that treats a standardized quality-of-life score as an overall measure of a life requires an extra normative argument. An allocation rule should distinguish actual effectiveness for a patient from judgments about the social worth of a person living with a disability.`, []],
    ["Allocation and the possibility of double disadvantage", `
Consider two people with the same chance of surviving a hypothetical treatment and the same projected increase in life-years. One has a pre-existing disability unrelated to the intervention. If a score gives fewer benefit units to each future year solely because the person has that disability, excluding them from aid can compound a background disadvantage. A critic of excluding all quality adjustments may point to treatment that directly relieves the burden the measure is intended to capture. The distinction between effects the intervention actually changes and an unrelated baseline characteristic is critical.

A fair process can publicize relevant criteria, hear evidence from affected communities, offer reassessment when facts change and implement rules consistently. Sound procedure cannot make every criterion just. A transparent rule using an irrelevant stereotype is easier to diagnose but remains objectionable. Likewise a reasonable criterion applied through an opaque process can expose individuals to arbitrary error. Evaluate both the substantive rule and whether it is reviewable.`,
    [["disability", "Equal treatment and effect of the intervention", "Compare an unrelated trait with what changes because of treatment.",
      "Survival benefit is equal. A patient is ranked lower solely because a disability unrelated to treatment is assigned lower social value. What is the strongest objection on these facts?", 2, [
        ["Survival estimates can never be relevant.", "This overgeneralizes beyond the equality stipulated."],
        ["Benefits must always be defined solely by stated preferences.", "That is a rival theory requiring argument."],
        ["The ranking treats an irrelevant baseline characteristic as reducing the person’s claim, rather than comparing actual effects.", "This is a direct objection to double disadvantage and unequal status."],
        ["Every comparison among services must be decided by time of arrival.", "That procedure could import other barriers."]]]]],
    ["Confidentiality, role and reasons for narrow disclosure", `
Confidentiality can be justified by respect for the person’s authority over information, by role obligations in professional relationships and by predictable effects on trust. These grounds can support the same rule for different reasons. Hypothetical pressure arises when another person faces serious avoidable harm and a restricted disclosure could prevent it. A consequentialist compares expected harm including effects on trust. A duty-based account asks whether the obligation has a justified exception, and how prior commitments or permission bear on it. Both need an account of safeguards and why less intrusive choices fail.

Notice that access for an immediate cooperative purpose and disclosure for an unrelated administrative purpose differ despite identical content. A staff member who can use information to arrange an accommodation does not thereby have reason to expose it to everyone in the institution. A proportionate account identifies the purpose, recipient, needed scope and possibility of correction rather than treating ‘share’ or ‘never share’ as the only alternatives. The philosopher’s task is to articulate the conditions of justification without pretending the hypothetical specifies all professional and legal obligations.`,
    [["confidential", "Role-limited information use", "The justification depends on the recipient and purpose as well as the data.",
      "What most directly supports a narrow information transfer in a hypothetical accommodation case?", 0, [
        ["The authorized recipient needs the limited facts to perform the stated supportive role and less revealing routes would fail.", "This identifies purpose, role and necessity."],
        ["Everyone might be curious about the history.", "Curiosity is not a role-based warrant."],
        ["The information is easy to copy.", "Technical ease does not justify disclosure."],
        ["Any information once shared is available for every new purpose.", "This ignores purpose limitation."]]]]]
  ]);
})();

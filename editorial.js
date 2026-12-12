Warning: truncated output (original token count: 23851)
Total output lines: 250

/* Original scholarly exposition. Historical questions are archived, never re-keyed. */
(() => {
  "use strict";
  const revisions = window.PHILOSOPHY_REVISIONS;
  window.PHILOSOPHY_PRE_EDITORIAL = JSON.parse(JSON.stringify(revisions));
  const sep = (title, slug) => [title + " — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/" + slug + "/"];
  function revise(id, sections, reading, analysis, references, questions, visual) {
    const previous = revisions[id];
    revisions[id] = { ...previous,
      sections: sections.map(([title, prose]) => [title, prose.split(/\n\s*\n/)]),
      primaryReading: { citation: reading[0], url: reading[1] }, readingAnalysis: analysis, references,
      retiredChecks: [...(previous.retiredChecks || []), ...previous.checks],
      checks: questions.map(([slug, section, concept, question, answer, options, feedback, hint, cumulative = false]) => ({
        id: id + "-ed1-" + slug, section, concept, question, answer, options, feedback, hint,
        difficulty: id.startsWith("intro-") ? "intermediate" : "advanced", cumulative,
        cross: cumulative && slug.endsWith("transfer")
      })), visuals: visual ? [visual] : []
    };
  }
  const q = (...args) => args;

  revise("intro-02", [
    ["Why examine a life?", `The question how one should live is different from the question how one can obtain what one already wants. A person can pursue wealth, honor or pleasure efficiently while remaining uncertain whether the pursuit deserves a central place in life. Philosophical examination makes the ends themselves answerable to reasons. Its object is not merely a collection of beliefs but a life organized by judgments about what matters. Why should success count as success? What would make a desire worth satisfying? Can a life go well while its possessor misunderstands what makes it good?

Plato's Apology gives these questions their most influential Socratic setting. Socrates defends himself against charges concerning impiety and the corruption of the young, but the defense becomes an account of a philosophical vocation. His willingness to face death makes the issue unusually sharp: is examination one desirable activity among others, or a condition of living well at all? A reader need not accept Socrates' answer to recognize the force of the problem. If one's standards have never faced criticism, one's successes may reproduce a mistake about what is worth pursuing.

The danger is also evident. Making reflection the measure of every good life can depreciate forms of understanding expressed in skilled action, care, artistic practice or reliable friendship. A person can act intelligently without possessing a systematic account of that intelligence. The philosophical question is therefore not settled by contrasting thoughtful people with thoughtless people. It concerns the relation between the capacity to give reasons, the quality of one's commitments and the goods available in different forms of life.`],
    ["Socrates, Plato and the Athenian setting", `Socrates left no writings. Plato's Apology is a literary and philosophical representation of his defense, not a surviving court transcript. Xenophon's writings and Aristophanes' comedy Clouds provide different representations. The difficulty of reconstructing a historical Socrates from such evidence is conventionally called the Socratic problem. This chapter examines the position articulated by Plato's Socrates without assuming that every feature of the text transparently records the historical person's words.

The trial took place in 399 BCE, after Athens had experienced military defeat, oligarchic violence and the restoration of democracy. That background matters to the political resonances of public criticism, although it does not entitle us to substitute a conjectured political charge for the charges the text reports. At Apology 18a–19c Socrates distinguishes longstanding reputational accusations from the present prosecution. He has to answer both an identifiable legal complaint and a public image of intellectual subversion.

The dialogue resists a simple opposition between secular reason and religion. Socrates presents his questioning as a response to a divine mission. His philosophical practice is critical of claims to wisdom, yet his account of its authority includes an interpretation of the Delphic oracle. Nor is he simply a modern advocate of individual choice. His central concern is whether a life is just and good, not whether every chosen way of life is beyond criticism. Historical understanding begins by allowing those tensions to remain visible.`],
    ["The oracle and the limits of human wisdom", `At Apology 21b–23b, Socrates describes investigating the oracle's statement that no one is wiser than he. He questions people reputed to possess wisdom. The contrast is not uniformly between knowledge and complete ignorance. Craftspeople possess expertise, yet their genuine achievements can encourage unwarranted confidence on other matters. The philosophical defect lies in taking a limited competence as authorization for comprehensive wisdom.

The argument can be reconstructed without the misleading slogan that Socrates knows nothing. Suppose two people lack an adequate answer to a fundamental question. One takes that answer to be settled; the other recognizes the gap. The second has an epistemic advantage regarding the limits of their position, even if neither possesses the sought first-order knowledge. This limited advantage can explain Socratic wisdom without making ignorance itself valuable. A person who actually knows the answer and accurately understands its grounds would not be made less wise by knowing it.

There is a complication. Does recognizing one's ignorance require knowledge of what one does not know? The answer need not involve omniscience about one's deficiencies. One can discover that a particular confidence lacks its alleged support: an argument is circular, a prediction has repeatedly failed, or one's expertise does not cover the issue. That discovery supports a local acknowledgment of ignorance. General intellectual humility is a disposition to make such acknowledgments when warranted, not a comprehensive inventory of every unknown truth.

Socratic examination is consequently compatible with some firm judgments. In the Apology Socrates treats wrongdoing as a grave evil while denying comparable knowledge that death is bad. His stance has an asymmetry: he refuses to exchange a recognized moral wrong for escape from something whose badness he does not know. Whether the moral confidence is justified remains open to criticism. It should not be erased to make his position fit a doctrine of universal doubt.`],
    ["Care of the soul and the order of goods", `At Apology 29d–30b, Socrates reproaches the priority given to wealth and reputation over wisdom, truth and the condition of the soul. Here soul should not be silently translated either as a separable Cartesian mind or as a modern personality profile. In this ethical context it concerns the person as capable of judgment and virtue. Care of the soul asks what sort of agent one becomes through one's commitments and actions.

One reconstruction begins with the distinction between possessing goods and using them well. Money can support generosity or exploitation; influence can protect the vulnerable or intensify domination. Possession alone does not determine good use. If good judgment and character govern the use of such advantages, then acquiring advantages while neglecting judgment reverses an important order of dependence. This supports priority for ethical formation. It does not by itself show that material resources have no value, that poverty is harmless or that every virtuous person will prosper.

An objection presses that decent agency itself depends on food, security, education and relationships. A hierarchy that treats external goods merely as instruments may understate their constitutive role in flourishing. The Socratic defender can distinguish a priority in ethical authority from independence in causal conditions. Judgment may decide how wealth should be used while wealth helps make reflective activity possible. Whether virtue alone suffices for happiness is a further ancient dispute; it should not be settled by sliding from 'virtue guides use' to 'nothing else matters.'

The issue also connects ethical and epistemic failure. Someone may sincerely believe that prestige is a reliable measure of excellence. The distinction between evidence and constitution then matters. Recognition might sometimes indicate excellence without making an activity excellent. Unrecognized generosity offers a counterexample to the claim that recognition is necessary for worth, but it does not show that public testimony is never evidence. This is a philosophical consequence of the inquiry into goods, rather than the subject around which the inquiry must be organized.`],
    ["Examination, refutation and moral commitment", `Socratic questioning often exposes a conflict among an interlocutor's commitments. If someone accepts that courage is admirable, that all endurance is courageous, and that some endurance is foolish and not admirable, these commitments cannot all stand unqualified. Refutation identifies a problem in the combination. It does not, without further support, determine which belief should be abandoned. A negative result can therefore be philosophically valuable while leaving the positive account unfinished.

This gives the examined life a distinctive vulnerability. People need to act before every fundamental problem is resolved. If examination required a complete theory of justice before any just act, it could prevent the practice it is supposed to improve. A more defensible contemporary reconstruction distinguishes a commitment from a claim of infallibility. One can act on the best reasons available while retaining the capacity to explain, reconsider and correct one's position. This is a reconstruction of an available response to the problem, not a quotation of a Socratic decision procedure.

Plato's Crito makes the tension concrete. Socrates asks whether escape would be just rather than treating survival as decisive. At 49a–d, the rejection of doing injustice in return for injustice provides a constraint. The subsequent speech of the Laws raises questions about agreement, citizenship and authority. Accepting the constraint does not yet establish that escape violates it. The argument still needs premises about the relevant obligations and the effects of escape. Reading the constraint and its application separately prevents either admiration for Socrates' integrity or hostility to his sentence from deciding the argument in advance.

There is also tension between the Crito and the Apology's refusal to cease philosophizing if ordered to do so. Proposed resolutions distinguish kinds of command, lawful procedure and divine obligation. None is licensed merely by calling Socrates obedient or rebellious. Examination is partly the willingness to confront apparent tensions within an admired philosophical life.`],
    ["Is the examined life the only worthwhile life?", `At Apology 38a, Socrates places examination at the heart of what makes life worth living. The context is his resistance to a quiet life without philosophical activity. There are at least two different theses a reader might extract. A strong universal thesis says that no human life can be worthwhile without explicit philosophical examination. A less expansive reading concerns the integrity of Socrates' particular vocation: abandoning the activity that constitutes his good would not be a tolerable alternative for him. The dramatic setting does not automatically settle which force the claim has.

The universal thesis faces examples of good lives with limited opportunities for articulate reflection. Caring activity may exhibit sensitivity and judgment that exceed the caregiver's ability to defend a theory of care. A reply might broaden examination to include responsiveness to reasons expressed in practice. That makes the thesis more plausible but also changes its content. It no longer privileges public dialectic or theoretical formulation. The cost of defending the claim through expansion is that the distinctively Socratic practice becomes only one form of the relevant capacity.

A different objection concerns inequality. Time and security for reflection are unevenly distributed. Treating their absence as a defect in the worth of a person's life risks converting a social deprivation into a verdict against that person. The appropriate response may be to defend access to inquiry as a good while resisting a hierarchy of human worth based on its exercise. The value of an activity and the equal standing of persons must be distinguished.

Nor does examination require solitary self-sufficiency. Language, testimony and criticism make thought possible. Contemporary social epistemology asks how communities distribute credibility and opportunities to challenge claims. A person may become more reflective by learning when reliance on another is warranted, not by reproducing all inquiry alone. The independent thinker is responsible for their dependencies; independence need not mean the absence of dependencies.`],
    ["A philosophical life without a formula", `The examined life brings together three questions that can come apart. Are my beliefs warranted? Are my ends worthy? Do my actions embody the commitments I profess? A person might reason accurately about instrumental questions while pursuing impoverished ends. Another might endorse admirable ends while refusing inconvenient evidence. A third might understand both while acting against them. Philosophical examination cannot be reduced to information, sincerity or consistency alone.

Its enduring attraction is the possibility of changing the basis on which a life is conducted. The Apology makes that possibility demanding by attaching it to responsibility for one's character. Its enduring difficulty is specifying how demanding the requirement should be and what forms examination can take. Socrates' confidence in his mission also leaves a legitimate question for his readers: when does principled steadfastness become resistance to correction? Calling a conviction examined does not immunize it against renewed examination.

The reading sequence begins with the oracle passage, proceeds to care of the soul, and ends with the claim at 38a. The Crito then tests the relation between stated principle and practical judgment. These passages support a continuing philosophical dispute about the good life. Their significance lies in the arguments they make possible, not in supplying an unquestionable maxim for self-improvement.`]
  ], ["Plato, Apology 18a–19c, 21b–23b, 29d–30b, 38a; compare Crito 49a–d and 50a–54d. Benjamin Jowett translation; use a numbered scholarly edition for Stephanus references.", "https://www.gutenberg.org/ebooks/1656"],
  "Read the oracle narrative first, distinguishing the interlocutors' genuine expertise from their unwarranted extensions of it. Next read the care-of-the-soul passage: the reconstruction in section 4 explains one route to ethical priority without attributing contempt for material conditions to the text. Finally compare the force of the claim at 38a with the practical constraints in Crito. The historical Socrates, Plato's presentation and the chapter's contemporary arguments are distinct objects of assessment.",
  [["Plato, Apology — Jowett translation (primary)", "https://www.gutenberg.org/ebooks/1656"], ["Plato, Crito — Jowett translation (primary)", "https://www.gutenberg.org/ebooks/1657"], sep("Socrates", "socrates"), sep("Social Epistemology", "epistemology-social")], [
    q("ends",0,"Instrumental and final reasons","Which question challenges an end rather than merely improving the means to it?",2,["Which argument persuades an audience to award an honor?","Which available action most reliably produces the desired honor?","What makes the honor worth organizing a life around?","Which habits increase the probability of recognition?"],["This asks for effective persuasion toward an accepted end.","This optimizes means while leaving the end fixed.","This subjects the value of the end itself to examination.","This predicts effective means to recognition."],"Ask which proposal leaves the value of the goal unsettled."),
    q("history",1,"The Socratic problem","Why distinguish Plato's Socrates from the historical Socrates?",0,["The surviving portrayal is a literary source requiring interpretation, not a verbatim court record.","Plato's portrayal can provide no evidence about Socrates.","The trial's date establishes that every reported argument is authentic.","Differences among ancient portrayals prove that none records anything historical."],["This permits historical use while requiring source criticism.","Interpretive mediation does not eliminate evidential value.","A date does not authenticate speech word for word.","Differences require comparison, not universal dismissal."],"Distinguish evidence from an unmediated recording."),
    q("oracle",2,"Socratic wisdom","In the reconstruction of Apology 21b–23b, what advantage can a person who recognizes a gap have over an equally uninformed but confident person?",3,["Possession of the missing first-order explanation.","Proof that no answer to the question exists.","Freedom from the need to seek expertise.","A more accurate appraisal of their own epistemic position."],["Recognizing a gap does not fill it.","Local ignorance does not establish impossibility of knowledge.","Acknowledged ignorance can make expert inquiry more appropriate.","The advantage concerns the limits of one's understanding."],"Separate knowledge of a subject from appraisal of one's confidence."),
    q("craft",2,"Scope of expertise","Which criticism most closely fits the treatment of craftspeople in the oracle narrative?",1,["Practical skills cannot constitute knowledge.","Genuine competence in one domain does not warrant comprehensive ethical authority.","Being reputed wise is sufficient to refute a person's knowledge.","Anyone who overextends expertise loses all knowledge within the original domain."],["The narrative allows genuine expertise.","The criticism targets an unwarranted extension of that expertise.","Reputation alone neither establishes nor refutes knowledge.","An overreach does not retroactively erase domain competence."],"Identify what remains genuinely possessed after the criticism."),
    q("asymmetry",2,"Ignorance and moral confidence","Why does Socrates' contrast between wrongdoing and death resist a reading of him as universally doubtful?",2,["He infers that death must be good because it is unknown.","He treats the majority's verdict as knowledge of wrongdoing.","He expresses moral confidence while denying comparable knowledge that death is bad.","He abandons every claim to distinguish better from worse actions."],["Unknown badness does not imply goodness.","His moral judgment is not derived from the jury's numerical authority.","The asymmetry matters to his refusal to do what he takes to be wrong.","He continues making moral distinctions."],"Consider whether the same epistemic attitude is applied to both objects."),
    q("goods",3,"Priority and sufficiency","Suppose virtue governs the good use of wealth. Which further claim does NOT follow without another premise?",0,["Virtue alone suffices for flourishing regardless of external conditions.","Wealth can be used in ethically different ways.","Acquiring wealth does not settle how to use it well.","The quality of judgment matters to the ethical use of possessions."],["Priority in governing use does not establish independence from all external goods.","This is part of the contrast motivating the argument.","The governing role of judgment makes this distinction intelligible.","This is the stipulated role of virtue in the argument."],"Distinguish something governing use from being sufficient for every good."),
    q("recognition",3,"Evidence and constitution","If an unrecognized generous act is worthwhile, which account of recognition survives that counterexample?",1,["Recognition is necessary for every worthwhile act.","Recognition is sometimes defeasible evidence of worthwhile action.","Recognition alone constitutes the worth of every action.","Only recognized generosity can be morally valuable."],["The stipulated worthwhile case lacks recognition.","Evidence can be absent in some genuine cases and misleading in others.","Constitution by recognition would exclude the case.","This directly denies the stipulated value of the case."],"A sign of value need not be its necessary constituent."),
    q("refute",4,"Elenchus","An interlocutor's definition and two additional commitments jointly entail a contradiction. What has the refutation established so far?",3,["The definition must be false independently of the additional commitments.","The interlocutor knows no truths about the subject.","Socrates' preferred alternative is true.","The commitments cannot all be maintained together as formulated."],["A subsidiary commitment may be the source of the conflict.","The inconsistency is local, not proof of universal ignorance.","An alternative needs its own support.","Joint inconsistency is established; the repair remains open."],"Ask whether the reasoning singles out a unique premise to reject."),
    q("crito",4,"Principle and application","Grant the Crito's principle that one must not return injustice for injustice. What else is needed to conclude that escape is impermissible?",2,["That Socrates' sentence is unjust.","That escape would extend Socrates' life.","That escaping in these circumstances would itself constitute injustice.","That the public would disapprove of escape."],["An unjust sentence does not alone classify the response.","Survival does not determine the response's justice.","The bridge from the principle to this action needs this application premise.","Disapproval is not identical to injustice."],"Find the premise that places the proposed action under the rule."),
    q("universal",5,"Interpretive scope","Which fact is most relevant to distinguishing a universal verdict at Apology 38a from a claim about Socrates' vocation?",0,["He is responding to the prospect of living on condition that he abandon philosophical activity.","He has already discussed the craftspeople's skill.","The dialogue is available in more than one translation.","The oracle narrative contains a comparison among reputations."],["The practical alternative supplies context for the scope and force of the statement.","This bears on wisdom but less directly on the statement's immediate setting.","Translation matters, but plurality alone does not determine this interpretive contrast.","That narrative is relevant background, not the immediate alternative at issue."],"Locate the statement within the alternatives being considered."),
    q("practice",5,"Practical understanding","A defender includes reason-responsive care within 'examination' even when the caregiver cannot articulate a theory. What has this defense changed?",1,["It has shown that reasons are irrelevant to a good life.","It has widened examination beyond explicit philosophical dialogue.","It has proved that every act of care is well justified.","It has made the historical meaning of Socrates' statement uncontroversial."],["Reason responsiveness remains central.","The defense broadens the relevant activity, with a corresponding interpretive cost.","Care can still be mistaken or insensitive.","A defensible contemporary proposal does not settle a historical interpretation."],"Distinguish an expanded conception from evidence that it was the original one."),
    q("social",5,"Epistemic dependence","Which position can combine intellectual responsibility with reliance on testimony?",3,["All testimony must be personally reproduced before it is used.","Recognized experts are authoritative on every question.","Reliance on others prevents any commitment from being examined.","One can assess the grounds and limits of warranted trust without reproducing every inquiry."],["This eliminates much ordinary dependence rather than explaining it.","Authority must remain sensitive to domain and evidence.","Examining dependence is itself reflective activity.","Responsible dependence can be an achievement of inquiry."],"Consider what must be evaluated when inquiry is distributed."),
    q("steadfast",6,"Conviction and corrigibility","Which response most directly addresses the risk that a professedly examined conviction becomes dogmatic?",2,["Treat the time already spent reflecting as conclusive warrant.","Abandon any belief challenged by another person.","State the supporting reasons and remain responsive to objections that undermine them.","Measure justification by the personal sacrifice made for a belief."],["Past reflection does not prevent later error.","Disagreement alone is not a defeater of every warranted belief.","The commitment remains accountable to the grounds that justify it.","Sacrifice can demonstrate sincerity without establishing truth."],"Neither persistence nor reversal is justified simply by its emotional cost.",true),
    q("inequality",5,"Value and human standing","Which distinction best answers the worry that praising inquiry devalues people deprived of educational opportunities?",0,["The value of an activity differs from the equal moral standing of the people able or unable to pursue it.","All activities must have identical value if persons have equal standing.","Social barriers show that inquiry cannot benefit anyone.","A deprivation becomes a personal failing whenever the missing activity is valuable."],["This permits valuing inquiry while criticizing unequal access and rejecting diminished personhood.","Equal standing does not imply equal value of every activity.","Unequal access does not negate the good withheld.","This is the inference the objection challenges."],"Separate evaluating opportunities from ranking persons.",true),
    q("transfer",6,"Examination across disciplines","A philosopher has compelling evidence for a historical claim, but cites it as sufficient proof of an ethical ideal. Which Socratic concern transfers most directly?",1,["Historical research cannot yield knowledge.","Well-grounded competence can be extended beyond what its grounds support.","Ethical conviction is incompatible with awareness of ignorance.","Public disagreement makes the historical evidence unreliable."],["The concern allows genuine historical knowledge.","The warrant for the historical claim does not automatically justify the ethical ideal.","The chapter distinguishes local humility from universal doubt.","Disagreement does not by itself undermine the evidence."],"Identify the transition between the established claim and the stronger authority claimed.",true)
  ], { section: 4, caption: "What examination can establish", alternative: "Refutation detects incompatible commitments; determining which to revise and how to act requires additional reasons.", columns: ["Stage", "Result", "Further question"], rows: [["Clarify", "Identify a commitment and its scope", "Is this what the speaker means?"], ["Test", "Expose a conflict with another commitment", "Which commitment has better support?"], ["Revise", "Qualify or replace a premise", "Does the repair answer other cases?"], ["Act", "Use the best available reasons", "What would warrant reconsideration?"]] });
  revise("intro-03", [
    ["What counts as a philosophical answer?", `A philosophical question can remain unsettled even when everyone agrees about the immediate facts. A belief is true, but does the believer know? An action produces pleasure, but is it right? A sequence of experiences is continuous, but is the subject numerically the same person? These are not interchangeable demands for definitions. An answer may explain a concept, identify a constitutive relation, justify a norm or propose a theory of reality. The method must be appropriate to the kind of claim being made.

Consider the question whether personal identity consists in psychological continuity. One project investigates how speakers ordinarily use 'the same person.' Another asks what relation actually constitutes persistence. A third asks what should matter for responsibility or future concern, even if numerical identity is not preserved. The projects interact, but evidence for one does not automatically settle another. Ordinary usage may supply constraints on a theory without having the authority to determine every metaphysical possibility.

Philosophical method is therefore partly reflection on standards of adequacy. Deductive validity protects the passage from premises to conclusion; it does not select the right premises. An elegant theory may unify examples while misdescribing them. A historically faithful interpretation may recover an argument that is unsound. A coherent moral outlook may still reflect exclusion or bias. The relevant question is not which method guarantees success, but what a particular procedure establishes, what assumptions it requires and where criticism can enter.`],
    ["Analysis: from examples to conditions", `Plato's Euthyphro distinguishes supplying a pious action from explaining what makes actions pious. At 5d–6e, Socrates asks for an account that applies across cases. The demand is stronger than a list: it seeks something through which the cases can be understood. A contemporary analysis often expresses the proposed relation as a biconditional. If knowledge is analyzed as justified true belief, the proposal says both that knowledge requires those conditions and that those conditions suffice for knowledge.

These directions must be tested separately. To refute the necessity of justification, one would need a case of knowledge without justification in the relevant sense. To refute sufficiency, one needs justified true belief without knowledge. Gettier's famous 1963 cases target the latter. A justified inference can yield a true belief whose truth depends on a fact disconnected from the route that made the belief reasonable. Accepting the verdict that the belief is not knowledge defeats the proposed sufficiency claim, not every condition in the analysis.

The role of judgment is unavoidable. Calling a story a counterexample does not make the target verdict true. One must ask whether the case is coherent, whether the candidate conditions really hold, and whether the judgment survives clarification. Suppose a 'promise' is analyzed as a prediction of one's future conduct. A prediction understood by everyone merely as a forecast can occur without an undertaking. That defeats sufficiency if the analysis concerns undertaking an obligation. But a forecast made in a context of assurance may implicitly undertake something. The philosophical work lies in separating those cases, not in trusting the first wording of a vignette.

Analysis also admits different explanatory ambitions. Two conditions might coincide in every actual case yet differ in counterfactual cases. Even necessary coextension need not establish the direction of explanation: being loved because one is admirable is different from being admirable because one is loved. The Euthyphro's later discussion of divine love makes that issue explicit. A successful classifier can therefore leave the philosophical nature of a property unexplained.`],
    ["Thought experiments and the authority of a case", `A thought experiment directs attention to a structured possibility. It can test a universal thesis, separate properties normally found together or reveal a conflict among commitments. Its force depends on what the conclusion requires. An imagined device need not be technologically available to challenge a claim about all metaphysically possible persons. Conversely, an impossible description cannot refute a thesis restricted to genuine possibilities. Conceivability is evidence only if the route from imagining to possibility is defensible.

The distinction between a counterexample and an illustration matters. If one conceives two conscious beings with the same outward behavior, the description may illustrate the distinction between behavior and experience. It does not by itself prove that identical physical realizations could differ in experience. That stronger conclusion needs premises about which similarities have been held fixed and which possibilities have been established. Philosophical stories can become persuasive by letting an intuitively described feature do argumentative work it has not earned.

Comparative cases are especially useful when they isolate a disputed factor. If one case changes both intention and outcome, a changed moral judgment cannot identify which change matters. Holding outcome constant while varying intention offers a more discriminating comparison. Even then, language may introduce assumptions about foreseeability, agency or consent. A controlled case is an explicit idealization whose limits should be acknowledged, not a miniature world whose every relevant feature has magically been specified.

Experimental philosophy can investigate judgments and their sensitivity to wording, background and order of presentation. Such findings bear directly on claims that a verdict is uniform or stable. They do not imply that a majority verdict establishes a metaphysical or ethical truth. Nor does observed variation show that every judgment is worthless. The additional methodological task is to identify why the variation occurs and whether the varying factor is relevant to the question. A disagreement caused by misunderstanding differs from one caused by a genuine difference in morally relevant information.`],
    ["Reflective equilibrium and its critics", `A philosophical theory must often answer to particular judgments, general principles and wider explanatory commitments simultaneously. Reflective equilibrium names a process of revising these elements in relation to one another. Its starting judgments are considered judgments: confidence has some basis, and obvious sources of distortion are reduced. They are not stipulated to be infallible. General principles may correct particular judgments, while recalcitrant cases may require qualifying a principle.

An example is the relation between promise-keeping and rescue. A principle requiring every promise to be kept without exception conflicts with a judgment permitting an urgent rescue at the cost of missing a trivial appointment. Several repairs are possible. One can build exceptions into the rule, distinguish a pro tanto reason from an all-things-considered obligation, or reject the case judgment. The second repair preserves the reason created by a promise while allowing it to be outweighed. It earns support only if this distinction also clarifies other cases and does not merely rename the desired outcome.

Narrow equilibrium seeks fit among judgments and principles within a relatively restricted set. Wider inquiry considers alternative theories and relevant background accounts, including facts about human agency and social conditions. The distinction matters because internal consistency is cheap when inconvenient evidence is excluded. A prejudice can be made coherent by selecting only judgments that express it. Exposure to alternatives is an epistemic demand, not a decorative final step.

Critics nevertheless ask why coherence should track truth or justify a norm. Multiple stable equilibria may remain possible. A defender can respond that the method is a disciplined form of testing reasons, not a proof that all rational inquirers must converge. The defense then needs an account of evidential quality and exclusion of distortion. Its strength is revisability across levels; its limit is that no purely formal condition of fit decides which starting commitments deserve weight.`],
    ["Transcendental inquiry, description and interpretation", `A transcendental argument begins from something granted, such as the occurrence of experience, and argues that a disputed condition is necessary for it. Its schematic form is: Y occurs; Y is possible only if X; therefore X. The inference is straightforward once the necessity premise is accepted. The philosophical difficulty is defending that premise. An indispensable way of representing the world may establish a condition of our thought without establishing that the world independently has the represented structure. Strong and modest transcendental arguments differ in how much they claim to have shown.

Kant's inquiry into the conditions of possible experience gives this strategy its distinctive historical importance, but the schematic form does not by itself establish Kant's conclusions. One must distinguish a causal explanation of how a subject acquired a concept from an account of what makes a kind of judgment possible or objectively valid. A psychological developmental history can be relevant without answering the latter question. The chapter on transcendental idealism develops the specific philosophical commitments that a methodological outline must leave open.

Phenomenological description and hermeneutic interpretation raise different issues. Attending to an experience as experienced can disclose structures overlooked by an exclusively external description. It does not automatically decide what physical process realizes the experience or what exists independently of it. Similarly, interpreting a text requires attention to language, argumentative context, genre and historical situation. The interpreter's initial understanding of a passage may change their understanding of the work, which in turn changes how the passage is read. Such reciprocal adjustment is not a license to attribute whatever meaning one prefers.

A philosophical reconstruction seeks a clear and defensible argument; historical interpretation asks what an author had reason to mean in a particular context. Charity can guide reconstruction but must not silently turn an author into a proponent of a later theory. When a contemporary argument improves an ancient formulation, it should be identified as an adaptation. A source can be philosophically fruitful precisely because its assumptions differ from ours.`],
    ["Revising concepts and assessing philosophical progress", `Sometimes the goal is to improve a concept rather than report its ordinary use. Carnapian explication replaces a less exact concept with a more exact one suited to theoretical work. Similarity to the original matters, but so do precision and usefulness within a system. A stipulation does not become a discovery about ordinary language merely because it is clear. Its success depends on what the replacement allows us to explain or do, and what important distinctions it loses.

Ameliorative inquiry can ask which concepts would serve legitimate ethical or political purposes. That adds a normative burden: the purposes must themselves be defended. A definition of autonomy designed for a specific inquiry may sharpen one issue while obscuring dependence or social power. The right response is not that concepts must never change, but that the consequences of revision and the standards for judging them should be explicit. Descriptive, explanatory and revisionary projects can disagree because they seek different kinds of success.

Ordinary-language investigation supplies a complementary caution. Words function within practices, and an apparent paradox can arise when an expression is detached from the circumstances that give it a role. Clarifying use may dissolve a particular problem without showing that all philosophical questions are linguistic confusion. It may also reveal that a single familiar…3851 tokens truncated…simply being whatever an individual approves. Human dependence, response dependence and arbitrary subjectivity are different theses.`],
    ["Cognitivism, subjectivism and error theory", `Cognitivism treats moral judgments as expressing beliefs and moral sentences as apt for truth and falsity. It does not entail that any such beliefs are true. A person can believe in witches while the world contains none; similarly, an error theorist can accept a representational account of moral discourse and argue that its characteristic positive claims fail. Truth-aptness is a semantic status, not a guarantee of successful reference or knowledge.

Cognitivist subjectivism must also be distinguished from expressivism. On a simple speaker-relative subjectivism, 'cruelty is wrong' reports something like the speaker's disapproval. It is a claim about an attitude and may be true or false. Expressing disapproval need not report that one has it. The difference becomes important in disagreement. If one speaker reports their disapproval and another reports their approval, both autobiographical reports may be accurate. Their practical opposition has not thereby disappeared, but the theory needs an account of why the exchange presents itself as disagreement about cruelty.

Mackie's error theory in Ethics: Inventing Right and Wrong, chapter 1, separates the purported objectivity of moral judgment from the existence of the values it purports to represent. A contemporary reconstruction has a semantic premise, that ordinary categorical moral judgments commit us to objective prescriptivity, and a metaphysical premise, that nothing satisfies that commitment. Together they support systematic error in that range of judgments. Denying one premise blocks this route without automatically establishing a complete rival theory.

The scope qualification matters. A global slogan that 'every moral sentence is false' creates immediate trouble if it includes both a sentence and its classical negation. The relevant error theory concerns a specified class of positive or substantive moral claims, with further work needed on negation, permission and embedded discourse. It is also different from claiming that everyone has made some moral mistakes. Ordinary fallibility presupposes no systematic failure of the discourse's central commitments.

An error theory does not straightforwardly prescribe selfishness. A prescription would itself need justification. An error theorist may retain desires, commitments, aversions and cooperative practices, or advocate revising moral discourse. Whether abolition, fictional use or another strategy is appropriate is a further question. It is a mistake to refute the theory merely by observing that its proponents still care about others; practical concern and belief in objective moral requirements are distinguishable.`],
    ["Objectivity, explanation and the argument from queerness", `Mackie's challenge is not simply that objective values would be unusual. Its force depends on what such values would have to be and how they could be known. Objective prescriptivity is supposed to supply authority not contingent on an agent's actual desires. A critic asks how a property can both characterize the world and possess this categorical practical significance. A parallel epistemological question asks what access to that significance could look like. Metaphysical distinctiveness and epistemic access are separate burdens, even when presented together.

A naturalist response seeks to identify moral facts with facts belonging to the natural world. An irreducible normative realist instead rejects the demand to reduce all reasons to nonnormative facts. Neither response can stop at naming its position. The naturalist must explain how the proposed natural basis plays the moral role. The non-naturalist must explain why irreducibility is not a reason to dismiss the domain and how our judgments can be responsibly corrected. Pointing to mathematics can challenge a blanket rejection of nonempirical knowledge, but does not prove that moral knowledge works in exactly the same way.

One useful diagnostic separates categorical authority from irresistible motivation. A reason can apply to an agent who ignores it. If objectivity is construed as a force that automatically makes every person act rightly, ordinary wrongdoing seems to refute it. But many realists claim only that a reason obtains independently of compliance. The critic must target that thesis rather than a psychological necessity the realist denies. Conversely, removing irresistible motivation leaves a genuine question about why the purported reason has authority for an indifferent agent.

The demand for explanation is itself contested. If every reason must be justified by a prior reason, inquiry threatens regress. If some reasons are basic, both realist and anti-realist accounts need to distinguish intelligible starting points from arbitrary assertions. A realist may argue that the avoidable suffering of a person is an intelligible reason for action without a further desire-based validation. An opponent can accept concern for suffering while resisting the metaphysical interpretation. Their disagreement now concerns the explanatory status of the reason, not the sincerity of the concern.

This is why neither 'mysterious' nor 'obvious' settles the issue. Queerness arguments need a standard of acceptable explanation and a reason to apply it to normativity. Realist replies need more than the conviction that some wrongs are clear. The dispute tests both our ontology and our conception of what must be explained.`],
    ["Naturalism and the open question", `G. E. Moore's Principia Ethica, especially §§10–14, presses the difference between identifying something good and defining goodness. Suppose someone proposes that 'good' means 'pleasant.' A competent speaker may still understand the question whether a pleasant thing is good as a substantive question. Moore uses this apparent openness to challenge a proposed definition. The thought is that an adequate analysis should not leave the alleged identity as an unresolved substantive issue for someone who fully understands it.

There are several steps here. The question must genuinely remain open, not merely feel unfamiliar. Its openness must bear on meaning, not on a speaker's ignorance. And a conclusion about meaning must not be silently promoted into a conclusion about the identity of properties. Informative identities complicate the last step. Two expressions can differ in cognitive significance while referring to the same entity or property. The fact that someone understands both expressions without knowing an identity does not by itself show the identity false.

A synthetic naturalist can therefore reject an analytic definition of goodness in terms of a natural description while defending a substantive identity discovered through theoretical inquiry. Such a theory needs positive evidence: perhaps explanatory integration with accounts of flourishing, cooperation or practical reasoning. An analogy with scientific identities shows that informative identity is possible in principle; it does not prove that any proposed moral identity is true. The analogy removes one objection while leaving the theory's own burden intact.

Naturalism also differs from the rule that whatever is natural is good. Disease and predation are natural in an ordinary sense, but a naturalist moral theory need not approve of them. The question concerns the kind of facts constituting value, not a blanket endorsement of what occurs without human intervention. Likewise, a naturalist need not infer an obligation from a purely descriptive premise without additional support. A proposed identity or bridge principle is itself part of what requires defense.

Hume's observation about transitions from 'is' to 'ought' in Treatise 3.1.1.27 addresses an inferential transition; Moore's argument addresses proposed analysis and the nature of goodness. They can illuminate one another but are not the same argument. Keeping them apart prevents a familiar slogan, 'you cannot derive ought from is,' from appearing to decide every issue between naturalists and their critics.`],
    ["Expressivism, disagreement and embedded moral language", `Expressivism begins from the practical role of moral thought. Rather than explain a fundamental moral judgment solely as representation of an independently characterized moral property, it gives attitudes, norms or plans an explanatory role. The point is not that moral conversation is merely a display of emotion. Stable commitments can be disciplined, informed and capable of criticism. Disagreement may involve incompatible practical commitments rather than contradictory autobiographical reports.

A simple model illustrates both the attraction and the problem. Suppose condemning cruelty expresses a commitment to rule it out in practical deliberation. This explains why sincere condemnation normally matters to action and why another person's endorsement can be opposed rather than merely described. Yet moral sentences also occur in questions, negations, disjunctions and conditionals. Their contribution to these constructions cannot be explained by treating every occurrence as an act of condemnation.

Consider the argument: if deception is wrong, inducing another to deceive is wrong; deception is wrong; therefore inducing another to deceive is wrong. Its form is modus ponens. The antecedent in the conditional is not independently asserted. Someone may accept that conditional while being undecided whether deception is wrong. But the same clause must make a stable semantic contribution in both occurrences if the inference is to avoid equivocation. This is the Frege–Geach pressure on a simple speech-act or exclamation model.

The challenge is not that an expressivist personally cannot reason validly. It is a theoretical demand to explain validity, logical composition and inconsistency using the account of moral meaning. Sophisticated expressivists represent combinations of plans or norm-acceptances and develop constraints on their joint acceptance. An inconsistent set of commitments may be criticized without interpreting each component as a report of a private feeling. The details matter: a proposal must handle negation and mixed descriptive–normative constructions, not just the one familiar conditional.

Quasi-realist projects seek to explain why truth talk, objectivity language and apparently realist forms of moral argument are legitimate from an expressivist starting point. This makes a crude contrast between 'realists who say moral statements are true' and 'expressivists who never do' inadequate. A minimalist account of truth can permit saying that cruelty is wrong is true without settling the deeper explanatory dispute. The question becomes what explains the thought, its semantic structure and its entitlement to those forms of discourse.

A critic can still ask whether the expressivist has reproduced the representational commitments they intended to explain differently. A defender can answer that earning the right to ordinary moral language is not the same as adopting a robust moral ontology. This is a live theoretical dispute about explanation, not a disagreement that can be resolved by asking whether one side uses the word 'true.'`],
    ["Motivation, amoralists and practical authority", `Moral judgment often motivates, but several theses can be extracted from that observation. A psychological generalization says that people who sincerely judge an action required usually have some motivation to do it. A strong internalism asserts a necessary connection. Qualified versions restrict the connection to rational or otherwise suitably functioning agents. Externalism denies the relevant necessity while allowing a frequent association mediated by desires, dispositions or commitments.

An amoralist is a proposed subject who sincerely judges that an action is morally required while having no motivation at all to perform it. Whether such a case is possible is contested. Weakness of will is not automatically a counterexample to every internalism: a person can be motivated to comply yet act otherwise because competing motives prevail. Depression and other impairments also bear differently on unrestricted and qualified theses. The exact claim must be stated before a case can test it.

Cognitivism does not by itself entail externalism. A theory can connect moral belief with rational agency in a way that supplies motivational implications. Expressivism offers an economical account if the relevant attitudes are already practical, but that advantage is not a proof of the entire semantics. Similarly, a successful account of action-guidance need not vindicate categorical moral authority. Being moved by a judgment and having a reason to act as it directs are distinct.

Hume's argument in Treatise 3.1.1 places the practical influence of morals alongside his account of reason's limits. In reconstructing it, isolate the premises about motivation from the conclusion about moral distinctions. Someone who rejects the account of reason can resist the conclusion without denying that morality influences action. This is an instructive instance of a broader principle: a theory supported by several connected claims must be tested at its contested joints, not treated as an indivisible historical slogan.`],
    ["Disagreement, genealogy and moral knowledge", `Moral disagreement is a datum that theories must explain. It does not by itself entail that no moral truth exists: disagreement also occurs where participants accept objective standards. The stronger anti-realist argument asks whether the best explanation of persistent variation appeals to social histories, interests and ways of life rather than differential access to independent moral facts. The argument is comparative and explanatory, not the deductive inference from disagreement to falsity.

A realist may explain some disagreements through factual ignorance, partiality or unequal conditions of deliberation. That reply is strongest when it identifies a particular distortion rather than calling every dissenter biased. Anti-realists must likewise distinguish variation in moral principles from disagreement about circumstances or different applications of shared principles. After those distinctions, substantial conflict may remain. Whether a realist explanation is economical or ad hoc then becomes a serious question.

Genealogical and evolutionary challenges sharpen the epistemological issue. If a belief-forming process would have produced the same conviction regardless of its truth, confidence in the conviction may be undermined. The crucial premise is not simply that the belief has a causal history. Every belief does. The challenge is that the history is insensitive to the feature invoked to make it correct. To reach a skeptical conclusion, the argument must also exclude an independent justification or a relevant connection between the historical pressures and truth.

A realist can seek a connection through facts about suffering, social dependence and the capacities of agents, or defend rational support that survives the genealogy. Each response incurs a burden. An anti-realist may explain why certain commitments persist without claiming access to independent facts, but still owes an account of how criticism and improvement are possible within practical thought. Describing how a judgment arose is different from justifying it on either approach.

Moral epistemology consequently cannot be reduced to choosing a metaphysical label. Testimony, experience, reflection and sensitivity to affected persons can contribute to judgment under several theories. A philosopher must identify what each contributes and how defeaters are handled. The relevant standard is not immunity to error but a defensible relation between grounds, judgment and correction.`],
    ["Constructivism and the sources of standards", `Constructivist approaches locate normative truth or authority in an appropriately characterized procedure or standpoint of practical reasoning rather than treating that procedure as merely detecting wholly independent normative facts. The construction is not usually actual majority voting. Conditions such as adequate information, consistency, reciprocity or freedom from coercion can separate a justified outcome from what people presently accept. Different versions defend different conditions and different scopes.

The central question is what authorizes those conditions. If the procedure incorporates substantive moral assumptions, it may seem to presuppose the very normativity it was meant to explain. If it contains only thin formal constraints, it may seem too weak to exclude vicious but coherent commitments. A constructivist response can ground constraints in features of agency or in commitments unavoidable from a practical standpoint. The critic then asks whether those features really generate the promised moral requirements, rather than merely requirements for efficient pursuit of any end.

This is a useful contrast with simple subjectivism. An actual preference can be rejected under a constructive procedure, so construction need not make present approval decisive. It is also a contrast with a straightforward discovery model, though classification as realist or anti-realist depends on what independence and objectivity mean in the debate. The position should be evaluated through its account of authority, not assigned a verdict by placing it in a taxonomy.

A defensible comparison therefore keeps several questions in view at once: what moral judgments do, what could make them correct, why they matter to action, and how they can be warranted. No single familiar observation decides the whole dispute. Moral disagreement does not alone establish error theory; open questions do not alone refute every natural identity; practical influence does not alone establish expressivism; and the possibility of procedural criticism does not alone establish constructivism. The philosophical work consists in making the intervening arguments explicit and comparing their costs.`]
  ], ["G. E. Moore, Principia Ethica (1903; linked 1922 reprint), §§10–14; J. L. Mackie, Ethics: Inventing Right and Wrong (Penguin, 1977), ch. 1, §§8–9; David Hume, Treatise 3.1.1, especially paragraph 27. Mackie requires a lawful library or purchased edition.", "https://www.gutenberg.org/ebooks/53430"],
  "Read Moore's treatment of a proposed definition before comparing it with a synthetic identity claim; the latter is a contemporary reply, not Moore's conclusion. For Mackie, separate the semantic commitment attributed to ordinary discourse from the arguments against its satisfaction. Read Hume's final is–ought paragraph in the context of the preceding motivational argument. The chapter's deception inference and diagnostic cases are original reconstructions. No copyrighted passage is reproduced.",
  [["Moore, Principia Ethica, §§10–14 — primary text", "https://www.gutenberg.org/ebooks/53430"], ["Hume, Treatise, Book III, Part I, §1 — primary text", "https://davidhume.org/texts/t/3/full"], sep("Moral Realism", "moral-realism"), sep("Moral Anti-Realism", "moral-anti-realism"), sep("Moral Naturalism", "naturalism-moral"), sep("Moral Cognitivism vs. Non-Cognitivism", "moral-cognitivism"), sep("Moral Motivation", "moral-motivation"), sep("Constructivism in Metaethics", "constructivism-metaethics")], [
    q("axes",0,"Semantics and epistemology","A theory establishes that moral sentences have truth conditions. What remains open on that result alone?",2,["Whether the sentences can be assessed for truth at all.","Whether their declarative form can express propositions under the theory.","Whether anyone is warranted in believing that those conditions obtain.","Whether false moral beliefs are semantically possible."],["Truth conditions already supply truth-evaluability.","This is part of the representational account stipulated.","An account of truth conditions does not supply epistemic warrant.","Truth-evaluability permits falsity; the unresolved question here concerns warrant."],"Keep a sentence's correctness conditions distinct from access to them."),
    q("firstorder",0,"Metaethics and normative ethics","Two philosophers both condemn gratuitous cruelty, one as a naturalist realist and one as an expressivist. What is compatible with their agreement?",0,["They disagree about what explains the moral judgment's meaning and status.","They must agree that wrongness is an irreducible non-natural property.","The expressivist must retract the condemnation to remain consistent.","The shared verdict proves naturalism."],["A first-order verdict underdetermines its metaethical explanation.","Neither shared verdict nor naturalism entails that metaphysics.","Expressivists can condemn cruelty.","The verdict is compatible with competing accounts."],"Identify the level at which the agreement occurs."),
    q("error",1,"Error-theoretic premises","Which reply grants a cognitivist account of objective moral claims while rejecting the negative metaphysical premise of error theory?",3,["The claims fundamentally express attitudes rather than beliefs.","The claims only report each speaker's current preferences.","The claims have no coherent truth conditions.","Some objective requirements exist and some judgments correctly represent them."],["This challenges the semantic account.","This substitutes a subjective content for the stated objective one.","This rejects the stipulated cognitivist account.","This accepts representational purport while denying systematic failure."],"Keep the content of the claim fixed and ask whether it is satisfied."),
    q("report",1,"Expressing and reporting attitudes","On simple speaker-relative subjectivism, A reports disapproval of cruelty and B reports approval. Why may this misdescribe their apparent moral disagreement?",1,["Attitude reports can never be true.","Both reports can be accurate even though A and B oppose one another about cruelty.","Expressing an attitude always reports an objective property.","Different attitudes logically require identical moral judgments."],["They can accurately describe attitudes.","The reports' compatible truth leaves the practical opposition to be explained.","Expression and representation of an objective property are distinct.","The stated attitudes support opposed judgments."],"Ask whether the two autobiographical propositions contradict one another."),
    q("scope",1,"Scope of error theory","Why must an error theorist qualify the slogan 'every moral sentence is false' when using classical negation?",0,["Including both a sentence and its negation would conflict with the classical truth conditions.","Classical logic requires every positive moral claim to be true.","A false moral belief cannot be a belief.","A moral sentence cannot contain a negation."],["Classical negation does not permit both p and not-p to be false in a bivalent interpretation.","Logic alone does not make substantive moral claims true.","Beliefs can be false.","Negated moral sentences are ordinary parts of discourse."],"Test the slogan on a sentence and its contradictory."),
    q("queer",2,"Authority and motivation","A realist says a moral reason applies independently of a person's desires. Which objection changes the thesis into a stronger psychological claim?",2,["Asking how one could know that reason obtains.","Asking what makes it a reason for an indifferent agent.","Insisting it is refuted whenever someone recognizes the reason but acts otherwise.","Asking whether a natural fact could possess categorical authority."],["This targets epistemic access.","This targets categorical authority directly.","Application of a reason does not entail that it irresistibly motivates compliance.","This targets the metaphysical basis of the stated thesis."],"Separate being bound by a reason from being compelled to follow it."),
    q("identity",3,"Open-question argument","Which claim is a synthetic naturalist entitled to make without treating the open-question argument as irrelevant?",1,["A competent speaker's uncertainty proves any proposed natural identity.","Failure of a synonymy claim does not by itself refute a substantive property identity.","Any natural property must be morally good.","Moral identities need no evidence if scientific identities exist."],["Uncertainty does not establish an identity.","Meaning and property identity require distinct arguments.","Naturalism does not endorse every natural phenomenon.","Scientific analogies leave the particular moral identity's burden intact."],"Distinguish a linguistic analysis from an informative identity."),
    q("hume",3,"Is–ought and open questions","Which distinction best separates Hume's is–ought observation from Moore's open-question challenge?",3,["Hume addresses only grammar, Moore only historical usage.","Hume proves naturalism, Moore proves expressivism.","Both are identical arguments once goodness is mentioned.","Hume challenges an inferential transition; Moore challenges proposed analyses of goodness."],["Both bear on substantive philosophical claims, not only usage.","Neither result follows directly.","The targets and premises differ.","This keeps the logical transition distinct from the analysis of a concept or property."],"Compare the kind of philosophical move each author questions."),
    q("embedded",4,"Frege–Geach problem","Someone accepts 'If deception is wrong, inducing deception is wrong' while suspending judgment on deception. What must a moral semantics explain?",0,["How the antecedent contributes meaning without its condemnation being asserted.","Why the speaker is logically committed to condemning deception.","Why every conditional has a true antecedent.","Why modus ponens applies only to descriptive vocabulary."],["The embedded clause must have a stable contribution despite being unasserted.","Acceptance of a conditional does not assert its antecedent.","A conditional can be true with a false antecedent.","The challenge is to account for ordinary moral modus ponens, not exclude it."],"An occurrence of a sentence need not be an assertion of it."),
    q("logic",4,"Logical consistency of commitments","An expressivist models the incompatibility of jointly accepted plans. What further burden remains?",2,["Proving that expressivists never use moral truth talk.","Showing every attitude is an autobiographical belief.","Explaining logical composition, including negation and mixed descriptive–normative constructions.","Denying that ordinary moral arguments use conditionals."],["Quasi-realists may vindicate truth talk.","This would replace the account with a reporting theory.","A local incompatibility model must extend to the actual range of discourse.","The discourse to be explained contains conditionals."],"Solving one example need not provide a compositional semantics."),
    q("quasireal",4,"Minimal truth and realism","Why does an expressivist's use of 'It is true that cruelty is wrong' not alone establish robust moral realism?",1,["Any sentence containing 'true' is meaningless.","A minimalist truth predicate can be used without settling the underlying explanatory account.","Truth talk requires denying every practical attitude.","All realists reject the word 'true'."],["The issue is the work performed by truth talk, not its meaningfulness.","The deeper disagreement concerns meaning, metaphysics and explanation.","No such incompatibility follows.","Realists characteristically permit it."],"Ask how much metaphysical work the truth predicate is doing."),
    q("akrasia",5,"Motivational internalism","A person judges an act required, feels some motivation, but acts otherwise. Which thesis is NOT refuted by this case alone?",3,["Sincere moral judgment guarantees compliant action.","Every motive generated by moral judgment defeats competing motives.","A sincere judgment makes contrary action impossible.","Sincere moral judgment necessarily brings some motivation."],["The contrary action defeats guaranteed compliance.","A competing motive can prevail in the stipulated case.","The case includes contrary action.","Some motivation is present, so that connection remains intact."],"Differentiate motivation from its success in governing behavior."),
    q("amoralist",5,"Qualified internalism","A counterexample to internalism restricted to rational agents must establish which additional condition?",0,["The unmotivated sincere judge satisfies the relevant rationality condition.","The unmotivated judge is unpopular.","The judge acts contrary to the verdict despite some motivation.","Most people in the community disagree with the judge."],["Without this condition, the case may lie outside the restricted thesis.","Popularity is not the condition of the theory.","Some motivation would not refute the stipulated motivational connection.","Disagreement does not settle rationality or motivation."],"A universal restricted to a domain must be tested inside that domain."),
    q("disagreement",6,"Explanatory arguments","What strengthens an argument from disagreement beyond the observation that moral opinions vary?",2,["Treating every dissenter as confused without investigation.","Assuming the absence of moral truth as a premise.","Comparing explanations of persistent disagreement after factual and contextual differences are considered.","Counting one disagreement as a deductive contradiction in realism."],["This immunizes the preferred account rather than testing it.","That would beg the main question.","This assesses the explanatory force of the datum under competing accounts.","Realism permits disagreement and error."],"A discriminating argument must explain why the datum favors one theory."),
    q("genealogy",6,"Debunking and warrant","A genealogical argument shows that a conviction has social causes. What is still needed to undermine its warrant on truth-insensitivity grounds?",1,["Proof that any caused belief is false.","An argument that the causes are insensitive to correctness and that independent justification does not repair the problem.","Evidence that many others share the conviction.","A stipulation that no belief can have both causes and reasons."],["Caused beliefs can be true and warranted.","Causal origin alone does not establish epistemic defeat.","Shared belief does not address truth-sensitivity.","The stipulation confuses explanation of belief with justification."],"All beliefs have histories; the issue is what a particular history undermines."),
    q("construct",7,"Constructivist authority","Why does identifying a consistent choice procedure not yet establish a successful moral constructivism?",3,["Actual majority agreement must replace every idealization.","Procedures cannot criticize actual preferences.","Constructivism requires that all existing judgments be correct.","The procedure's constraints and authority need defense, especially if consistency permits vicious commitments."],["Constructivism may explicitly reject actual voting as its standard.","Idealized conditions can criticize current preferences.","Construction can identify error in current judgment.","The account must explain why this procedure yields authoritative standards."],"A coherent process may serve objectionable ends.",true),
    q("independence",0,"Forms of dependence","A theory grounds some moral facts in human needs while denying that current approval makes them true. Which distinction does it illustrate?",0,["Dependence on human features is not identical to dependence on actual approval.","Every human-related fact is a report of preference.","Naturalism entails that needs never matter.","Moral facts about humans must be independent of all human features."],["Human practices and needs can matter without approval being constitutive.","Needs are not reducible by definition to reports of preference.","Many naturalist accounts appeal to needs or flourishing.","The subject matter may essentially concern human features."],"Specify which dependence relation is being claimed.",true),
    q("transfer",7,"Methodological scope","A theory explains moral motivation elegantly but cannot explain the stability of a clause across asserted and conditional uses. Which assessment is best supported?",2,["Its explanatory success proves its semantics adequate.","Its semantic difficulty proves all its psychological claims false.","It has an advantage on one dimension and an unresolved embedding problem on another.","The embedding problem shows that moral reasoning is impossible."],["Motivational explanation does not discharge the semantic burden.","A failure in one component need not refute every other component.","The two dimensions must be assessed separately before comparing the whole account.","The problem concerns a theory of reasoning, not a proof that reasoning cannot occur."],"Avoid turning a local strength or weakness into a global verdict.",true)
  ], { section: 7, caption: "Competing explanations of moral thought", alternative: "The table compares theories by explanatory task rather than ranking them. Each faces a distinct burden alongside shared questions about meaning, warrant and action.", columns: ["Approach", "Central proposal", "Pressure point"], rows: [["Naturalist realism", "Some moral facts are natural facts", "Defend the identity and its normative role"], ["Non-naturalist realism", "Some facts are irreducibly normative", "Explain authority and epistemic access"], ["Error theory", "Characteristic positive claims systematically fail", "Defend both purport and absence premises"], ["Expressivism", "Practical attitudes help explain moral thought", "Account for composition and logical relations"], ["Constructivism", "A practical procedure or standpoint constitutes standards", "Justify its constraints and authority"]] });
  // Keep the philosophy-centered introduction published before this editorial pass.
  // Replace only its two oldest generic items; preserve their complete historical keys.
  const introduction = revisions["intro-01"];
  introduction.retiredChecks = [...(introduction.retiredChecks || []), ...introduction.checks.filter(q => /intro-01-[ab]$/.test(q.id))];
  introduction.checks = introduction.checks.filter(q => !/intro-01-[ab]$/.test(q.id));
  const introQuestions = [
    q("wonder",0,"Philosophical explanation","How does the appeal to wonder function in this chapter's opening?",1,["It makes surprise sufficient evidence that a theory is false.","It identifies an explanatory demand within something initially familiar.","It restricts inquiry to phenomena that science cannot study.","It treats emotional admiration as the definition of knowledge."],["Surprise can motivate inquiry without refuting a theory.","The familiar can become philosophically puzzling when its conditions are questioned.","Philosophy can question familiar and scientifically investigated phenomena.","The opening concerns a demand for explanation, not an epistemic definition."],"Ask what changes when the familiar becomes a problem."),
    q("history",1,"Historical comparison","Which comparison best respects the plurality described in the historical survey?",3,["Translate every tradition's central term as a synonym of a Greek term.","Treat each region as expressing one internally unified doctrine.","Infer that superficially similar conclusions have identical argumentative grounds.","Compare arguments about selfhood while retaining differences in their textual and intellectual settings."],["Forced synonymy can erase significant conceptual differences.","The traditions contain internal disagreement.","Similar conclusions can arise from different premises and purposes.","This permits substantive comparison without assuming identity."],"Comparison needs both a shared question and attention to difference."),
    q("overlap",2,"Disciplinary connections","Why can moral responsibility involve ethics, metaphysics and philosophy of mind?",0,["It concerns accountability, agency and what makes an action attributable to a person.","A problem belongs to several fields only when no argument can address it.","The three disciplines use the word responsibility with necessarily identical definitions.","Evidence about agency replaces every normative question about accountability."],["These connected questions explain the overlap without collapsing the disciplines.","Overlap does not imply intractability.","Related investigations need not share an identical technical vocabulary.","Facts about agency inform but do not automatically settle normative standards."],"Separate the questions about the agent from the questions about accountability."),
    q("euthyphro",3,"Direction of explanation","Suppose piety and being loved by all the gods are necessarily coextensive. Why might Socrates still reject the latter as an explanatory definition?",2,["Necessary coextension entails that both properties are empty.","An explanatory definition must mention a contingent property.","Coextension does not establish which property explains the other.","A property cannot be necessarily connected to another property."],["Necessarily coextensive properties may have instances.","There is no such general requirement.","A necessary connection need not identify an explanatory nature.","Necessary connections are precisely what the stipulation allows."],"An extension tells us what falls under a predicate, not automatically why."),
    q("theology",3,"Historical argument and adaptation","What is required before using the Euthyphro discussion to reject every contemporary divine command theory?",1,["Only recognition that Plato wrote before those theories.","Additional arguments addressing those theories' distinct claims about goodness, obligation and divine nature.","An assumption that agreement among the gods is impossible.","Proof that all contemporary theorists use identical vocabulary."],["Chronology does not establish the broader conclusion.","The dialogue's immediate target is narrower than the family of later theories.","The philosophical objection is not limited to divine disagreement.","Shared vocabulary would not supply the missing argument."],"Compare the historical target with the scope of the proposed conclusion."),
    q("science",4,"Naturalism and empirical inquiry","Which position fits the chapter's account of the relation between philosophy and science?",0,["Empirical findings may constrain a philosophical theory while leaving conceptual or normative issues open.","Every philosophical claim is insulated from empirical correction.","Once a topic is studied empirically it has no philosophical dimensions.","A descriptive explanation of moral belief by itself justifies the belief."],["This allows continuity and division of explanatory tasks.","Many philosophical arguments have empirical premises.","Questions about explanation, evidence and ontology can remain.","Causal explanation of belief differs from its justification."],"Ask what kind of conclusion the evidence directly supports."),
    q("methods",5,"Methodological limits","A thought experiment produces conflicting judgments. Which response follows the chapter's methodological approach?",3,["Choose the judgment most common in one's own tradition.","Abandon all conceptual inquiry immediately.","Treat the first judgment as incorrigible evidence.","Examine background assumptions, wording and the role the verdict plays in the argument."],["Local prevalence is not by itself a philosophical warrant.","A local difficulty does not refute every use of the method.","The judgments themselves can require scrutiny.","This evaluates whether the method is providing the evidence claimed."],"The disagreement is something to investigate before drawing a global verdict.",true),
Warning: truncated output (original token count: 147678)
Total output lines: 250

    q("wittgenstein",6,"Conceptions of philosophical progress","How does the chapter distinguish the clarificatory conception associated with Philosophical Investigations §§109–133 from explanatory theory construction?",2,["Clarification makes every existing belief true.","Theory construction is necessarily inconsistent.","Clarification may dissolve confusions without supplying a scientific-style explanatory theory.","Clarification requires rejecting ordinary language altogether."],["Clarification does not validate every belief.","The comparison does not refute all theories.","The difference concerns philosophical aims and standards of success.","Attention to ordinary use can be central to clarification."],"Compare the proposed achievements rather than ranking the methods by decree.",true),
    q("transfer",7,"Levels of philosophical inquiry","A thinker explains how a society acquired a conception of justice, then concludes that the conception is justified. What remains to be supplied?",1,["A more exact date for its first appearance alone.","A reason connecting that history with normative justification.","A proof that the conception has no social causes.","An assumption that all inherited conceptions are false."],["Dating improves history but does not itself establish justification.","The explanation of origin is not yet an evaluation of its reasons.","A caused conception can be justified.","The opposite blanket verdict is equally unsupported."],"Distinguish a genealogy from a vindication.",true)
  ];
  introduction.checks.push(...introQuestions.map(([slug, section, concept, question, answer, options, feedback, hint, cumulative = false]) => ({ id: "intro-01-ed1-" + slug, section, concept, question, answer, options, feedback, hint, cumulative, cross: slug === "transfer", difficulty: "intermediate" })));
  revise("intro-04", [
    ["Reasons and the claim to understanding", `Philosophy distinguishes having a conviction from possessing reasons that support it. The distinction is not a demand that every belief be reached by a conscious argument. Perception, memory and testimony can supply knowledge without a person first arranging sentences into a proof. An argument instead makes a proposed relation of support explicit: some claims are offered as grounds for another. Once exposed, that relation can be examined independently of the speaker's confidence, eloquence or standing.

A premise is a claim offered in support; a conclusion is the claim it is offered to support. These are roles within an argument, not permanent properties of sentences. That knowledge requires truth can be the conclusion of one argument and a premise in another argument about skepticism. Nor is a conclusion necessarily the last sentence uttered. A philosophical text may announce its conclusion first, develop supporting reasons and finally consider an objection. Reconstructing the reasoning requires interpreting that organization.

The distinction between an argument and an explanation can be subtle. In an argument, the issue is whether to accept a claim; in an explanation, the claim may be accepted while its grounds or causes are in question. The same proposition can contribute to both. Evidence that a theory predicted an observation may support accepting the theory, while the theory explains why the observation occurred. Confusing these directions can create circular reasoning: one cannot establish a disputed theory merely by explaining the observation through that theory.

Aristotle's Prior Analytics I.1, 24b18–20, characterizes deduction through what follows necessarily from specified assumptions. Its importance here is the focus on the relation of consequence. The history and scope of Aristotle's syllogistic should not be identified without qualification with modern predicate logic. Nevertheless, the basic demand to explain why a conclusion follows gives argumentative reconstruction a standard more exacting than persuasion.`],
    ["Making an argument's commitments visible", `Consider an original reconstruction about epistemic luck: knowledge requires truth; a person's belief is false; therefore that person does not know the proposition. To make its structure explicit, let K mean that the person knows this proposition and T mean that it is true. The premises are K → T and ¬T; the conclusion is ¬K. This is modus tollens. If K were true, the first premise would require T; the second denies T, so K cannot be true while both premises hold.

The corresponding inference from T to K is different. A proposition's truth is compatible with a person's not knowing it. K → T, T, therefore K affirms the consequent. A true guess provides an intelligible counterexample: T is true, K is false, and K → T remains true. The counterexample does not show that the conclusion of every such inference is false. It shows that the premises do not guarantee it. A person may know on some occasions when the premise is true, but those occasions do not validate this form.

An enthymeme leaves a premise unstated. Suppose someone says that a belief is based on testimony and therefore is not knowledge. An additional premise excluding testimonial knowledge would make the inference easier to reconstruct, but also expose a controversial commitment. The interpreter should not silently accept that commitment or automatically attribute its strongest universal form to the speaker. Perhaps the speaker means that this witness is unreliable. Context can change the appropriate reconstruction.

Charity therefore has limits. It seeks an intelligible, appropriately strong version of a position while remaining answerable to what the text and context support. Adding whatever premises make an argument valid can turn any conclusion into a trivial deduction. A useful reconstruction identifies which missing commitments the author could reasonably accept, whether those commitments have independent support, and how much of the conclusion they justify.`],
    ["Validity, soundness and the burden of premises", `In classical semantics, an argument is valid when no admissible interpretation makes all its premises true and its conclusion false. This is a universal condition, not a measure of how often the inference succeeds. A countermodel is a single interpretation demonstrating the prohibited combination. The relevant interpretations depend on the language and logical system. Propositional validity treats atomic sentences schematically; first-order validity also attends to quantifiers, domains and predicate interpretations.

An argument is sound when it is valid and all its premises are true. Soundness guarantees a true conclusion. A true conclusion alone guarantees neither validity nor soundness. The conclusion may be reached through an invalid inference, or through a valid inference with false premises. To evaluate an argument, one must therefore ask separately whether its premises are true and whether they support the conclusion in the intended way.

For a simple illustration, 'All birds are mammals; all mammals are animals; therefore all birds are animals' has a valid categorical structure and a true conclusion, but its first premise is false. The logical relation preserves truth if the premises are true; it does not make them true. By contrast, 'All birds are animals; all cats are animals; therefore all cats are birds' has true premises and a false conclusion. Sharing a predicate does not identify the classes. The example exposes an inference error rather than a factual error in either premise.

Validity also differs from relevance and explanatory adequacy. In classical logic a conclusion already contained among the premises follows validly. That does not make 'P, therefore P' an informative justification for someone disputing P. Similarly, inconsistent premises classically entail every conclusion because there is no interpretation in which all those premises are true. This consequence is one reason nonclassical logics investigate other relations of entailment. It is not a reason to say classical validity secretly guarantees useful explanation.

The advanced logic chapters distinguish semantic consequence, written Γ ⊨ φ, from derivability in a proof system, written Γ ⊢ φ. The first concerns interpretations; the second concerns permitted proof steps. A soundness theorem for a system relates derivability to semantic consequence. A sound argument, by contrast, is a particular valid argument with true premises. The shared word must not obscure the different claims.`],
    ["Induction and inference to the best explanation", `Not every good argument claims deductive necessity. An inductive argument projects from evidence to an unobserved case or general pattern. The premises can be true while the conclusion is false, even if the inference is responsible. An adequately sampled sequence of measurements may strongly support a prediction without guaranteeing it. The relevant evaluation concerns how much support the evidence supplies given the sampling method, background conditions and alternatives.

Hume's Enquiry concerning Human Understanding IV asks what warrants movement beyond observed experience. A change in the familiar pattern is conceivable without contradiction, so demonstration does not simply rule it out. Appealing to past success of prediction seems to use the very pattern of inference whose justification is in question. The resulting challenge concerns the grounds of the inferential practice, not the claim that every prediction is false. Later accounts of induction differ over what kind of vindication is possible or required.

Abduction, often called inference to the best explanation in contemporary discussions, supports a hypothesis through its explanatory performance. A theory might unify otherwise scattered observations, predict new ones and fit independent evidence. But 'best among the candidates considered' need not mean 'probably true.' The candidate set may omit a better theory. Explanatory virtues also need interpretation: a simple account that explains little is not superior merely because it uses fewer words.

The difference between abductive and deductive reasoning is visible when a theory predicts an observation. From H → E and E, one cannot deductively infer H; another hypothesis may predict E. Nonetheless, E can support H if it is more expected given H than given relevant alternatives. That is an additional evidential relation, not a repair that makes affirming the consequent deductively valid. Bayesian reasoning makes one account of that relation precise by comparing likelihoods with prior probabilities. A rare hypothesis can predict the evidence well and still remain unlikely if the evidence is also common without it.

Philosophical evaluation must therefore respect the argument's intended strength. Criticizing every inductive argument because its conclusion could be false imposes the wrong standard. Treating a plausible explanation as certain makes the opposite mistake. Arguments can be strong enough for some purposes without furnishing a conclusive proof.`],
    ["Objections, linked reasons and independent support", `An objection can attack a premise, an inference or an assumption that connects the argument to its advertised conclusion. These attacks have different effects. If a critic denies that knowledge requires truth, they challenge the factivity premise. If they accept it but deny that a particular belief is false, they challenge the application premise. If they accept both premises of the modus tollens reconstruction but deny its conclusion within classical logic, they need to explain their rejection of the inferential rule.

Premises are linked when their intended support depends on their combination. The factivity principle and the claim that the belief is false jointly support the conclusion that the person lacks knowledge. Neither alone reaches that conclusion. Independent or convergent reasons supply separate routes. A witness's unreliability and independently established evidence of a different event could each undermine accepting the witness's claim. Defeating one route need not defeat the other, though independence must be genuine rather than merely asserted.

This distinction matters when evaluating a long philosophical text. One invalid argument does not refute a conclusion if a second argument survives. Conversely, many repetitions of the same unsupported premise do not constitute independent confirmation. A literature containing several accounts may rest on a shared unexamined assumption. Counting arguments is less informative than examining their dependencies.

A rebutting objection supports the falsity of a conclusion. An undercutting objection challenges the connection between the evidence and that conclusion. Learning that an apparent eyewitness was not present undercuts their testimony without establishing that the reported event did not happen. This explains why an argument can lose its warrant without its conclusion becoming false. The question after an undercutter is what independent grounds remain.`],
    ["Argument and philosophical justification", `Arguments make the structure of a position public, but justification is larger than arranging valid forms. A premise might be supported through experience, testimony, prior argument or an account of what practical reason requires. Asking for reasons can lead to a regress, a circle or a stopping point; foundationalist, coherentist and other epistemologies disagree about how those structures should be understood. A diagram cannot resolve that disagreement by labeling a disputed starting point 'given.'

For a reader of philosophy, reconstruction is an interpretive achievement before it is a verdict. The initial task is to identify the conclusion at the strength actually claimed, the premises on which it depends, and the kind of support intended. Evaluation then asks whether the premises deserve acceptance and whether the inferential relation is adequate. Finally, one assesses what the argument contributes to the wider problem. A successful objection to one proof is not automatically a refutation of the position, and a valid reconstruction is not automatically a demonstration of truth.

The primary readings display two different ambitions. Aristotle specifies a necessary relation of consequence. Hume examines reasoning that reaches beyond immediate observation without such a relation. Studied together, they prevent 'reasoning well' from becoming either mere confidence or an insistence that only deduction counts. Philosophy needs explicit arguments precisely because different kinds of reasons must be compared without being confused.`]
  ], ["Aristotle, Prior Analytics I.1, 24b18–20 (A. J. Jenkinson translation); David Hume, Enquiry concerning Human Understanding IV, especially Part II, E 4.14–4.21.", "https://classics.mit.edu/Aristotle/prior.1.i.html"],
  "Read Aristotle's definition of deduction in its discussion of premises and syllogism, then compare the kind of necessity he describes with Hume's challenge to prediction from experience. The K → T reconstruction and categorical examples are original teaching examples. Do not attribute modern symbolic notation or the full modern semantic definition to Aristotle.",
  [["Aristotle, Prior Analytics I.1 — Jenkinson translation (primary)", "https://classics.mit.edu/Aristotle/prior.1.i.html"], ["Hume, Enquiry IV — primary text", "https://davidhume.org/texts/e/4"], sep("Logical Consequence", "logical-consequence"), sep("The Problem of Induction", "induction-problem")], [
    q("roles",0,"Premise and conclusion","A proposition is defended in one passage and used to defend another claim in the next. How should its argumentative role be classified?",1,["It must remain a conclusion throughout the work.","Its role changes with the argument in which it occurs.","It ceases to be a proposition when used as a premise.","Its role is fixed by whether the sentence begins with 'therefore'."],["Roles are local to a relation of support.","The same claim can be a conclusion in one argument and a premise in another.","Its content remains a claim.","Markers help, but context and structure determine the role."],"A sentence's content and its function in a passage differ."),
    q("explain",0,"Argument and explanation","A text takes an event as established and asks which process produced it. What is its immediate explanatory task?",3,["Establishing the event by assuming the proposed process.","Proving that every explanation of the event is true.","Showing that the event is logically necessary.","Accounting for why the accepted event occurred."],["This reverses the stated direction and may beg the question.","Rival explanations require evaluation.","Causal explanation need not establish logical necessity.","The event is granted; its production is being explained."],"Identify what is treated as settled and what is still being asked."),
    q("tollens",1,"Modus tollens","Given K → T and ¬T, which conclusion follows in classical logic?",0,["¬K","K","T → K","K ∧ T"],["If K held, T would follow, contrary to the second premise.","This contradicts the consequence of the premises.","The converse is not established.","The conjunction includes the denied T."],"Test the assumption that K is true."),
    q("consequent",1,"Countervaluation","Which valuation shows that K → T, T, therefore K is invalid?",2,["K true, T true.","K true, T false.","K false, T true.","K false, T false."],["The conclusion is true, so this is not a countermodel.","The conditional premise is false.","Both premises are true while the conclusion is false.","The second premise is false."],"A countermodel preserves every premise while falsifying the conclusion."),
    q("charity",1,"Enthymeme reconstruction","Why not add any premise sufficient to make an author's inference valid?",1,["Unstated premises are never part of arguments.","The added premise may lack textual support and simply assume what is disputed.","Valid reconstructions are always less charitable than invalid ones.","An unstated premise is necessarily false."],["Enthymemes often rely on implicit commitments.","Charity remains constrained by interpretation and independent warrant.","Validity is desirable when appropriate, but cannot replace fidelity.","Omission does not determine truth."],"A valid argument may still misrepresent the author or beg the question."),
    q("sound",2,"Validity and soundness","A valid argument has a false premise and a true conclusion. Which assessment follows?",3,["It is sound because the conclusion is true.","It is invalid because a premise is false.","It has shown the false premise to be true.","It is unsound despite its true conclusion."],["Soundness requires true premises as well as validity.","Validity concerns the relation, not actual premise truth.","A true conclusion does not establish its premises.","The false premise defeats soundness without changing validity."],"Apply the two conditions of soundness separately."),
    q("birds",2,"Undistributed middle","All birds are animals; all cats are animals; therefore all cats are birds. What is the inferential defect?",0,["Sharing membership in a wider class does not make one subclass contained in the other.","Neither premise is true.","A categorical argument cannot be valid.","The conclusion contains a term absent from both premises."],["The premises permit disjoint bird and cat classes within animals.","Both premises can be true.","Many categorical forms are valid.","Cats and birds both occur in the premises."],"Represent animals as a class containing two possibly separate subclasses."),
    q("circular",2,"Validity and epistemic usefulness","Why can P, therefore P be valid yet fail to justify P to a critic who disputes it?",2,["Validity requires every premise to be uncontroversial.","P cannot have the same meaning in the two occurrences.","The premise provides no independent ground for accepting the disputed conclusion.","Any argument with one premise is invalid."],["An argument can be valid with contested premises.","The shared meaning makes the form valid.","Truth preservation is not independent evidential support.","Many valid arguments have one premise."],"Distinguish a consequence relation from a new reason to believe."),
    q("systems",2,"Two senses of soundness","What does a soundness theorem for a proof system assert, in the relation discussed here?",1,["All premises of every derivation are actually true.","Derivability in the system preserves semantic consequence.","Every semantically valid formula is derivable.","Every valid argument is explanatory."],["A system can derive conditionally from false premises.","This relates permitted proofs to validity in the semantics.","That is the converse direction associated with completeness.","Logical soundness does not guarantee explanatory value."],"Compare Γ ⊢ φ with Γ ⊨ φ, keeping the direction fixed."),
    q("induction",3,"Inductive support","Why is the possibility of true premises and a false conclusion insufficient by itself to dismiss a strong inductive argument?",3,["Induction claims to exclude all error possibilities.","Inductive arguments have no standards of evaluation.","The actual conclusion must be true if the sample is large.","Its intended support is defeasible rather than deductively conclusive."],["That is the deductive standard.","Sampling, stability and alternatives matter.","Size alone does not guarantee representativeness or truth.","The argument must be assessed for the kind of support claimed."],"A good argument need not promise a deductive guarantee."),
    q("hume",3,"Inductive circularity","Why does citing induction's past success not straightforwardly answer Hume's challenge?",0,["Moving from past success to future reliability already uses the disputed kind of inference.","It is impossible for an induction to have succeeded.","Any argument mentioning the past is deductively invalid.","The future must be unlike the past."],["The proposed justification risks relying on the practice it aims to justify.","The challenge can grant past success.","Some deductions concern past events; that is not the issue.","The challenge does not predict universal reversal."],"Ask which rule carries the evidence about past success forward."),
    q("abduction",3,"Inference to the best explanation","A hypothesis explains evidence better than every candidate so far considered. Which limitation remains?",2,["The hypothesis cannot receive any support.","Its conclusion must be false because the argument is not deductive.","A better explanation may be missing from the candidate set.","All candidates must explain the evidence equally well."],["Comparative explanatory success can support it.","Non-deductive support does not imply falsity.","Being best in a restricted set need not establish truth or high probability.","The premise stipulates a difference in explanatory performance."],"Consider the difference between the considered alternatives and all relevant alternatives."),
    q("undercut",4,"Undercutting defeaters","It is established that a supposed eyewitness was not present. What follows about their report on that basis alone?",1,["The reported event certainly did not occur.","The report loses its claimed eyewitness warrant, though the event may have occurred.","Every independent witness is unreliable.","The report is independently confirmed."],["Defeating this source does not establish the event's absence.","The evidential link is undermined without proving the opposite conclusion.","Other witnesses may have independent access.","The new information undermines rather than confirms this warrant."],"Ask whether the evidence attacks the conclusion or the route to it.",true),
    q("linked",4,"Linked support","Knowledge requires truth, and this belief is false. Why are these premises linked in the argument that it is not knowledge?",3,["Either premise alone establishes the conclusion.","Both premises state the same proposition.","The second premise proves the first.","The inference needs both the general condition and its application to this belief."],["Neither alone establishes that this belief lacks knowledge.","They concern different claims.","One false belief does not prove factivity.","The two premises jointly yield the conclusion."],"Remove each premise in turn and examine what remains.",true),
    q("transfer",5,"Prediction and confirmation","A metaphysical theory predicts an observation, and the observation occurs. Which response keeps deduction and confirmation distinct?",0,["The observation may support the theory relative to alternatives without deductively proving it.","The successful prediction deductively proves the theory.","The observation cannot bear on the theory because the converse is invalid.","Any rival predicting the observation has thereby been refuted."],["Evidential support requires comparison; the inference is not deductively conclusive.","This affirms the consequent.","Invalid deduction does not eliminate every evidential relation.","Rivals that also predict it remain relevant."],"Distinguish H → E from the further comparison needed when E occurs.",true)
  ], {section: 4, caption: "An argument and the kinds of objection it admits", alternative: "The factivity principle K implies T and the claim not-T jointly support not-K by modus tollens. One can challenge either premise or the rule, but these are distinct objections.", columns: ["Role", "Claim", "Relevant challenge"], rows: [["General premise", "K → T", "Does knowledge require truth?"], ["Application premise", "¬T", "Is this proposition false?"], ["Inference", "Modus tollens", "Is the stipulated rule accepted?"], ["Conclusion", "¬K", "Which independent grounds could bear on it?"]]});
  const appearance = revisions["intro-07"];
  const oldAppearanceQuestion = appearance.checks.find(q => q.id === "intro-07-indiscriminate");
  appearance.retiredChecks = [oldAppearanceQuestion];
  appearance.checks = appearance.checks.filter(q => q.id !== oldAppearanceQuestion.id);
  appearance.checks.push({ ...oldAppearanceQuestion, id: "intro-07-ed1-indiscriminability",
    question: "Two episodes are stipulated to be indistinguishable to the subject using the available introspective evidence. What follows without an additional metaphysical premise?",
    options: ["The episodes have the same intrinsic experiential nature.", "Both episodes lack an external object.", "That introspective evidence alone does not enable the subject to distinguish the episodes.", "Both episodes are veridical perceptions."],
    feedback: ["A common experiential nature is the further premise contested by disjunctivists.", "The stipulation permits different relations to external objects.", "This states the epistemic limitation without inferring a shared metaphysical kind.", "Indiscriminability is compatible with one episode being deceptive."],
    hint: "Separate what the subject can discriminate from what constitutes each episode." });
  const empiricism = revisions["intro-11"];
  empiricism.sections[1][1] = ["A priori warrant is characteristically independent of substantive empirical evidence for the proposition, though acquiring the relevant concepts can depend on experience. A posteriori warrant depends in the relevant way on experience. Either kind of proposition can be communicated through testimony, but whether testimony can itself supply a priori justification is disputed. A theorem may be knowable a priori even when a particular learner accepts it on empirical evidence of a teacher's reliability. Conversely, deduction from an empirical premise does not make the overall justification a priori. Distinguish a proposition's available grounds from this person's actual route to belief."];
  empiricism.references.push(sep("A Priori Justification and Knowledge", "apriori"));
  revisions["adv-method-02"].readingAnalysis = revisions["adv-method-02"].readingAnalysis.replace("Write out", "Identify");
  revisions["intro-05"].readingAnalysis = revisions["intro-05"].readingAnalysis.replace("List which", "Identify which");
  revisions["adv-mind-01"].sections = revisions["adv-mind-01"].sections.map(([title, paragraphs]) => [title, paragraphs.map(p => p.replace("In a new knowledge argument, write the fact-completeness assumption, the learning claim and the bridge to ontology separately.", "A knowledge argument contains a fact-completeness assumption, a learning claim and a bridge to ontology; each requires separate evaluation."))]);
  const metaethics = revisions["adv-metaethics-01"];
  metaethics.sections.push(["Supervenience: a constraint without a complete explanation", [
    "Moral supervenience gives the dispute a further constraint. In one familiar formulation, two possible situations cannot differ morally without differing in their natural features. The natural base must be specified broadly enough to include the relevant mental, relational and historical facts. Two acts that look physically alike at a moment can differ because one fulfills a promise and the other violates it. That is not a counterexample when the relevant histories differ. The thesis concerns duplicates across the specified base, not merely superficial resemblance.",
    "Formally, if N(a) = N(b) represents agreement in all the relevant base facts, supervenience requires that this agreement imply M(a) = M(b), agreement in moral status. It does not assert the converse. Two very different acts might both be permissible. Nor does it tell us which moral status belongs to a given natural situation. The formal constraint excludes an unexplained difference between duplicates while leaving open competing substantive classifications of the same case.",
    "Consider two otherwise identical acts of returning property. If the only difference is the actors' names, the names cannot by themselves supply a moral difference under a base that includes all relevant facts and treats mere relabeling as no difference. If one person returns the property as part of coercing its owner, however, the intentions and relationships change. A defender must inspect the cases rather than announce that all acts described by the same verb have the same moral status. Correct application of supervenience requires an account of what has actually been held fixed.",
    "Naturalist identity theories offer one route to explaining the constraint: if moral properties are among the natural properties, complete natural agreement includes moral agreement. The converse inference is not valid. Covariation does not itself identify the properties or establish reduction. A non-naturalist may accept necessary dependence while denying identity. The resulting challenge is to explain why the connection holds. Calling it necessary names its modal strength but may leave the request for explanation unanswered.",
    "Expressivists can seek an account of why consistent evaluation commits a person to judging descriptively identical cases alike. That supplies a practical or conceptual route to the constraint. A critic may ask whether it accounts for metaphysical necessity or only for a demand on an evaluator's commitments. Different formulations of supervenience therefore do argumentative work for different theories. One should not move silently between a rule for judging, a conceptual truth and a claim about every metaphysically possible world.",
    "The same caution applies to grounding. Supervenience describes an impossibility of one kind of variation without another; grounding purports to give an explanatory dependence. Knowing that moral facts cannot vary independently of a complete base does not by itself tell us which facts explain an obligation or why they do so. This connection to metaphysics clarifies a recurrent issue in the chapter: successful classification is not yet explanation, and explanation of a pattern is not automatically reduction. A satisfactory metaethical account must say which of these achievements it offers and defend the bridge when it claims more."
  ]]);
  metaethics.references.push(sep("Supervenience in Ethics", "supervenience-ethics"));
  metaethics.references.push(["Mackie, Ethics: Inventing Right and Wrong — publisher listing (later edition; primary work)", "https://www.penguin.co.uk/books/13498/ethics-by-mackie-jl/9780140135589"]);
  const dependenceQuestions = [
    q("supervenience",8,"Moral supervenience","Under the stated supervenience thesis, two cases agree in all natural facts but differ morally. What follows?",1,["The cases establish naturalist reduction.","If the complete-duplication stipulation is coherent, they are counterexamples to that thesis.","The cases show only that the two actions have different names.","The moral difference proves that no natural differences could ever matter."],["A counterexample to the constraint does not establish identity with the base.","Agreement in the complete base with difference in moral status is exactly what the thesis excludes.","A difference in moral status is stronger than a mere relabeling.","This conclusion is much broader than the stated contrast."],"Identify the combination the supervenience conditional rules out.",true),
    q("grounding-transfer",8,"Covariation and explanation","Why does moral supervenience alone fail to establish that moral properties are identical to natural properties?",3,["Supervenience permits a moral difference between complete natural duplicates.","An identity can never imply a supervenience relation.","Naturalists are committed to denying moral supervenience.","A necessary constraint on covariation does not by itself supply property identity or an explanation of dependence."],["The stipulated thesis excludes precisely that difference.","Identity offers one direct explanation of the constraint.","Naturalist identity theories can readily explain it.","Reduction and grounding require further claims beyond the modal constraint."],"Distinguish patterns of necessary agreement from what explains them.",true)
  ];
  metaethics.checks.push(...dependenceQuestions.map(([slug, section, concept, question, answer, options, feedback, hint, cumulative]) => ({ id: "adv-metaethics-01-ed1-" + slug, section, concept, question, answer, options, feedback, hint, cumulative, cross: slug.endsWith("transfer"), difficulty: "advanced" })));

  // Foundation scholarly continuation, chapter 5; preserves existing item IDs in retiredChecks.
  revise("intro-05", [["Courage and the problem of philosophical authority","What qualifies someone to teach virtue? The opening of Plato's Laches situates this question in the education of young Athenians. Lysimachus and Melesias are considering instruction in armed combat and ask two experienced generals, Laches and Nicias, for advice. The apparent question concerns a particular training practice, but Socrates redirects the inquiry toward its end: the improvement of the young people's souls. If military instruction is supposed to cultivate courage, an inquiry into its merits requires some account of courage itself. The philosophical issue is not whether military experience is useful; it is whether practical authority in one domain supplies knowledge of the virtue that an educational practice is meant to foster.\n\nThis redirection is characteristic of several dialogues conventionally called Socratic or early Platonic. Instead of assuming that familiar ethical terms already identify determinate and well-understood properties, the interlocutors investigate what makes instances instances of a single virtue. The Greek andreia carries associations with manliness and martial excellence that should not be lost in translation. Yet the Laches broadens the field beyond combat. Courage may be exercised in illness, political life, or resistance to pleasures. The extension of the term becomes part of the philosophical investigation rather than something simply fixed in advance.\n\nThe dramatic form matters. Plato writes a dialogue, not a treatise recording the conclusions of a committee. Laches has considerable martial experience, Nicias brings his own conception of wisdom, and Socrates presses each in turn. None is automatically entitled to the final word by virtue of reputation. The historical Socrates left no writings, and this literary depiction cannot establish everything he did or believed. It nevertheless presents a distinctive philosophical practice in which a claim to ethical understanding is examined through its consequences. That practice raises a problem of its own: how can discovering that someone is inconsistent advance knowledge of what virtue really is?"],["From exemplary conduct to a definition","At Laches 190d–192b, the interlocutors move from identifying an apparently courageous soldier to seeking an account of courage that applies across different circumstances. Laches initially characterizes a courageous combatant as someone who stands firm against the enemy rather than fleeing. Socrates invokes forms of fighting involving withdrawal and examples outside infantry combat. The issue is not whether standing firm is sometimes brave; the issue is whether standing firm constitutes bravery.\n\nThe distinction can be made precise. Let C(x) mean that an action is courageous and S(x) that it involves remaining at one's military post. The unrestricted definition C(x) if and only if S(x) entails both that every courageous action involves standing firm and that every instance of standing firm is courageous. A courageous tactical retreat defeats the first direction: it is C without S. An instance of staying at a post out of sheer inability to move might challenge the second, although a complete example would have to establish that no courage is exercised. The first is a modern reconstruction of the pressure in the text; the second is a further test, not a claim that Plato gives that exact example.\n\nThe request for a general account is itself philosophically contentious. We might understand a virtue through a network of overlapping examples without a single necessary and sufficient condition. An Aristotelian account, for instance, can take appropriate fear, confidence, intention and circumstances seriously without treating outward posture as an infallible test. Wittgenstein's later discussion of family resemblance provides a different challenge to the assumption that all cases of a concept share one defining feature. Neither later approach should be attributed to Plato's interlocutors. They make visible a methodological commitment that might otherwise escape notice: the success of the Socratic search for a definition depends in part on whether its object admits the kind of unity sought.\n\nThere is also a distinction between a test for recognizing courage and an explanation of what courage is. A person's calm voice may be evidence of courage, yet that evidence does not make the calm voice the virtue itself. Similarly, a definition in terms of actual standing firm may capture a familiar manifestation rather than the underlying disposition. The inquiry shifts when the respondent offers a characterization intended to explain diverse manifestations."],["Endurance, wisdom and the structure of refutation","At 192c–193d Laches proposes a kind of endurance of soul. The proposal is attractive because endurance can appear in quite different kinds of danger. Socrates then draws out two further commitments: courage belongs among admirable qualities, and foolish endurance may be harmful and deficient rather than admirable. If endurance without qualification were sufficient for courage, the proposal would classify some foolish endurance as an admirable virtue. The premises would conflict.\n\nConsider a simplified reconstruction. Premise 1: every instance of endurance is courageous. Premise 2: every instance of courage is admirab…127678 tokens truncated…1-wide","intro-03-ed1-interpret","intro-03-ed1-scope"].includes(item.id)); current.checks = [...current.checks.map(item => ({...item,id:item.id.replace("-ed1-","-ed2-"),difficulty:item.section <= 2 ? "foundational" : "intermediate"})), ...kept].sort((a,b)=>a.section-b.section || (a.difficulty === "foundational" ? 0 : 1) - (b.difficulty === "foundational" ? 0 : 1)); current.retiredChecks = current.retiredChecks.filter(item => !kept.some(k => k.id===item.id)); current.objectives = ["Choose a philosophical method suited to the question.","Test proposed definitions and distinguish necessary from sufficient conditions in ordinary language.","Use contrasting cases, reflective equilibrium and fair interpretation; explain what each establishes."]; }

  // Foundational sequencing pass: Chapter 5; guided questioning and cumulative reasoning.
  window.PHILOSOPHY_PRE_SCAFFOLDING["intro-05"] = JSON.parse(JSON.stringify(revisions["intro-05"]));
  revise("intro-05", [["Start here: asking a question that reveals a problem","In Chapter 2, we examined Socrates' commitment to questioning beliefs. In Chapter 3, we learned how a counterexample can challenge a proposed definition. Chapter 4 distinguished the truth of premises from the strength of an inference. Here we put these skills together by following an extended philosophical conversation.\n\nSuppose someone says that a brave person never backs down. Rather than immediately disagreeing, ask what they mean. Does bravery require standing firm in every situation? Could someone be brave by changing course to help another person? The purpose of these questions is to discover what the original claim commits us to and whether we have good reason to accept it.\n\nPlato explores this problem in the Laches, a dialogue about courage. Two Athenian fathers ask the experienced generals Laches and Nicias whether training in armed combat would benefit their sons. Socrates helps redirect the discussion toward the virtue the education is supposed to cultivate: courage. Before deciding whether an activity teaches courage, the group needs to understand what courage is.\n\nThis is another example of a distinction from Chapter 2: the difference between a means and an end. Training is a possible means. Developing a virtue is the intended end. Expertise in the training may be valuable without settling what that virtue consists in.\n\nThe Socratic method is a practice of examining beliefs through questions, answers and reasons. It is not simply asking questions until someone agrees with us. In this chapter, the goal is to learn how a sequence of questions can reveal a problem in a definition, help us locate its source, and guide a better inquiry. Plato's dialogue supplies the historical example; our simplified practice dialogues are modern teaching reconstructions, not direct quotations."],["Understand: the first definition of courage","At Laches 190d–192b, Laches initially describes the courageous soldier in terms of remaining at his post and facing the enemy instead of fleeing. This is a plausible example of bravery. Socrates, however, asks about other ways of fighting and other circumstances in which people display courage. Courage might be shown by someone who retreats in an appropriate situation, or someone who faces illness or hardship.\n\nRecall the distinction between necessary and sufficient conditions from Chapter 3. If standing firm were necessary for courage, every courageous action would have to involve standing firm. A genuinely courageous retreat would show that this requirement is too restrictive.\n\nConsider the reverse direction. Is standing firm sufficient for courage? Imagine a soldier who remains in place solely because they cannot move, without exercising courage. If this case is coherent and the verdict is correct, the outward behavior alone does not guarantee courage.\n\nNotice that the two cases test different claims. The first has courage without the proposed condition. The second has the proposed condition without courage. Neither shows that standing firm can never be brave.\n\nThere is also a difference between recognizing a virtue and explaining it. A steady voice might be a useful sign that someone is brave, but speaking calmly does not itself make a person courageous. Socrates is looking for a general account that helps explain why different actions count as instances of courage.\n\nA useful questioning sequence is therefore: What exactly is the claim? Is this supposed to be a requirement, a guarantee, or both? Can we find a case that conflicts with it? We have not yet answered what courage is. We have learned why an initially plausible account needs further examination."],["Apply: follow the questioning step by step","At 192c–193d, Laches offers another account, connecting courage with endurance. Endurance means persisting despite difficulty. Unlike remaining at a military post, it can describe behavior in many areas of life.\n\nHere is a simplified reconstruction of the central difficulty. Imagine the following exchange.\n\nQuestion: Do you think every act of endurance is courageous?\n\nAnswer: Yes, that seems to capture what courage is.\n\nQuestion: Is courage an admirable quality?\n\nAnswer: Yes.\n\nQuestion: Can someone persist in a foolish or harmful course of action without doing anything admirable?\n\nAnswer: Yes, not every form of persistence deserves admiration.\n\nNow examine the three commitments in ordinary language. First, all endurance is courageous. Second, all courage is admirable. Third, some endurance is not admirable. The first two together imply that all endurance is admirable. The third directly conflicts with that result.\n\nThis is a contradiction: the same instance of endurance would have to be admirable and not admirable, in the same respect. The commitments cannot all be true together.\n\nWhat should we revise? We might decide that the first claim is too broad, because it includes reckless persistence. But the reasoning alone does not identify which commitment must be abandoned. We have additional reasons for preserving the idea that courage is admirable and for distinguishing bravery from pointless stubbornness. Those reasons make revision of the first claim attractive.\n\nThe dialogue explores a qualification: perhaps courage requires wise endurance. Socrates then raises problems with this account too. Prudent persistence is not always an instance of courage, and a skilled person may sometimes face less danger than an inexperienced person. The revised account therefore needs to explain what kind of wisdom matters, not merely add the word wise.\n\nA more promising direction might distinguish technical competence from judgment about whether an aim is worth pursuing. Two equally skilled climbers might accept similar risks for different ends. A rescue and a desire to impress spectators are different reasons for acting. We can examine whether those differences matter to courage without assuming the new proposal is already correct.\n\nThe lesson is to work through one difficulty at a time: state the claim, obtain agreement on relevant commitments, follow their consequences, locate a conflict, and test a revision. The comparison table later in the chapter summarizes the method."],["Analyze: what a Socratic refutation actually establishes","The Greek term elenchus is commonly used for examination or refutation through questioning. In a Socratic exchange, the questioner tests a position using further commitments that the respondent acknowledges.\n\nThis matters because there is a difference between showing that someone's beliefs conflict and simply showing that our own beliefs conflict with theirs. If a respondent accepts the three endurance claims above, we can identify a problem within their position. We do not have to begin by persuading them to adopt our preferred ethical theory.\n\nBut the respondent must actually accept the commitments. If they agree merely to please the questioner, the answers may not accurately represent their beliefs. A fair examiner checks the intended meaning and allows the respondent to clarify or qualify an answer.\n\nWords must also retain their meaning. Suppose wise endurance means technically effective persistence in one answer, but morally justified persistence in another. The apparent conflict might depend on a change of meaning rather than a genuine contradiction. Using an ambiguous term in different senses within an inference is called equivocation. Before diagnosing inconsistency, make sure that the terms and scope of the claims stay clear.\n\nA successful refutation identifies a problem with the commitments under examination. It does not show that the respondent is generally ignorant, that the questioner has the right answer, or that a replacement theory is true. Equally, a belief that has not yet been refuted is not automatically established as true.\n\nSocratic questioning therefore needs intellectual humility on both sides. A questioner should be willing to have their own assumptions tested. A respondent should be able to reconsider a belief without being treated as having lost a competition. The point is to improve the reasons available to both participants."],["Go further: Nicias and the role of knowledge","At 194d–195a, Nicias proposes a different account: courage involves knowledge of what deserves fear and what warrants confidence. This shifts attention from outward persistence toward judgment about danger. A reckless person might confront danger without understanding what is at stake. Nicias' proposal helps explain why boldness alone is not necessarily bravery.\n\nYet the dialogue asks whether this knowledge is too broad to define courage in particular. Socrates develops the challenge at 198a–199e. If knowing what to fear means knowing future goods and evils, why restrict the relevant knowledge to the future? The discussion extends it to goods and evils more generally. The resulting account threatens to make courage equivalent to virtue as a whole, rather than one particular virtue.\n\nFollow the main point without trying to settle every premise: a definition can become so broad that it no longer distinguishes the thing we were trying to explain. If courage is meant to be one virtue among others, a theory needs to explain what makes it distinctive.\n\nA possible response is that courage requires not just knowledge of what is good, but an appropriate willingness to act in the face of fear. Another response might argue that virtues are closely connected and cannot be fully separated. These are different philosophical possibilities, not conclusions already proved by the dialogue.\n\nThis final proposal is more demanding than the first two. It illustrates how a philosophical conversation can move from a familiar example to a deeper question about the relationship between knowledge and character. For a fuller scholarly examination, follow the optional readings after mastering the basic steps of refutation."],["Bring it together: progress without a final answer","The Laches ends without an agreed definition of courage. This kind of unresolved perplexity is called aporia. It can be a productive result rather than an intellectual defeat, provided we understand why the earlier proposals failed and what remains to be investigated.\n\nConsider what the conversation has achieved. Standing firm is too restrictive if courageous action can involve retreat. Endurance alone appears too broad if it includes foolish persistence. Wisdom and knowledge may be important, but their relationship to courage requires further explanation. These are specific results that a future account needs to address.\n\nYou can now apply the method outside ethics. Suppose someone defines knowledge as true belief. Ask whether they accept a case in which a person guesses correctly without knowing the answer. If they do, the proposed definition appears too broad. That does not establish a complete theory of knowledge, but it identifies a question for the next stage of inquiry: what distinguishes knowing from merely believing something true?\n\nWhen reading the Laches, try to predict the next useful question before reading Socrates' response. Identify the original claim, the commitment that creates pressure, and the conclusion warranted by the exchange. This is a form of active reading rather than memorizing the names of theories.\n\nThe same habits will help you evaluate arguments throughout the course. You need not produce a perfect definition on your first attempt. Recognizing a problem clearly, asking a fair question, and explaining exactly what an objection establishes are genuine philosophical achievements. Chapter 6 will build on this practice by teaching how to construct and evaluate thought experiments."]], ["Plato, Laches 190d–193d (W. R. M. Lamb translation, 1924; numbered primary text); optional extension 194d–199e.","https://moderntranslationproject.com/plato/laches/lamb/text/"], "Read 190d–192b first: distinguish the initial military example from a definition that covers courage in different settings. Then read 192c–193d: identify what Laches says about endurance and why Socrates questions it. The short question-and-answer sequence in section 3 is an original teaching reconstruction, not a quotation. Optional deeper reading: 194d–199e, where Nicias' knowledge-based account raises a more difficult problem about the relationship between courage and virtue.", [["Plato, Laches (primary; numbered Lamb translation)","https://moderntranslationproject.com/plato/laches/lamb/text/"],["Plato, Laches (alternate numbered primary text)","https://adfonteslibrary.org/work-plato-laches"],["Next step: Philosophical Thought Experiments (Chapter 6)","https://noumena000.github.io/Philosophy-Mastery/#intro-06"],["Optional deeper study: Argument reconstruction and interpretive charity (Volume II)","https://noumena000.github.io/Philosophy-Mastery/#adv-method-01"],["Optional deeper study: Conceptual analysis and counterexamples (Volume II)","https://noumena000.github.io/Philosophy-Mastery/#adv-method-02"],["Optional deeper reading: Plato's shorter ethical works (secondary; SEP)","https://plato.stanford.edu/entries/plato-ethics-shorter/"],["Optional comparison: Aristotle, Nicomachean Ethics III.6–9 (primary; Ross translation)","https://classics.mit.edu/Aristotle/nicomachaen.3.iii.html"]], [["aim",0,"Purpose of Socratic questioning","Someone makes a broad claim about courage. Which initial response best fits the Socratic method?",1,["Reject it because broad claims are always false.","Ask what the claim means and what reasons support it.","Ask questions designed solely to make the person agree with you.","Treat the person's confidence as evidence that the claim is true."],["General claims can be worth investigating.","Clarification helps us examine the actual position.","Winning agreement is not the philosophical goal.","Confidence does not settle whether a belief is justified."],"Start by understanding the claim rather than trying to defeat its speaker.",false],["means",0,"Cumulative review: means and ends","A school proposes an activity to develop courage. Which question examines the end rather than the means?",2,["How long does the activity take?","Who is qualified to teach the activity?","What does courage consist in, and why is it worth developing?","How much equipment does the activity require?"],["This concerns the activity's implementation.","This concerns the means and the instructor's expertise.","This examines the intended virtue and goal.","This concerns practical arrangements."],"The end is the result the activity is supposed to promote.",false],["chain",2,"Following the reasoning","Suppose every act of endurance is courageous, and every courageous act is admirable. What follows from these two claims?",1,["Some admirable actions must lack courage.","Every act of endurance is admirable.","All admirable actions involve endurance.","Endurance and courage have no connection."],["The two claims do not establish this.","If endurance guarantees courage and courage guarantees admirability, the two implications combine.","This reverses the direction of the reasoning.","The first premise explicitly connects them."],"Follow the first claim to courage, then the second claim to admirability.",false],["conflict",2,"Identifying contradiction","The two previous claims imply that every act of endurance is admirable. Which further claim creates a direct conflict?",0,["Some acts of endurance are not admirable.","Some acts of endurance are admirable.","Courage sometimes involves endurance.","People disagree about courage."],["This denies the result for at least one instance.","This is compatible with every act of endurance being admirable.","This is compatible with the original claims.","Disagreement alone does not contradict the universal claim."],"Look for an exception to what the first two premises imply.",false],["diagnosis",2,"Choosing a revision","A contradiction follows from three commitments. What does the reasoning alone establish?",2,["The first claim stated must be false.","All three claims are individually false.","At least one of the commitments must be rejected or qualified.","The questioner's preferred definition is true."],["The order of the claims does not determine which should be rejected.","Joint inconsistency does not establish individual falsity for every claim.","Further reasons are needed to identify the best revision.","The proposed replacement needs independent support."],"Distinguish showing that a set of claims cannot all be true from identifying the false member.",false],["assent",3,"Fair examination","A respondent agrees to a premise because they feel pressured, although they privately reject it. What should the questioner do?",3,["Treat the answer as proof that the respondent accepts the premise.","Declare the premise false simply because the respondent disagrees.","Ignore the distinction because winning the exchange is what matters.","Invite clarification and check the commitments before continuing the refutation."],["The answer may not represent their actual belief.","Disagreement does not establish falsity.","The aim is genuine examination.","The inquiry needs an accurate account of what the respondent accepts."],"The method examines genuine commitments, not agreement obtained by pressure.",false],["elenchus",3,"Meaning of elenchus","What is the central purpose of an elenchus?",0,["Test a position by examining the consequences of commitments the respondent acknowledges.","Prove that every answer given by the respondent is false.","Establish a theory solely through the authority of the examiner.","Avoid disagreement by accepting every statement."],["This is examination through questioning and reasons.","A local refutation does not discredit every belief.","The reasons, rather than authority, matter.","Examination can reveal important disagreements."],"Recall the role of acknowledged commitments.",false],["knowledge",4,"Nicias' account of courage","Why does Nicias emphasize knowledge of what warrants fear or confidence?",1,["He believes courage consists solely in remaining at a military post.","He wants to distinguish appropriate responses to danger from uninformed boldness.","He has already proved that all knowledgeable people are brave.","He denies that judgment can matter to courage."],["His account moves beyond outward posture.","His proposal emphasizes judgment rather than endurance alone.","The dialogue has not established that conclusion.","Judgment is central to his proposal."],"Consider what a courageous response to danger might require beyond persistence.",false],["tooBroad",4,"Evaluating the scope of a definition","If courage is defined as knowledge of all goods and evils, what difficulty arises in the dialogue?",2,["The account no longer concerns any form of knowledge.","Courage becomes restricted to soldiers.","It may no longer distinguish courage from virtue as a whole.","The argument proves that courage does not exist."],["The proposed account is explicitly knowledge-based.","Its scope has become broader, not narrower.","The definition threatens to include more than the particular virtue it seeks to explain.","A difficulty in a definition does not establish that its subject is nonexistent."],"Ask whether the proposed definition still picks out courage as a particular virtue.",false],["aporia",5,"Understanding aporia","A conversation ends without an agreed definition, but its participants understand why the proposed accounts were inadequate. What has happened?",3,["They have proved that the question cannot be answered.","They have made no intellectual progress whatsoever.","They have established the truth of every untested definition.","They have reached a potentially productive aporia."],["The tested proposals do not exhaust all possible answers.","Understanding the failures provides useful information.","Untested proposals still need reasons.","They can identify unresolved problems and guide further inquiry."],"Aporia is unresolved perplexity, not necessarily a failure of learning.",false],["next",5,"Cumulative practice: constructing a useful question","A person claims that a just decision is any decision approved by the majority. Which question best begins a Socratic examination?",1,["Why are you incapable of understanding justice?","Could a majority approve a decision that unfairly harms a minority? If so, would that decision be just?","Will you accept my preferred definition before we discuss yours?","Does disagreement about justice prove that there are no just decisions?"],["That attacks the person rather than the claim.","The case tests whether majority approval is sufficient for justice.","That seeks agreement before examination.","This leaps to a much broader issue without testing the proposed account."],"Construct a possible case where the proposed condition is present but the target might be absent.",true]], {"section":2,"caption":"Five moves in a Socratic examination","columns":["Move","What to do","Courage example"],"rows":[["Clarify","State the claim","All endurance is courageous."],["Elicit","Check another commitment","Courage is admirable."],["Test","Follow the implications","All endurance would be admirable."],["Locate","Identify the conflict","Some endurance is not admirable."],["Revise","Ask which claim should change","Perhaps courage requires more than persistence."]],"alternative":"Start with a clear claim, check accepted commitments, draw a consequence, identify the conflict and investigate a justified revision. Refutation alone does not establish the replacement."});
  { const current = revisions["intro-05"], previous = window.PHILOSOPHY_PRE_SCAFFOLDING["intro-05"]; const kept = previous.checks.filter(item => ["intro-05-ed1-authority","intro-05-ed1-necessity","intro-05-ed1-sufficiency","intro-05-ed1-repair","intro-05-ed1-equivocation","intro-05-ed1-transfer"].includes(item.id)); current.checks = [...current.checks.map(item => ({...item,id:item.id.replace("-ed1-","-ed2-"),difficulty:item.section <= 2 && !["diagnosis"].includes(item.id.split("-ed2-")[1]) ? "foundational" : "intermediate"})), ...kept].sort((a,b)=>a.section-b.section || (a.difficulty === "foundational" ? 0 : 1) - (b.difficulty === "foundational" ? 0 : 1)); current.retiredChecks = current.retiredChecks.filter(item => !kept.some(k => k.id===item.id)); current.objectives = ["Use Socratic questions to clarify a claim and test its consequences.","Identify necessary and sufficient conditions, contradictions and possible revisions in the Laches.","Explain the limits of refutation and apply the method to a new philosophical problem."]; }

  // Textbook-first revision: preserve section routes and question history.
  {
    const chapter = revisions['intro-01'];
    chapter.sections = [
  [
    "The beginning of philosophy",
    [
      "There is a peculiar experience familiar to anyone who has spent time thinking about philosophy. Something perfectly ordinary suddenly becomes difficult to understand. We see the world around us every day, but what justifies our belief that it exists independently of us? We recognize ourselves as the same people we were years ago, despite having changed in almost every respect. We make promises and feel that we ought to keep them, even when doing so becomes inconvenient. What makes a promise binding in the first place?",
      "These problems do not necessarily arise from ignorance of ordinary facts. A person may remember exactly when a promise was made and still wonder why it generates an obligation. Philosophy often begins at the point where our familiarity with something exceeds our understanding of it.",
      "Aristotle associates the beginning of philosophy with wonder in the opening of his Metaphysics (I.2, 982b). Wonder, in this sense, is more than an appreciation of the unusual. It is the recognition that something which seemed obvious is not obvious at all. The Greek word philosophia is traditionally translated as the love of wisdom. The philosopher is not necessarily someone who has found the answers to fundamental questions, but someone who regards those questions as worth pursuing.",
      "Philosophy is the systematic examination of fundamental questions about reality, knowledge, reasoning and value. Even that description is open to debate. Some philosophers understand their work as the construction of theories about the world; others seek to clarify the language in which we describe it. Still others regard philosophy as a way of life. The question of what philosophy is belongs to philosophy itself."
    ]
  ],
  [
    "A conversation across centuries and cultures",
    [
      "The history of philosophy is not the history of a single conversation conducted in one place. In the Greek world, early philosophers investigated the nature of reality and change. Plato's dialogues turned philosophical inquiry toward such questions as justice, knowledge and the good life, while Aristotle developed systematic investigations of reasoning, nature, ethics and politics. The differences between these thinkers already reveal the diversity of the discipline.",
      "Elsewhere, philosophical traditions developed their own questions and methods. In classical China, Confucian thinkers examined moral cultivation and the relationships that sustain a flourishing society. The Zhuangzi explores the limits of fixed perspectives and conventional distinctions. In South Asia, Buddhist philosophers investigated suffering, impermanence and the self, while the Nyāya tradition developed detailed accounts of knowledge and inference. These traditions should not be understood merely as alternative answers to questions first formulated in Greece. Their intellectual settings shape the questions themselves.",
      "Medieval Jewish, Christian and Islamic thinkers explored the relationships between reason and revelation and the nature of existence. Early modern European philosophy was shaped partly by the development of mathematical natural science. African philosophical traditions have addressed questions of personhood, community, knowledge and the authority of inherited concepts, among many other subjects.",
      "To read philosophy historically is to encounter people whose fundamental assumptions may differ considerably from our own. Sometimes their arguments remain compelling; sometimes their questions help us recognize assumptions we did not know we held. A history of philosophy is therefore more than a record of what previous generations believed. It is an opportunity to enlarge the conversation in which we ourselves participate."
    ]
  ],
  [
    "The great questions of philosophy",
    [
      "The branches of philosophy are best understood as overlapping families of questions rather than independent territories.",
      "Metaphysics investigates the nature of reality. Consider personal identity. Most of the things about us change over time, yet we ordinarily think that we remain the same person. Is that continuity a matter of possessing the same body, remembering the same experiences, retaining a particular psychological connection, or something else? The question concerns what it means for a person to persist through change. It belongs to metaphysics, as do questions about time, causation, existence and possibility.",
      "Epistemology concerns knowledge and justified belief. Someone who guesses the correct answer to a difficult question possesses a true belief, but we would hesitate to describe a lucky guess as knowledge. What distinguishes knowing from merely being right? The question becomes especially interesting when we consider how much of what we believe depends on other people, memory or perception.",
      "Logic concerns the relationships between claims and the standards by which reasoning is evaluated. If all human beings are mortal and Socrates is a human being, then Socrates is mortal. The significance of this familiar example is not its conclusion, but the fact that the conclusion must be true if the premises are true. Logic helps us understand why some conclusions follow from their premises and why others do not, even when they happen to be true.",
      "Ethics concerns moral value, right action and the good life. Normative ethics asks what makes conduct right or wrong; applied ethics considers particular moral questions, such as the conditions of informed consent; and metaethics investigates morality itself, including whether moral judgments can be true or false. Political philosophy extends related questions to our shared institutions: when is authority legitimate, and what does justice demand of a society?",
      "Other branches include aesthetics, which investigates art and aesthetic value; philosophy of mind, which addresses consciousness and mental life; and philosophy of language, which investigates meaning and communication. Their boundaries are porous. A question about moral responsibility may lead us from ethics into metaphysical questions about freedom and philosophical questions about agency."
    ]
  ],
  [
    "Philosophy in conversation: Plato's Euthyphro",
    [
      "Rather than beginning with an abstract account of philosophical method, we can see philosophy at work in one of Plato's early dialogues. Socrates encounters Euthyphro outside an Athenian court. Socrates himself faces a charge of impiety, while Euthyphro has come to prosecute his own father. Euthyphro is confident that he understands piety sufficiently well to justify his unusual decision.",
      "Socrates asks him what piety is. Euthyphro initially offers an example of a pious action, but Socrates wants to know what makes pious actions pious. The difference is fundamental: we can often recognize instances of something without being able to explain its nature. A person may identify a courageous deed without having a satisfactory account of courage.",
      "Euthyphro eventually proposes that the pious is what all the gods love. Socrates asks whether the gods love the pious because it is pious, or whether it is pious because the gods love it. The alternatives may sound almost identical, yet they reverse the direction of explanation.",
      "Imagine a judge who awards a prize because a performance is excellent. We would not ordinarily infer that the prize is what makes the performance excellent. Even if the judge recognizes excellence without error, the question of what excellence consists in remains open. Euthyphro accepts that the gods love the pious because it is pious. Socrates consequently challenges his proposal: being loved by the gods appears to be a response to piety rather than an explanation of what piety is.",
      "A related question arises in modern moral philosophy: are actions obligatory because God commands them, or does God command them because they are obligatory? This is not quite the same question as Plato's, and contemporary defenders of religious ethics have developed sophisticated responses. The dialogue does not refute every possible religious account of morality. Its achievement is more specific: it reveals a difficulty in an apparently reasonable explanation.",
      "In this small exchange we see several features of philosophy. A confident answer gives way to a distinction; the distinction reveals an assumption; and the assumption becomes the subject of inquiry."
    ]
  ],
  [
    "Philosophy and the empirical world",
    [
      "The distinction between philosophical and scientific questions is useful, but it can easily be exaggerated. Philosophers are not restricted to questions of value, and scientists do not investigate facts without employing concepts or making judgments about evidence. The two forms of inquiry frequently overlap.",
      "Consider pain. Empirical research can investigate the neural processes associated with pain and the effectiveness of different treatments. Philosophy of mind can ask whether the experience of pain is identical to those processes, while ethics can investigate what obligations we have toward people who are suffering.",
      "It helps to distinguish three kinds of questions. Descriptive questions ask what happens or how things are. Conceptual questions ask what something means or what its nature consists in. Normative questions ask what ought to happen, what is valuable or what is justified. In the case of promises, we might investigate how often people keep them, what distinguishes a promise from a prediction, or when breaking one is morally permissible.",
      "An answer to one kind of question does not always answer another. Widespread approval of a practice may tell us something important about a society, but it does not by itself establish the practice's moral rightness. A further moral reason connecting approval with rightness would be needed. That reason might itself be controversial.",
      "This is not a reason to ignore facts. On the contrary, responsible philosophical inquiry often depends upon understanding the world accurately. Philosophers disagree about how closely their discipline should be aligned with the natural sciences, but the two disciplines can illuminate one another."
    ]
  ],
  [
    "The ways philosophers inquire",
    [
      "Philosophical inquiry takes many forms. What they have in common is not a single procedure, but a concern for making our understanding answerable to reasons.",
      "An argument, in the philosophical sense, offers reasons in support of a conclusion. A person might maintain that promises generally ought to be kept because others reasonably rely on them. This suggests a moral explanation that can be examined: is reliance really what gives promises their force, and can it explain promises that no one acts upon?",
      "Conceptual analysis investigates what a concept means or what conditions make it applicable. Suppose courage is defined as the absence of fear. A person who feels genuine fear but acts bravely despite it presents a possible counterexample, a case that a proposed general account cannot accommodate. The difficulty with the definition gives us reason to consider whether courage concerns our response to fear rather than its simple absence.",
      "A thought experiment is an imagined case that allows us to explore a philosophical possibility. Suppose another person possessed memories indistinguishable from your own, while you continued to exist. Would that person be you? The strange possibility helps reveal a difficulty for the claim that shared memories alone establish personal identity. It does not settle what personal identity actually consists in.",
      "Other philosophers emphasize the interpretation of historical texts, the description of lived experience or the investigation of the conditions that make knowledge possible. The value of these methods depends on the questions to which they are addressed. The history of philosophy is partly a history of disagreement over how its own problems should be investigated."
    ]
  ],
  [
    "Can philosophy make progress?",
    [
      "One of the most persistent questions about philosophy concerns philosophy itself. If people have been discussing justice, knowledge and reality for centuries, why do they still disagree? Does the absence of a final answer mean that nothing has been learned?",
      "The difficulty becomes less mysterious when we consider what counts as progress. The account of courage discussed above may be too restrictive. Even if the counterexample succeeds, we have not discovered a complete theory of courage. Yet we are in a better intellectual position than before: we have identified a particular difficulty that a more adequate account must overcome.",
      "Philosophy can also make progress by distinguishing questions previously confused with one another. The distinction between a true belief and knowledge, for example, opens a field of inquiry that cannot be reduced to the simple question of whether a belief is true.",
      "In the concluding chapter of The Problems of Philosophy, Bertrand Russell argues that philosophy's value lies partly in its ability to enlarge our sense of possibility and loosen the grip of unexamined convictions. The idea is not that uncertainty is good for its own sake. Rather, recognizing that our familiar assumptions are not the only conceivable ones can make our beliefs more thoughtful and our judgments less dogmatic.",
      "Some philosophical conclusions are more defensible than others, even when certainty is unavailable. Intellectual humility consists in acknowledging the limits of our grounds for belief and remaining receptive to correction. It need not entail skepticism about everything."
    ]
  ],
  [
    "The significance of philosophical inquiry",
    [
      "The questions introduced in this chapter will recur throughout the book. What is reality like? What can we know? What makes reasoning good, and what makes a life good? Behind each question lies a familiar experience that becomes less familiar the more carefully we examine it.",
      "Consider again the connection between courage and praise. People may praise an action because they judge it courageous, but their approval is not necessarily what makes it courageous. Nor does an absence of public recognition show that an action lacks courage. The distinction recalls Socrates' exchange with Euthyphro: the grounds of a property are not always identical to the ways in which others respond to it. Philosophical ideas developed in one setting often illuminate another.",
      "There is also a more personal dimension to these questions. What difference does understanding make to the way we live? We can pursue wealth, achievement or recognition without ever considering why those things matter to us. Examining the ends of our pursuits is a different kind of activity from becoming more skillful at pursuing them.",
      "For Socrates, this distinction was no mere academic matter. In Plato's Apology, he presents philosophical examination as central to the kind of life worth living. His defense of that claim, and the difficult questions it raises about wisdom, conviction and action, form the subject of the next chapter."
    ]
  ]
];
    chapter.readingAnalysis = "In Euthyphro 5d–6e, the difference between a particular example and an account of piety becomes explicit. The exchange at 9d–11b develops the question of whether divine approval explains piety or responds to it. The Jowett translation linked here is a historical English edition; a numbered edition is useful for locating the passages. Russell's concluding chapter offers a complementary reflection on philosophy's value.";
  }

  // Textbook-first Chapter 2: preserve section indices and assessment history.
  {
    const chapter = revisions['intro-02'];
    chapter.sections = [
  [
    "What is worth wanting?",
    [
      "At the end of the preceding chapter, we encountered a distinction that brings philosophy surprisingly close to ordinary life. There is a difference between knowing how to achieve a goal and knowing whether the goal is worth achieving. A person may spend years becoming successful without ever considering what success means. Indeed, the more skilled we become at pursuing something, the easier it may be to forget why we thought it worth pursuing in the first place.",
      "We might call the goal an end and the things that enable us to achieve it means. Someone who wishes to acquire wealth may ask which occupation is most lucrative or which investment is most profitable. These are questions about means. The question of whether wealth deserves to occupy such an important place in a human life is a question about ends. An answer to the first kind of question does not necessarily bring us any closer to an answer to the second.",
      "This distinction is at the heart of the ethical inquiry associated with Socrates. What makes a human life good? Does its goodness consist in the satisfaction of our desires, or must we also consider whether the desires themselves are good? A person who pursues something harmful may be pleased to obtain it. It is less obvious that the satisfaction of such a desire contributes to a genuinely flourishing life.",
      "These questions are not simply requests for advice about happiness. They ask us to examine our understanding of value. The examined life, as we shall understand it here, is one in which our important beliefs, values and choices remain open to thoughtful evaluation. It does not require us to live in perpetual doubt. Its deeper ambition is to bring our understanding of what matters into a more considered relationship with the lives we actually lead."
    ]
  ],
  [
    "Socrates before the Athenian jury",
    [
      "Socrates lived in Athens during the fifth century BCE. He is an unusual figure in the history of philosophy because he left no philosophical writings of his own. Our knowledge of him depends on others, particularly Plato and Xenophon, who wrote about him, and Aristophanes, whose comedy Clouds presents a satirical portrayal. Their accounts differ, and the historical Socrates cannot simply be identified with the character in every Platonic dialogue.",
      "In 399 BCE, Socrates was brought to trial on charges of impiety and corrupting the young. Plato's Apology portrays his defense. The title is derived from the Greek word for a defense speech rather than an expression of regret. Although we cannot treat Plato's account as a verbatim transcript, its presentation of the trial has become one of the most influential statements of philosophy as a way of life.",
      "Athens had recently endured military defeat, political upheaval and the violence of oligarchic rule. It would be an oversimplification to attribute Socrates' prosecution to any single feature of that history. Nevertheless, the trial reminds us that philosophical questioning takes place in a social and political world. A person who challenges established convictions may be regarded as a useful critic by some and a dangerous influence by others.",
      "In the Apology, Socrates explains why he spends his time questioning his fellow citizens. He understands his activity as a responsibility connected with a divine mission, rather than a pastime or a means of acquiring influence. His defense is striking because he is unwilling to present philosophical inquiry as something he could abandon whenever it became inconvenient. The trial therefore raises a question larger than the legal accusations against him: what sort of activity could be so important to a person's conception of a good life that abandoning it would be unacceptable?"
    ]
  ],
  [
    "The wisdom of recognizing ignorance",
    [
      "One of the most memorable episodes in the Apology concerns the oracle at Delphi. Socrates recounts how his friend Chaerephon asked whether anyone was wiser than Socrates and received a negative answer. Socrates is puzzled. He does not regard himself as possessing extraordinary wisdom, yet he takes the oracle seriously. His response is to investigate its meaning.",
      "He first approaches people reputed to be wise. Among politicians he discovers a discrepancy between the appearance of wisdom and the ability to justify what one claims to know. His encounters with poets raise a different difficulty: producing a beautiful or insightful work does not necessarily imply the ability to explain its meaning. Finally, the craftspeople possess genuine knowledge of their crafts, but some suppose that this knowledge makes them wise about other, more important matters as well (Apology 21b–23b).",
      "It is worth appreciating the fairness of this last distinction. Socrates does not deny the knowledge of the craftspeople. They know things that he himself does not. His criticism concerns the extension of a justified confidence beyond the domain in which it was earned. A skilled physician, for instance, may possess considerable medical knowledge without thereby having special authority over every question of political justice or the good life.",
      "The familiar claim that Socrates knows nothing can therefore be misleading. The contrast is not between someone who knows everything and someone who knows absolutely nothing. It is between someone who mistakes ignorance for knowledge and someone who recognizes the limits of what they understand. If two people do not know the answer to a question, but only one recognizes that fact, their intellectual situations are different. The latter is in a better position to begin an inquiry.",
      "Today we might describe part of this attitude as intellectual humility. Humility in this sense does not consist in refusing to hold convictions or deferring to everyone who disagrees with us. A person who has good evidence may be entirely justified in holding a belief confidently. What matters is whether the confidence is proportionate to the reasons available and whether the person remains receptive to evidence that could warrant a change of mind. The recognition of ignorance is valuable because it makes understanding possible, not because ignorance is itself an ideal."
    ]
  ],
  [
    "The care of the soul",
    [
      "The concern with wisdom in the Apology leads to a more explicitly ethical concern. At 29d–30b, Socrates challenges his fellow Athenians for devoting themselves to wealth, reputation and honor while neglecting wisdom, truth and the condition of their souls. He asks them, in effect, to reconsider the order in which they value the things that make up their lives.",
      "The language of the soul may sound unfamiliar to a modern reader. It is unnecessary, at this point, to settle the metaphysical question of whether the soul is an immaterial substance. In the ethical context of the defense, care of the soul involves concern for the kind of person one becomes: the quality of one's judgments, desires and character.",
      "Why should this concern take priority over external goods? Wealth gives its possessor opportunities, but it does not determine whether those opportunities will be used well. Two equally wealthy people may use their resources in very different ways, one relieving suffering and the other exploiting vulnerability. Intelligence, influence and physical strength can similarly be exercised for good or ill. These capacities and possessions acquire much of their practical significance from the purposes to which they are put.",
      "There is an important philosophical distinction here. To claim that character and judgment matter to the good use of wealth is not yet to establish that wealth, health, friendship and security have no value of their own. A person may need sufficient material resources to live with dignity and to participate in the activities they value. Aristotle's later account of flourishing in the Nicomachean Ethics, for example, gives external goods a role alongside the exercise of virtue.",
      "We need not resolve the ancient debate about the sufficiency of virtue in order to appreciate Socrates' challenge. His point directs our attention away from the mere possession of desirable things and toward the judgment with which we pursue and use them. A life can be rich in achievements and poor in understanding of what those achievements are for."
    ]
  ],
  [
    "The conversation with oneself",
    [
      "The Socratic concern for character is inseparable from a concern for the reasons behind our beliefs. Plato's dialogues frequently begin with a confident assertion that becomes less secure as the conversation proceeds. In the first chapter, we saw this happen to Euthyphro's account of piety. A seemingly obvious explanation concealed a question about what makes an action pious.",
      "A similar difficulty arises when we consider courage. Someone might suppose that courageous people never give up, and conclude that all persistence is courageous. But a person may persist in a dangerous and pointless activity out of stubbornness rather than bravery. If we accept that such persistence is not courageous, we cannot consistently maintain the original unrestricted claim.",
      "The difficulty is more interesting than the discovery that a definition was too simple. It suggests that we already recognize a distinction between admirable persistence and foolish persistence, even if we cannot yet explain the distinction. Perhaps courage requires a worthwhile purpose, an appropriate response to fear or a certain kind of judgment. Each possibility raises further questions. Plato's Laches explores a closely related problem through competing accounts of courage, without arriving at an agreed definition.",
      "Such questioning can be directed inward as well as toward another person. We may discover that a belief we hold with conviction conflicts with another conviction we have equally good reason to take seriously. Philosophical reflection can make that conflict visible. An objection may give us reason to clarify a claim, qualify it or abandon it, but it does not automatically establish the truth of some rival view.",
      "This is why philosophical criticism need not be hostile. When a conversation is genuinely directed toward understanding, finding a weakness in one's own position is not simply a loss to an opponent. It is an opportunity to develop a more defensible view. Nor is changing one's mind always required: sometimes an objection reveals that the original belief has better grounds than we had previously appreciated."
    ]
  ],
  [
    "When a principle becomes a way of life",
    [
      "The question of what it means to live according to one's convictions acquires particular force in Plato's Crito. Socrates has been convicted and is awaiting execution. His friend Crito visits him in prison and offers a way to escape. Crito is concerned about losing his friend, about the reputation of those who could have helped him and about the obligations Socrates has to his children.",
      "Socrates does not dismiss the seriousness of these concerns. But he insists that the central question is whether escaping would be just. The fact that escape would preserve his life does not, by itself, settle whether he ought to escape. Once again, what would be effective and what would be right are distinct questions.",
      "The dialogue develops a principle that one must not commit injustice in response to injustice (Crito 49a–d). Socrates then needs to establish that escaping would itself be unjust. The personified Laws of Athens argue that escape would violate obligations Socrates has incurred through his relationship with the city. That argument, which occupies much of the second half of the dialogue, raises difficult questions about political obligation, consent and the authority of law.",
      "A reader may accept the principle against returning injustice for injustice while rejecting its application to Socrates' circumstances. Perhaps a person unjustly condemned has no obligation to cooperate with the judgment. The disagreement in that case would not concern the shared principle but the additional reasons needed to apply it.",
      "There is a further interpretive difficulty. In the Apology, Socrates indicates that he would refuse an order requiring him to abandon philosophy. How does that willingness to disobey relate to his refusal to escape in the Crito? One possible answer distinguishes obedience to particular commands from obligations arising from one's relationship with the laws. Whether that distinction resolves the tension depends on how the arguments in both dialogues are understood.",
      "The philosophical life is not a life in which every practical question has been answered in advance. Even carefully examined principles require judgment, and circumstances do not always permit leisurely reflection. We often must act before achieving certainty. A defensible form of examination allows us to act on our best available reasons without treating those reasons as immune to correction."
    ]
  ],
  [
    "Is the examined life always the better life?",
    [
      "In the final portion of Plato's Apology, at 38a, Socrates makes his famous claim that an unexamined life is not worth living. Few philosophical statements have been quoted more frequently. Yet its familiarity can conceal just how demanding it is.",
      "Taken in its strongest sense, the claim appears to make philosophical examination a necessary condition of any worthwhile human life. But consider someone who devotes themselves to caring for others, exercises sound practical judgment and lives generously, without ever participating in formal philosophical dialogue. It would seem peculiar to deny the value of such a life merely because its goodness has not been expressed in the language of philosophical theory.",
      "A defender of Socrates might reply that practical reflection of this kind already constitutes examination. Someone who considers the needs of others, weighs conflicting responsibilities and revises mistaken judgments is not necessarily living unreflectively. That response makes the Socratic ideal more inclusive, although it also raises a question about how much reflection is enough. An activity may be valuable without being the sole condition of living well.",
      "The context of Socrates' statement also matters. He is defending the significance of a vocation that his fellow citizens have threatened to end. We might understand him as articulating an ideal he considers essential to a good human life, or more narrowly as explaining why the abandonment of inquiry would make his own life unacceptable to him. These interpretations differ, and neither should simply be assumed to exhaust the meaning of the passage.",
      "There is also a moral distinction between the value of philosophical activity and the worth of the people who pursue it. Opportunities for sustained reflection are unequally distributed. Poverty, illness, labor and the responsibilities of caring for others can restrict the time available for study. Appreciating philosophy does not require us to think less of those whose circumstances leave little room for it.",
      "What remains compelling about the Socratic ideal is the thought that we need not accept every inherited ambition or conviction as final. We can examine our reasons, recognize our limitations and discover possibilities that were previously obscured by habit. If philosophy is an expression of wonder, as we suggested in the opening chapter, the examined life is one way of allowing that wonder to transform our understanding of ourselves.",
      "The next chapter turns to the methods by which such understanding is pursued. Socratic questioning is one remarkable approach, but philosophy has developed many others. Their differences become clearer once we understand the kinds of questions each is intended to answer."
    ]
  ]
];
    chapter.readingAnalysis = "The oracle narrative in Apology 21b–23b develops the difference between expertise and unwarranted claims to wisdom. At 29d–30b, Socrates connects his philosophical vocation with the care of the soul; at 38a, he makes examination central to his account of a worthwhile life. Crito 49a–d and 50a–54d complement the defense by exploring the principle against injustice and its disputed application to escape. The linked Jowett translations are historical English editions; a numbered edition helps locate the Stephanus references.";
    chapter.references = [...chapter.references.slice(0,2), ['Next chapter: Philosophical Questions and Methods','https://noumena000.github.io/Philosophy-Mastery/#intro-03'], ...chapter.references.slice(2).map(([label,url])=>[label.replace('Next step: The Socratic Method','Further study: The Socratic Method'),url])];
  }

  // Textbook-first Chapter 3: retain question objects and existing section routes.
  {
    const chapter = revisions['intro-03'];
    chapter.sections = [
  [
    "Different questions, different ways of knowing",
    [
      "In the preceding chapter, we considered Socrates' conviction that a good life requires some examination of the things we believe and value. Yet the desire to examine a belief does not, by itself, tell us how to examine it. There are many ways of discovering that we have misunderstood something, and the philosophical method appropriate to a question depends partly on what we are trying to understand.",
      "Consider the apparently simple experience of making a promise. We might want to know whether a particular promise was made yesterday. We might wonder what distinguishes a promise from a prediction about our future behavior. Or we might ask whether a promise ought to be kept when keeping it would harm another person. Although these questions concern the same familiar activity, they are not requests for the same kind of knowledge.",
      "The first is descriptive: testimony, records or recollection might settle whether the promise was made. The second is conceptual: we want to understand the nature of the undertaking that we call a promise. The third is normative: we seek reasons for thinking that a particular course of action is justified. The distinction does not imply that these inquiries can be conducted independently of one another. We cannot judge whether breaking a particular promise is permissible without knowing something about the circumstances in which it was made. But facts about what happened do not settle every question about what ought to happen.",
      "A philosophical method is a way of investigating a question and evaluating possible answers. Socrates' conversations offer one example, but the history of philosophy contains many others. Some philosophers investigate concepts, others construct arguments about possible worlds or examine the structure of lived experience. Still others seek to understand how our particular moral judgments relate to more general principles. What makes these methods interesting is not merely their variety, but the different kinds of understanding they can provide.",
      "The challenge, then, is to discover what sort of question we are asking. Philosophical disagreements sometimes persist because people are trying to answer different questions without recognizing the difference. Clarifying the object of inquiry can transform a disagreement before either party has offered a solution."
    ]
  ],
  [
    "Conceptual analysis: what makes something what it is?",
    [
      "When Socrates asks Euthyphro what piety is, he is not satisfied with being told about a particular pious action. He wants an account that explains why that action, and other relevant actions, count as pious. The distinction between recognizing an instance of something and understanding the nature of that thing is one of the enduring themes of philosophy.",
      "Conceptual analysis investigates a concept, often by considering the conditions under which it applies. It can help us understand what we mean when we speak of knowledge, justice, responsibility or identity. Sometimes philosophers seek to clarify how a concept is ordinarily used; sometimes they are interested in a deeper explanation of what the phenomenon itself consists in. These purposes can overlap without being identical.",
      "Suppose someone proposes that a promise is a statement predicting one's own future conduct. There is something plausible about the suggestion: when we promise to do something, we often say what we will do. Yet a friend who says, \"I will probably be home at seven,\" may be offering nothing more than an estimate. If both people understand the remark as a forecast rather than an undertaking, we have a prediction without a promise. It is a counterexample to the proposed account: a case that conflicts with a general claim.",
      "This brings us to two distinctions that will recur throughout the book. A necessary condition is something that must be present for something else to obtain. Truth is normally understood to be necessary for knowledge: if a proposition is false, one cannot know it to be true. A sufficient condition, by contrast, is something that guarantees the result. A true belief is not sufficient for knowledge, since a person may arrive at a true belief by guessing. Truth is required, but it does not by itself guarantee knowledge.",
      "The distinction helps explain precisely what has gone wrong with the account of promising. The forecast satisfies the proposed condition without being a promise. Predicting one's conduct is therefore not sufficient for promising. We have not shown that promises never involve predictions, nor have we established a complete alternative account. Perhaps the essential difference lies in undertaking a commitment to another person. That is a promising suggestion, but it needs reasons and examination of further cases.",
      "Context matters here. The words \"I'll be home at seven\" may function as a prediction in one conversation and an assurance in another. If the example were ambiguous about the speaker's intention and the parties' understanding, it would be less convincing as a counterexample. Philosophers often spend considerable time clarifying such details because the force of an objection depends on what the case actually establishes.",
      "The discussion illustrates how a philosophical distinction can emerge from ordinary language without being merely a question about words. The difference between making a prediction and undertaking an obligation has consequences for what we owe each other. In later chapters, the distinction between necessary and sufficient conditions will help us examine theories of knowledge, moral responsibility and many other philosophical subjects."
    ]
  ],
  [
    "Thought experiments and the significance of a possible case",
    [
      "Some philosophical questions become clearer when we consider circumstances that do not actually obtain. A thought experiment is an imagined case through which we explore a philosophical possibility. Rather than producing a physical event and observing the result, we consider what might follow if certain circumstances held.",
      "Plato's Republic contains a memorable example. In Book II, Glaucon tells the story of a ring that makes its wearer invisible. He asks us to consider whether people would continue to act justly if they could behave unjustly without being discovered. The story is not principally about the possibility of magical rings. It investigates the relationship between justice, self-interest and the consequences of our actions. Would justice still have value for a person who could safely disregard its demands? Much of the Republic is devoted to developing an answer.",
      "Thought experiments need not be so dramatic. Imagine that two people borrow valuable books from a friend and accidentally damage them. Both cause the same degree of harm, but one has taken reasonable care while the other has been careless. If we judge the latter more blameworthy, the contrast suggests that moral responsibility involves more than the harmful outcome alone.",
      "What makes the comparison useful is that the outcome remains the same while the degree of care changes. If the careless person also caused much greater damage, a difference in our judgments could reflect the difference in care, the difference in harm or some combination of the two. Similarly, comparing cases that vary both intention and outcome cannot establish which factor accounts for a difference in moral judgment. Carefully constructed cases can illuminate the significance of a particular feature.",
      "Even a compelling thought experiment has limits. The book example challenges the suggestion that the degree of harm alone always determines blameworthiness, but it does not supply a complete theory of moral responsibility. We would still need to understand the importance of intention, foresight, reasonable precautions and the circumstances under which someone acts.",
      "Nor is the mere ability to describe a situation in words a guarantee that it is possible. Its assumptions may conflict, or the description may be incomplete in a way that matters to our judgment. Even when a case is coherent, readers may disagree about what it shows. Their disagreement invites further philosophical investigation rather than settling the matter in favor of whichever response occurred first.",
      "What matters is the relationship between the imagined case and the claim it is intended to investigate. The most valuable thought experiments bring an existing philosophical problem into clearer focus. Chapter 6 returns to this method and considers how imagined possibilities can provide evidence without being mistaken for conclusive demonstrations."
    ]
  ],
  [
    "When principles and judgments come into conflict",
    [
      "A philosophical problem need not arise from an inability to define a concept. Sometimes we understand our commitments well enough to discover that they conflict. A principle that appears compelling in the abstract may lead to a conclusion that seems difficult to accept in a particular case.",
      "Consider the moral importance of promises. A principle requiring us always to keep our promises seems to express something valuable about trust and the obligations we undertake. But suppose a person who has promised to meet a friend encounters someone needing immediate rescue. Missing the appointment is the only way to help, and there is good reason to regard the rescue as morally more important than attending the appointment.",
      "There are several possible responses. We might defend the principle and deny that breaking the promise is permissible. We might abandon the principle entirely. Or we might conclude that the mistake lies in supposing that the obligation created by a promise always overrides every other moral consideration.",
      "The third response preserves an important part of the original intuition. A promise gives us a reason to do what we have promised, even if another consideration can sometimes outweigh it. Philosophers call a reason that genuinely counts in favor of an action without necessarily determining what we should do overall a pro tanto reason. The person who misses the appointment to perform a rescue may still owe the friend an explanation or an apology. The justification for missing the appointment does not make the promise disappear.",
      "The philosopher John Rawls is especially associated with a method of moral inquiry called reflective equilibrium. It involves bringing our considered judgments about particular matters and our more general principles into a defensible relationship through mutual revision. Neither our first response to an example nor our allegiance to a general theory is treated as beyond criticism. We may discover reasons to revise either, or both.",
      "The rescue example illustrates this movement. If we now consider someone missing an appointment merely to watch television, the new account must explain why a trivial preference differs morally from an urgent rescue. An exception devised solely to accommodate one favored example offers little understanding of the underlying reasons. A satisfactory principle should illuminate other cases as well.",
      "There is a further difficulty. Our beliefs could fit together beautifully and still reflect prejudice or mistaken assumptions about the world. A wider reflective equilibrium therefore brings alternative theories and relevant background considerations into the discussion. We might examine why promises bind us in the first place, whether their force depends on trust or reasonable reliance, and how competing theories account for our duties toward strangers. These inquiries introduce independent sources of criticism beyond the consistency of the beliefs with which we began.",
      "Reflective equilibrium is particularly valuable as an illustration of philosophical inquiry in which no single conviction necessarily serves as an unquestionable starting point. The aim is not merely to make ourselves feel consistent, but to develop a more defensible understanding of the reasons that connect our judgments."
    ]
  ],
  [
    "Reading philosophers: interpretation and understanding",
    [
      "Another kind of difficulty becomes apparent when the subject of inquiry is a philosophical text. Before deciding whether an argument is convincing, we need to understand what its author is actually claiming. The task can be especially demanding when the work belongs to an unfamiliar historical or intellectual world.",
      "In the preceding chapter, we considered two possible interpretations of Socrates' claim about the examined life. We might understand him as maintaining that explicit philosophical examination is essential to every worthwhile human life. Or we might give greater weight to the immediate setting of the Apology, in which Socrates defends the significance of his own philosophical vocation. The fact that one interpretation appears easier to defend today does not establish that it is the better interpretation of Plato's text.",
      "Historical interpretation investigates a philosophical position in its textual and intellectual context. What did the author mean by the terms employed? What problem was the author responding to? What assumptions could the intended audience reasonably have been expected to share? These questions help prevent us from reading our own philosophical interests into a work that is addressing something rather different.",
      "Argument reconstruction is a related but distinct activity. We may restate a philosopher's reasons and conclusion in a clearer form, especially when they are dispersed throughout a long discussion. Sometimes we can make an argument more persuasive by supplying a premise that the author did not explicitly state. But if there is insufficient textual evidence that the author accepted that premise, the result should be identified as a contemporary reconstruction or proposed improvement, not passed off as the author's historical position.",
      "Interpretive charity consists in making a fair effort to understand the strongest plausible reading of a position, while remaining answerable to the available evidence. It does not oblige us to agree with the author. A reader who understands a philosophical argument accurately and finds it unconvincing may have succeeded at interpretation while identifying a genuine philosophical difficulty.",
      "Other approaches enlarge the range of what philosophical understanding can involve. Kant's transcendental inquiry investigates the conditions that make experience or knowledge possible. Phenomenology examines the structures of experience as it is lived, rather than beginning exclusively from an external description of the world. Hermeneutics is concerned with interpretation and understanding, including their historical conditions. Each has a substantial history of its own. Their central arguments will receive fuller attention in the appropriate later chapters.",
      "There is considerable pleasure in returning to a philosophical text after developing new interests or distinctions. A passage once regarded as obscure may begin to reveal an argument we had overlooked. Equally, a passage we once admired may become less convincing. Such changes in our reading can be signs of a developing philosophical understanding, provided that we continue to distinguish what the text says from what we wish it said."
    ]
  ],
  [
    "The unity and limits of philosophical methods",
    [
      "The methods discussed in this chapter are neither mutually exclusive nor interchangeable. A philosopher investigating moral responsibility may clarify the concept, consider imagined cases, examine the relationship between particular judgments and general principles, and read earlier philosophers who have considered similar problems. Different approaches can contribute to one inquiry.",
      "Sometimes philosophical work involves refining our concepts rather than simply describing how they are already used. Responsibility, for example, can refer to causing an event or to deserving blame for it. A person might cause harm without being morally blameworthy. Introducing a more precise distinction can help us understand why an apparent disagreement persists. The proposal should be judged partly by its purpose and by whether it preserves distinctions that matter. The more systematic development of this idea, including Carnap's method of explication, belongs to our later study of philosophical methodology.",
      "The distinction between understanding a problem and resolving it is equally important. A counterexample to the definition of courage as the absence of fear may undermine that definition if the imagined case is genuinely coherent and courageous. It does not establish that fear is necessary for courage, or that whichever rival definition we favor must therefore be correct. A positive account still requires positive reasons.",
      "Similarly, coherence among our judgments is not a guarantee of truth, and a historically accurate interpretation of a philosopher is not an argument for accepting that philosopher's conclusions. Every philosophical method has a particular kind of achievement. Recognizing its limits allows us to appreciate what it has genuinely contributed.",
      "We can now return to the promise with which the chapter began. The distinction between a prediction and a commitment concerns the nature of promising. The comparison between an ordinary appointment and an urgent rescue concerns the strength of the moral reasons created by a promise. Understanding Socrates' refusal to escape from prison calls for interpretation of a text and evaluation of the argument it contains. The questions illuminate one another, but their differences remain important.",
      "There is something common to all these inquiries. Whenever a philosopher proposes a definition, defends a principle, interprets a text or presents an objection, we eventually want to understand the reasons for accepting the claim. What makes those reasons adequate? How can we distinguish a conclusion that really follows from its premises from one that merely sounds convincing? These questions bring us to the subject of the next chapter: the nature of philosophical argument."
    ]
  ]
];
    chapter.readingAnalysis = "In Euthyphro 5d–6e, Socrates' request for an account of piety illustrates the difference between an instance and an explanation. The exchange at 10a–11b develops a difficulty concerning the relationship between piety and divine approval. The Jowett translation is a historical English edition; a numbered edition helps locate the Stephanus references. The forecast, damaged-book and rescue cases in this chapter are original explanatory examples. The later readings develop the methods introduced here in greater depth.";
    chapter.references = [...chapter.references.map(([label,url])=>[label.replace('Next step: Philosophical Thought Experiments','Further study: Philosophical Thought Experiments'),url]), ['Plato, Republic II, 359c–360d (primary; Ring of Gyges)','https://www.gutenberg.org/ebooks/1497']];
  }

  // Textbook-first Chapter 4: keep formal notation limited and preserve assessment history.
  {
    const chapter = revisions['intro-04'];
    chapter.sections = [
  [
    "The difference between conviction and argument",
    [
      "Throughout the preceding chapters, we have encountered philosophers whose views are worth considering even when we disagree with them. Socrates believes that a worthwhile life requires examination. Glaucon asks whether justice can be desirable apart from its rewards. Their questions are compelling not simply because of the people who raise them, but because they invite us to consider reasons that might survive the examination of another mind.",
      "An argument, in the philosophical sense, is an attempt to support a claim by offering reasons for it. The claim to be supported is called the conclusion, and the claims offered in its support are called premises. There is no requirement that an argument involve a dispute, much less hostility. We can develop an argument in solitude, wondering whether a belief we have long held is one we are entitled to hold.",
      "Consider a brief argument about moral standing:",
      "All human beings deserve moral consideration. Children are human beings. Therefore, children deserve moral consideration.",
      "The conclusion may seem obvious. Yet the argument reveals something about why it follows: it connects a general moral principle with a fact about children. The truth of the principle and the strength of the connection are different matters. An argument allows us to examine both.",
      "In ordinary philosophical prose, the conclusion need not appear last. An author may begin by defending a claim and later use that very claim as a premise in another argument. Words such as because and since often signal reasons, while therefore and thus often signal conclusions. These words are helpful, but it is the relationship between the claims that determines their roles.",
      "There is also a distinction between an argument and an explanation. If we already accept that a plant has died, we might ask whether the lack of water explains its death. If we are uncertain whether the plant is dead, we might instead appeal to observations of its condition as evidence that it is. The former inquiry seeks to explain an accepted fact; the latter seeks to establish it. A passage may do both, but the distinction matters when we ask what an author intends to accomplish.",
      "Arguments are valuable in philosophy because they make convictions open to examination. They give us something more substantial than the confidence with which a position is expressed."
    ]
  ],
  [
    "The assumptions behind our reasons",
    [
      "Philosophical arguments seldom arrive in the neat form of a sequence of numbered sentences. A philosopher may take an assumption for granted because it was familiar to the intended audience. An interlocutor may leave something unstated because it seems too obvious to mention. Sometimes an assumption remains hidden even from the person who relies upon it.",
      "Imagine an argument that an action is morally wrong because it breaks a promise. The stated reason concerns the fact that a promise has been broken, while the conclusion concerns the moral status of the action. If the argument is intended to establish that conclusion deductively, a further premise would connect the two: every action that breaks a promise is morally wrong.",
      "Making that premise explicit illuminates the argument, but it also exposes a philosophical difficulty. As we saw in the previous chapter, there may be circumstances in which breaking a promise is justified. The unstated premise might need qualification. Perhaps breaking a promise gives us a reason to consider an action wrong without settling its moral status all things considered.",
      "A similar issue arises in political philosophy. Someone might argue that people should not be punished solely for expressing unpopular opinions because disagreement alone does not establish wrongdoing. Behind the reasoning lies a normative assumption about the kinds of grounds that justify punishment. A defender of the argument can articulate and defend that assumption; a critic can ask whether it is adequate. The dispute is more intelligible once we know where it lies.",
      "An argument with a premise left unstated is often called an enthymeme. Supplying an implicit premise can help us understand an argument, but doing so responsibly requires care. We should not invent an assumption merely because it would make the conclusion follow. The context may suggest that the author intended a weaker claim, or that the reasoning was never intended to be deductive at all.",
      "This is one reason interpretive charity is important. Philosophical reading involves the effort to understand a position fairly before evaluating it. It does not involve the obligation to make every argument succeed. Distinguishing an author's actual reasoning from our proposed improvement allows us to appreciate the original argument without attributing to its author claims for which we have no evidence."
    ]
  ],
  [
    "Deduction: why some conclusions must follow",
    [
      "Aristotle's Prior Analytics begins with an account of reasoning in which a conclusion follows necessarily from what has been assumed. His system is historically distinctive, but it introduces a question that remains central to logic: what makes it impossible to accept the premises of an argument while denying its conclusion?",
      "Consider the following familiar pattern:",
      "All dogs are mammals. All mammals are animals. Therefore, all dogs are animals.",
      "There is no possible interpretation of the ordinary categorical structure of these statements under which both premises are true and the conclusion false. If every dog belongs to the class of mammals, and every mammal belongs to the class of animals, every dog must belong to the class of animals. This relationship is called deductive validity.",
      "Validity is a property of the connection between premises and conclusion. It is not a guarantee that the premises are actually true. To see the difference, consider an argument that shares the same structure:",
      "All birds are mammals. All mammals are animals. Therefore, all birds are animals.",
      "The first premise is false, and yet the conclusion follows from the premises. The reasoning is valid despite its defective starting point. Philosophers describe a deductive argument as sound when it is valid and all its premises are true. The argument about dogs is sound; the argument about birds is valid but unsound. A sound argument cannot have a false conclusion.",
      "Now compare a different argument:",
      "All birds are animals. All cats are animals. Therefore, all cats are birds.",
      "Here both premises are true, but the conclusion is false. Membership in the same broad class does not make one class part of the other. The example reveals why the form of reasoning is invalid. A situation in which the premises of an argument are true and its conclusion false demonstrates a failure of validity. In formal logic, a structure that represents such a situation is called a countermodel.",
      "This may seem elementary, but the distinction has far-reaching philosophical consequences. A person may arrive at a true conclusion by invalid reasoning, just as a person may guess the answer to a question without knowing it. Equally, a philosopher may reason impeccably from assumptions that turn out to be false. We can admire the coherence of the reasoning without accepting its starting points.",
      "When we read a philosophical argument, then, there are three different matters to consider: whether its conclusion is true, whether its premises guarantee that conclusion, and whether the argument is sound. Much confusion disappears once these questions are kept separate."
    ]
  ],
  [
    "What follows from an assumption?",
    [
      "Philosophers frequently explore the implications of a position without first deciding whether the position is true. Suppose we say that if an argument is sound, its conclusion is true. We are expressing a conditional: a claim about what follows if another claim holds.",
      "If we are then told that a particular argument is sound, we can conclude that its conclusion is true. The inference is traditionally called modus ponens. Its name matters less than the simple relationship it describes: given a conditional and the truth of its first part, the second part follows.",
      "A related inference proceeds in the opposite direction. Suppose we are told that the conclusion of an argument is false. Since a sound argument must have a true conclusion, we can infer that the argument is not sound. This pattern is called modus tollens. It is valid because accepting soundness in this case would require us to accept a conclusion we have already stipulated to be false.",
      "These two forms can be expressed compactly with a little notation. Let P stand for the claim that an argument is sound and Q for the claim that its conclusion is true. The arrow → represents \"if ... then,\" and ¬ represents \"not.\" Modus ponens takes the form P → Q; P; therefore Q. Modus tollens takes the form P → Q; ¬Q; therefore ¬P. The symbols allow us to see the shared structure without being distracted by the particular subject matter. They do not introduce a different kind of reasoning.",
      "There is a tempting inference that resembles the first pattern but is quite different. If an argument is sound, its conclusion is true. Its conclusion is true. Therefore, the argument is sound. The problem is that there are other ways of arriving at a true conclusion. The unsound argument about birds in the preceding section is an example. A true conclusion does not establish that the premises are true or that the reasoning is valid.",
      "This mistake is called affirming the consequent. In the notation just introduced, it takes the form P → Q; Q; therefore P. The antecedent is the first part of the conditional, P, and the consequent is the second part, Q. Affirming the consequent confuses what a condition guarantees with what guarantees the condition itself. The distinction recalls Chapter 3: being sound is sufficient for having a true conclusion, but having a true conclusion is not sufficient for being sound.",
      "These elementary forms matter beyond formal logic. Philosophers frequently test a theory by considering its consequences. If a theory entails a result that is demonstrably false, there is a reason to reject the theory or reconsider the assumptions that connect it to that result. But the mere fact that a predicted result occurs does not establish the theory by deduction. This distinction will become particularly important when we consider evidence and explanation."
    ]
  ],
  [
    "Hume and the uncertainty of experience",
    [
      "Not all reasonable beliefs are supported by arguments whose conclusions follow with necessity. Much of our understanding of the world depends upon observations that give us grounds for expecting something without making the expectation logically unavoidable.",
      "Imagine that numerous representative samples of a particular metal have expanded when heated under specified conditions. We have good grounds for expecting another similar sample to expand under comparable conditions, especially when the observation fits our wider understanding of the material. Yet the observations of earlier samples do not, by themselves, logically entail the behavior of the next. Reasoning from observed cases toward unobserved ones is a familiar form of induction.",
      "Inductive reasoning admits degrees of strength. A carefully observed, representative sample generally supplies stronger grounds for a generalization than a few cases selected to confirm a favored conclusion. Even excellent evidence can be misleading. The fact that a reasonable prediction turns out to be false does not necessarily mean that it was unreasonable to make it.",
      "David Hume asks a deeper question about this everyday activity in Section IV of his Enquiry concerning Human Understanding. Why should experience of what has happened give us grounds for believing what has not yet happened? Hume observes that there is no contradiction in supposing that the future will differ from the past. The connection is not one that can be established by deduction alone.",
      "One might reply that reasoning from experience has been successful in the past. But the suggestion itself appeals to past experience as a reason for expecting a future result. It therefore employs the very form of inference whose justification is in question. Hume's difficulty is not resolved merely by collecting more examples of successful prediction.",
      "It would be a mistake to understand Hume as recommending that we cease relying upon experience. In the Enquiry, his account of custom or habit explains why we naturally develop expectations on the basis of repeated experience. The philosophical issue is how such expectations are related to rational justification. Later thinkers have proposed different responses to the problem, which we will encounter in our study of epistemology.",
      "The distinction between deduction and induction is thus more than a classification of arguments. It illuminates a central feature of human knowledge: our reasons can be good without rendering their conclusions certain."
    ]
  ],
  [
    "Reasoning toward the best explanation",
    [
      "Sometimes the relationship between our evidence and our beliefs takes another form. Instead of asking what will happen in a further case, we ask what might explain something that has already happened.",
      "A gardener finds a plant wilting in unusually dry soil. Lack of water is a plausible explanation, though disease and damage to the roots might produce similar symptoms. Further examination may make one of these hypotheses more attractive than the others. The reasoning does not begin with a principle that guarantees a particular conclusion. It compares possible accounts of the evidence.",
      "This is often called abductive reasoning, or inference to the best explanation. Charles Sanders Peirce developed an influential account of abduction as a form of reasoning through which explanatory hypotheses arise. In contemporary philosophy, inference to the best explanation typically emphasizes the grounds for favoring one hypothesis over its competitors.",
      "A satisfactory explanation should account for the relevant evidence, fit what we have independent reason to believe and compare favorably with serious alternatives. A story may sound plausible without satisfying these requirements. Equally, the discovery of a plausible alternative need not make the original hypothesis worthless; it may instead identify what further evidence is needed.",
      "The philosophy of mind supplies a significant example. Changes in the brain are often accompanied by changes in mental experience. A physicalist theory may appeal to this relationship in support of its account of the mind. But some nonphysicalist theories also predict systematic relationships between brain activity and experience. Assessing the comparative merits of these theories therefore requires more than establishing that the relationship exists.",
      "The distinction between abduction and deduction helps explain why this is so. If a hypothesis predicts a certain observation, the occurrence of that observation cannot by itself deductively establish the hypothesis. To argue otherwise would be to affirm the consequent. Yet the observation can still provide evidential support, particularly if it is more readily accounted for by that hypothesis than by its serious competitors.",
      "Philosophy would lose much of its richness if we treated only deductive demonstrations as rational. Many philosophical positions are defended partly because of the extent to which they explain things we have reason to believe. The challenge is to understand why an explanation deserves our confidence and what might lead us to prefer another."
    ]
  ],
  [
    "What a successful objection really establishes",
    [
      "One of the most satisfying moments in philosophical reading is the discovery of a difficulty in an argument that initially seemed convincing. Yet identifying a difficulty is only part of the intellectual achievement. We also need to understand precisely what the objection establishes.",
      "Suppose someone maintains that knowledge requires truth, that a person's belief is false, and consequently that the person does not know what they believe. The argument has the structure of modus tollens. A critic could challenge the general premise about knowledge, or dispute the particular premise that the belief is false. The criticism in either case concerns a starting point, not the deductive structure.",
      "By contrast, someone who argues that a belief is true and therefore constitutes knowledge can be challenged with the example of a lucky guess. The objection does not need to deny that the belief is true. It denies that truth alone provides adequate grounds for the conclusion. Here the defect concerns the claimed relation of support.",
      "Still other objections undermine evidence. Imagine discovering that a person whose report was offered as eyewitness testimony was not present when the event occurred. That discovery undermines the report's claimed basis as eyewitness evidence. It does not establish that the reported event never happened. There may be other testimony or entirely independent evidence for the same conclusion.",
      "These distinctions become especially important in extended philosophical arguments. Sometimes several premises work together, so that the rejection of one deprives the conclusion of that particular line of support. Sometimes an author offers separate arguments for the same conclusion. If one fails, the others may remain defensible. Understanding the structure of a philosopher's reasoning helps us avoid the mistaken assumption that answering one argument amounts to refuting an entire position.",
      "Aristotle's investigation of necessary consequence and Hume's examination of fallible reasoning remind us that reasons can support conclusions in importantly different ways. A philosophical argument should be evaluated according to the kind of support it claims to provide. We should neither demand deductive certainty from every reasonable inference nor mistake persuasive evidence for proof.",
      "The point of these distinctions is not merely to become skilled at detecting errors. Philosophical reasoning allows us to recognize what is valuable in an argument even when we cannot accept it in its entirety. We may reject a premise but retain an insight, discover that a conclusion needs qualification, or recognize that an objection has left an important possibility open.",
      "We are now in a position to return to the philosophical conversation with which this book began. In the next chapter, we will follow Plato's Laches and examine how Socrates' questions expose difficulties in proposed accounts of courage. The conversation brings together the concern for the examined life, the use of counterexamples and the careful attention to what our commitments imply."
    ]
  ]
];
    chapter.readingAnalysis = "Aristotle's Prior Analytics I.1, 24b18–20, introduces the idea of reasoning in which a conclusion follows necessarily from what is assumed. Hume's Enquiry IV, especially Part II, asks what justifies expectations that extend beyond observed experience; Section V develops his account of custom. The two works provide historically distinct perspectives on the nature of rational support. The modern examples and notation in this chapter are explanatory reconstructions rather than quotations.";
    chapter.references = [...chapter.references.slice(0,2), ['Next chapter: The Socratic Method','https://noumena000.github.io/Philosophy-Mastery/#intro-05'], ...chapter.references.slice(2).map(([label,url])=>[label.replace('Next step:','Further study:'),url])];
  }

  // Textbook-first Chapter 5: sustained reading of the Laches; stable assessment objects and routes.
  {
    const chapter = revisions['intro-05'];
    chapter.sections = [
  [
    "A conversation about courage",
    [
      "The concern for the examined life becomes more intelligible when we see Socrates engaged in a sustained conversation. Plato's Laches is particularly revealing because it begins not with an abstract philosophical question but with a familiar anxiety: how should parents educate their children? By the end of the dialogue, the participants have found themselves confronting a problem about the nature of virtue itself.",
      "Two Athenian fathers, Lysimachus and Melesias, have been watching a demonstration of fighting in armor. They ask the experienced generals Laches and Nicias whether instruction in this activity would benefit their sons. The question appears to call for the judgment of military experts. Nicias regards the training as potentially valuable, while Laches is considerably less impressed. Socrates helps the conversation take a different direction. Before deciding whether an activity provides a good education, perhaps the participants should consider what a good education is supposed to achieve.",
      "The distinction recalls the discussion of means and ends in Chapter 2. Knowing how to teach a particular activity does not necessarily tell us whether the activity cultivates the qualities we value. Military experience may provide considerable insight into fighting, but it does not automatically settle the question of what courage consists in. Nor does understanding courage guarantee that one knows how to cultivate it in another person.",
      "As the dialogue develops, the men who initially came to discuss their sons' education find themselves examining their own understanding of courage. Plato thereby gives the philosophical investigation a personal significance. The participants are not indifferent observers. Laches and Nicias have reputations as military leaders, and the question concerns a quality they presumably value in themselves.",
      "The Socratic method is a form of inquiry in which beliefs are examined through questions, answers and reasons. Its characteristic purpose is not to lead another person toward a conclusion the questioner has already decided must be true. It is to discover what a claim means, what reasons support it and whether its implications can be reconciled with other things the participants have reason to believe.",
      "The opening of the Laches illustrates why such inquiry can be unsettling. The fathers approach their advisers expecting guidance about what their children should learn. Instead, the conversation reveals how much the advisers themselves have yet to understand. The need for an examined life, which Socrates defends in the Apology, is here given a concrete form."
    ]
  ],
  [
    "Why standing one's ground is not enough",
    [
      "When Socrates asks Laches to explain courage, Laches offers an answer drawn from the world he knows best. A courageous soldier, he suggests, remains at his post and faces the enemy rather than fleeing (Laches 190d–192b). The answer has an immediate appeal. Remaining steadfast in the face of danger is a recognizable expression of courage, especially in the context of hoplite warfare.",
      "Socrates does not deny that such conduct can be courageous. Instead, he asks whether the proposed account is broad enough to explain other instances of the virtue. Soldiers may display courage while retreating strategically, and people may display courage in the face of illness, poverty or other difficulties. Courage is not confined to a particular posture on a battlefield.",
      "We can appreciate the philosophical significance of the objection by recalling the distinction between necessary and sufficient conditions. If remaining at one's post is necessary for courage, every instance of courage must involve remaining in place. A single genuine instance of courageous retreat would show that this condition is not necessary. It would not show that standing firm can never be brave.",
      "The reverse question is equally interesting, although the following example is a modern extension rather than a reconstruction of a particular exchange in Plato. Suppose a soldier remains in position solely because paralysis makes movement impossible and no courageous disposition is exercised. The outward behavior is present, but courage is absent. If the example is accepted, standing firm is not sufficient for courage either.",
      "The distinction between behavior and virtue matters because human actions have a significance that is not always visible from the outside. Two people may behave in much the same way while acting from very different motives or facing very different circumstances. The person who remains calm because they do not recognize a danger is in a different position from someone who understands it and nevertheless responds appropriately.",
      "Socrates' questioning thus moves the discussion beyond the identification of an admirable action toward an account of what makes actions admirable in the relevant respect. It is the same movement we encountered in the Euthyphro: recognizing an instance of a quality does not necessarily mean that we understand the quality itself.",
      "A satisfactory account of courage must explain both why standing firm can be courageous and why courage sometimes calls for a very different response. The failure of the first proposal gives the conversation a direction without determining where it must eventually arrive."
    ]
  ],
  [
    "Endurance and the problem of foolish persistence",
    [
      "Laches responds by proposing that courage is a kind of endurance of the soul (192b–c). This is a more general suggestion. Endurance describes a capacity to persist through difficulty, and it can be manifested in many settings besides battle. It seems to capture something that the first account missed.",
      "Yet Socrates asks whether every kind of endurance is admirable. Laches agrees that courage is a fine or admirable quality. Foolish endurance, however, can be harmful rather than admirable. Someone may persist in a hopeless course of action through ignorance, recklessness or obstinacy. It would be strange to regard every instance of such behavior as an expression of virtue.",
      "The difficulty can be brought out by restating the exchange in a deliberately simplified modern reconstruction. Suppose that all endurance is courageous, and that all courageous conduct is admirable. The two claims together imply that all endurance is admirable. But if some endurance is not admirable, the three commitments cannot all be true. At least one requires rejection or qualification.",
      "This is not simply a disagreement between Socrates and Laches. The difficulty emerges from commitments that Laches himself has reason to accept. Nor does the inference alone establish which commitment is mistaken. It would be logically possible to abandon the belief that courage is admirable or deny that foolish persistence exists. The more plausible response is to reconsider the unrestricted connection between courage and endurance, because the other judgments have independent attractions.",
      "Laches agrees to a qualification involving wise endurance. The qualification appears promising: endurance becomes courageous not merely because a person persists, but because persistence is informed by wisdom. The conversation, however, does not stop with this seemingly reasonable improvement.",
      "Socrates considers cases in which knowledge or skill makes a person's undertaking less dangerous than it would be for someone without that knowledge. A skilled person may persist with a reasonable expectation of success, whereas an inexperienced person may confront a greater danger. Laches is inclined to regard some of the latter cases as more courageous. This creates pressure on the revised account: if wise endurance is courage, why do some apparently foolish or uninformed acts of endurance seem especially courageous? The participants are drawn back toward their earlier difficulty.",
      "The tension is philosophically productive. Perhaps courage does not consist in maximizing the danger one faces. Perhaps the relevant wisdom involves more than technical competence. A person who understands how to achieve an objective may nevertheless have little understanding of whether achieving it is worth the risk. An account requiring an appropriately justified aim and response to danger might distinguish admirable endurance from reckless persistence, but that is a further proposal, not a result established by the dialogue.",
      "What Plato presents is not the mechanical application of a formula. It is a conversation in which a plausible idea encounters resistance, is refined, and then reveals another problem. The original question begins to acquire a depth that neither participant could have anticipated."
    ]
  ],
  [
    "The elenchus and the limits of refutation",
    [
      "The practice of examination or refutation through questioning is often called the Socratic elenchus. Its distinctive feature is the attempt to test a position by drawing out the consequences of commitments that the respondent acknowledges. In the exchange about endurance, the problem arises because a proposed definition conflicts with another judgment about what is admirable.",
      "There is an intellectual difference between demonstrating such a conflict and simply showing that another person's view is incompatible with our own. If an interlocutor has no reason to accept the premises of an objection, the objection may do little more than restate a disagreement. The Socratic exchange can bring the disagreement into sharper focus by revealing a difficulty within the interlocutor's own commitments.",
      "The logical point from Chapter 4 is essential here. A set of inconsistent beliefs cannot all be true, but inconsistency alone does not tell us which belief is false. Socrates may have good reasons for retaining some commitments and challenging another, yet those reasons must themselves be distinguished from the demonstration of inconsistency. To refute one account of courage is not to prove a rival account.",
      "There are other conditions on a fair examination. The participants must actually understand and accept the commitments under discussion. A reluctant assent produced by embarrassment, deference or the desire to end a conversation is not a reliable representation of another person's considered beliefs. An apparent philosophical victory may therefore conceal a failure to understand the position being examined.",
      "The meaning of the terms must also remain sufficiently stable. Suppose wise endurance means technically effective persistence in one premise, but morally justified persistence in another. Technical effectiveness and moral justification are not identical, even if they can occur together. An inference that depends on switching between these meanings risks equivocation: the use of an expression in different senses in a way that undermines the reasoning. In the Laches, the question of what wisdom contributes to courage becomes especially important because knowledge of danger and judgment about worthwhile action may come apart.",
      "The elenchus consequently raises a question about its own value. If it can reveal inconsistency without establishing which particular belief is false, how does it contribute to positive knowledge? One answer is that identifying a difficulty already constrains future inquiry. A more satisfactory account will need to accommodate the cases and distinctions that exposed the earlier account's limitations. Further arguments are required to decide how best to do so.",
      "This also explains why Socratic questioning should not be confused with a strategy for humiliating an opponent. The activity makes sense only when both participants are willing to reconsider their judgments. As we saw in the Apology, the recognition that one does not yet understand a subject may be a more valuable achievement than the appearance of possessing wisdom. An examiner whose own convictions are immune to examination would be practicing a strangely incomplete version of the Socratic ideal."
    ]
  ],
  [
    "Nicias and the relationship between courage and knowledge",
    [
      "The dialogue takes a more ambitious turn when Nicias proposes that courage is knowledge of what is to be feared and what gives grounds for confidence (194d–195a). Instead of identifying courage with endurance, he emphasizes the understanding that makes a response to danger appropriate.",
      "The attraction of this proposal is considerable. Boldness alone need not be admirable. A person who confronts danger because they are unaware of it may not be exercising the same quality as someone who understands what is at stake. Nicias' suggestion attempts to explain courage through a capacity for judgment rather than through an observable pattern of conduct.",
      "The conversation explores the kind of knowledge this would require. A physician, for example, may know the course of an illness without necessarily knowing whether a particular outcome should be feared more than another. Knowledge of what will happen is not obviously identical with knowledge of whether what will happen is good or bad. The account therefore leads beyond expertise in a particular activity toward a broader understanding of value.",
      "Socrates develops a further difficulty near the end of the dialogue (198a–199e). Fear is directed toward anticipated evils, and confidence concerns things that are not to be feared. But knowledge of good and evil cannot easily be restricted to the future. If the same kind of knowledge concerns goods and evils in the past, present and future, courage threatens to become knowledge of good and evil generally.",
      "The difficulty arises because the participants have been treating courage as one part of virtue. An account that makes courage comprehensive knowledge of good and evil may no longer distinguish it from virtue as a whole. The original question was what makes courage a distinctive virtue; the proposed answer risks absorbing the distinction it was intended to explain.",
      "This leaves several philosophical possibilities open. Perhaps the virtues are much more intimately connected than our ordinary classifications suggest. Perhaps courage involves a particular disposition to respond appropriately to fear, in addition to whatever knowledge it requires. Perhaps Nicias' account needs a more limited conception of the relevant knowledge.",
      "Aristotle's later treatment of courage in the Nicomachean Ethics, Book III, offers a useful point of comparison. His discussion attends to appropriate fear and confidence, the ends for which danger is faced and the significance of a person's character. This is not a simple solution to every difficulty raised in the Laches, but it illustrates how later philosophical accounts can develop distinctions that a Socratic dialogue has brought into view.",
      "The progression from standing one's ground to endurance and then to knowledge reveals an increasing sophistication in the question itself. What initially appeared to concern a particular type of action has become an investigation into the relationship between character, judgment and the unity of the virtues."
    ]
  ],
  [
    "The value of leaving a question open",
    [
      "The Laches concludes without an agreed definition of courage. The participants recognize that they are still in need of understanding, even though they have spent much of the conversation examining a quality that appeared familiar at the beginning. Philosophers often describe this kind of unresolved perplexity as aporia.",
      "An inconclusive dialogue can initially seem disappointing. If a conversation about courage does not tell us what courage is, what has been accomplished? The answer depends on whether we think philosophical progress consists exclusively in arriving at a final theory.",
      "The participants have discovered that courage cannot adequately be explained merely by remaining at one's post, because courageous conduct can take other forms. They have encountered difficulties in identifying courage with endurance, because not every kind of persistence deserves admiration. They have also discovered that an appeal to knowledge raises further questions about the relationship between courage and virtue as a whole.",
      "These are not interchangeable objections. Each identifies a particular demand that a more adequate account will need to meet. The conversation has transformed a familiar concept into a more clearly understood philosophical problem. Its ending acknowledges the difference between possessing an answer and understanding what an answer must explain.",
      "The method extends naturally beyond ancient ethics. If knowledge is defined as true belief, a lucky guess accepted as true but not as knowledge provides a reason to reject the claim that truth and belief are jointly sufficient. The result does not establish that no true belief is knowledge. It opens a further inquiry into what distinguishes knowing from merely being right. Similarly, if a decision is defined as just whenever it receives majority approval, the possibility of a majority approving unfair harm to a minority places pressure on the proposed definition without resolving every question about political justice.",
      "These examples share the pattern that makes the Socratic conversation valuable. The appearance of a difficulty gives us a reason to reconsider a general claim, but it also invites us to develop a better account. An objection can be constructive precisely because it has a limited and intelligible target.",
      "There is also a more human significance to the conclusion of the Laches. Socrates and his interlocutors have been brought together by concern for the education of young people. They end by acknowledging their own need for continued inquiry. Philosophy does not simply prepare someone to instruct others; it requires a willingness to remain a learner.",
      "One of the most powerful resources of such inquiry is the ability to consider cases that differ from those we have actually encountered. Socrates repeatedly asks what a proposed definition would imply in a different circumstance. In the next chapter, we will consider this imaginative dimension of philosophical reasoning more closely, asking why thought experiments can illuminate questions about knowledge, identity and morality, and what their limitations are."
    ]
  ]
];
    chapter.readingAnalysis = "Plato's Laches 190d–192b develops the difficulty of defining courage by a particular military action. At 192b–193d, the conversation moves to endurance and wise endurance; 194d–199e develops Nicias' knowledge-based account and its implications for the unity of virtue. The short chain of commitments and the paralysis example in this chapter are contemporary explanatory reconstructions, not quotations from Plato. Aristotle's Nicomachean Ethics III.6–9 provides a useful later comparison.";
    chapter.references = chapter.references.map(([label,url])=>[label.replace('Next step: Philosophical Thought Experiments','Next chapter: Philosophical Thought Experiments'),url]);
  }

  // Textbook-first Chapter 6: philosophical imagination, with existing assessment history intact.
  {
    const chapter = revisions['intro-06'];
    chapter.sections = [
  [
    "The philosophical power of imagination",
    [
      "In the Laches, Socrates repeatedly asks his companions to consider circumstances different from those in which their beliefs first seem plausible. A soldier who retreats may be courageous; a person who persists may be foolish. The conversation about courage would be much poorer if its participants could consider only the actions they had already witnessed. Philosophy often depends on our ability to imagine what might happen, not merely to describe what has happened.",
      "One of the most memorable examples comes from Plato's Republic. Glaucon tells the story of a man who discovers a ring that allows him to become invisible. The ring removes the ordinary risk of being discovered when he acts unjustly. Glaucon asks whether a person with such power would continue to behave justly, and whether justice would still be desirable if its customary rewards and punishments disappeared.",
      "The story makes a familiar moral question unusually vivid. We often praise justice, but do we value justice itself, or do we primarily value the benefits of appearing just? By imagining a world in which the two come apart, Glaucon invites Socrates to explain why a person should be just even when injustice appears advantageous. The story is a challenge presented to Socrates, not a straightforward statement of Plato's own view about human motivation.",
      "A thought experiment is a deliberately imagined situation used to investigate a question. Unlike a casual fantasy, it has a philosophical or scientific purpose. It may reveal a consequence of a theory, bring an overlooked distinction into view, or suggest a possible counterexample to a general claim. Its usefulness does not ordinarily depend on the imagined situation having actually occurred.",
      "Scientists have also made considerable use of idealized circumstances. Physicists may reason about motion in the absence of friction even though ordinary moving objects are affected by it. Such an idealization allows a particular relationship to become clearer. But imagining a result is not the same as observing that result in a laboratory. Scientific thought experiments draw upon assumptions and knowledge that can themselves be examined.",
      "Glaucon's ring introduces a similar distinction. The story does not establish by observation that every person would act unjustly if they could escape detection. Nor would such a finding alone prove that justice has no intrinsic value. A further argument would be needed to connect how people are motivated with what is genuinely worth valuing. The philosophical interest of the case lies in the question it exposes and the argument it invites.",
      "Our imaginative capacities therefore create a distinctive opportunity for inquiry. We can consider situations that have never occurred and ask whether our beliefs could accommodate them. Yet the power of imagination also introduces a problem: how do we know that what we can imagine is genuinely possible, and what can such a possibility establish?"
    ]
  ],
  [
    "What is possible, and what merely seems possible?",
    [
      "Consider the claim that courage always requires a person to experience fear. If we could describe a genuinely courageous action in which the person feels no fear, we would have reason to reconsider the claim. The particular action need not have occurred if the original claim is intended to hold of every possible case. A counterexample to a necessary condition is a case in which the thing being explained is present but the proposed requirement is absent.",
      "The difficulty is that not everything we describe is possible. We might utter the words \"a square circle,\" but that does not enable us to imagine a geometrical figure that satisfies both descriptions in their ordinary senses. A contradiction cannot be made coherent merely by placing it in a story.",
      "Philosophers distinguish several senses of possibility. Logical possibility concerns consistency with the relevant rules of logic. Metaphysical possibility concerns ways reality genuinely could have been, given the necessities that arise from the nature of things, if there are such necessities. Possibility under the actual laws of nature is called nomological possibility. Epistemic possibility concerns what is compatible with a person's knowledge or evidence.",
      "The distinctions can be understood without mastering modal logic. An alternative set of natural laws may be coherently described even though it differs from the laws that govern our world. Such a description does not establish that the imagined circumstances are possible under our actual laws. Whether they are metaphysically possible requires further argument. Conversely, something may seem entirely possible to an uninformed person even when it conflicts with a fact or necessity they have not discovered.",
      "The philosophical discussion of water provides an illustration. Before learning its chemical composition, a person could reasonably have entertained the hypothesis that water was not H₂O. If the identity of water with H₂O is metaphysically necessary, as an influential account maintains, that earlier uncertainty does not establish that water itself could have had a different composition. There could perhaps be a different liquid resembling water in its ordinary appearance and behavior. Whether that liquid would really be water is a further question.",
      "The significance of these distinctions becomes clearer when we consider consciousness. Suppose someone describes a mind that exists independently of every physical process, then concludes that nonphysical consciousness is possible. A defender of physicalism may object that the description already assumes the very possibility at issue. The dispute cannot be resolved merely by insisting that one can imagine the scenario. We need some reason to believe that the imaginative description represents a genuine metaphysical possibility.",
      "The demand for possibility should nevertheless be proportionate to the claim under examination. Glaucon does not need to establish the physical feasibility of magical invisibility to ask whether justice has value independently of reputation. His story provides a way of separating considerations that ordinarily accompany each other. A medical claim about the actual effectiveness of a treatment, by contrast, cannot be established by imagining that the treatment succeeds.",
      "Thought experiments are most revealing when they make their assumptions visible rather than quietly incorporating the conclusion into the imagined circumstances. The question is not simply whether we can tell an interesting story. It is whether the story gives us a reason to reconsider a philosophical claim."
    ]
  ],
  [
    "Gettier and the fragile relationship between truth and knowledge",
    [
      "Perhaps the clearest illustration of the philosophical force of a small imagined case is Edmund Gettier's short article, \"Is Justified True Belief Knowledge?\", published in 1963. Its influence is remarkable partly because it asks a question about something as familiar as knowing and challenges a seemingly natural answer with only a few examples.",
      "We have already seen why a true belief need not amount to knowledge. A person who guesses the correct answer to a difficult question is fortunate, but we would hesitate to say that they knew the answer. Adding justification appears to address the difficulty. On a familiar account, knowledge consists in believing a proposition that is true and being justified in believing it. A correct guess lacks the third condition.",
      "Gettier asks whether these three conditions are together sufficient. In the second of his two cases, a person reasons from a justified but false belief to a proposition that happens to be true for reasons unrelated to the original evidence. The person appears to possess justification, belief and truth, yet the connection between the evidence and the truth is disturbingly accidental.",
      "An original example can help us appreciate the structure of the problem. Suppose Leila has excellent evidence that a visiting lecturer is in the department library. She believes, reasonably but mistakenly, that the lecturer is there. From this belief she infers that the lecturer is either in the library or at the train station.",
      "A statement connecting alternatives with \"or\" is called a disjunction. In the ordinary inclusive logical sense, the disjunction is true whenever at least one of its alternatives is true. Leila's inference is valid: if the lecturer is in the library, then it is true that the lecturer is in the library or at the station. Suppose her justification extends to this conclusion, as the example stipulates.",
      "Unknown to Leila, her evidence about the library is misleading. The lecturer happens to be at the train station. Her final belief is therefore true, although its truth owes nothing to the evidence that originally led her to accept it.",
      "Does Leila know that the lecturer is in the library or at the station? There is a compelling reason to hesitate. She has arrived at the truth through an unfortunate error combined with a fortunate coincidence. This kind of accidental relationship between belief and truth is often described as epistemic luck.",
      "If the verdict is correct, the proposed analysis of knowledge has a specific problem. Its three conditions are present without knowledge being present. They are therefore not jointly sufficient. The example does not show that truth is unnecessary for knowledge, nor that knowledge is impossible or incapable of analysis. It challenges a particular account and invites a better one.",
      "A natural response is to require that knowledge not depend on an essential false premise. This would exclude Leila's reasoning. But consider another familiar sort of example: a person glances at an apparently functioning clock at exactly the moment when its stopped display happens to show the correct time. Their belief is true and apparently reasonable, but again its truth appears accidental. Depending on how we understand the person's reasoning, the difficulty need not involve an explicitly accepted false premise.",
      "One family of responses emphasizes safety. A belief is not safe, roughly speaking, if the person could easily have formed a false belief in a similar way under nearby circumstances. The stopped clock illustrates the attraction of this approach: reading it a few minutes earlier or later would have produced an error. Yet a safety account must explain which circumstances and belief-forming methods are relevant to the comparison. The new proposal is itself open to examination.",
      "Gettier's short article illustrates something we saw in the Socratic dialogues. A counterexample may accomplish something intellectually significant without furnishing a final answer. It reveals what an adequate theory must explain. An apparently modest imagined case can thereby open an entire field of research."
    ]
  ],
  [
    "Moral imagination: the trolley problem",
    [
      "A different kind of thought experiment emerges when philosophers examine the relationship between moral principles and particular judgments. Philippa Foot's 1967 discussion of abortion and double effect and Judith Jarvis Thomson's later trolley discussions provide influential examples. Thomson's 1985 article, \"The Trolley Problem,\" examines why apparently similar rescue situations may invite different moral responses.",
      "In a familiar version, a runaway trolley threatens five people. A bystander can divert it onto a route where one person will be killed instead. Another imagined rescue involves saving five people by using a person as the instrument of their rescue. Although the immediate numerical outcome is the same, many readers find the second intervention morally more troubling than the first.",
      "The contrast is puzzling if we begin with the view that the number of people saved completely determines what we ought to do. If both actions save five at the cost of one, why should their moral status differ? The cases make visible a question that cannot be answered merely by counting lives.",
      "One possible explanation concerns the distinction between harm as a means and harm as a side effect. Imagine two rescue plans that save the same people while producing the same foreseeable harm. In the first plan, the rescue mechanism does not work by causing that harm, although the harm accompanies the rescue. In the second, the harmful event produces an intermediate condition necessary for the rescue. The harm has an instrumental causal role in the second plan. This difference is important to some moral theories, although it does not by itself establish which action is permissible.",
      "The doctrine of double effect is sometimes invoked to explain contrasts of this sort. Its familiar formulations distinguish intended harm from foreseen harm that is not intended as an end or a means. They also involve further conditions, including considerations of proportionality and the moral character of the action. Foreseeing a harmful event does not automatically mean intending it; nor does describing an event as a side effect establish that causing it is permissible.",
      "Other philosophical explanations emphasize rights or the limits of what may be done to an individual for the benefit of others. A consequentialist may argue that morally relevant consequences include more than the immediate number of lives lost. We should not infer from a difference in judgments between two cases that every consequentialist theory has been refuted. What comes under direct pressure is a principle treating the immediate numerical outcome alone as decisive, assuming the contrasting judgments are justified.",
      "Thomson's discussion of a looping track variant reveals why a second thought experiment may be as philosophically important as the first. In the variant, the person on the diverted route has a different causal role in the rescue. The question is whether a judgment that diversion is permissible survives this change. If it does, an explanation relying entirely on the distinction between instrumental harm and incidental harm may require revision. Rights, intentions and other features could still be relevant.",
      "This is characteristic of moral philosophy at its most interesting. The cases are not simply puzzles with surprising answers. They provide opportunities to discover which features of a situation matter to the reasons we give. A moral theory should help us understand those features rather than merely reproduce our first impressions. The trolley discussions therefore lead naturally to questions about moral judgment itself: when should we trust our responses to imagined circumstances?"
    ]
  ],
  [
    "Can imagination give us knowledge?",
    [
      "When a thought experiment suddenly makes a philosophical difficulty clear, the experience can be striking. We may feel that we have learned something without discovering a new fact about the actual world. How should we understand that achievement?",
      "One influential answer is that thought experiments work through arguments. The philosopher of science John Norton defends an account according to which the evidential contribution of a scientific thought experiment can be reconstructed in terms of premises and inferences grounded in prior knowledge. An imagined narrative can help us grasp relationships that would be less apparent in a dry statement of the argument. Its imaginative form need not supply a separate source of evidence.",
      "On this view, we might understand a thought experiment by asking what we already have reason to believe and what follows when those beliefs are applied to the imagined circumstances. The story helps us recognize a consequence, but the reliability of that consequence remains answerable to the quality of the premises and reasoning.",
      "Other philosophers assign a more distinctive role to thought experimentation. James Robert Brown, for example, has defended a rationalist interpretation of certain scientific thought experiments in which the intellectual insight is not exhausted by an ordinary empiricist reconstruction. The dispute concerns the source of the knowledge we seem to acquire, rather than whether imagined cases can be intellectually useful. It remains an open question whether an account developed for scientific or mathematical cases extends straightforwardly to ethical thought experiments.",
      "The word intuition is often used for the judgments that occur to us when considering imagined cases. Yet such judgments need not all arise in the same way. We may notice an inconsistency, recognize the implication of an accepted principle, or find ourselves immediately inclined to regard an action as wrong. A mathematical contradiction and a spontaneous moral response do not obviously possess the same epistemic status.",
      "One difficulty with relying on immediate judgments is their susceptibility to the way cases are presented. Suppose different groups encounter logically equivalent cases in different orders and reach different moral conclusions. The order of presentation may have influenced their responses, even though it seems irrelevant to the underlying moral question. This would give us reason to investigate whether the cases were understood equivalently and whether the judgments are reliable evidence of what is right.",
      "Such findings do not establish that every philosophical intuition is mistaken. People may disagree because they interpret a description differently, bring different background beliefs to it or genuinely differ about the relevant concept. Agreement is not itself proof of truth, and disagreement is not itself proof of error. The question is whether the judgments have grounds that withstand further scrutiny.",
      "The value of a thought experiment may therefore lie less in the immediacy of its verdict than in its capacity to make our reasons more explicit. We can examine why a judgment seems attractive, compare it with other commitments and ask whether it persists when irrelevant features of the presentation change. Imagination can invite understanding without being treated as an infallible guide."
    ]
  ],
  [
    "What imagined cases can and cannot settle",
    [
      "The methods of inquiry developed in the preceding chapters come together when we consider competing interpretations of a thought experiment. A case may be genuinely possible, its verdict may be plausible, and yet the explanation of that verdict may remain disputed.",
      "Suppose two imagined cases differ both in the intention of an agent and in whether another person consented to a proposed action. If readers judge the cases differently, it is difficult to know which feature accounts for the difference. Perhaps intention matters; perhaps consent does; perhaps their interaction matters. A more illuminating comparison would vary consent while preserving the agent's purpose, the foreseeable harm and the other relevant circumstances. Even then, the comparison works only if the descriptions are coherent and the features really can vary independently.",
      "This is particularly valuable when two theories agree about familiar cases but offer different explanations for the agreement. A case in which the theories predict different judgments may help us understand what is at stake in choosing between them. The discovery of such a case is often a more important contribution than the multiplication of examples about which everyone already agrees.",
      "There are at least three different ways in which an imagined case can be challenged. A coherence objection disputes whether the circumstances are genuinely possible. A verdict objection accepts the circumstances but rejects the judgment made about them. An explanatory objection accepts both the circumstances and the judgment but disputes the explanation of why the judgment is correct. The last kind of disagreement can be especially revealing. Two moral philosophers may agree that an action is wrong while disagreeing about whether the decisive consideration is intention, consent or something else.",
      "A further question concerns what happens when a plausible case judgment conflicts with a moral principle we have good reason to accept. As we saw in Chapter 3, reflective equilibrium allows both particular judgments and general principles to be reconsidered. We may retain a principle and reject an initial response after reflecting more carefully on its grounds. Or we may discover that a well-supported judgment reveals a weakness in the principle. The broader inquiry also considers competing theories and relevant background knowledge; mere consistency among our beliefs does not guarantee their truth.",
      "The thought experiment is therefore not a substitute for argument. Its contribution depends on the claim it targets, the coherence of the circumstances, the reasons for the verdict and the relationship between that verdict and the conclusion. These considerations explain why philosophers can spend years discussing a case that takes only a few sentences to describe.",
      "There is an intellectual pleasure in discovering that an unfamiliar imagined world illuminates a familiar feature of our own. Glaucon's ring raises questions about our motives for being just. Gettier's examples reveal the difference between having a fortunate belief and possessing knowledge. Thomson's cases expose the complexity of moral responsibility and the reasons that govern our treatment of others. None of these discoveries requires us to inhabit the imagined world; they require us to understand its relationship to the world in which we live.",
      "But there is an even more immediate source of philosophical puzzlement than imagination. The world disclosed in ordinary experience can itself be misleading. A straight object can appear bent, a distant object can appear small, and a dream can seem indistinguishable from waking life while we are dreaming it. In the next chapter, we will turn from imagined possibilities to the relationship between appearance and reality, asking what our experiences reveal about a world beyond them."
    ]
  ]
];
    chapter.readingAnalysis = "Thomson's The Trolley Problem (1985) develops comparisons among rescue cases and then examines variations that put proposed moral explanations under pressure. Gettier's 1963 Case II provides a compact example of a counterexample to sufficiency; the lecturer case here is an original explanatory reconstruction. In Republic II 359c–360d, Glaucon's ring presents a challenge to Socrates concerning justice and motivation. These readings illustrate different argumentative roles for imagined circumstances.";
    chapter.references = [...chapter.references, ['Next chapter: Appearance and Reality','https://noumena000.github.io/Philosophy-Mastery/#intro-07']];
  }

  // Textbook-first Chapter 7: preserve assessment objects and section routes.
  {
    const chapter = revisions['intro-07'];
    chapter.sections = [
  [
    "The world as it appears to us",
    [
      "Look out of a window at a tree. Its branches extend into the sky, its leaves move in the wind, and its colors change as the light passes through them. In ordinary experience, it is the tree itself that seems to be present to us. We do not ordinarily think that we are examining a private picture and trying to infer the existence of something outside our minds.",
      "Yet the apparent color of the tree changes as evening approaches, even if the leaves themselves have not changed. A round coin viewed from an angle presents an elliptical profile, although we may continue to see it as a round coin tilted away from us. A straight straw immersed in water may look bent. In each of these examples, there is a difference between the way something appears and the way it is, but there need not be a mistake in the observer's judgment. We can recognize the effects of perspective and lighting without supposing that the objects themselves have changed.",
      "In the preceding chapter, we considered how imagined circumstances can bring philosophical problems into view. Here the source of the problem is more immediate. The ordinary experience through which we become acquainted with the world can itself be misleading. How can perception disclose a reality independent of our minds if the way that reality appears depends partly on us and the conditions under which we encounter it?",
      "There are several questions concealed in this familiar puzzle. One concerns the character of experience: what is it like for the tree to appear green or for the coin to appear tilted? Philosophers call this a phenomenological question because it concerns how things are experienced. Another concerns the nature of the perceptual event itself. Does seeing a tree consist in a direct relationship with the tree, or does it consist in an internal state that represents the tree? This is a metaphysical question. A third concerns what our experience gives us reason to believe. When does seeing something justify a belief about it? This is an epistemological question.",
      "These questions are related, but answering one does not automatically settle the others. A reliable psychological mechanism might produce accurate beliefs without our yet understanding whether conscious experience is constituted by a relationship with external objects or by representational content. Equally, a theory explaining the character of visual experience may leave open the question of when it justifies a belief.",
      "The distinction between appearance and reality has a long history. Plato explores the relationship between changing sensible experience and more stable objects of understanding. Early modern philosophers investigate the relationship between the mind's ideas and material bodies. Contemporary philosophers continue to debate these matters, often questioning whether our contact with the world must begin with anything resembling an inner picture. The possibility of error gives rise to a philosophical problem, but it does not determine in advance how that problem must be solved."
    ]
  ],
  [
    "Descartes and the changing piece of wax",
    [
      "René Descartes begins his Meditations on First Philosophy with an ambitious project. He wishes to examine the foundations of his beliefs and discover whether anything can withstand the most radical doubt. Because the senses sometimes deceive us, he regards beliefs acquired through them as appropriate subjects of examination.",
      "The fact that a distant object occasionally looks different from what it is does not establish that every perception is equally doubtful. Descartes therefore introduces a more unsettling possibility. While dreaming, we may seem to be sitting by a fire, looking around a familiar room or engaging in conversation. The experience need not contain an obvious defect that alerts us to the fact that we are dreaming. The dream hypothesis extends the challenge from unusual circumstances of sensory error to circumstances that appear entirely ordinary.",
      "Descartes is pursuing a particularly demanding standard: certainty that excludes the grounds for doubt he has envisaged. It does not follow that someone who falls short of that standard has no reasonable grounds for believing anything about the world. The distinction between reasonable belief and certainty will become especially important in our later discussion of skepticism.",
      "In the Second Meditation, Descartes turns to a piece of wax. When freshly taken from the honeycomb, the wax has a particular scent, texture, shape and degree of hardness. As it approaches a fire, these characteristics alter. Its scent fades, its shape changes, and what was hard becomes soft. Yet we continue to regard it as the same piece of wax.",
      "What enables us to recognize it as the same thing? It cannot be simply the collection of sensible qualities we first encountered, since those qualities have changed. Nor can our understanding of the wax's capacity to undergo transformation consist in a finite collection of mental images. We can recognize that it is capable of more changes than we could individually imagine.",
      "Descartes argues that understanding the wax as an extended, flexible and changeable body requires the intellect. The judgment that the wax remains the same reaches beyond the particular qualities presently given to the senses. The example makes visible a contribution of thought to an experience that might initially seem to involve nothing more than seeing or touching an object.",
      "But notice the limits of the argument. Establishing that recognition involves intellectual judgment does not by itself establish that ordinary recognition could occur without sensory experience. An empiricist might argue that the concepts through which we understand the wax develop through perception, memory and experience. Descartes' example gives that philosopher something important to explain without automatically defeating the empiricist position.",
      "There is also a question here about the identity of things through change. What makes the heated wax numerically the same piece, rather than a different piece that happens to follow it? Continuity of matter, causal history and organization are possible considerations. Descartes is not attempting to settle every such question. His immediate concern is with what our understanding of a body involves.",
      "Nor has the wax discussion, at this point in the Meditations, established the existence of material objects beyond doubt. Descartes addresses that problem later. The philosophical interest of the wax lies in the distance between the qualities immediately presented in experience and our understanding of the thing that persists through their alteration."
    ]
  ],
  [
    "When the senses deceive us",
    [
      "The distinction between perception and reality becomes especially vivid when experience presents something inaccurately. Philosophers commonly distinguish accurate, or veridical, perception from illusion and hallucination.",
      "In a veridical perception, an actual object or situation is presented accurately in the relevant respect. In an illusion, an object is present but appears to possess a property or relation that it lacks. A white wall, for example, might look yellow under unusual illumination. In hallucination, a person has an experience as of an object or event without the corresponding perceptual relationship to that object or event.",
      "An illusion need not produce a false belief. Someone who understands the lighting conditions may recognize that the wall is white even while experiencing its yellowish appearance. Similarly, a hallucination need not involve unconsciousness or an inability to recognize that something unusual is happening. The distinctions concern the relationship between experience and its apparent object, not simply the correctness of whatever the person believes.",
      "One historically influential attempt to explain illusion begins with the thought that whenever something appears to have a sensible quality, we must be immediately aware of an item that actually possesses that quality. If the white wall appears yellow, and the wall itself is not yellow, perhaps something else of which we are immediately aware is yellow.",
      "The argument motivates a theory of sense-data. A sense-datum, on traditional versions of this theory, is an immediate object of awareness possessing the sensible qualities presented in experience. We may be aware of a yellow sense-datum even though the physical surface responsible for our experience is white. Sense-data are not merely the neural processes causally involved in perception. The theory introduces items of awareness that themselves possess the relevant qualities.",
      "There is something attractive about this approach. It seems to explain why yellow is present to consciousness even when the ordinary object is not yellow. But the argument depends on a substantive assumption: that experiencing something as yellow requires awareness of something that really is yellow. The existence of misleading experiences does not, by itself, establish that assumption. Perhaps experience can present an ordinary object inaccurately without introducing a second, private object.",
      "The sense-datum theory also raises an epistemological difficulty. If our immediate awareness is confined to sense-data, what justifies our belief in independently existing physical things? A defender of indirect realism might appeal to reliable causal connections or argue that physical objects provide the best explanation of our experiences. Such a theory can accept a mind-independent world while maintaining that we encounter it indirectly. It therefore need not entail idealism.",
      "Bertrand Russell's The Problems of Philosophy opens with a discussion of a table whose apparent color and shape vary with illumination and perspective. George Berkeley's Three Dialogues, written much earlier, questions the very idea of material substance conceived as independent of perception. Their approaches are historically and philosophically distinct. Recognizing the variability of appearance does not compel us to adopt Berkeley's idealism, Russell's account of sense-data or any other particular metaphysical theory.",
      "The decisive question is whether the distinction between appearance and reality requires an intermediary object of awareness. The answer depends on how we understand what an experience does when it presents the world to us."
    ]
  ],
  [
    "Do we perceive things or representations?",
    [
      "One way of understanding experience begins with its capacity to present the world as being a certain way. A visual experience may present a surface as yellow, just as a belief may represent the surface as yellow. If the surface is white, the experience can be inaccurate without there being a literally yellow private object.",
      "The directedness of a mental state toward an object, property or situation is called intentionality. In philosophy, this term does not necessarily refer to deliberate action or intention in the ordinary sense. An experience can be directed toward a tree without the perceiver having decided to experience it. Intentionalist theories understand perception in terms of its representational content: the way it presents the world as being.",
      "A comparison with language may help. A sentence describing a white surface as yellow need not contain an object that is literally yellow. The description misrepresents the surface. Likewise, an experience could misrepresent a color without requiring an intermediary object that possesses the apparent color. This is only an analogy; perceptual representation need not take the form of a sentence or require the use of linguistic concepts.",
      "Intentionalism is a family of philosophical positions rather than a single account of every aspect of consciousness. Some intentionalists maintain that the phenomenal character of experience, what it is like to undergo it, is determined by its representational content of an appropriate kind. Others allow that experience has features not exhausted by that content. Explaining how representation can be inaccurate is an important achievement, but it is not yet a complete account of why seeing yellow feels the way it does.",
      "An influential motivation for representational accounts is sometimes called the transparency of experience. When we turn our attention toward the character of our visual experience, what seems to occupy our attention is the color and shape of things in the scene. We do not ordinarily discover a private visual surface with properties of its own. This observation suggests that experience directs us outward toward apparent worldly features.",
      "Yet an intentionalist is not the only philosopher who can appreciate this observation. A relational direct realist, often called a naive realist in the technical philosophical literature, can argue that the ordinary objects we perceive are not merely what experiences represent. In successful perception, the objects and their properties partly constitute the experience itself.",
      "The distinction between causation and constitution is important. Everyone in this discussion can acknowledge that ordinary objects, light and neural activity play causal roles in perception. The relational realist makes a stronger claim: a genuine perceptual encounter with a particular tree is partly the event it is because that tree is present in the perceptual relationship. Its nature cannot be completely specified independently of the object.",
      "A representationalist may also accept that we are directly aware of worldly objects in the ordinary sense, rather than having to infer their existence from inner pictures. The disagreement is therefore not adequately captured by asking whether we see the external world directly. It concerns what fundamentally makes a successful perceptual experience the experience it is.",
      "Both approaches can accommodate the familiar outward-directed character of perception. Both must explain what happens when the object apparently presented to us is absent. Hallucination makes their disagreement especially difficult to resolve."
    ]
  ],
  [
    "Hallucination and the nature of conscious experience",
    [
      "Imagine seeing a red rose on a table. Now imagine a hallucination of a rose that the subject cannot distinguish from the genuine experience by introspection alone. The comparison raises a question about whether the nature of the two experiences must be the same.",
      "An influential argument from hallucination proceeds by adding an assumption to the imagined case. If the genuine perception and hallucination cannot be distinguished from the subject's perspective, perhaps they must share the same fundamental experiential nature. But the real rose cannot partly constitute the hallucinatory experience, since no corresponding rose is present in that case. If the two experiences share the same fundamental nature, the argument concludes, the real rose cannot be essential to the fundamental nature of the genuine perception either.",
      "The force of this argument depends on distinguishing two claims. The first is that the person cannot tell the experiences apart using the available introspective evidence. The second is that the experiences are fundamentally the same kind of event. The latter is not simply another way of expressing the former. We may be unable to distinguish two events even though their underlying natures differ. A defender of the argument must explain why introspective indistinguishability establishes sameness in the case of experience.",
      "Disjunctivism rejects the requirement that a successful perception and an indistinguishable hallucination must share the same fundamental experiential nature. In the successful case, a real object may partly constitute the perceptual episode. In the hallucinatory case, there is no corresponding relationship with that object. The theory does not require that a person can always determine which kind of experience they are undergoing.",
      "Some disjunctivists characterize hallucination partly through its being subjectively indistinguishable from a genuine perception. Other versions provide a more positive characterization of the deceptive episode. What these accounts share is the rejection of the assumption that an object-independent experiential kind must underlie every such pair.",
      "A critic may reasonably ask why the experiences seem alike if an actual object partly constitutes one but not the other. Explaining why a person cannot tell the difference may seem insufficient to explain the apparent positive character of hallucination. A disjunctivist might reply that the demand for a single common explanation already presupposes the disputed theory of experience, or acknowledge some shared features without accepting that the fundamental experiential kind must be shared.",
      "A related challenge arises from scientific knowledge of perception. Suppose two episodes have matching proximate neural causes. Would we not expect the same kind of experience to result? A relational theorist can acknowledge the similarity of internal causal processes while denying that these processes alone determine the identity of an event partly constituted by an external relationship. Matching internal causes need not establish identity of such a relational event. Whether experience is fundamentally individuated by internal factors is precisely part of the philosophical disagreement.",
      "The dispute illustrates the importance of distinguishing empirical discoveries from the metaphysical interpretations placed upon them. Scientific investigation can tell us a great deal about the mechanisms of vision and the conditions under which deceptive experiences arise. The competing theories differ in what they take those discoveries to reveal about the nature of experience itself.",
      "There is no need to decide the entire dispute in order to appreciate the problem. A theory of perception must do justice both to our apparent contact with an ordinary world and to the possibility that experience may present that world inaccurately or in its absence."
    ]
  ],
  [
    "What perception gives us reason to believe",
    [
Warning: truncated output (original token count: 75520)
Total output lines: 250

      "The philosophical questions we have examined so far have concerned principally the nature of experience. But our experiences are also among our most important reasons for believing things about the world. Seeing a tree outside the window ordinarily gives us reason to believe that a tree is there. What happens to that reason if we acknowledge the possibility of an indistinguishable hallucination?",
      "One approach to justification emphasizes the grounds available from the subject's perspective. If a genuine perception and a deceptive experience are indistinguishable to the person undergoing them, an internalist may hold that the two people have comparable subjective justification for their beliefs. The unfortunate person may nevertheless fail to know that a tree is present because no tree is there.",
      "An externalist approach may place greater emphasis on reliable belief formation or a suitable relationship between the believer and the object of belief. On such accounts, factors outside the subject's reflective awareness can matter to whether a belief possesses the relevant epistemic standing. These broad families of theories will receive fuller consideration when we examine the nature of knowledge.",
      "Epistemological disjunctivism emphasizes a further possibility. In a genuine perceptual encounter, we may possess a reason of a kind unavailable in the deceptive case. Seeing that a tree is present, in the factive sense of seeing that something is so, entails that the tree is present. Merely seeming to see a tree does not entail its existence. A factive ground is one whose obtaining entails the truth of the proposition in question.",
      "A critic may wonder how someone can rely upon such a ground without first establishing that they are in the genuine perceptual case. A defender might distinguish possessing a reason from possessing an independent proof that one has that reason. The issue concerns the epistemic significance of successful perception, rather than simply whether the external world exists. Epistemological disjunctivism should therefore not be identified without argument with the metaphysical version discussed in the previous section.",
      "In ordinary life, we frequently improve our perceptual judgments without settling any of these large questions. Consider again the straw that appears bent in water. We can remove it, observe its shape from different perspectives and measure it independently. We may also understand how refraction affects the path of light. Together, these considerations provide better grounds for believing that the straw is straight than the first appearance provided for believing that it was bent.",
      "Of course, these corrections themselves depend on further experience. They do not give us an absolutely independent standpoint outside all perception. A global skeptic who questions the reliability of every perceptual source at once may therefore remain dissatisfied. But the absence of a complete refutation of skepticism does not establish that the additional evidence contributes nothing to the particular judgment about the straw.",
      "Our knowledge of the world often develops through such comparisons. When two hypotheses explain one appearance, we may investigate which better accounts for a wider range of observations, fits independent knowledge or successfully predicts further experiences. This is the abductive reasoning introduced in Chapter 4. It offers grounds for preferring an explanation without making its truth deductively certain.",
      "The distinction between appearance and reality need not lead us to regard the familiar world as inaccessible. It can instead reveal how complex our acquaintance with that world is. We can experience a misleading appearance without forming a false belief. We can be unable to distinguish two experiences without thereby establishing that they share the same underlying nature. We can improve our grounds for a belief without attaining the absolute certainty Descartes sought.",
      "These distinctions prepare us for one of the most memorable images in the history of philosophy. In Plato's Allegory of the Cave, a group of prisoners takes shadows for reality because their circumstances have never allowed them to encounter anything else. The next chapter asks what it would mean to emerge from such a condition, and why the movement from appearance toward understanding is, for Plato, inseparable from education and the question of how we ought to live."
    ]
  ]
];
    chapter.readingAnalysis = "Descartes' First Meditation examines the grounds for doubt, including the possibility of dreaming; the wax discussion in the Second Meditation (AT VII 30–32) examines the contribution of intellectual judgment to understanding a changing body. Russell's opening chapter and Berkeley's Three Dialogues provide contrasting historical approaches to perceptual qualities. The contemporary discussion distinguishes the argument from illusion from the argument from hallucination, and distinguishes both from questions about perceptual justification.";
    chapter.references = [...chapter.references, ['Next chapter: Plato’s Allegory of the Cave','https://noumena000.github.io/Philosophy-Mastery/#intro-08']];
  }

  // Textbook-first Chapter 8: continuous reading of the Republic; stable assessment objects and routes.
  {
    const chapter = revisions['intro-08'];
    chapter.sections = [
  [
    "Why Plato tells the story of a cave",
    [
      "Imagine spending your entire life in an underground chamber, unable to turn your head. A fire burns somewhere behind you. Between the fire and your back, people carry objects that cast shadows onto the wall in front of you. The shadows are the most familiar things in your world. You have learned their names, noticed their regularities and perhaps become remarkably good at predicting which will appear next. You have never had an opportunity to discover what produces them.",
      "This is the situation Socrates asks Glaucon to imagine at the beginning of Book VII of Plato's Republic. The story is extraordinary, but the question it raises is unsettlingly familiar. How would we know if our understanding of the world were confined by circumstances of which we were unaware?",
      "The Allegory of the Cave is often read as a general invitation to question appearances. In the Republic, however, it belongs to a much larger investigation. Socrates and his companions want to understand justice, both in the individual and in the city, and to discover why a just life is worth living. In the earlier books, they develop an analogy between the organization of a city and the organization of a person's soul. A well-ordered soul, on their account, is one in which reason, spirit and appetite stand in an appropriate relationship to one another.",
      "The conversation eventually turns toward an extraordinary political proposal: that philosophers should rule. But what would philosophers have to understand in order to exercise political authority well? And how could such understanding be acquired? These questions provide the immediate setting of the Cave, which Socrates introduces as an image of education and its absence (514a).",
      "An earlier analogy helps explain why this matters. In Book VI, Socrates describes a ship whose sailors compete for control without possessing the knowledge needed to navigate it. The person who actually understands navigation may appear useless to those occupied with winning influence. The analogy draws a distinction between obtaining authority and possessing the competence necessary to exercise it. A person can become powerful without understanding what power ought to accomplish.",
      "The Cave develops the problem by considering what it takes to acquire a different kind of understanding. Its prisoner will undergo a painful transformation, discover a world beyond the familiar shadows, and eventually face the question of whether to return to the people left behind. The story is therefore not simply about escaping ignorance. It concerns the relationship between understanding, education and the responsibilities of a person who has come to see things differently.",
      "We should remember that the Republic presents these ideas through a dialogue. Plato's Socrates advances a particular account of philosophical and political life, and the relationship between that account and Plato's own commitments remains a matter of interpretation. We can appreciate the philosophical power of the allegory without accepting every feature of the ideal city in which it appears."
    ]
  ],
  [
    "The sun and the question of what makes things intelligible",
    [
      "Before telling the story of the Cave, Socrates introduces an image that helps explain its destination. Glaucon and Adeimantus have pressed him to explain the Good, which he treats as central to the knowledge required of philosophers. Instead of offering a complete definition, Socrates proposes an analogy with the visible sun (506d–509c).",
      "Consider what is involved in seeing an object. Possessing eyes and standing near a visible thing are not, by themselves, sufficient for ordinary vision. Light is also required. The sun provides illumination, making visible objects available to our sight, and it also sustains the growth of living things. Socrates suggests that the Good occupies a corresponding position in the intelligible domain, the domain of things understood rather than merely seen.",
      "The analogy does not identify goodness with a physical body in the sky. Its point is a relationship: as light makes vision possible, the Good is presented as making knowledge and intelligibility possible. Socrates also assigns it a more fundamental explanatory role, connecting it to the being or essence of the things known. At 509b, he describes the Good as exceeding being in dignity and power. What exactly this difficult expression means has been debated by interpreters of Plato; it should not be reduced to the claim that the Good simply does not exist.",
      "We can approach one aspect of the question by recalling the distinction between means and ends developed in Chapter 2. A person may know how to achieve a great variety of objectives without understanding why any of those objectives deserves to be pursued. A skilled navigator knows how to reach a destination, but navigation alone does not determine where a ship ought to go. Similarly, knowing how to organize a society efficiently does not settle what the society ought to value.",
      "The Form of the Good, on an influential interpretation of Plato, is the ultimate principle through which things become intelligible and their value can be understood. This brings together metaphysical and ethical concerns. Philosophical understanding is not merely the possession of numerous correct propositions. It involves grasping the deeper principles by reference to which other things can be understood.",
      "There are reasons to question whether such a unified principle is necessary. A pluralist might maintain that different kinds of things possess different standards of explanation and value. The understanding required to establish a mathematical theorem need not be identical with the understanding required to decide what constitutes a good friendship. Even if there were a single principle of intelligibility, further argument would be needed to connect it with particular moral and political obligations.",
      "The Sun analogy expresses the ambition of Plato's account rather than independently proving every claim that account requires. Nevertheless, it changes how we should understand the Cave. When the freed prisoner finally encounters the sun, the discovery represents something more than learning another fact. It symbolizes an understanding of what makes other things intelligible, and, within the Republic, an understanding directed toward the Good."
    ]
  ],
  [
    "The Divided Line: from images to understanding",
    [
      "A second image, introduced near the end of Book VI, develops the distinctions between different kinds of cognition. Socrates asks Glaucon to imagine a line divided into two unequal sections, each of which is then subdivided in the original proportion (509d–511e). The resulting four segments correspond to four cognitive conditions.",
      "The first two concern the visible world. At the lowest level are images: shadows, reflections and similar appearances. The corresponding mode of cognition is called eikasia, commonly translated as imagination or image-thinking. The next level concerns the ordinary visible objects of which those appearances are images. Its corresponding mode is pistis, usually rendered as belief.",
      "A person who sees a reflection of a tree need not be mistaken about everything they see. The reflection may accurately convey some features of the tree. Nevertheless, it depends upon the tree and upon the circumstances that produce the reflection. The distinction between an image and what it represents allows us to appreciate the kind of dependence that will become important in the Cave.",
      "The higher half of the Line concerns intelligible things. Its first subdivision corresponds to dianoia, often translated as discursive thought or understanding. Mathematical reasoning is Socrates' principal example. A geometer might draw a triangle whose lines are slightly irregular, but the argument concerns the geometrical triangle rather than the particular marks on the page. The visible figure assists thought without being the ultimate object of inquiry.",
      "Mathematical reasoning, however, typically proceeds from assumptions that are taken for granted within a particular investigation. Given certain axioms, we can demonstrate theorems. A different question concerns the justification and nature of those starting points. Why should the axioms be accepted? What kinds of things are mathematical objects? The answers are not supplied simply by deriving additional theorems from the axioms.",
      "The highest cognitive condition, noesis or intellection, corresponds to dialectical inquiry. Socrates describes this inquiry as treating hypotheses not as final starting points but as steps toward a nonhypothetical principle. Its ambition is to understand why the starting points have the authority they possess. The comparison with modern axiomatic reasoning is useful, although Plato's dialectic should not be identified with any particular modern mathematical practice.",
      "The geometry of the Line presents an intriguing interpretive problem. If the original segments have lengths proportional to a and b, and both are subdivided in that same ratio, the four lengths are proportional to a², ab, ab and b². The two middle subdivisions are consequently equal in length. Does Plato intend that equality to express something about the relationship between belief and mathematical thought? Or is it simply a mathematical consequence of the construction? The text does not settle the issue unambiguously, and the geometry alone cannot establish that the two cognitive conditions are philosophically identical.",
      "This detail reminds us that images in philosophical texts require interpretation. The four levels of the Line have clear thematic connections with the story of the Cave, but the text does not explicitly assign each moment of the prisoner's ascent to exactly one segment. The shadows, the objects producing them, the reflections outside the cave and the eventual encounter with the sun invite comparison with the Line. A precise one-to-one mapping, however, requires additional argument.",
      "What matters most at this stage is the progression from familiarity with appearances toward an understanding of the objects, principles and explanatory relationships upon which our judgments depend."
    ]
  ],
  [
    "The difficult journey toward daylight",
    [
      "We can now return to the prisoners with a fuller understanding of the story. Their world is not devoid of order. They may notice that one shadow regularly follows another. They may honor those who remember the greatest number of sequences or make the most successful predictions. Their knowledge of the visible patterns may be quite impressive within the limits of their circumstances.",
      "Yet they misunderstand the nature of the things they observe. The shadows depend upon objects, a fire and the arrangement of the chamber. The prisoners have no understanding of these relationships. Their capacity to predict appearances does not guarantee that they know what those appearances are or why they occur.",
      "When one prisoner is released and compelled to turn around, the experience is initially painful. The light hurts his eyes, and the unfamiliar objects do not immediately seem more real than the shadows he has spent his life observing. What he previously understood may seem clearer and more trustworthy than what he is now being shown.",
      "As he ascends into daylight, his adjustment is gradual. He first becomes able to discern shadows and reflections, then objects themselves, then the heavens at night, and finally the sun. Eventually he comes to understand the sun's relationship to the visible world. The movement is not merely from fewer observations to more observations. It involves an increasingly adequate understanding of the conditions that make those observations possible.",
      "The narrative captures a difficulty that is familiar in philosophical study. Discovering that a previously secure belief rests upon inadequate assumptions can make us feel less certain than we did before. A more sophisticated account may initially seem confusing precisely because it demands distinctions we have not yet learned to make. But discomfort is no guarantee that we are approaching truth. Confusion may accompany error just as readily as it accompanies learning.",
      "Consider someone who becomes very good at predicting the movement of a clock's hands without knowing anything about the mechanism producing that movement. Their predictive ability is a genuine achievement. Another person, however, understands how the mechanism generates the motion and can explain why the hands would behave differently if parts of it were altered. The second person's understanding goes beyond the first person's success at recognizing patterns. This modern comparison illustrates a distinction between prediction and explanation; it is not intended to identify the clock's mechanism with Plato's Good.",
      "The Cave admits several related interpretations. An epistemological reading emphasizes the improvement in the prisoner's grounds for belief. A metaphysical reading emphasizes the dependence of appearances upon more fundamental realities and principles. An educational reading emphasizes the transformation of the capacities through which the prisoner understands the world. The readings are complementary in important respects, but they are not interchangeable. Plato's metaphysical ambition exceeds a proposal to improve our predictions, and the narrative is more than an account of the acquisition of information.",
      "There is also a troubling aspect of the journey. The prisoner does not initially choose to turn toward the light. The text describes a process involving compulsion. Yet the understanding the prisoner ultimately acquires cannot be placed in his mind simply by forcing him to move. The image raises a question about the relationship between educational authority and intellectual freedom. Can a teacher require someone to undertake an activity that eventually makes independent understanding possible? At what point does such direction become a demand for conformity rather than an opportunity for inquiry?",
      "The allegory does not resolve every difficulty concerning education, but its account of the prisoner's resistance helps explain why education cannot be understood merely as exposing someone to a truth they have not previously encountered."
    ]
  ],
  [
    "Education as a turning of the soul",
    [
      "After describing the Cave, Socrates explicitly draws out its significance for education (518b–d). He rejects the picture of education as the insertion of a capacity for knowledge into a soul that entirely lacks it. The prisoner already possessed the ability to see. What changed was the direction in which that ability was exercised.",
      "Socrates compares intellectual formation with turning the eye toward the light. The eye cannot be turned in the required way without reorienting the body as a whole; similarly, the capacity for understanding must be redirected together with the soul. Education concerns the orientation of a person, not merely the accumulation of propositions.",
      "There is a distinction between being able to repeat an argument and understanding why its conclusion follows. Someone who has memorized a geometrical demonstration may reproduce every step without appreciating the assumptions on which it depends. A second person may struggle to remember the exact wording while possessing a much deeper understanding of the reasoning. The difference is not adequately captured by counting how many sentences each person can recall.",
      "Plato's educational ideal involves something more than intellectual competence, however. In the discussion following the Cave, Socrates notes that people with considerable intellectual acuity may direct their abilities toward harmful ends. A person may reason skillfully while using those skills to deceive others. Intelligence does not by itself determine the purposes for which it will be exercised.",
      "This brings us back to the examined life. An education that develops the capacity to reason without encouraging reflection upon what is worth pursuing might produce highly effective individuals who have never considered the value of their objectives. For Plato, the direction of intellectual activity matters as much as its power.",
      "Modern educational theories sometimes emphasize active understanding rather than the transmission of information. Such approaches may share an important insight with the Cave, but we should not simply identify Plato with a contemporary theory of education. His account is connected to the metaphysics of the Forms, the Good and a particular political organization. A contemporary philosopher might accept the idea that education transforms understanding while rejecting much of the surrounding Platonic system.",
      "The educational program developed in Book VII includes arithmetic, geometry, astronomy, harmonics and eventually dialectic, together with practical responsibilities. The purpose of these studies is not merely to cultivate technical expertise. They are intended to direct the mind toward the intelligible structures of things.",
      "Socrates nevertheless warns against introducing dialectic too early (537e–539d). A young person who becomes adept at refuting beliefs may lose confidence in previously accepted commitments without acquiring better ones. This concern recalls the discussion of the Socratic elenchus in Chapter 5. Identifying a contradiction is a philosophical achievement, but it does not necessarily furnish a defensible replacement for the beliefs called into question.",
      "The ideal of education presented in the Cave is therefore demanding. It seeks a person capable not only of examining reasons, but of understanding what makes those reasons valuable and directing intellectual ability toward appropriate ends. The deeper question is whether such an orientation can be cultivated without imposing the very conclusions that philosophical understanding should allow a person to examine."
    ]
  ],
  [
    "The return to the cave: knowledge and responsibility",
    [
      "The story would be considerably simpler if it ended with the prisoner standing in the sunlight. Instead, Plato asks us to consider what would happen if he descended into the cave again.",
      "A person accustomed to bright light initially has difficulty seeing in darkness. The other prisoners, still proficient at identifying the shadows, may regard his poor performance as evidence that the ascent has damaged his capacities. They may even become hostile toward anyone who attempts to release them. The story recalls the fate of Socrates, whose attempt to examine the convictions of his fellow Athenians did not make him universally welcome.",
      "Socrates observes that confusion can arise from two opposite movements: from darkness into light and from light into darkness (518a–b). A person's difficulty adapting to a particular environment does not necessarily reveal whether their understanding is inferior or superior to that of others. Local competence and wider understanding may come apart.",
      "The question of return has a specifically political significance in the Republic. Socrates argues that those who acquire philosophical understanding should not be allowed to spend their entire lives in contemplation. They must return to the city and undertake the responsibilities of government. Glaucon objects that this seems unjust: why should they be required to live less happily when a better life is available to them?",
      "Socrates' reply appeals to the good of the city as a whole (519c–520e). In the proposed city, the philosophers have received an education made possible by the political arrangements from which they benefit. They are therefore expected to contribute to the conditions that made their formation possible. Political service is presented as a responsibility rather than a prize for those who desire power.",
      "The argument requires more than the claim that philosophers possess superior knowledge. It also requires a normative principle connecting the benefits of a just educational system with an obligation to contribute to the common good. And it requires a further judgment that compulsory political service is an appropriate way of fulfilling that obligation. Someone could agree with the first principle while disagreeing with the second.",
      "A liberal critic, for example, might acknowledge a person's duty to contribute to society but object that the city should not compel a particular occupation. An egalitarian critic might question whether superior philosophical knowledge justifies political authority without democratic accountability. A pluralist might doubt whether the nature of the good is sufficiently unified for any group of people to possess the kind of knowledge Plato assigns to philosopher-rulers.",
      "A defender of Plato could reply that government requires more than the ability to obtain popular support, and that people trained to understand the common good rather than pursue private advantage might be particularly well suited to public responsibility. But this reply would need an account of how such understanding is recognized, how errors are corrected and what limits should constrain the exercise of power.",
      "These are not questions we can answer merely by identifying with the liberated prisoner. Epistemic authority, the authority of someone who has knowledge, is not automatically equivalent to legitimate political authority. Even genuine knowledge needs a further moral and political justification before it confers a right to govern others. And a person's declaration that they have escaped ignorance is not evidence enough that they have done so.",
      "The return to the cave gives the story its enduring ethical significance. It asks not only what understanding is worth to the individual who acquires it, but what responsibilities that individual may have toward other people. The relationship between knowledge and justice remains a philosophical problem even if we reject Plato's proposed political institutions."
    ]
  ],
  [
    "What it means to emerge from the cave",
    [
      "The enduring appeal of the Allegory of the Cave lies partly in its ability to illuminate different dimensions of philosophical life. We may recognize ourselves in the prisoners' familiarity with appearances, in the released prisoner's resistance to unfamiliar ideas or in the difficulty of returning to a world in which our former convictions remain widely accepted.",
      "Yet the ease with which the allegory can be applied to contemporary life creates a danger. Imagine someone who abandons a familiar source of information and discovers another that offers a strikingly different account of events. The experience may resemble the prisoner's reorientation. But it does not follow that the new account is more reliable. A person can move from one restricted information environment into another. Novelty, confidence and a sense of liberation do not establish truth.",
      "A credible claim to superior understanding requires reasons that can be examined: evidence, explanatory power, attention to alternatives and a willingness to reconsider mistaken judgments. The allegory is most useful when it encourages such scrutiny, including scrutiny of our own claims to have escaped ignorance.",
      "It is illuminating to compare Plato's image with Descartes' changing wax, which we encountered in Chapter 7. Both direct attention beyond the immediately presented qualities of experience toward what understanding contributes. But they belong to different philosophical projects. Descartes investigates the foundations of certainty and the mind's contribution to understanding a body. Plato connects intellectual understanding with the Good, education and the ordering of the individual and the city. Their shared concern with appearances does not make their metaphysical systems identical.",
      "We may accept important aspects of Plato's educational vision without accepting his entire account of reality. We may believe that understanding requires more than memorizing facts while rejecting a hierarchy of Forms. We may regard philosophy as a transformation of intellectual life while objecting to the political compulsion of philosopher-rulers. Such possibilities illustrate the value of distinguishing the arguments contained within an influential philosophical image from the image's overall power.",
      "The Cave also returns us to a question that has accompanied the book from its opening pages. What makes understanding different from mere familiarity? The prisoners know how to find their way within the patterns of their experience, yet their beliefs about the nature and sources of those patterns are deeply mistaken. To move beyond the shadows is not simply to accumulate additional beliefs, but to acquire better grounds for believing and a more adequate understanding of what those beliefs concern.",
      "That distinction leads us directly into epistemology. In the next chapter, we will ask what it means to know something rather than merely believe it correctly. The contrast between opinion and knowledge, which occupies such an important place in the Republic, will become the subject of a more sustained philosophical investigation in its own right."
    ]
  ]
];
    chapter.readingAnalysis = "The Sun, Divided Line and Cave form a connected sequence in Republic VI–VII. The Sun (506d–509c) introduces the explanatory role of the Good; the Line (509d–511e) distinguishes modes of cognition and their use of hypotheses; the Cave (514a–518d) depicts the gradual transformation of understanding. Glaucon's objection to the required return (519c–520e) reveals the normative commitments of the political argument. The later warning about dialectic (537e–539d) illuminates the educational ideal. The clock comparison and reconstruction of civic obligations are contemporary explanatory examples, not quotations from Plato.";
    chapter.references = [...chapter.references, ['Next chapter: Knowledge and Justification','https://noumena000.github.io/Philosophy-Mastery/#intro-09']];
  }

  // Textbook-first Chapter 9: continuous epistemological exposition; stable questions and routes.
  {
    const chapter = revisions['intro-09'];
    chapter.sections = [
  [
    "What distinguishes knowing from being right?",
    [
      "Imagine two people waiting for the result of a scientific experiment. One predicts the outcome because it appeared in a dream. The other arrives at the same prediction after studying the evidence and examining the competing explanations. When the result is announced, both turn out to have been right. Yet there is something rather different about their relationship to the truth. The first seems fortunate; the second seems to have understood something about the world.",
      "In Plato's Allegory of the Cave, we encountered a related distinction. The prisoners could become proficient at predicting shadows without understanding the objects that produced them. Their success was not entirely worthless, but it fell short of the understanding that Socrates regarded as the aim of philosophical education. In this chapter, we consider the distinction between knowledge and correct belief more directly.",
      "Epistemology is the branch of philosophy concerned with knowledge, justification and related intellectual achievements. Its questions arise whenever we wonder not merely whether a belief is true, but whether someone has good grounds for holding it. We may ask how perception gives us knowledge of the external world, why testimony from another person deserves our trust, or what warrants our expectations about events that have yet to occur.",
      "Even the word knowledge admits several uses. To know that Paris is the capital of France is to possess propositional knowledge: knowledge that something is the case. Knowing how to ride a bicycle or construct a proof involves a competence, often called knowledge-how. Knowing a person or being familiar with a place involves another sort of acquaintance. These distinctions are useful, although philosophers disagree about whether the different kinds of knowledge are fundamentally independent.",
      "Gilbert Ryle's discussion of knowing how and knowing that challenges the idea that intelligent performance always requires the prior contemplation of a proposition. A person may construct a proof competently without being able to state a general procedure for doing so. Other philosophers argue that knowledge-how nevertheless involves a kind of propositional knowledge. The familiar difference between being able to do something and being able to explain how one does it becomes, in this way, a substantive philosophical question.",
      "Our primary concern here is propositional knowledge. Philosophers sometimes write K(S,p) for the claim that a subject S knows a proposition p. The notation emphasizes a simple point: knowledge involves a person standing in a particular relation to what is known. Two people may accept precisely the same proposition while only one of them knows it.",
      "On the standard conception, knowledge is factive: if someone knows that something is the case, then it is the case. We may sincerely say that we knew something and subsequently discover that we were mistaken, but in the strict philosophical sense we then need to withdraw the original attribution of knowledge. Factivity does not imply infallibility. A scientist may know a true result through a method that occasionally produces errors. What matters for factivity is the truth of this particular known proposition, not the impossibility of every future mistake.",
      "What else does knowledge require? Philosophers have offered many answers. Some try to explain it through simpler conditions, while others doubt that knowledge can be reduced in this way. The history of the debate begins with a remarkably familiar contrast between knowing the way and happening to give someone the right directions."
    ]
  ],
  [
    "Plato and the traditional account of knowledge",
    [
      "Near the end of Plato's Meno, Socrates discusses the difference between knowledge and true opinion. Imagine someone directing travelers along the road to Larissa. A person who has never been there but possesses a correct opinion about the route may guide the travelers just as successfully as someone who knows the way. Why, then, should knowledge be more valuable than true opinion?",
      "Socrates suggests that true opinions are unstable unless secured by an account of their reason or cause (Meno 97a–98a). The image suggests that knowledge involves something more than the accidental possession of a correct answer. The precise role of this account in Plato's wider philosophy is disputed. In the Theaetetus, the discussion of true judgment accompanied by an account ends without an agreed definition. Neither dialogue should simply be identified with the modern theory we are about to consider.",
      "According to the familiar justified-true-belief account, a person knows a proposition if and only if three conditions are met: the proposition is true, the person believes it, and the person is justified in believing it. Each condition appears to serve a purpose. Truth excludes error. Belief excludes merely having information available without accepting it. Justification excludes such cases as arriving at the correct answer through a lucky guess.",
      "The expression if and only if matters. As we learned in Chapter 3, a proposed analysis can make claims about both necessity and sufficiency. The traditional account claims that each of its three conditions is necessary for knowledge and that the three together are sufficient. An instance of knowledge without one condition would challenge its necessity. An instance satisfying all three conditions without knowledge would challenge their joint sufficiency. The difference will be central to the debate.",
      "The belief requirement is less straightforward than it first appears. Imagine a nervous examinee who says they have forgotten a fact but nevertheless answers correctly through retained learning. Does the person really lack belief, or merely confidence in their belief? A lack of confidence need not imply that someone does not accept a proposition at all. The example invites a more careful understanding of belief rather than immediately defeating the condition.",
      "Justification also admits an important distinction. Suppose an astronomer possesses excellent observational evidence that a star has a companion. Yet the astronomer accepts the conclusion solely because a horoscope predicted it. The evidence makes the proposition reasonable to believe, but it is not what actually grounds this person's belief. Philosophers call the first kind of standing propositional justification and the appropriate grounding of an actual belief doxastic justification. The distinction separates having good reasons available from believing something for those reasons.",
      "Our justification may also change when new information becomes available. Evidence against the truth of a belief is called a rebutting defeater. An undercutting defeater instead gives us reason to distrust the connection between our evidence and the conclusion. Learning that a thermometer was incorrectly calibrated may undermine our grounds for accepting its reading even if the displayed number happens to be correct. Truth and justification can therefore come apart even when the belief was originally quite reasonable.",
      "The traditional account is attractive because it connects knowledge to truth without treating truth alone as sufficient. Yet a small philosophical paper published in 1963 revealed a difficulty that the addition of justification had not removed."
    ]
  ],
  [
    "Gettier and the accident of arriving at the truth",
    [
      "Edmund Gettier's article, Is Justified True Belief Knowledge?, occupies …55520 tokens truncated…d.\n\nThis distinction also blocks a misleading inference from how a belief was acquired to what warrants it now. A person may learn from a teacher that the sum of two even integers is even. They may later understand the proof, and eventually keep the proposition without remembering where it came from. The teacher's reliability, the proof's validity and the later memory are different possible sources of epistemic support. The fact that a belief was acquired through experience doesn't show that its only possible justification is empirical.\n\nSo it is best to approach the rationalist and empiricist traditions through particular arguments, not labels. Rationalist arguments often stress necessity, universal principles, or what the intellect adds beyond what the senses present. Empiricist arguments often challenge the claim that thought alone can establish the existence or properties of things independently of experience. The important task is to work out what each argument establishes, and what view of reason or experience it assumes."],["A priori justification and the independence of warrant","A proposition is knowable a priori if there is a suitable epistemic route to knowing it that doesn't depend on substantive experiential evidence for its truth. This doesn't mean that no experience is needed to acquire the concepts, develop reasoning skills, attend to the proposition or follow a proof. Someone raised without any instruction might never think of a geometrical theorem. That fact about development fits with the theorem being justifiable by reasoning rather than measurement.\n\nA posteriori justification depends on experience as evidence for the proposition. Consider the claim that a particular garden has more than twenty trees. Understanding the words isn't enough to settle whether it is true. We need counting, testimony or some other empirical investigation. Deriving the conclusion deductively from a premise that has empirical warrant doesn't turn the whole justification into an a priori one. A valid inference can carry empirical support along with it.\n\nA worked comparison makes the difference clear. Let n and m be any even integers. By the definition of evenness, there are integers a and b such that n = 2a and m = 2b. Then n + m = 2(a + b). Since a + b is an integer, the sum is even. This proof makes no empirical assumption about how particular physical objects behave. Now suppose a botanist reports that two groups of trees each contain an even number of trees. She concludes that their disjoint union contains an even number. A disjoint union is the two groups put together when no tree belongs to both. The mathematical relation can be justified without observation. But the claim about this particular union also depends on the empirical premises, and on the groups really having no trees in common. The same proof can play a part in both kinds of justification without erasing the difference between them.\n\nTestimony adds a further complication. A student who trusts a competent mathematician's word may have grounds for believing the theorem without having its proof. Whether the theorem can be known a priori is a separate question from whether the student's actual testimonial warrant is a priori. Some accounts treat the student's reliance on the speaker's reliability as empirical. Others hold that testimony can pass on a priori warrant in the right circumstances. The issue is disputed. Any classification should say whether it concerns the proposition, the speaker's grounds or the recipient's epistemic route.\n\nA priori justification shouldn't be identified with absolute certainty. A person can misapply a rule or overlook a counterexample while reasoning without empirical premises. Philosophers disagree about whether particular kinds of a priori warrant can be defeated, and about what counts as an empirical defeater. We shouldn't settle these disputes in advance by defining apriority as infallibility. Likewise, an empirically justified belief can be very strongly warranted. The distinction is about the source and structure of warrant, not just about how strong it feels."],["Descartes and the contribution of intellect","Descartes' Meditations show the rationalist ambition to establish basic truths through intellectual examination. The first two Meditations move from doubts about sensory experience to the recognition that the thinker exists while thinking. This achievement doesn't rest on measuring a bodily object. Its distinctive epistemic structure lies in recognizing what is presupposed even in the attempt to doubt. Later Meditations develop further arguments about God, material things and the reliability of clear and distinct perception. Whether they succeed is a matter of philosophical dispute. It doesn't follow just from classifying Descartes as a rationalist.\n\nThe wax passage in Meditation II (AT VII 30–32) is a particularly instructive argument. When wax is heated, its color, odor, texture and shape can change, while the meditator still judges that it is the same piece of wax. So its identity isn't used up by the first collection of sensible qualities. Nor does imagining a series of particular shapes give a complete representation of all the changes the wax can go through. Descartes stresses the intellect's grasp of the wax as extended and capable of change.\n\nThe argument can be reconstructed in several distinct steps. First, the wax can survive changes in its currently sensible qualities. Second, understanding the wax as a changeable body involves grasping possibilities that reach beyond the particular appearances or images we have in mind right now. Third, this grasp requires a contribution from intellectual judgment. These steps put pressure on the thesis that understanding the wax is nothing more than undergoing its immediate sensory presentation.\n\nA stronger conclusion, though, needs additional premises. An empiricist can agree that perceptual experience isn't a passive list of sensible qualities. They can agree that recognizing objects involves generalization, memory and judgment. That agreement doesn't mean the relevant concepts, or the whole warrant for the judgment about the object, are independent of experience. The wax argument reveals the intellect's contribution to cognition. By itself, it doesn't establish every rationalist claim about where concepts come from or how far demonstrable truths reach.\n\nA different objection concerns how necessity relates to the world. Suppose reason shows that a certain geometrical consequence follows necessarily from certain premises. Does that show that physical space has exactly the structure those premises describe? The inference needs a bridge between the mathematical model and physical reality. Rationalism is philosophically ambitious when it claims that reason can discover truths about the basic structure of reality, and not only relations within formal systems. That ambition calls for a defense of why the intellectual principles in question apply."],["Locke, Leibniz and the question of innate ideas","Locke opens the Essay Concerning Human Understanding by opposing the doctrine of innate principles. In Book I, chapter ii, he argues against the claim that certain speculative principles are universally accepted and so must be innate. Children, and people who have never formulated the principles, don't show the assent that the proposed test predicts. Even if universal agreement were shown, it wouldn't by itself show an innate origin. Agreement might come from shared experience or shared intellectual capacities.\n\nLocke's positive account in Book II, chapter i separates sensation from reflection. Sensation supplies ideas linked to external sensible objects. Reflection supplies ideas linked to the mind's own operations, such as thinking and willing. This isn't a view on which all mental contents are copies of external stimuli that are present right now. Reflection is itself a source of ideas, and the mind can compare, combine and abstract from its materials. Book IV's discussions of knowledge also show that Locke gives intuition and demonstration an important role. His empiricism about the origin of ideas doesn't reject reasoning that goes beyond observation.\n\nLeibniz's New Essays on Human Understanding replies to Locke. Its Preface develops an analogy with veins in marble. The structure of the stone can make it likely to take a particular figure, even though work is needed to bring the figure out. On this dispositional account, innateness needn't mean explicitly stated propositions present at birth. It may mean structures or tendencies through which experience prompts us to recognize truths.\n\nThis distinction changes the force of Locke's objections. A lack of universal explicit assent is significant evidence against a doctrine that requires such assent. It isn't decisive against a doctrine of latent dispositions. The dispute then has to be about what kind of predisposition is innate, and whether it adds anything beyond a general capacity to acquire knowledge. Suppose every acquired belief were called innate just because the learner had the capacity to acquire it. Then the doctrine would become too weak to tell rival accounts apart. Leibniz's position is interesting because it gives the mind a more specific structure. It isn't just the bare possibility of learning.\n\nLeibniz also stresses the difference between experience of particular instances and knowledge of necessary truths. Seeing many cases where an arithmetic relation holds doesn't by itself show that it must hold universally. The rationalist challenge is to explain how experience of contingent facts could warrant recognizing necessity. An empiricist may reply that the ability to abstract, and to reason from definitions or rules, supplies the needed generality without innate substantive propositions. The resulting disagreement is about both the mental capacities behind reasoning and the nature of the justification those capacities provide.\n\nContemporary debates about innate cognitive structures are partly empirical, drawing on developmental and cognitive science. They are also partly philosophical, concerning how to interpret representation and knowledge. They shouldn't be treated as direct repeats of the seventeenth-century controversy. Still, the distinction between explicit beliefs, dispositions and general learning capacities remains essential."],["Hume: ideas, matters of fact and induction","Hume's Enquiry concerning Human Understanding sets out empiricist limits on thought and knowledge. Section II separates more vivid perceptions, called impressions, from less vivid ones, called ideas. It proposes that simple ideas come from matching impressions. This distinction is about the materials of thought. It doesn't claim that every complex idea must match an observed complex object. Imagination can combine materials in unfamiliar ways. Hume himself considers the unusual missing-shade-of-blue case. In it, a person who knows a series of shades might form an idea of an intermediate shade they have never experienced. The case is a useful reminder that Hume admits a possible exception. He doesn't simply ignore counterexamples.\n\nSection IV separates relations of ideas from matters of fact. Relations of ideas, such as those of arithmetic and geometry, can be established through thought without needing any particular objects to exist. Matters of fact concern how the world is. Their opposites can be conceived without contradiction. That a particular event will happen tomorrow isn't established by showing that its negation is logically inconsistent.\n\nHume's problem of induction asks how reasoning from observed cases to unobserved ones is justified. Suppose every observed sample of a particular metal has expanded when heated under specified conditions. We expect the next sample to behave the same way. A deductive argument would need premises that entail the predicted event. The past observations alone don't entail it. A logically consistent description can keep all the past observations and still make the next result different. One might add a general principle that the unobserved resembles the observed in relevant ways. But then we can ask what warrants that principle.\n\nWe can see the difficulty by looking at two proposed defenses. A demonstrative defense would try to show that departing from the established pattern is contradictory. But the negation of the prediction is conceivable. An experiential defense would point to induction's past success as evidence of its future success. This defense relies on the same kind of projection from past to future that it is meant to justify. The problem isn't that past success never happened. It is that the argument seems to assume the epistemic legitimacy of the very procedure in question.\n\nHume's Section V explains expectation through custom or habit. Repeated conjunctions lead the mind to expect one event when it meets another. This psychological account helps explain why inductive expectations arise even though no demonstrative inference establishes the next event. Whether it also gives a sufficient normative vindication of induction is a further question of interpretation and philosophy. We shouldn't portray Hume as telling ordinary people to stop forming expectations. He examines the limits of rational demonstration and the natural operations that sustain human life.\n\nLater responses include pragmatic defenses of inductive methods, probabilistic accounts, and theories that treat inductive warrant as basic or defeasible. A Bayesian can represent changes in rational confidence given evidence and a prior distribution. But that representation doesn't automatically settle why particular priors or likelihood models are appropriate. So putting prediction in mathematical notation doesn't dissolve the historical problem. We still need a theory of how evidence warrants expectations about unobserved cases."],["Kant's transformation of the dispute","Kant's Critique of Pure Reason proposes that experience needs contributions from both sensible receptivity and conceptual understanding. The question is no longer just whether knowledge starts in reason or in experience. Kant investigates the conditions under which an objectively ordered experience is possible. His critical philosophy separates what can be known under those conditions from speculative claims that go beyond where they can legitimately apply.\n\nTwo classifications are central. The a priori/a posteriori distinction is about the grounds of cognition. The analytic/synthetic distinction, in Kant's version for judgments of subject-predicate form, is about whether the predicate is contained in the subject concept or adds something to it. Analytic judgments spell out what is already contained in the concept. Synthetic judgments extend cognition. Kant's striking thesis is that synthetic a priori cognition is possible. He says that explaining how it is possible is a central task of metaphysics.\n\nIn the B Introduction, Kant treats arithmetic and the basic principles of natural science as examples that need such an explanation. The claim is not just that people happen to know these propositions before meeting particular facts. It is that cognition can add to what we know while having a kind of necessity and universality that repeated observation can't supply. Kant's account appeals to the forms of sensibility and the categories of the understanding. His transcendental arguments try to identify conditions that must hold for experience of objects to be possible.\n\nAn instructive example is causal order. Merely having a series of perceptions isn't yet experiencing an objective sequence of events. When we look at a house, we can inspect the roof before the door or the door before the roof. When we observe a change, however, we take the succession to belong to the event itself. We don't take it to depend only on the order in which we happen to attend to things. Kant's Second Analogy (A189/B232 and following) examines how a rule-governed temporal order separates objective succession from subjective succession. This example paraphrases the contrast in his argument. It isn't a proof of every particular causal law. The empirical content of such laws still has to be investigated.\n\nCritics ask whether the claimed conditions really are necessary for objective experience. They ask whether Kant's treatment of mathematics survives later developments. And they ask whether restricting knowledge to appearances can be maintained coherently. Transcendental arguments themselves need care. Showing that a conceptual practice presupposes something isn't always enough to show that a mind-independent entity exists that matches that presupposition. So the Kantian project transforms the original dispute. It doesn't just combine two historical schools."],["Necessity, analyticity and the a priori after Kant","Contemporary philosophy separates several dimensions that historical discussions sometimes run together. Modal necessity is about whether a proposition could have been false in the relevant range of possibilities. Apriority is about how the proposition can be justified or known. Analyticity is about its being true in virtue of meaning, or of a related semantic relation, though the exact concept is contested. None of these dimensions is defined just by reference to the others.\n\nSaul Kripke's Naming and Necessity illustrates the difference between necessity and apriority. On a familiar reading, names and natural-kind terms can be rigid designators. A rigid designator picks out the same referent in every relevant possible world in which that referent exists. If two rigid designators designate the same thing, then a true identity statement linking them is necessary on the standard modal account of identity. Yet finding out that they designate the same thing can take empirical investigation.\n\nThe example of water and H₂O is instructive. The chemical identity of water is discovered empirically. It isn't found just by analyzing how water ordinarily looks. If the two terms rigidly pick out the same substance in the relevant way, the identity is necessary even though discovering it is a posteriori. Consider a possible world with a liquid that looks just like water but has a different chemical makeup. On this view, that world contains something that resembles water. It is not a world in which the very same natural kind has a different essence. The philosophical force of the case depends on the theory of reference and natural kinds. The chemical formula alone doesn't establish the semantic premises.\n\nKripke also discusses a contingent a priori example about fixing the length unit by means of a particular stick at a particular time. The stipulation can give the person fixing the reference a special route to knowing the related measurement statement. Yet the stick could have had a different length in counterfactual circumstances. The example is disputed, and it has to separate fixing a reference from giving a synonym. It supports the possibility that epistemic and modal classifications needn't line up.\n\nQuine's critique of the analytic-synthetic distinction raises a different question. Can truth in virtue of meaning be sharply separated from truths that are supported by a wider theory? His holist picture of empirical testing puts pressure on the claim that individual statements have neatly separable grounds of confirmation. Defenders of analyticity reply that semantic competence and constitutive rules can still set some truths apart from empirical discoveries. This disagreement shouldn't be confused with the question of whether necessary truths can be discovered empirically.\n\nThe philosophical lesson is to classify a claim along each dimension separately. A necessary identity may be known empirically. A contingent claim may be defended as a priori on a particular theory of reference fixing. And the status of an analytic statement may itself depend on a theory of meaning. None of these classifications is settled by how a particular learner first met the proposition."],["Synthesis: a plurality of epistemic routes","Rationalism and empiricism shed light on different sides of the problem of how the mind gets access to reality. Descartes stresses the role of intellectual judgment and the search for secure principles. Locke examines where ideas come from and the grounds for rejecting explicit innate principles. Leibniz separates latent rational structures from explicit knowledge. Hume investigates the materials of thought and the difficulty of justifying projections beyond observed evidence. Kant asks what conceptual and sensible conditions make objective experience possible. Later debates separate out the epistemic, modal and semantic classifications.\n\nThese projects needn't have a single winner. A philosopher may accept that experience is indispensable for discovering particular physical facts, defend nonempirical justification of logical principles, and stay agnostic about whether some conceptual structures are innate. A philosopher may regard testimony as a genuine epistemic source while disputing whether it passes on a priori warrant. The resulting view isn't incoherent just because it doesn't fit one historical label.\n\nTo evaluate any particular argument, do four things. Identify the proposition being defended. Separate how its concepts were acquired from the grounds for accepting it. Decide whether the conclusion concerns actual fact or necessity. And examine the bridge that connects the proposed grounds to that conclusion. Where the argument relies on a theory of reference, cognition or experience, that theory must be made explicit. This disciplined separation of questions is the foundation for more advanced study of epistemology, metaphysics and philosophy of language."]],"intro-12":[["Being and the scope of metaphysics","What is it for something to exist? And what separates the basic building blocks of reality from the things they make up? A physicist might investigate whether a particle exists. A metaphysician can ask what makes something a particle, an individual, or an object that lasts through change. These inquiries don't compete with scientific investigation. But they often concern the categories and explanatory assumptions within which particular investigations work.\n\nAristotle's Metaphysics IV.1 describes an inquiry into being considered as being, rather than into one restricted kind of object. Book VII.1–3 investigates substance, which is primary in several senses, and considers matter, form and their compound as candidates. A horse has a particular coloration. But the coloration is not normally the subject of which the horse is said. This shows one asymmetry that matters for the investigation. It doesn't settle Aristotle's difficult account of why form or essence has priority. His project is about what explains the being of a thing. It isn't just about how many objects fill the universe.\n\nOntology investigates what exists and the categories of existing things. Metaphysics also examines identity, modality, persistence, causation, essence and dependence. Metaontology examines what ontological questions mean and how they are answered. It also asks whether disagreements about existence are substantive or only verbal. These distinctions mark out explanatory projects. They aren't rigid boundaries between subjects. Whether numbers exist is a different question from whether people can know truths about numbers. And both differ from whether numbers, if they exist, depend on human thought.\n\nAn ontological commitment is also different from a commitment to fundamentality. A theory might recognize living organisms while holding that their existence depends on more basic physical conditions. It would be a mistake to conclude that organisms are unreal just because they depend on something else. Reduction, elimination and explanation of derivative entities are different metaphysical proposals. These distinctions will guide how this chapter treats competing theories."],["Quine and the logic of existence","Quine's 1948 essay On What There Is begins with a difficulty about negative existential statements. Suppose someone denies that Pegasus exists. Ordinary grammar seems to require a name for the very thing being denied. Must using that name meaningfully already commit us to Pegasus? The problem shows a difference between the surface form of a sentence and what a theory must recognize for the sentence to be true.\n\nRussell's theory of descriptions offers one way around the difficulty. Suppose P(x) expresses a suitable description of the mythical creature. The denial that anything fits the description can be written ¬∃x P(x). Take an interpretation with ordinary animals but no object that satisfies P. The denial is true in it. That interpretation doesn't need a special nonexistent object for the predicate to refer to. Quine considers extending the descriptive strategy to proper names themselves. The exact semantic analysis of fiction and empty names is still disputed. But a singular expression's appearing in a sentence isn't enough to show that its referent exists.\n\nQuine's criterion looks at what must be values of the bound variables of a suitably regimented theory for the theory to be true. Compare two claims. One is that some red objects exist, written ∃x (Object(x) ∧ Red(x)). The other is that there is a property instantiated by two distinct objects, written ∃p (Property(p) ∧ Instantiates(a,p) ∧ Instantiates(b,p)), assuming we treat the designators a and b suitably. In the first, the variable ranges over objects that satisfy predicates. The second explicitly requires a property among the values of its variables. This difference isn't the same as the difference between using the word red and leaving it out.\n\nThe first formulation doesn't prove that properties are unnecessary for a complete theory of the world. The nominalist must show that an acceptable regimentation can keep the explanatory and inferential roles of property talk without requiring property entities. A paraphrase that simply drops the original explanatory claim doesn't do this. In turn, the realist must explain why the ontological commitment is justified, and not rely on how the grammar looks.\n\nFinally, spotting a theory's commitment doesn't vindicate it. Quantificational analysis can show that a theory requires numbers, sets or universals. But deciding whether to accept the theory takes further theoretical argument. Quine's approach ties the choice of an ontology to the broader choice of theories. Carnap separates questions internal to a linguistic framework from practical questions about adopting a framework. That motivates a different account of what ontological inquiry is worth. Their disagreement can't be reduced to answering yes or no to one question about numbers. The nature of the question itself is contested."],["The problem of universals","Two different red apples resemble each other in color. What explains this resemblance? The observation fits several ontologies. A realist about universals holds that some repeatable properties are real entities that different particulars can instantiate. The apples may then share one universal, rather than just having features that happen to be grouped together. Transcendent and immanent versions of realism differ over how universals exist in relation to their instances. This distinction shouldn't be used to squeeze Plato and Aristotle into contemporary categories without qualification.\n\nRealism promises a unified basis for qualitative similarity. Its explanatory burden is the relation between the particular and the universal. Suppose the instantiation relation is itself an extra entity that must be connected to the things it relates through further relations. Then a regress may arise. Some realists treat instantiation as primitive, or give a different account of the relationship. The regress objection works only if its premises are warranted. It isn't an immediate refutation of every property realist.\n\nTrope theory offers an alternative. It doesn't posit one numerically identical redness instantiated by two apples. A trope theorist recognizes two numerically distinct, particularized color properties. These properties may resemble each other. Some trope theories analyze ordinary objects as bundles of suitably related tropes. Others give a different account of what bears the tropes. The theory avoids the problem of one entity being multiply instantiated in the same way. But it must explain why distinct tropes resemble one another, and what relationships unify them.\n\nNominalism is a family of positions that reject universals. In another common use, it rejects abstract entities. These are different theses: a theory might reject universals and still allow abstract particulars. Nominalists can recognize objective resemblance without treating a repeatable thing as an entity. Different strategies appeal to natural resemblance, classes, predicates or other explanatory resources. The philosophical challenge is to tell natural classifications from arbitrary groupings without quietly bringing back the entities the theory rejects.\n\nConsider resemblance in several respects. Apple A resembles B in color, C in shape and D in mass. All the compared objects may truly resemble A, but the relations must be told apart. A realist can appeal to different shared universals. A trope theorist can distinguish different families of resemblance. A nominalist may build a more structured account of natural similarity. The observed similarities alone don't decide among them. The right comparison asks how each theory explains both similarity and difference. It asks what each takes as primitive. And it asks whether the proposed explanatory machinery just reproduces the original problem."],["Identity, constitution and persistence","Numerical identity is the relation a thing has only to itself. Qualitative similarity is agreement in relevant properties. Two indistinguishable coins can be two different coins. And a single coin may pick up scratches and still be numerically the same coin over time. We shouldn't infer identity from qualitative resemblance alone. And we shouldn't infer non-identity from qualitative change alone.\n\nLeibniz's Law, in the indiscernibility-of-identicals direction, says that if x is identical to y, then they share their properties: x = y → (F(x) ↔ F(y)), for suitable extensional predicates F. The converse is the identity of indiscernibles. It is a further and disputed metaphysical principle. Substituting names in reports of beliefs and other intensional contexts also needs care. A person might believe that one name designates a famous philosopher without realizing that a second name designates the same individual. The difference in the person's attitudes doesn't make the referents numerically distinct.\n\nConsider a bronze statue and the quantity of bronze that constitutes it. At a given time, they occupy the same space and are made of the same matter. Suppose the bronze could survive being melted into an ingot but the statue couldn't. An argument for non-identity appeals to Leibniz's Law. Identical things can't differ in their modal properties. The bronze and the statue have different persistence conditions. So they are distinct. The second premise is substantive. A critic may hold that the modal descriptions don't express real differences between entities. They may instead reflect different concepts under which one entity is considered.\n\nA constitution theorist can hold that the statue and its matter are distinct despite coinciding. The challenge is to explain how two material things can coincide without competing for the same place. An identity theorist can deny the distinction, but must respond to the apparent difference in persistence conditions. Other theories recognize fewer ordinary objects, or analyze lasting things in terms of temporal parts. The starting observation that the statue is made of bronze doesn't decide the issue.\n\nThe Ship of Theseus poses a related puzzle about persistence. Imagine that all the planks of a ship are gradually replaced. Later, the discarded original planks are put back together into a second ship. The repaired ship seems to have a continuous history and organization. The reassembled ship has the original matter. If they are distinct from each other, they can't both be numerically identical with the original ship. Otherwise, by the symmetry and transitivity of identity, the two later ships would be one. So a theory that gives priority to continuity, a theory that gives priority to original matter, and a theory that revises ordinary artifact identity must each defend a different account of the case.\n\nEssence adds another dimension. A common modal characterization treats essential properties as those an entity can't lack in any relevant possibility in which it exists. Accidental properties are ones it can lack. Whether essence can be fully analyzed in terms of necessity is contested. A complete theory of persistence must separate the properties or relations that make up a thing's identity from features it merely tends to keep."],["Grounding, dependence and fundamentality","Metaphysical grounding is proposed as an explanatory relationship between facts or entities. It concerns what obtains in virtue of what. Consider the singleton set that contains a particular person. On one familiar account, the set's existence depends on its member, not the other way around. This dependence isn't an ordinary event in which a person acts to produce a set. The example motivates a distinction between metaphysical explanation and causal history.\n\nSuppose p and q are true. On a familiar grounding account, their truth together explains why p ∧ q is true. The conjunction entails each conjunct. But that entailment doesn't show that the conjunctive fact grounds the individual facts. Grounding is meant to capture an explanatory direction that entailment alone doesn't represent. Whether grounding always has the formal properties sometimes given to it, such as asymmetry or transitivity, is a substantive question about the proposed relation.\n\nSupervenience is another distinct notion. Suppose a higher-level property supervenes on a complete base of physical properties. On the specified modal formulation, there can't be a higher-level difference without a difference in the base. This rules out certain combinations of properties. But it doesn't by itself establish identity, reduction, or an explanation of the higher-level facts. The distinction connects with the metaethical problem of whether moral supervenience can be explained by naturalist identity, non-naturalist dependence or another account.\n\nFundamentality concerns what is basic in a proposed structure of reality. A grounding foundationalist may hold that derivative facts are ultimately grounded in facts that have no further grounds. Other theorists explore infinite dependence structures, or different notions of being fundamental. The existence of derivative facts doesn't prove that every chain of grounding ends at one level. Nor does the possibility of explaining some facts in terms of others.\n\nThese distinctions matter when we compare physicalism, reduction and elimination. A philosopher who identifies certain higher-level facts with physical facts offers one form of reduction. Another philosopher holds that distinct higher-level facts are grounded in physical facts, and so offers a different account. An eliminativist denies that the supposed higher-level facts exist. We can't choose among these positions just by showing that the higher-level phenomena systematically depend on physical conditions. The type and direction of dependence need further defense."],["Theoretical economy and metaphysical method","We assess metaphysical theories by their explanatory power, coherence, simplicity, scope and fit with established knowledge. Parsimony is important, but it isn't an automatic decision procedure. Quantitative parsimony concerns the number of entities posited. Qualitative parsimony concerns the number of kinds of entities. An ontology that recognizes many instances of a single kind may be qualitatively economical without being quantitatively economical.\n\nThe dispute over properties shows why we need to assess whole explanatory systems. A nominalist may recognize fewer kinds of entities than a realist, but may need a complicated set of primitive resemblance relations. A realist may claim that the extra ontology allows a simpler explanation of natural similarity. A critic may reply that appealing to unexplained instantiation just restates the problem. The comparison must look at both the ontology and the explanatory principles. Counting entities can't show which account is most informative.\n\nMetaontological questions arise when rival theories claim to accommodate exactly the same facts. Some philosophers argue that different vocabularies or logical formulations can represent one shared underlying reality. Others insist that theories with different ontological commitments may disagree about the real structure of reality, even where their observational predictions coincide. To show that a dispute is merely verbal, we have to establish the relevant equivalence. It isn't enough to note that the parties use different terms.\n\nThe methodological lesson is to keep three questions apart. First, what entities or facts must a theory recognize? Second, what reasons warrant accepting that theory? Third, what accounts for the existence, character or dependence of the entities it recognizes? Quine's argument mainly sheds light on the first question. The choice among theories of universals involves all three. The puzzles of constitution and grounding stress the third. The advanced metaphysical chapters will develop these debates further. Their starting point should be the realization that recognizing an entity, knowing that it exists and explaining why it exists are different philosophical achievements."]]};
    window.PHILOSOPHY_PRE_PLAIN = window.PHILOSOPHY_PRE_PLAIN || {};
    for (const [id, sections] of Object.entries(plain)) {
      const chapter = revisions[id];
      window.PHILOSOPHY_PRE_PLAIN[id] = JSON.parse(JSON.stringify(chapter.sections));
      if (sections.length !== chapter.sections.length) throw new Error("Plain-language pass changed the section count for " + id);
      chapter.sections = sections.map(([title, prose]) => [title, prose.split(/\n\s*\n/)]);
    }
    // BEGIN plain-language hints
    // Hints only. Question text, choices, answers, feedback and IDs are unchanged, so no new IDs are needed.
    // Questions pinned by the earlier scaffolding snapshot keep their hints. Earlier hints are kept in PHILOSOPHY_PRE_PLAIN_HINTS.
    const plainHints = {
      "intro-01-ed2-question": "Pick the question that asks why something holds, not one you could settle by looking it up.",
      "intro-01-ed2-definition": "Ask what this course does with each possible answer to a big question.",
      "intro-01-ed2-traditions": "Ask what we gain by understanding a view in its own setting before we judge it.",
      "intro-01-ed2-metaphysics": "Look for the question about what a thing is and what keeps it the same thing.",
      "intro-01-ed2-epistemology": "Ask what separates knowing something from getting it right by luck.",
      "intro-01-ed2-logic": "Focus on whether the reasons lead to the conclusion.",
      "intro-01-ed2-ethics": "Look for the question about the standard for what we ought to do, not about what people do or believe.",
      "intro-01-ed2-example": "Ask what Socrates wants beyond a list of cases.",
      "intro-01-ed2-direction": "Ask which comes first: the excellence or the prize.",
      "intro-01-ed2-scope": "Ask what one objection to one definition can show, and what it leaves untouched.",
      "intro-01-ed2-types": "Look for the question about what should happen, not what does happen.",
      "intro-01-ed2-bridge": "Ask what links \"people approve of it\" to \"it is right\".",
      "intro-01-ed2-counterexample": "Would the definition count the fearful but brave person as courageous?",
      "intro-01-ed2-method": "Ask what idea about personal identity the imagined person puts to the test.",
      "intro-01-ed2-progress": "Ask what a good counterexample achieves before anyone offers a better definition.",
      "intro-01-ed2-transfer": "Ask whether praise makes the act courageous, or whether people praise it because it already is.",
      "intro-02-ed2-examined": "Think about weighing reasons, not doubting everything.",
      "intro-02-ed2-apology": "Recall that \"apology\" here means a defense, not a regret.",
      "intro-02-ed2-sources": "Ask what kind of evidence a dialogue written by Plato gives us.",
      "intro-02-ed2-oracle": "Compare knowing the answer with knowing that you don't have it.",
      "intro-02-ed2-humility": "Ask how firmly to hold a view, given how good the evidence is.",
      "intro-02-ed2-wealth": "Compare having something with using it well.",
      "intro-02-ed2-external": "Find the claim that says more than the reason given supports.",
      "intro-02-ed2-courage": "Compare the general rule with the one case the person admits is an exception.",
      "intro-02-ed2-repair": "Ask what the objection shows, and what it leaves open.",
      "intro-02-ed2-critoscope": "Ask whether the disagreement is about the principle or about applying it here.",
      "intro-02-ed2-action": "Ask how to act well without waiting for a guarantee.",
      "intro-02-ed2-life": "Find the claim that says every good life requires something.",
      "intro-02-ed2-worth": "Ask whether valuing an activity is the same as ranking people by it.",
      "intro-02-ed2-transfer": "Ask which part of the argument was challenged, and whether the rest still stands.",
      "intro-03-ed2-question": "Ask whether it is about what happens, what something is, or what ought to happen.",
      "intro-03-ed2-match": "Pick the method that fits the difference between making a commitment and making a prediction.",
      "intro-03-ed2-necessary": "If something is required for knowledge, what happens to knowledge when it is missing?",
      "intro-03-ed2-sufficient": "Ask whether having truth is enough, by itself, to guarantee knowledge.",
      "intro-03-ed2-repair": "An objection shows a problem. It doesn't hand you the replacement.",
      "intro-03-ed2-compare": "Keep the damage the same and change only the factor you want to study.",
      "intro-03-ed2-limits": "Ask whether the imagined situation can be described without contradicting itself.",
      "intro-03-ed2-equilibrium": "Neither the principle nor the judgment is automatically safe from revision.",
      "intro-03-ed2-cases": "Ask whether the reason for the first exception also applies to the second case.",
      "intro-03-ed2-interpretation": "Understanding a view and agreeing with it are different achievements.",
      "intro-03-ed2-transfer": "Ask what a counterexample shows about a general claim, and what it leaves open.",
      "intro-04-ed2-premise": "Ask what the speaker is trying to show, and what is offered as the reason.",
      "intro-04-ed2-implicit": "Look for the general rule that links breaking a promise to being wrong.",
      "intro-04-ed2-charity": "Ask whether the text itself supports the premise you want to add.",
      "intro-04-ed2-valid": "Think about the link between the premises and the conclusion, not about whether the premises are true.",
      "intro-04-ed2-unsound": "Check the form of the argument first. Then check whether the premises are true.",
      "intro-04-ed2-cats": "Can two groups both sit inside a larger group without being the same group?",
      "intro-04-ed2-true": "Judge the conclusion and the reasoning separately.",
      "intro-04-ed2-symbols": "The symbol ¬ means not.",
      "intro-04-ed2-ponens": "The second premise says that the first part of the if-then claim is true.",
      "intro-04-ed2-tollens": "Suppose P were true. Would that fit with ¬Q?",
      "intro-04-ed2-converse": "Think back to the birds-and-mammals argument. Was its conclusion true?",
      "intro-04-ed2-induction": "A well-supported expectation is not the same as a guarantee.",
      "intro-04-ed2-sample": "Ask what makes the cases you have seen a good guide to the ones you haven't.",
      "intro-04-ed2-abduction": "Is the gardener proving something, extending a pattern, or choosing the best explanation?",
      "intro-04-ed2-alternatives": "Ask what you would expect to see if one theory were right and the other wrong.",
      "intro-04-ed2-witness": "Separate the claim from the reason given for believing it.",
      "intro-04-ed2-transfer": "Ask whether the criticism hits the claim itself or only one argument for it.",
      "intro-05-ed2-aim": "Start by trying to understand the claim, not by trying to defeat the speaker.",
      "intro-05-ed2-means": "The end is the result the activity is meant to bring about. Which question asks about that?",
      "intro-05-ed2-chain": "Start with endurance, move to courage, then to admirable.",
      "intro-05-ed2-conflict": "Look for a claim that contradicts what the first two claims lead to.",
      "intro-05-ed2-diagnosis": "A contradiction shows that the claims can't all be true. It doesn't say which one is false.",
      "intro-05-ed2-assent": "The method tests what the person really accepts, not agreement given under pressure.",
      "intro-05-ed2-elenchus": "Think about how the questioner uses what the respondent has already agreed to.",
      "intro-05-ed2-knowledge": "Ask what courage might need beyond just staying put in danger.",
      "intro-05-ed2-tooBroad": "Ask whether the new definition still sets courage apart from the other virtues.",
      "intro-05-ed2-aporia": "Aporia is puzzlement that is still unresolved. It isn't always a sign that nothing was learned.",
      "intro-05-ed2-next": "Look for a question that imagines a case where approval is present but justice might be missing.",
      "intro-06-ed1-gyges": "Ask what removing the risk of being caught is supposed to reveal about why people act justly.",
      "intro-06-ed1-modal": "What our actual laws of nature allow is one thing. What could possibly be the case at all is another.",
      "intro-06-ed1-necessity": "Ask what has to be true of F every time G happens.",
      "intro-06-ed1-stipulation": "Ask whether the argument has already assumed the very thing it wants to prove.",
      "intro-06-ed1-gettier": "Compare Leila's reason for believing with the fact that makes her belief true.",
      "intro-06-ed1-jtb": "Ask what a case with all three conditions but no knowledge shows about those conditions.",
      "intro-06-ed1-clock": "Imagine reading the same clock a little earlier or later, using the same method.",
      "intro-06-ed1-outcome": "Ask which theory says only the number of deaths matters, and what it predicts here.",
      "intro-06-ed1-causal": "Saying what causes what is not yet a judgment about right and wrong.",
      "intro-06-ed1-loop": "Ask what exactly the looping version changes about the person who is harmed.",
      "intro-06-ed1-norton": "Ask whether the support comes from the act of imagining or from the reasoning behind it.",
      "intro-06-ed1-framing": "Ask what the different verdicts show: a possible bias, or that no verdict can be trusted?",
      "intro-06-ed1-consent": "Change only consent, and keep everything else the same.",
      "intro-06-ed1-objection": "Ask what the critic accepts and what the critic disputes.",
      "intro-06-ed1-transfer": "Neither the principle nor the first reaction to a case wins automatically.",
      "intro-07-ed1-levels": "Whether beliefs are reliably formed is one question. What conscious experience is, is a different question.",
      "intro-07-ed1-perspective": "Separate how the coin looks from an angle from the shape you judge it to have.",
      "intro-07-ed1-wax": "Ask what you still understand about the wax after its color, smell and shape have changed.",
      "intro-07-ed1-waxscope": "Needing the intellect is not the same as not needing the senses.",
      "intro-07-ed1-dream": "Compare a mistake in odd conditions with a doubt that reaches even normal-looking conditions.",
      "intro-07-ed1-illusion": "Keep three things apart: the wall, how it looks, and what the observer believes.",
      "intro-07-ed1-awareness": "Ask what extra assumption turns \"looks yellow\" into \"we are aware of something yellow\".",
      "intro-07-ed1-sense": "A theory about what we are directly aware of doesn't have to say what everything is made of.",
      "intro-07-ed1-content": "Compare a sentence that calls a white wall yellow with a wall that really is yellow.",
      "intro-07-ed1-transparency": "If both views predict the same thing, that thing can't tell them apart.",
      "intro-07-ed1-relational": "Something that causes an experience and something that is part of the experience are different.",
      "intro-07-ed1-commonkind": "Find the step that goes from \"can't be told apart\" to \"the same kind of experience\".",
      "intro-07-ed1-causal": "Having matching causes is not the same as being the same event.",
      "intro-07-ed1-factive": "Ask which description guarantees that the tree is really there.",
      "intro-07-ed1-transfer": "Better evidence can improve one judgment without proving that all experience is reliable.",
      "intro-07-ed1-indiscriminability": "Separate what the person can tell apart from what each experience really is.",
      "intro-08-ed1-context": "Connect the Cave to the questions about rulers and education that come just before it.",
      "intro-08-ed1-ship": "Compare getting a position of power with knowing what the job is for.",
      "intro-08-ed1-sun": "Ask what the sun does for seeing, and what the Good would do for understanding.",
      "intro-08-ed1-beyond": "Suggesting that one principle explains everything is not the same as proving that it must.",
      "intro-08-ed1-line": "Compare reasoning from assumptions with asking why those assumptions deserve trust.",
      "intro-08-ed1-diagram": "Ask what the drawing helps with, and what the proof is actually about.",
      "intro-08-ed1-ratio": "A fact about the lengths is one thing. What Plato means by it is another.",
      "intro-08-ed1-prediction": "Compare predicting the shadows with understanding what makes them.",
      "intro-08-ed1-adjustment": "Ask why seeing something new doesn't mean understanding it at once.",
      "intro-08-ed1-readings": "Ask what the metaphysical reading adds beyond better predictions.",
      "intro-08-ed1-turning": "Compare adding a power the soul lacks with turning a power it already has.",
      "intro-08-ed1-skill": "Ask whether being good at reasoning tells you what the reasoning should be used for.",
      "intro-08-ed1-dialectic": "Think about what is left after a refutation takes beliefs away.",
      "intro-08-ed1-return": "Look for the premise about what the philosophers owe, not about what they know.",
      "intro-08-ed1-liberal": "Find the one premise the critic rejects, while accepting the rest.",
      "intro-08-ed1-epistemic": "Separate evidence that someone understands more from a reason to let them rule.",
      "intro-08-ed1-descartes": "Find what both thinkers share, and where their aims differ.",
      "intro-08-ed1-transfer": "Ask what the analogy can't show without independent evidence.",
      "intro-09-ed1-factivity": "Ask whether the truth of this one result depends on the method never failing.",
      "intro-09-ed1-kinds": "Ask what the person can do, even though they can't state a procedure.",
      "intro-09-ed1-plato": "An ancient discussion can lead toward an idea without stating the modern version of it.",
      "intro-09-ed1-direction": "If all three conditions can hold without knowledge, are those conditions enough?",
      "intro-09-ed1-basis": "Ask whether the person believes it because of the good evidence they have.",
      "intro-09-ed1-defeat": "Ask whether the new evidence says the claim is false, or that the thermometer is a poor guide to it.",
      "intro-09-ed1-logic": "Check every way of assigning true and false, not just the actual one.",
      "intro-09-ed1-luck": "Ask whether the belief itself is true by accident, or only the evidence came by chance.",
      "intro-09-ed1-lemmas": "Ask whether the traveler reasoned from a false premise, or was just in a misleading place.",
      "intro-09-ed1-sensitivity": "Start by imagining that the claim is false. Would the person still believe it?",
      "intro-09-ed1-safety": "Start with nearby cases where the person forms the same belief in the same way.",
      "intro-09-ed1-counterfactual": "Ask whether the two tests look at the same alternative cases.",
      "intro-09-ed1-closure": "Imagine the skeptical story were true. What would the person believe then?",
      "intro-09-ed1-process": "Ask which description of how the belief was formed we should use.",
      "intro-09-ed1-apt": "Ask whether the success is credited to the person's skill or to luck.",
      "intro-09-ed1-primitive": "Ask which idea the theory starts from, and which ideas it tries to explain.",
      "intro-09-ed1-transfer": "A good analysis must count ordinary knowledge in and lucky guesses out.",
      "intro-10-ed1-pyrrho": "Compare holding back judgment with declaring that nothing can be known.",
      "intro-10-ed1-scope": "Separate whether something is true from whether anyone knows it.",
      "intro-10-ed1-dream": "The alternative has to be a situation in which the ordinary claim is false.",
      "intro-10-ed1-demon": "Ask whether the deceiver is a discovery about the world or a tool for testing how far doubt can go.",
      "intro-10-ed1-cogito": "Ask what must exist for anyone to be deceived at all.",
      "intro-10-ed1-closure": "Ask what the person must also know and do before a consequence counts as known.",
      "intro-10-ed1-tollens": "Keep the \"I know that\" part attached to each proposition.",
      "intro-10-ed1-bridge": "Ask what extra principle links \"my evidence fits both stories\" to \"I can't know the skeptical story is false\".",
      "intro-10-ed1-fallible": "Ask which view lets you know something even when your method could fail in some odd case.",
      "intro-10-ed1-relevance": "Ask which possible mistakes the person really has to rule out.",
      "intro-10-ed1-tracking": "The cost is about knowledge carrying over through deduction, not about the deduction being valid.",
      "intro-10-ed1-moore": "Start from the claim that we do know ordinary things, and see where it leads.",
      "intro-10-ed1-premise": "Ask which premise the skeptic refuses to accept.",
      "intro-10-ed1-transmission": "Ask whether inferring q can give new support for something the evidence already assumed.",
      "intro-10-ed1-context": "Ask what changes in the meaning of \"knows\" when the standards change.",
      "intro-10-ed1-subject": "Ask what changes: the standards of the speaker, or the situation of the person who would know.",
      "intro-10-ed1-hinges": "Ask what you must already rely on in order to test anything at all.",
      "intro-10-ed1-circularity": "Compare checking one instrument with proving that all vision can be trusted.",
      "intro-10-ed1-transfer": "Find which premise of the skeptic's argument is being rejected.",
      "intro-10-ed1-certainty": "Separate how sure a person feels from whether they actually know.",
      "intro-11-ed1-origin": "Where a concept comes from is a different question from what justifies a belief that uses it.",
      "intro-11-ed1-proof": "Ask what each step of the proof depends on: observation, or definitions and logic.",
      "intro-11-ed1-mixed": "The theorem is general. The trees are particular. What else do we need to know about the trees?",
      "intro-11-ed1-testimony": "Ask whose grounds are being classified: the theorem's, the mathematician's, or the student's.",
      "intro-11-ed1-wax": "Ask what the wax example says about understanding something that lasts through change.",
      "intro-11-ed1-bridge": "A result inside mathematics is one thing. Saying it describes real space is another.",
      "intro-11-ed1-locke": "Compare a belief someone actually holds with a built-in tendency they may never have noticed.",
      "intro-11-ed1-reflection": "Ask which case is about the mind's own activity rather than an outside object.",
      "intro-11-ed1-leibniz": "Think about what the marble already contains before anyone carves it.",
      "intro-11-ed1-hume": "Could all the past cases be true and the next case still go differently, without contradiction?",
      "intro-11-ed1-circle": "Ask what links the cases we have seen to the cases we haven't.",
      "intro-11-ed1-custom": "Why a belief arises is one question. Whether it is justified is another.",
      "intro-11-ed1-kant": "Keep two questions apart: what a judgment adds, and how it is known.",
      "intro-11-ed1-order": "Compare the order in which you look at things with the order in which things happen.",
      "intro-11-ed1-kripke": "Separate what the terms refer to, whether the identity could have been otherwise, and how we found it out.",
      "intro-11-ed1-reference": "Fixing which length a word picks out is different from saying what the word means.",
      "intro-11-ed1-transfer": "Ask what each of the three claims is about, before asking whether they conflict.",
      "intro-12-ed1-substance": "Ask what the inquiry explains beyond a list of things.",
      "intro-12-ed1-dependence": "Something can depend on other things without being unreal.",
      "intro-12-ed1-negative": "Deny that there is anything that fits the description.",
      "intro-12-ed1-predicate": "Ask what kinds of thing the variable stands for in this formula.",
      "intro-12-ed1-commit": "Finding what a theory commits to is not the same as showing the theory is true.",
      "intro-12-ed1-regimentation": "A shorter way of saying something may not say the same thing.",
      "intro-12-ed1-universals": "Compare one thing shared by both apples with two separate instances of redness.",
      "intro-12-ed1-regress": "Ask what ties the shared feature to the thing that has it.",
      "intro-12-ed1-resemblance": "Ask what still needs explaining once repeatable entities are ruled out.",
      "intro-12-ed1-identity": "Two things can look exactly alike and still be two things.",
      "intro-12-ed1-statue": "Look for a property one has that the other lacks.",
      "intro-12-ed1-ship": "Use what you know about identity: if A is B and B is C, what about A and C?",
      "intro-12-ed1-ground": "Ask which example explains why a fact holds, rather than what caused an event.",
      "intro-12-ed1-covary": "Two things that vary together don't have to explain each other.",
      "intro-12-ed1-elimination": "Depending on something else does not make a fact unreal.",
      "intro-12-ed1-economy": "Count the kinds of thing and the number of things separately.",
      "intro-12-ed1-metaontology": "Ask whether the argument is about what exists, or about what such questions mean.",
      "intro-12-ed1-transfer": "The same evidence doesn't mean the same explanation. Ask what else could tell the theories apart."
    };
    window.PHILOSOPHY_PRE_PLAIN_HINTS = window.PHILOSOPHY_PRE_PLAIN_HINTS || {};
    const hintChapters = ["intro-01", "intro-02", "intro-03", "intro-04", "intro-05", "intro-06", "intro-07", "intro-08", "intro-09", "intro-10", "intro-11", "intro-12"];
    const hintSeen = new Set();
    for (const id of hintChapters) {
      revisions[id].checks = revisions[id].checks.map(q => {
        if (!(q.id in plainHints)) return q;
        hintSeen.add(q.id);
        window.PHILOSOPHY_PRE_PLAIN_HINTS[q.id] = q.hint;
        return { ...q, hint: plainHints[q.id] };
      });
    }
    for (const id of Object.keys(plainHints)) if (!hintSeen.has(id)) throw new Error("Plain-language hint has no matching question: " + id);
    // END plain-language hints
  }
  // END plain-language pass
  // BEGIN textbook-first intro-10
  // Replaces the section prose of intro-10 only, as connected textbook exposition in the plain register.
  // Section count and order, questions, IDs, hints, retired checks, reading and sources are unchanged.
  // The text rendered immediately before this block is kept in PHILOSOPHY_PRE_TEXTBOOK for restoration or comparison.
  {
    const id = "intro-10";
    const chapter = revisions[id];
    const sections = [
        [
          "What the skeptic asks",
          "Ordinary mistakes are easy to repair. You were sure your keys were on the table, and they turn out to be in your coat. You look again, correct the belief and move on. It is worth noticing what the repair depended on. You trusted your eyes when you found the keys, and you trusted your memory of what keys look like. Everyday error is always corrected with faculties that, for the moment, nobody is questioning.\n\nPhilosophical skepticism questions those faculties themselves. Suppose the trouble is not one false belief but a whole way of forming beliefs. Could our senses, taken together, fail to put us in touch with a world at all? And if we cannot rule that out, do we know anything about the world? The skeptic's target is the grounds of a whole area of belief. A skeptic about the external world asks how experience could give us knowledge of objects that exist independently of experience. A skeptic about other minds asks the same about the thoughts of other people, and a skeptic about induction asks what justifies the step from observed cases to unobserved ones. These are separate projects. An argument that works against knowledge of the external world does not automatically carry over to arithmetic or to memory. This chapter concentrates on the external world, where the modern debate is most developed.\n\nBefore going further, we need to separate three claims that are easy to run together: a proposition is false, a person does not know it, and a person is not justified in believing it. They are different. A true proposition can be unknown, and a justified belief can be false. Knowledge is factive, which means that you can only know what is true. But it does not follow that whatever you fail to know is false. A global skeptic about the external world need not say that there is no external world. The claim is that we do not know there is one. That is why skepticism should not be confused with idealism, the view that the world depends on mind, or with nihilism. It is a thesis about our epistemic position, about what our grounds can and cannot do for us. The real question is whether, and how, the world becomes accessible to knowledge.\n\nThe word \"skepticism\" also covers quite different projects. The ancient tradition is known mainly through Sextus Empiricus and his Outlines of Pyrrhonism (Book I, §§8–12 and 25–30). The Pyrrhonist is a practitioner, not a theorist. The method is to set opposing appearances and arguments against each other. When they seem equally strong, the Pyrrhonist suspends judgment, neither accepting nor rejecting the claim. This is not the dogmatic thesis that knowledge is impossible. In fact, asserting that thesis as a settled truth would break the practice of suspension. Sextus also says that suspension tends to bring tranquility, a calm that comes from no longer chasing certainty. Contemporary arguments have no such goal. They ask narrowly whether our grounds are good enough for propositional knowledge. The Academic skeptics of antiquity differed from the Pyrrhonists as well, and Sextus himself discusses the difference, so the two should not be merged into a single historical position."
        ],
        [
          "Descartes: how doubt escalates",
          "René Descartes gave the modern problem its classic form. In the First Meditation (AT VII 17–23) he notices how many false beliefs he accepted when young, and he decides, once in his life, to examine his foundations. He does not plan to test every belief one at a time. If the foundations fail, whatever is built on them fails too. His rule is severe: he will withhold assent from anything that can be doubted at all, treating it with the same caution as something plainly false. The aim is not to end in doubt. He hopes to find something that cannot be doubted. This is methodological doubt, a tool of inquiry and not a conclusion. Descartes is not a skeptic. He uses skeptical arguments to test what can survive them.\n\nThe doubt escalates in stages. The first stage concerns the senses. They sometimes mislead us, especially about things that are small or far away. That is a reason for caution in poor conditions, but it does not touch the belief that he is sitting by the fire with paper in his hands. The second stage is the dream argument. Dreams can feel just like waking life, and Descartes says he can find no sure sign that separates being awake from being asleep. So even when conditions seem perfect, the way an experience feels does not guarantee that the world matches it.\n\nThe dream argument has to be stated with care. Dreaming that you are beside a fire is not logically incompatible with really being beside a fire. You might dream of a fire that happens to be there. For the argument to work, the skeptical alternative must contradict the ordinary claim. It must say that your experience is of a fire, that the experience is produced by dreaming or by deception, and that no fire is there. What matters is the possibility of a mismatch between experience and reality. The mere fact that people dream is not enough. Descartes also notices a limit to the dream argument. Even a dream is built from simple elements such as shape, color and number, and arithmetic and geometry seem to hold whether he is awake or asleep. So at this stage the doubt has not yet reached them.\n\nThe third stage reaches them. Descartes asks what follows if an all-powerful being made him so that he goes wrong even when adding two and three. To keep the supposition from seeming impious, he then imagines a powerful and malicious deceiver, the \"evil demon,\" whose whole effort is to mislead him. It is important to see what this device is for. Descartes does not discover that such a being exists, and he does not argue that it is probable. He needs it because his old habits of belief keep pulling him back, and the supposition helps him hold doubt in place. Its job is to extend doubt to judgments that do not depend on the senses at all, and it is only that extraordinary standard of certainty which gives it any force.\n\nIn the Second Meditation (AT VII 24–25) he finds something that resists. Suppose he is deceived about everything he thinks. Even so, to be deceived he must exist while he is thinking. \"I am, I exist\" is true whenever he states it or thinks it. (The familiar phrase \"I think, therefore I am\" comes from his other works, not from the Meditations.) Interpreters disagree about what kind of recognition this is. It may be an inference, an immediate intuition, or the self-verifying character of the act of thinking. Either way, the result is small. What is secured is the existence of the meditator in the present occurrence of thought. It does not show that he has a body, that he has an unbroken past, or that anything outside his own mind exists.\n\nDescartes then tries to rebuild. He argues from clear and distinct perception, then to God, and finally to the material world. Those arguments raise their own problems, including the charge that they are circular. We will not follow them here. You can reject his reconstruction and still take two lessons from the Meditations. The first is the difference between ordinary error, which we can fix, and systematic deception, which we cannot fix from the inside. The second is how much depends on the standard of certainty you adopt at the start."
        ],
        [
          "The closure argument",
          "Contemporary discussions state the external-world problem in a more compact form. Take an ordinary belief: I am looking at a real tree. Call that claim p. Now take a skeptical hypothesis: my experience is a perfectly realistic deception, it seems to me that I am looking at a tree, and no tree is there. Call that h. The two cannot both be true. If p is true, h is false, so p entails the denial of h. We need a little notation. Write Kp for \"I know that p.\" Write ¬ for \"not,\" so ¬h means \"h is false.\" Write → for \"if … then.\"\n\nThe argument depends on a principle called closure. The idea is that knowledge can be extended by deduction. Suppose I know that my keys are in my coat, and I see that this means they are not on the table. If I deduce that they are not on the table, I come to know that. The principle needs care. Nobody says we know every consequence of what we know, since many consequences are too remote or too complicated to notice. The principle in its defensible form says this. If I know p, I know that p entails q, and I competently deduce q and accept it on that basis, while still knowing p, then I know q. Each condition matters. Without them the principle is false, and the skeptical argument would be attacking a weaker target than it claims.\n\nApplied to the tree, closure gives the first premise. If I know I am looking at a real tree, then I am in a position to know that I am not the victim of a tree-faking deception. In symbols, Kp → K¬h. The skeptic adds a second premise: I do not know that I am not the victim of such a deception, that is, ¬K¬h. The conclusion is that I do not know p, or ¬Kp. The form of this inference is modus tollens. If A then B, and not B, then not A. Here is why it works. Suppose, for reductio, that I know p. The first premise then gives K¬h, which contradicts the second. So if both premises are true, I cannot know p.\n\nBe clear about what the conclusion says. It does not say that there is no tree, so it is not ¬p. It does not say that h is true, and it does not say that anyone knows h. Failing to know that a hypothesis is false does not make the hypothesis true. The argument is valid. Whether it is sound depends on its premises, and the second one is where the real work lies.\n\nWhy accept that I do not know ¬h? One thought is that my experience would be exactly the same if h were true, so nothing in my evidence separates the two. By itself, though, that fact does not yield the conclusion. A bridge principle is needed to get from \"my evidence is the same either way\" to \"I do not know h is false.\" The principle might say that knowing something requires a ground that discriminates it from the alternatives that are incompatible with it. Or it might say that knowledge requires ruling out those alternatives. Different principles have different consequences. A skeptic who only describes an imaginable deception has not yet supplied the bridge.\n\nIt is also worth being clear that this is not an argument about probability. Two hypotheses can fit the same experience without being equally likely. Background information, simplicity and explanatory power can favor the ordinary hypothesis, just as they favor one scientific theory over another. The skeptic's reply is that this background information was gathered through the very faculties under challenge, so it cannot be used without assuming what is at issue. The dispute then is not a comparison of two empirically supported theories. It is about whether those grounds are legitimate at all.\n\nWhat makes the argument troubling is that each premise seems plausible by itself. Deduction really does seem to extend knowledge. And I really cannot point to anything in my experience that would tell me I am not being deceived. Yet together they imply that we know very little. Something has to go, and the replies in the following sections differ in what they reject. Calling the conclusion absurd does not identify the flaw. An adequate answer has to say which premise fails, why, and at what cost."
        ],
        [
          "Fallibilism, relevant alternatives and giving up closure",
          "Fallibilism is the view that knowledge does not require a guarantee against every possible error. It does not deny that knowledge requires truth. A person can know a proposition even though the same method might have produced a falsehood in other circumstances. Perception, memory and testimony all work like this. They sometimes go wrong, and we still know a great deal through them. If knowledge required evidence that entails the truth, we would hardly know any contingent fact about the world. So fallibilism is consistent with factivity. What it relaxes is the demand for infallible methods, not the demand that what is known be true.\n\nFallibilism alone, however, does not answer the closure argument. A sophisticated skeptic need not say that any possibility of error destroys knowledge. The claim is that one particular alternative, the deception hypothesis, matters, and that closure transmits our ignorance of it to ordinary beliefs. A fallibilist who wants to respond therefore needs something further. She must either explain why this alternative need not be eliminated, or explain why we are entitled to reject the second premise.\n\nRelevant-alternatives theories take the first route. They hold that to know p you must rule out the alternatives that are relevant, not every alternative that is logically possible. Imagine a birdwatcher who identifies a goldfinch in good light. She could not tell it apart from a flawless mechanical imitation, but there is no such imitation anywhere nearby. On this approach the bare possibility of the imitation does not defeat her identification. Dretske defended a view of this kind in 1970, and David Lewis later gave a famous version. The theory owes an account of relevance, and the account has to be independent. It might appeal to the actual circumstances, to how close or likely the alternative is, to explanatory connections, or to the practical situation. It cannot simply label an alternative irrelevant whenever it would be inconvenient to rule it out.\n\nDretske, in \"Epistemic Operators\" (1970), and Robert Nozick, in Philosophical Explanations (1981), went further and rejected closure. Dretske's example is a zoo visitor looking at zebras. She knows the animal is a zebra. Being a zebra entails not being a mule cleverly disguised to look like one. But she has no evidence that rules out the disguised mule, and Dretske says she may not know it is not one. Nozick gave this a general theory. On his tracking account, a belief that p counts as knowledge only if it is sensitive: if p were false, the subject would not believe it. For the ordinary perceptual claim, the nearest situations in which there is no tree are ones where I see an empty field and do not believe in a tree, so the belief passes. But the denial of a systematic deception fails the test. If I were being deceived, I would go on believing that I was not. So on this theory I can know p without knowing ¬h, and the first premise of the skeptical argument fails.\n\nThis reply has a cost, and critics press it hard. I know the animal is a zebra, I see that this means it is not a disguised mule, and I competently draw that conclusion. Yet I am supposed to lack knowledge that it is not a disguised mule. Critics call statements like \"I know I have hands, but I don't know I am not a handless victim of deception\" abominable conjunctions. Reasoning is one of our main ways of extending knowledge, and the closure critic seems to say that it fails exactly where it looks safest. The closure critic can reply that the two claims make different demands, and that the cost is worth paying. Note that the dispute is not about whether the inference is valid. It is about whether the property of being known is preserved across it in these circumstances.\n\nSafety offers another response, and Chapter 9 introduced it. A belief is safe if it could not easily have been false. If skeptical scenarios are remote, then my belief that I am not deceived is safe, even though I cannot rule out the scenario by evidence. Whether a safety theory keeps closure depends on how it is stated. The theorist has to specify the method, the range of possibilities that counts as nearby, and the relation between the original belief and the one deduced from it. It is not enough to announce that safety refutes skepticism."
        ],
        [
          "Moore and the order of reasons",
          "In 1939 G. E. Moore delivered a lecture called \"Proof of an External World.\" He held up his hands and said that here was one hand and here was another, and he concluded that at least two external things exist. Moore began by stating what a good proof requires. The premise must be different from the conclusion. The premise must be something he knows, not just something he believes or finds plausible. And the conclusion must really follow from the premise. He thought his demonstration met all three conditions. Moore counts hands as external things, things whose existence does not depend on our experience or thought, so if he knows he has hands, it follows that external things exist.\n\nThe skeptic does not usually attack the inference. It is valid. The skeptic denies that Moore knows the premise. Moore's answer is that he does know it. He treats the claim as certain, and he compares doubting it with doubting that he is standing and talking. What he resists is the demand that he first prove the premise before he is allowed to use it. This separates two achievements. One is giving an argument that meets his three conditions. The other is giving an argument that would convert someone who doubts its premises. Moore claims the first without claiming the second.\n\nMoore's move can be put in the terms of the last section. The skeptical argument has the premises Kp → K¬h and ¬K¬h, and it concludes ¬Kp. The Moorean argument keeps the first premise and changes the second. It starts from Kp, so from Kp → K¬h it concludes K¬h by modus ponens: if A then B, A, therefore B. Both arguments are valid. They share a conditional and differ only in where they begin. Validity cannot decide between them, because each side simply uses the other side's denial as its starting point. The Moorean argues that I am more certain that I know I have hands than I am of any philosophical premise about what knowledge requires. The skeptic answers that ordinary knowledge is exactly what needs defending. A fair comparison asks which commitment has the better claim to our confidence and why.\n\nA further problem is called transmission failure. Closure asks whether knowing p, together with competent deduction, gives knowledge of q. Transmission asks something narrower: can my particular justification for p also justify q, in the context of this argument? Suppose my visual evidence supports \"this is a hand\" only if I already take for granted that there is an external world and that I am perceiving it. Then arguing from \"this is a hand\" to \"there is an external world\" cannot give me independent support for the conclusion, because the support for the premise already depended on it. Crispin Wright and Martin Davies are the philosophers most associated with this diagnosis. It matters that it can be combined with closure. I may still know the conclusion, but not by way of this argument.\n\nA defender of Moore can resist. James Pryor, for example, argues that perceptual experience gives immediate and defeasible justification for a belief like \"here is a hand,\" without any prior proof that I am not deceived. On that view the support for the premise does not depend on the conclusion, so there is no transmission failure. Critics reply that this sets the standard too cheaply. The exchange shows why the charge of begging the question must be kept apart from the charge of invalidity. An argument can be valid and still fail to persuade an opponent who rejects its grounds. It may nonetheless give a good reason to the person who really does know its premises.\n\nMoore's reply is neither a verbal trick nor a settled solution. It needs an account of why ordinary grounds deserve priority over a theoretical principle. The skeptic, in turn, needs a defense of the principle that threatens ordinary knowledge. The right comparison is between these two epistemic commitments. It is not about who makes the more dramatic claim."
        ],
        [
          "Contextualism and subject-sensitive views",
          "Contextualists start from an observation about how we talk. In an everyday conversation, it seems perfectly fine to say that I know the bank is open, because I was there on Saturday. Then someone asks whether banks ever change their hours, and whether I am really sure, and it becomes harder to keep saying I know. Skeptical arguments seem to produce the same pressure in an extreme form. Yet in daily life we keep attributing knowledge without hesitation. Contextualism offers a diagnosis: the word \"know\" is context-sensitive, like \"tall\" or \"local.\" How strong an epistemic position it demands depends on the conversation of the person using it. In an ordinary conversation the standard is modest. When a skeptic makes a far-fetched possibility salient, the standard rises. So \"I know I have hands,\" said in the kitchen, can be true, while \"I do not know I have hands,\" said in the seminar room, can also be true. They express different propositions, so they do not contradict each other. Keith DeRose, Stewart Cohen and David Lewis are among the main defenders.\n\nThe contextualist does not need to reject closure. Within a single context, closure holds. The trouble comes when an argument uses a low standard in one premise and a high standard in another while treating \"know\" as if it meant the same each time. The skeptical argument seems compelling because its second premise sounds right only in a high-standard context, while our ordinary claims sound right in a low-standard one. The theory explains why both seem correct. It does not claim that the skeptic's conclusion is false. In the skeptic's context it may be true, and the contextualist accepts that cost.\n\nContextualism is different from ordinary fallibilism, and the contrast is worth drawing. A fallibilist may say that the subject knows exactly the same things throughout the skeptical conversation, because her evidence and circumstances have not changed. Mentioning a far-fetched alternative does not change what she knows. This is an invariantist view, since the standard stays fixed. The contextualist instead locates the variation in the language of knowledge attributions. The two views disagree about how the concept and the word work. They do not disagree about whether fallible methods can yield knowledge.\n\nSubject-sensitive invariantism offers a different contrast, and it is often discussed under the heading of practical interests, or pragmatic encroachment. Suppose a traveler remembers that her train stops at a particular town. On one occasion little depends on being right, since a missed stop means only a slightly later arrival. On another occasion missing the stop would be costly. A subject-sensitive theorist holds that the traveler's practical situation can affect whether her grounds are good enough for knowledge. The word \"know\" still means the same thing for every speaker. What changes is the subject's position, not the standard set by whoever is talking about her. John Hawthorne, Jason Stanley, and Jeremy Fantl and Matthew McGrath have developed views of this kind. A simple test separates the two approaches. Change the subject's stakes while keeping the speaker's conversation fixed, and then do the reverse. Some theories combine elements of both, so these labels name theses, not a complete classification.\n\nThe main objections concern language and explanation. Critics ask whether ordinary speakers really use \"know\" in the shifting way contextualists propose. If they did, we should find it natural for a speaker to say, after a skeptical conversation, that what she said earlier was true. Often we do not. Another objection says that the variation people notice is really about what is appropriate to assert, not about what is true. A third objection is that contextualism explains how the skeptical conclusion is expressed without settling the underlying worry about epistemic access. A contextualist can answer that dissolving an apparent contradiction among plausible commitments is a real philosophical achievement. Whether that is enough depends on whether the original problem was semantic, epistemic or both."
        ],
        [
          "Hinges, regress and epistemic circularity",
          "Wittgenstein's On Certainty was written in the last months of his life and published after his death. In §§341–343 he asks about the relation between ordinary doubt and the commitments that stay fixed while we inquire. A doubt always has a setting. To doubt a measurement sensibly, you rely on some way of measuring, some ways of checking the result, and some background commitments about the instruments. If every commitment were put in question at once, it would be unclear what could count as settling anything. Wittgenstein's image is that some propositions are like hinges. The questions we raise and the doubts we have turn on them, and they must stay put for the door to move. This is why a hinge approach resists the demand to test every background commitment at once. Ordinary checking presupposes standards, methods and commitments that make evidence and doubt intelligible.\n\nInterpreters disagree about what hinges are. One reading, associated with Crispin Wright, treats them as commitments we are rationally entitled to trust even though no ordinary evidence establishes them. A second reading denies that they are beliefs at all. Danièle Moyal-Sharrock treats them as non-propositional ways of acting, and Duncan Pritchard treats them as a distinctive attitude of commitment that is not belief. A third reading stresses their structural role: they fix what counts as doubtful, testable or supported. It would be a mistake to present these as one theorem proved by Wittgenstein. What they share is concern with the status of the starting points that inquiry presupposes.\n\nAn obvious objection is that this trades knowledge for arbitrary commitment. Suppose two communities hold incompatible hinge commitments. Why should either think its own framework has any epistemic privilege? A hinge theorist can reply that the commitments that make inquiry possible are not arbitrary preferences, and that frameworks can be assessed by their success, their internal coherence and their responsiveness to experience. The theory must then explain how that assessment works without presupposing the very commitments in dispute. That some starting points are unavoidable does not show that every unexamined assumption is equally legitimate.\n\nHinges connect to an older problem, the regress of reasons. If every justified belief needs another justified belief as its reason, the chain must go on forever, loop back on itself, or stop at something not supported by further reasons. Sextus reports these options as part of the modes attributed to Agrippa. Foundationalists accept stopping points that are justified without being inferred from other beliefs. Coherentists accept a kind of circle, in which beliefs support one another. Infinitists accept the endless chain. The skeptic can challenge each answer. But the skeptic has to say whether the target is the structure of justification in general or the more specific question of knowledge of the external world. An objection to one theory of that structure does not refute every possible epistemology.\n\nEpistemic circularity is a particularly pointed version of the worry. William Alston has discussed it at length. Suppose I test my eyesight by comparing it with my sense of touch, with a camera and with other people's reports. That cross-checking improves my assessment of how well my eyes work in particular conditions. It does not give a proof of the general reliability of perception that is independent of every perceptual premise, because the checks themselves rely on perception. The radical skeptic's most precise objection is that such a procedure may presuppose the very general entitlement it was meant to justify. An externalist can answer that knowledge does not require an independent proof, since a reliable process can yield knowledge even if the subject cannot demonstrate its reliability. An internalist sets a higher standard, which requires reasons that the subject can access. The question is not whether cross-checking is useless. It plainly is not. The question is whether its ordinary evidential value answers the radical challenge the skeptic poses."
        ],
        [
          "Certainty, doubt and what the replies share",
          "It helps to separate two kinds of certainty. Psychological certainty is how firmly a person holds a belief, and confident people are often wrong. Epistemic certainty concerns the strength of the grounds or the status of the belief, although philosophers disagree about the exact standard. If someone feels completely certain that p while strong independent evidence shows that p is false, the feeling does not settle anything. The belief's standing depends on truth and grounds, not on conviction alone. On a fallibilist view, knowledge is less demanding than epistemic certainty. So the demand for knowledge, the demand for rational belief and the demand for indubitable foundations are three different demands, and they cannot be swapped for each other without argument. Descartes asked for indubitability. Most modern skeptics ask only for knowledge, which is a weaker and in some ways a more troubling standard.\n\nThe replies to skepticism are best understood by which part of the argument each one rejects. The Moorean keeps closure and rejects the second premise: we do know that we are not deceived, because we competently deduce it from what we know. The tracking theorist rejects closure, and so the first premise, in the relevant cases, and says that we know the ordinary claim without knowing the denial of the deception. The contextualist holds that each premise can be true in its own context but that the argument shifts standards partway through. A subject-sensitive theorist keeps one standard for the word and locates the variation in the subject's situation. A hinge theorist questions whether the demand to doubt everything at once is coherent. A fallibilist rejects the step from the possibility of error to ignorance, but needs more development to answer the more careful versions of the argument. A transmission theorist grants that Moore's conclusion may be known and denies that his argument gives us new grounds for it.\n\nThese are not interchangeable slogans, and an answer has to fit the form of the argument it replies to. Suppose the skeptic has stated the argument explicitly, in one context and with competent deduction. Then noting that standards sometimes shift has not yet shown where the argument fails. Suppose the skeptic challenges our entitlement to use perceptual evidence at all. Then yet another observation cannot independently establish that entitlement. Suppose the challenge is about absolute certainty. Then showing that an ordinary method is reliable may not be enough by the stipulated standard, though a defender of knowledge can fairly ask why that standard should govern inquiry. The way to compare replies is to ask which premise each one targets and what it costs.\n\nThe lasting value of skepticism is that it forces these questions into the open. Progress comes from identifying what must be defended, which premises carry the argument, and what standards each theory sets. It does not require a premature announcement that the external world has been proved, or a premature concession that ordinary knowledge is impossible. It requires a disciplined comparison of competing accounts of reasons, reliability, truth and rational doubt.\n\nThe skeptic asks whether experience can give us knowledge of the world. That question invites a wider one: what are our sources of justification in the first place? The next chapter turns to it. It takes up the older disputes over what reason can establish on its own and what must come from experience, and it includes Hume's skepticism about induction and Kant's attempt to transform the whole debate."
        ]
      ];
    if (sections.length !== chapter.sections.length) throw new Error("Textbook-first pass changed the section count for " + id);
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(chapter.sections));
    chapter.sections = sections.map(([title, prose]) => [title, prose.split(/\n\s*\n/)]);
    chapter.references = [...chapter.references, ["Next chapter: Rationalism and Empiricism", "https://noumena000.github.io/Philosophy-Mastery/#intro-11"]];
  }
  // END textbook-first intro-10
  // BEGIN editorial revision intro-03 (December 10)
  // One consolidated revision of Chapter 3 after a rendered-text review. It replaces the section prose,
  // the guided reading, the method table and the reference list, separates chapter navigation from the
  // bibliography, and replaces the question set. Superseded questions move unchanged into retiredChecks;
  // replacements carry new "-ed3-" IDs. The one retained item (intro-03-ed2-sufficient) keeps its ID, key and
  // choices; only its feedback is expanded. Everything rendered before this block is kept in
  // PHILOSOPHY_PRE_TEXTBOOK["intro-03"] for comparison or restoration.
  {
    const id = "intro-03";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(chapter));
    const sections = [
      ["Different questions, different ways of knowing",
`In the last chapter we looked at Socrates' conviction that a good life requires examining what we believe and value. But wanting to examine a belief does not tell us how to do it. There are many ways of discovering that we have misunderstood something, and which one fits depends partly on what we are trying to understand.

Take the ordinary experience of making a promise. We might want to know whether a friend really did say, yesterday, that she would come. We might wonder what separates a promise from a prediction about our own behavior. Or we might ask whether a promise should be kept when keeping it would harm someone else. All three questions concern the same familiar activity, but they do not ask for the same kind of knowledge.

The first is descriptive. Testimony, records or memory might settle whether those words were said, although whether saying them amounted to a promise is already a different kind of question. The second is conceptual: we want to understand the nature of the commitment we call a promise. The third is normative: we want reasons for thinking that one course of action is justified. The three inquiries are not sealed off from one another. We cannot judge whether breaking a particular promise is permissible without knowing something about the circumstances in which it was made. But facts about what happened do not, by themselves, settle what ought to happen.

A philosophical method is a way of investigating a question and evaluating possible answers. Socrates' conversations are one example, and the history of philosophy contains many more. Some philosophers study concepts. Some ask what would follow if things were otherwise than they are. Others try to understand how our judgments about particular cases relate to more general principles, or try to recover what a difficult text from another age is actually claiming. What makes these methods interesting is not only that there are many of them, but that each yields a different kind of understanding.

The first task, then, is to work out what sort of question we are asking. Philosophical disagreements sometimes last because people are answering different questions without noticing. Clarifying what is being investigated can change a disagreement before anyone has proposed a solution.`],
      ["Conceptual analysis: what makes something what it is?",
`When Socrates asks Euthyphro what piety is, Euthyphro first points to what he is doing that very day: prosecuting a wrongdoer, even though the wrongdoer is his own father. Socrates is not satisfied. He does not deny that the prosecution might be pious; he wants to know what it is about pious actions, all of them, that makes them pious (Euthyphro 5d–6e). Recognizing an instance of something is different from understanding what that thing is. The difference is one of the oldest themes in philosophy.

Conceptual analysis investigates a concept, often by asking under what conditions it applies. It can help us understand what we mean when we speak of knowledge, justice, responsibility or identity. Sometimes philosophers want to clarify how a concept is ordinarily used. Sometimes they want a deeper account of what the phenomenon itself consists in. The two aims overlap without being the same.

Suppose someone proposes that a promise is a statement predicting one's own future conduct. The proposal has some plausibility. When we promise to do something, we usually say what we will do. But a friend who says "I'll be home at seven" may be offering only a forecast of her movements, much as she might forecast the weather. If both people understand the remark that way, and not as an undertaking, we have a confident prediction of one's own conduct without a promise. That is a counterexample: a case that conflicts with a general claim.

Two distinctions help us say exactly what the counterexample shows, and they will return throughout this book. A necessary condition is something that must be present for something else to hold. Truth is normally taken to be necessary for knowledge: if a proposition is false, you cannot know it. A sufficient condition is something whose presence guarantees the result. Truth is not sufficient for knowledge: countless truths are known by no one, and even believing a truth can fall short, because someone can arrive at a true belief by a lucky guess. Truth is required, then, but it does not by itself make a belief knowledge.

Now we can see what went wrong with the account of promising. The friend's forecast meets the proposed condition without being a promise, so predicting one's conduct is not sufficient for promising. Notice what has not been shown. We have not shown that promises never involve predictions, and we have not shown what promising is instead. Perhaps the essential feature is that the speaker undertakes an obligation to the hearer. That is a plausible suggestion, but at this point it is only a candidate. It needs its own reasons and its own testing against further cases.

Context matters here. The words "I'll be home at seven" can work as a prediction in one conversation and as an assurance in another. If the example left unclear what the speaker meant and what the two people understood, it would be a weaker counterexample. Philosophers often spend a long time clarifying such details, because the force of an objection depends on what the case actually contains.

The discussion also shows how a philosophical distinction can arise from ordinary language without being merely a question about words. The difference between predicting and undertaking affects what we owe each other. In later chapters the distinction between necessary and sufficient conditions will help us examine theories of knowledge, moral responsibility and much else.`],
      ["Thought experiments and imagined cases",
`Some philosophical questions become clearer when we consider circumstances that do not actually obtain. A thought experiment is an imagined case through which we explore a philosophical question. We do not produce a physical event and watch what happens; we consider what would follow, or what we would judge, if certain circumstances held.

Plato's Republic contains one of the most famous. In Book II, Glaucon tells the story of Gyges, a shepherd who finds a ring that makes its wearer invisible and who uses it to seize power (Republic 359c–360d). Glaucon is not reporting his own considered view. He is restating, as forcefully as he can, the popular opinion that people act justly only because they fear being caught, and he asks Socrates to answer it. The ring does two things. It removes the risk that injustice will be detected and punished, and it gives the wearer power to act on any desire without being checked. What it leaves untouched are the wearer's desires. Glaucon then imagines two such rings, one for a just person and one for an unjust person, and predicts that the two would end up acting alike (360b–c). That isolates the question he wants answered. Is justice worth having for its own sake, or only for the reputation and safety it brings? The story does not settle that question. It sharpens it, and much of the rest of the Republic is Socrates' attempt to reply.

Thought experiments need not be so dramatic. Imagine two people who each borrow a valuable book from a friend and leave it on a garden table for an hour, where a sudden downpour ruins it. One had checked the forecast, which promised a dry afternoon. The other had ignored a storm warning. The damage, and the way it came about, are the same, and neither meant to damage the book. If we judge the second borrower more blameworthy, the contrast suggests that blame depends on more than the harm done: it depends, at least partly, on how much care the person took.

The comparison is informative because the damage stays fixed while the degree of care varies. Had the careless borrower also caused much greater damage, a difference in our judgments could come from the difference in care, the difference in harm, or both. Now add a third borrower who tears out the pages on purpose, causing the same damage again. Comparing this person with the careless one investigates something different. The question is no longer care but intention: one person meant the damage, the other was negligent. Even this comparison changes more than one thing at once, since whoever acts on purpose also foresees the damage. Separating what a person aims at from what they merely foresee would need yet another case, and Chapter 6 returns to such distinctions.

Imagined cases do several kinds of work. Some, like the borrowed book, isolate a factor by holding everything else fixed. Some, like the ring, sharpen a question without answering it. Some serve as counterexamples to a general claim, and others motivate a theory by making one of its features look compelling. It is worth asking, of any thought experiment, which of these it is being used to do.

Even a convincing case has limits. The book example tells against the idea that the amount of harm alone settles blame, but it does not give us a theory of moral responsibility. And being able to describe a situation in words does not guarantee that it is genuinely possible: its assumptions may conflict, or the description may leave out something that matters to our judgment. When readers disagree about what a coherent case shows, that disagreement calls for further inquiry. It is not settled in favor of whichever response came to mind first.`],
      ["When principles and judgments come into conflict",
`A philosophical problem does not have to come from being unable to define a concept. Sometimes we understand our commitments well enough to discover that they conflict. A principle that seems compelling in the abstract may lead to a conclusion that is hard to accept in a particular case.

Consider the moral importance of promises. The principle that we must always keep our promises seems to express something valuable about trust and the obligations we take on. But suppose someone on the way to meet a friend comes across a person who needs to be rescued at once. Missing the appointment is the only way to help, and there is good reason to think the rescue matters more.

There are several possible responses. We might defend the principle and deny that breaking the promise is permissible. We might drop the principle altogether. Or we might conclude that the mistake lies in supposing that a promise always overrides every other moral consideration.

The third response keeps an important part of the original conviction. The promise still gives a reason to keep the appointment; the rescue gives a stronger one. Both are what philosophers call pro tanto reasons, from the Latin for "to that extent": each genuinely counts in favor of an action without necessarily settling what one ought to do all things considered. W. D. Ross's account of prima facie duties expresses a closely related idea. A pro tanto reason that has been outweighed has not vanished. That is why the person who misses the appointment to perform a rescue may still owe the friend an explanation or an apology. Being justified in breaking the promise does not make it as though the promise had never been made.

The method of moral inquiry at work here was given its name by John Rawls in A Theory of Justice (1971, §§4 and 9): reflective equilibrium. We bring our considered judgments about particular cases and our more general principles into a defensible relationship by revising each in the light of the other. Neither our first reaction to an example nor our loyalty to a general theory is treated as beyond criticism. We may find reasons to revise either one, or both.

The rescue example shows the movement. Now consider someone who misses the appointment to watch television. The revised principle must explain why a trivial preference differs morally from an urgent rescue. An exception invented only to fit one favored example teaches us little about the underlying reasons. A satisfactory principle should shed light on cases beyond the one that prompted it.

There is a further difficulty. Our beliefs could fit together beautifully and still reflect prejudice or false assumptions about the world. Wide reflective equilibrium therefore brings in alternative moral theories and relevant background beliefs. Rawls anticipates the idea in A Theory of Justice and draws the contrast between narrow and wide equilibrium explicitly in a later paper, "The Independence of Moral Theory" (1974); Norman Daniels developed the wide version at length. We might ask why promises bind us in the first place, whether their force depends on the trust or reliance they invite, and how rival theories explain our duties to strangers. These questions supply criticism from outside the beliefs we started with, not merely a check on whether those beliefs are consistent with each other.

Reflective equilibrium is valuable as a model of inquiry in which no single conviction is an unquestionable starting point. Its aim is not simply to feel consistent. It is to arrive at a more defensible understanding of the reasons that connect our judgments.`],
      ["Reading philosophers: interpretation and understanding",
`Another kind of difficulty appears when what we are studying is a philosophical text. Before deciding whether an argument convinces us, we need to understand what its author is claiming. That can be hard when the work comes from an unfamiliar historical or intellectual world.

In the last chapter we considered two readings of Socrates' claim that the unexamined life is not worth living. On one, explicit philosophical examination is essential to every worthwhile human life. On the other, which gives more weight to the setting of the Apology, Socrates is defending the importance of his own philosophical vocation before a jury. That one reading seems easier to defend today does not show that it is the better reading of Plato's text.

Historical interpretation investigates a position in its textual and intellectual context. What did the author mean by the terms used? What problem was the author responding to? What assumptions could the intended audience be expected to share? Questions like these keep us from reading our own interests into a work that is addressing something rather different.

Argument reconstruction is a related but separate activity. We restate a philosopher's reasons and conclusion more clearly, especially when they are scattered through a long discussion. Sometimes we can make an argument stronger by supplying a premise the author never stated. But if the text gives too little evidence that the author accepted that premise, the result should be labeled a reconstruction or a proposed improvement. It should not be presented as the author's historical position.

Interpretive charity means making a fair effort to find the strongest plausible reading of a position while staying answerable to the evidence. It does not oblige us to agree. A reader who understands an argument accurately and finds it unconvincing may have succeeded at interpretation and also found a real philosophical difficulty. Some traditions treat the careful description of experience, or interpretation itself, as a philosophical method in its own right; Volume III takes up the first of these in Husserl's phenomenology.

There is real pleasure in returning to a philosophical text after developing new interests or distinctions. A passage once thought obscure may begin to show an argument we had missed, and a passage we once admired may become less convincing. Such changes can be signs of growing understanding, so long as we keep distinguishing what the text says from what we wish it said.`],
      ["The unity and limits of philosophical methods",
`The methods in this chapter are neither mutually exclusive nor interchangeable. A philosopher investigating moral responsibility might clarify the concept, consider imagined cases, examine how particular judgments relate to general principles, and read earlier philosophers who faced similar problems. Different approaches can serve a single inquiry.

Sometimes philosophical work refines our concepts instead of just describing how they are already used. Take responsibility. It can mean causing an event, or deserving blame for it, and a person can cause harm without deserving blame. Drawing that distinction precisely can show why an apparent disagreement persists. A refinement of this kind should be judged by the purpose it serves and by whether it keeps the distinctions that matter. Volume II returns to conceptual refinement in a more systematic form.

Understanding a problem is also different from resolving it. A counterexample to the definition of courage as acting without fear may undermine that definition, if the case is coherent and the act genuinely courageous. It does not show that fear is necessary for courage. Nor does it show that whichever rival definition we favor is correct. A positive account still needs positive reasons.

In the same way, coherence among our judgments does not guarantee their truth, and an accurate interpretation of a philosopher is not an argument for accepting that philosopher's conclusions. Each method has its own kind of achievement. Seeing its limits lets us appreciate what it has really contributed.

We can now return to the promise we started with. The distinction between a prediction and an undertaking concerns the nature of promising. The comparison between an ordinary appointment and an urgent rescue concerns the strength of the reasons a promise creates. A third question arises in Plato's Crito. Socrates, condemned to death, refuses his friends' plan for his escape, and part of his case is a speech he imagines the personified Laws of Athens making to him. The Laws argue that by living in the city for seventy years, when he was free to leave, Socrates has in effect agreed to abide by its judgments (Crito 50a–53a). He made no explicit promise. So before we can evaluate the argument we must interpret it: what kind of agreement do the Laws claim, how does conduct come to constitute it, and how does the argument fit Socrates' earlier insistence that one must never do injustice (49a–e)? Readers still disagree about the answers. Interpreting and evaluating are distinct tasks, but here, as often, the first must come before the second.

All these inquiries have something in common. Whenever a philosopher proposes a definition, defends a principle, interprets a text or raises an objection, we eventually want to know the reasons for accepting the claim. What makes those reasons adequate? How can we tell a conclusion that really follows from its premises from one that only sounds convincing? These questions lead to the subject of the next chapter: the nature of philosophical argument.`]
    ];
    if (sections.length !== chapter.sections.length) throw new Error("Chapter 3 revision changed the section count");
    chapter.sections = sections.map(([title, prose]) => [title, prose.split(/\n\s*\n/)]);

    chapter.primaryReading = {
      citation: "Plato, Republic II, 357a–360d, focusing on the ring of Gyges at 359c–360d (Benjamin Jowett translation; use a numbered edition to locate the Stephanus references).",
      url: "https://www.gutenberg.org/ebooks/1497"
    };
    chapter.readingAnalysis = [
      "Begin at 357b–358a, where Glaucon distinguishes goods valued for their own sake, goods valued for their consequences, and goods valued for both, and asks Socrates where justice belongs. Socrates places it in the highest class. Glaucon then sets out, at 358b–359b, the view he wants Socrates to defeat: that people value justice only as a compromise, because they cannot commit injustice without suffering it in return. He says plainly that this is not his own conviction.",
      "The ring story at 359c–360d is offered in support of that view. As you read it, ask three questions. What does the ring change? It removes the prospect of being seen, and therefore of being punished or losing one's reputation, and with it every check on what the wearer can do. What does the story hold fixed? The wearer's desires remain those of an ordinary person, and at 360b–c Glaucon gives one ring to a just person and one to an unjust person to show that, so equipped, they would act alike. And what question does the change isolate? Whether anyone would still choose justice if injustice carried no risk.",
      "Notice what the story does not do. It is offered as evidence, but it does not prove that justice is merely a convention; Glaucon presents it as what people would say, and the rest of the Republic is an extended reply. A thought experiment can sharpen a question by stripping away a variable, as this one does, without answering it. Understanding the challenge well enough to state it at full strength is also different from accepting it.",
      "The Jowett translation is a historical public-domain English edition; any numbered translation will let you find the Stephanus references. The forecast, borrowed-book and rescue cases in the chapter were written for this book."
    ].join("\n\n");

    chapter.visuals = [{
      section: 5,
      caption: "Methods and what each can contribute",
      columns: ["Question", "Method", "What it can contribute"],
      rows: [
        ["What makes this a promise?", "Conceptual analysis", "A distinction between a forecast and an undertaking"],
        ["Does a general claim admit an exception?", "Counterexample", "A reason to revise or restrict the claim, not by itself a replacement"],
        ["What would follow, or what would we judge, if circumstances differed?", "Thought experiment", "An isolated factor, a sharpened question, a counterexample or support for a theory, depending on its use"],
        ["How do judgments and principles fit?", "Reflective equilibrium", "A more defensible relationship among commitments, open to outside criticism"],
        ["What is the author arguing?", "Interpretation and reconstruction", "A clearer understanding of the position, kept separate from evaluating it"]
      ],
      alternative: "Conceptual analysis clarifies concepts. Counterexamples give reasons to revise general claims without supplying replacements. Thought experiments can isolate a factor, sharpen a question, serve as counterexamples or support a theory. Reflective equilibrium adjusts judgments and principles in the light of each other and of outside views. Interpretation and reconstruction clarify an author's position, separately from evaluating it."
    }];

    chapter.references = [
      ["Plato, Euthyphro (primary; Jowett translation, public domain)", "https://www.gutenberg.org/ebooks/1642"],
      ["Plato, Republic, Book II (primary; Jowett translation, public domain)", "https://www.gutenberg.org/ebooks/1497"],
      ["Plato, Crito (primary; Jowett translation, public domain)", "https://www.gutenberg.org/ebooks/1657"],
      ["John Rawls, A Theory of Justice (1971; revised edition 1999), §§4 and 9 (primary; publisher's page)", "https://www.hup.harvard.edu/books/9780674000780"],
      ["Norman Daniels, Justice and Justification: Reflective Equilibrium in Theory and Practice (1996) (secondary)", "https://doi.org/10.1017/CBO9780511624988"],
      ["Reflective Equilibrium — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/reflective-equilibrium/"],
      ["Thought Experiments — Stanford Encyclopedia of Philosophy (secondary)", "https://plato.stanford.edu/entries/thought-experiment/"]
    ];
    chapter.navigation = [
      ["Next chapter: Arguments, Reasons and Justification (Chapter 4)", "https://noumena000.github.io/Philosophy-Mastery/#intro-04"],
      ["Further study: Philosophical Thought Experiments (Chapter 6)", "https://noumena000.github.io/Philosophy-Mastery/#intro-06"],
      ["Optional deeper study: Argument reconstruction and interpretive charity (Volume II)", "https://noumena000.github.io/Philosophy-Mastery/#adv-method-01"],
      ["Optional deeper study: Conceptual analysis and counterexamples (Volume II)", "https://noumena000.github.io/Philosophy-Mastery/#adv-method-02"],
      ["Optional deeper study: Reflective equilibrium and theory choice (Volume II)", "https://noumena000.github.io/Philosophy-Mastery/#adv-method-03"]
    ];

    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed3-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const kept = chapter.checks.find(q => q.id === "intro-03-ed2-sufficient");
    const keptRevised = { ...kept, feedback: [
      "The case shows only that truth can be present without knowledge; it leaves truth's role intact.",
      "The guess is itself a true belief, so the case cannot show that knowledge never involves one.",
      "A necessary condition fails only if there is knowledge without truth, and the guess is not knowledge.",
      "The guess has truth but lacks knowledge, so truth alone does not guarantee knowledge."
    ] };
    const fresh = [
      mk("question", 0, "foundational", "Kinds of question",
        "Someone asks whether a promise should be kept when keeping it would harm a third party. What kind of question is this primarily?", 2,
        ["A descriptive question about what people usually do in such conflicts.",
         "A conceptual question about whether the utterance was really a promise.",
         "A normative question about what the person ought to do.",
         "A historical question about how the practice of promising arose."],
        ["What people usually do is evidence about behavior; it does not settle what anyone should do.",
         "That would matter if it were unclear whether a promise was made, but the question assumes one was.",
         "The question asks which action is justified, so it seeks reasons rather than facts or definitions.",
         "The origins of a practice do not by themselves settle a particular moral question about it."],
        "Ask whether it is about what happens, what something is, or what ought to happen."),
      mk("match", 0, "foundational", "Choosing a method",
        "A philosopher wants to know what distinguishes a promise from a confident forecast of one's own conduct. Which investigation bears most directly on that question?", 0,
        ["Comparing cases of each and asking what one involves that the other lacks.",
         "Surveying how often people who make forecasts do what they forecast.",
         "Asking whether a promise may be broken when keeping it would cause harm.",
         "Checking which of the two words appears more often in ordinary speech."],
        ["The question is conceptual, so contrasting cases is the direct way to find the distinguishing feature.",
         "Forecasts can be reliable without being promises, so accuracy does not mark the difference.",
         "That is a further normative question, and it presupposes we already know what a promise is.",
         "How common a word is tells us nothing about what separates the two kinds of statement."],
        "Pick the method that fits the difference between making a commitment and making a prediction."),
      mk("necessary", 1, "foundational", "Necessary conditions",
        "Suppose truth is a necessary condition for knowledge. Which situation does that claim rule out?", 1,
        ["Someone believes something true but does not know it.",
         "Someone knows something that is in fact false.",
         "Someone has good evidence for a belief that turns out false.",
         "Someone knows something without being able to prove it."],
        ["The claim says knowledge requires truth; it does not say every true belief is knowledge.",
         "If truth is required, knowledge cannot be present where truth is absent, so this is excluded.",
         "A well-supported false belief is not knowledge, so the claim is untouched; it concerns knowledge, not evidence.",
         "The claim is about truth, not proof, so knowing without a proof is left open."],
        "If something is required for knowledge, what happens to knowledge when it is missing?"),
      keptRevised,
      mk("repair", 1, "foundational", "Scope of a counterexample",
        "\"I'll be home at seven,\" understood by both people as a forecast rather than an undertaking, defeats the account \"a promise is a statement predicting one's own conduct.\" What has the case shown?", 1,
        ["That promises never include a prediction of the speaker's conduct.",
         "That predicting one's conduct is not enough, by itself, for promising.",
         "That a commitment to the hearer is what makes a statement a promise.",
         "That predicting one's conduct is not required for making a promise."],
        ["One prediction without a promise is compatible with many promises that also predict.",
         "The forecast meets the proposed condition without being a promise, so the condition is not sufficient.",
         "Defeating one account does not establish a rival; the commitment proposal still needs its own support.",
         "That would need a promise that predicts nothing. The forecast shows the opposite gap."],
        "An objection shows a problem. It doesn't hand you the replacement."),
      mk("candidate", 1, "foundational", "Testing a proposed account",
        "After the forecast case, someone proposes that a promise is a statement by which the speaker undertakes an obligation to the hearer. How should the proposal be treated?", 2,
        ["As established, since it avoids the counterexample that defeated its rival.",
         "As idle, since one counterexample shows promising cannot be defined at all.",
         "As a live proposal that has passed one test and still faces others.",
         "As equivalent to the rival, since both mention the speaker's future conduct."],
        ["Surviving one case is not proof; other cases may still tell against the new account.",
         "A failed definition shows that one account is wrong, not that every account must fail.",
         "The proposal answers the objection so far, but it needs its own reasons and further testing.",
         "The two accounts differ precisely on whether an obligation is undertaken, which is the point at issue."],
        "Avoiding one objection is a start, not a proof."),
      mk("euthyphro", 1, "intermediate", "Instance and account",
        "At Euthyphro 5d–6e, Euthyphro offers his prosecution of his father as an example of piety. Why is Socrates dissatisfied?", 1,
        ["Because examples are no evidence at all when one is defining a concept.",
         "Because even a correct example does not say what makes pious acts pious.",
         "Because he has concluded that the prosecution is impious, so the example fails.",
         "Because a definition must use terms that Euthyphro's accusers would accept."],
        ["Examples can test and constrain a definition; Socrates' point is that one example is not yet a definition.",
         "Socrates wants the feature that all pious acts share and in virtue of which they are pious.",
         "Socrates does not deny that the prosecution is pious; his complaint concerns the kind of answer given.",
         "The dialogue does not make agreement with opponents a condition of an adequate definition."],
        "Separate getting a case right from giving a general account."),
      mk("compare", 2, "foundational", "Controlled comparison",
        "Which pair of cases best tests whether a borrower's degree of care affects blame, apart from the amount of damage?", 1,
        ["A careless borrower ruins the book; a careful one only creases a page.",
         "Two borrowers cause identical damage; only one took reasonable care.",
         "Two equally careful borrowers cause very different amounts of damage.",
         "Two borrowers cause identical damage and take identical care."],
        ["Care and damage both vary, so a difference in blame could come from either.",
         "Holding the damage fixed and varying only care isolates the factor in question.",
         "This varies damage while holding care fixed, so it tests the other factor.",
         "Nothing varies between these cases, so they cannot show that anything makes a difference."],
        "Keep the damage the same and change only the factor you want to study."),
      mk("intention", 2, "intermediate", "Intention and negligence",
        "Holding damage fixed, compare the careless borrower with a third borrower who tears out the pages on purpose. What is the main difference this comparison introduces?", 1,
        ["Causation: only the deliberate borrower actually caused the damage.",
         "Intention: one borrower meant the damage, the other was negligent.",
         "Harm: the deliberate borrower left the book in a worse condition.",
         "Care: the deliberate borrower took precautions and the other did not."],
        ["Both borrowers caused the damage; the difference lies in their states of mind, not in causation.",
         "Right, though acting on purpose also brings foresight with it, so a further case would be needed to separate aim from foresight.",
         "The comparison stipulates identical damage, so harm is held fixed.",
         "Neither borrower took care of the book; the deliberate one aimed at the damage."],
        "Ask which factor the case changes and which it holds fixed."),
      mk("limits", 2, "foundational", "Limits of thought experiments",
        "A thought experiment seems to support a theory, but on inspection its description contains assumptions that cannot all hold together. What follows?", 0,
        ["It no longer supports the theory, since it does not describe a genuine possibility.",
         "Nothing important, since imagined cases need not resemble real events.",
         "The theory is false, since it was supported by an incoherent case.",
         "The case still counts, since anything that can be described can be imagined."],
        ["An incoherent case cannot show what would be true in a possible situation, so its support lapses.",
         "Imagined cases need not be real, but they must be coherent if they are to show what is possible.",
         "Losing one piece of support does not refute a theory; other reasons may still support it.",
         "Being able to describe a scenario in words does not show that the scenario is possible."],
        "Ask whether the imagined situation can be described without contradicting itself."),
      mk("gyges", 2, "intermediate", "The ring of Gyges",
        "In Glaucon's story of the ring of Gyges (Republic 359c–360d), what does the ring change about the wearer's situation?", 0,
        ["It removes the risk that unjust acts will be detected and punished.",
         "It changes what the wearer wants, so injustice loses its attraction.",
         "It establishes that anyone who wore it would in fact behave unjustly.",
         "It shows that justice has no value apart from its consequences."],
        ["Invisibility strips away detection and its consequences, and with them any check on the wearer's power.",
         "The story keeps the wearer's ordinary desires fixed; that is what makes the case a test.",
         "Glaucon does offer it as evidence, but for a view he is presenting rather than holding, and evidence for a claim is not proof of it.",
         "The story sharpens the question of justice's value; much of the rest of the Republic is Socrates' answer."],
        "Ask what invisibility takes away and what it leaves in place."),
      mk("equilibrium", 3, "intermediate", "Reflective equilibrium",
        "A moral principle conflicts with a carefully considered judgment about an urgent rescue. How does reflective equilibrium approach the conflict?", 2,
        ["Keep the principle and explain the conflicting judgment away as a bias.",
         "Keep the judgment and drop the principle, since cases are more reliable.",
         "Weigh the reasons for each and revise whichever the reasons tell against.",
         "Suspend judgment on both until a theory with no conflicting cases appears."],
        ["The method treats principles as revisable; they do not automatically win.",
         "Particular judgments are revisable too; the method gives neither side automatic priority.",
         "Judgments and principles are adjusted in the light of each other, according to the reasons for each.",
         "The method works through conflicts; it does not wait for a theory that faces none."],
        "Neither the principle nor the judgment is automatically safe from revision."),
      mk("cases", 3, "intermediate", "Testing a revision",
        "Having allowed a broken appointment for an urgent rescue, a philosopher asks whether skipping it to watch television is also allowed. Why ask?", 1,
        ["To show that admitting one exception commits us to admitting the next.",
         "To check that the revised principle tracks the weight of the rival reason.",
         "To show that the original promise created no obligation in either case.",
         "To confirm that the two cases deserve the same moral verdict."],
        ["The point of the comparison is that some exceptions are warranted and others are not.",
         "A good revision should distinguish serious competing reasons from trivial ones, not just fit one case.",
         "Both cases assume the promise created a real reason; the question is what can outweigh it.",
         "The cases are chosen because they differ in the weight of the competing consideration."],
        "Ask whether the reason for the first exception also applies to the second case."),
      mk("protanto", 3, "intermediate", "Pro tanto reasons",
        "The rescuer was justified in missing the appointment but still owes the friend an apology. Which idea best explains both judgments?", 0,
        ["The promise gave a pro tanto reason that was outweighed, not erased.",
         "The promise lapsed once the rescue became necessary, so nothing remains owed.",
         "The rescuer acted wrongly after all, which is why an apology is owed.",
         "The apology is mere courtesy, owed whether or not any promise was made."],
        ["An outweighed reason still has force, which is why something remains owed to the friend.",
         "If the promise had simply lapsed, there would be no residue to explain the apology.",
         "The case stipulates that missing the appointment was justified; whether the friend was nonetheless wronged is debated, but the apology does not show the act was impermissible.",
         "The apology is owed because of the broken promise; without it there would be nothing to apologize for."],
        "Distinguish a reason's presence from its decisiveness."),
      mk("wide", 3, "intermediate", "Wide reflective equilibrium",
        "Why might a set of moral beliefs that fit together perfectly still fall short of what wide reflective equilibrium aims at?", 1,
        ["Because coherence among beliefs is irrelevant to whether they are justified.",
         "Because a coherent set may encode prejudice that rival views would expose.",
         "Because coherence is reached only by giving up considered judgments.",
         "Because equilibrium forbids revising the judgments one started with."],
        ["Coherence matters to the method; the point is that it is not enough on its own.",
         "Bringing in rival theories and background beliefs supplies criticism from outside the starting set.",
         "Coherence can be reached by revising principles as well as judgments; nothing must be given up wholesale.",
         "The method allows initial judgments to be revised; that is part of its point, not something it forbids."],
        "Ask how the inquiry exposes a coherent prejudice to criticism."),
      mk("interpretation", 4, "intermediate", "Interpretation and evaluation",
        "A reader explains Socrates' position accurately and then finds a serious objection to it. What follows?", 1,
        ["The interpretation must have been inaccurate, or the objection would not arise.",
         "The reader has understood the position and found a reason to doubt it.",
         "The reader should revise the interpretation until the objection disappears.",
         "The objection is unfair, since interpretive charity requires agreement."],
        ["An accurately understood argument can still fail; objections are not evidence of misreading.",
         "Understanding a view and evaluating it are separate achievements, and both have occurred.",
         "Charity seeks the strongest reading the evidence supports, not a reading immune to objection.",
         "Charity asks for a fair reading, not for assent to the author's conclusions."],
        "Understanding a view and agreeing with it are different achievements."),
      mk("reconstruct", 4, "intermediate", "Reconstruction and attribution",
        "An editor adds a premise that strengthens an ancient argument but has no support in the text. How should the result be presented?", 1,
        ["As the author's position, since charity favors the strongest reading.",
         "As a reconstruction, kept separate from what the author argued.",
         "As a translation, since it renders the author's argument more clearly.",
         "As a refutation of the author, since the original argument was weaker."],
        ["Charity is answerable to the textual evidence, and here the evidence is lacking.",
         "The improvement may be valuable, but its status as a reconstruction must be clear.",
         "Adding a premise goes beyond translating what the author wrote.",
         "A stronger version of an argument does not refute the original; it is a different argument."],
        "Separate the merit of an argument from evidence of its origin."),
      mk("crito", 5, "intermediate", "Interpreting before evaluating",
        "In the Crito, the Laws argue that by living in Athens when he was free to leave, Socrates agreed to abide by its judgments. What must a reader settle before evaluating this argument?", 0,
        ["What kind of agreement the Laws claim, since none was made in words.",
         "Whether Athenian law was just, since only just laws can bind citizens.",
         "Whether modern readers find social-contract theories persuasive.",
         "Whether the argument is valid, since validity fixes what it means."],
        ["The Laws appeal to an agreement shown by conduct, so its nature must be understood before it is assessed.",
         "That is a question of evaluation, and it presupposes we know what the Laws are claiming.",
         "Modern opinion may matter to evaluation, but it does not tell us what the text argues.",
         "Validity is assessed once the argument's premises are understood; it does not fix their meaning."],
        "Ask what the argument claims before asking whether it succeeds."),
      mk("transfer", 5, "intermediate", "Cumulative methodological judgment",
        "A philosopher holds that courage is acting without fear. A colleague describes a firefighter who enters a burning house while terrified. If the case is coherent and the act courageous, what has been shown?", 1,
        ["That fear is a necessary condition of courage.",
         "That acting without fear is not necessary for courage.",
         "That courage is best defined as acting well despite fear.",
         "That courage cannot be given any general definition."],
        ["One courageous act with fear does not show that every courageous act involves fear.",
         "The definition made the absence of fear a requirement; a courageous act with fear shows it is not one.",
         "The case defeats one definition but does not establish this rival, which needs its own reasons.",
         "A failed definition shows that one account is wrong, not that none can succeed."],
        "Ask what a counterexample shows about a general claim, and what it leaves open.", true),
      mk("scope", 5, "intermediate", "Refuting and establishing",
        "A counterexample defeats one theory of courage, and its author favors a rival. What is still needed to establish the rival?", 0,
        ["Positive reasons for the rival beyond the defeat of the first theory.",
         "More counterexamples to the first theory, to make its refutation final.",
         "Nothing further, since the rival is the only alternative on the table.",
         "A demonstration that the counterexample was not merely imagined."],
        ["Defeating one theory leaves several alternatives open; the rival must earn its place.",
         "The first theory's refutation is not the issue; the rival's support is.",
         "Other definitions remain possible even if no one has yet proposed them.",
         "Imagined cases can be legitimate counterexamples if they are coherent."],
        "Eliminating one option need not leave only one.")
    ];
    const retiring = chapter.checks.filter(q => q.id !== "intro-03-ed2-sufficient");
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...retiring];
    window.PHILOSOPHY_PRE_EDITORIAL_FEEDBACK = window.PHILOSOPHY_PRE_EDITORIAL_FEEDBACK || {};
    window.PHILOSOPHY_PRE_EDITORIAL_FEEDBACK[kept.id] = kept.feedback;
    chapter.checks = fresh;
  }
  // END editorial revision intro-03
  // BEGIN editorial revision intro-08 (December 10)
  // Prose kept, with two corrections (the prisoners' threat at 517a; the reading's translation attribution).
  // The question set is replaced because every key was the longest, most qualified option and most distractors were
  // implausible absolutes. Superseded items move unchanged into retiredChecks; replacements carry "-ed2-" IDs.
  // The rendered chapter before this block is kept in PHILOSOPHY_PRE_TEXTBOOK["intro-08"].
  {
    const id = "intro-08";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(chapter));
    const replaceIn = (section, from, to) => {
      const paragraphs = chapter.sections[section][1];
      const i = paragraphs.findIndex(p => p.includes(from));
      if (i < 0) throw new Error("intro-08 revision: text not found: " + from);
      paragraphs[i] = paragraphs[i].replace(from, to);
    };
    replaceIn(5, "They may even turn hostile toward anyone who tries to free them.",
      "Socrates goes further: if they could lay hands on the one who tried to free them and lead them up, they would kill him (517a).");
    chapter.primaryReading = { ...chapter.primaryReading,
      citation: "Plato, Republic VI 506d–511e and VII 514a–521b; especially 509b, 510b–511e, 518b–d and 519c–520e. The linked reading page gives Greek and English with Stephanus numbers but does not name its translator; the Jowett translation in the references is a public-domain alternative." };
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed2-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("context", 0, "foundational", "The Republic's argumentative setting",
        "Socrates introduces the Cave as an image of our nature with and without education (514a). Within the Republic's argument, which question does it chiefly serve?", 1,
        ["How citizens can be brought to accept rulers they did not choose.",
         "What understanding rulers would need, and how it could be gained.",
         "Whether perception can ever give knowledge of the physical world.",
         "Why the Athenians were wrong to put Socrates to death."],
        ["That concern belongs elsewhere in the Republic, with the founding myth of Book III; the Cave concerns education.",
         "The Cave follows the proposal that philosophers rule and asks what their education must achieve.",
         "The Cave is often read that way in isolation, but in the Republic it serves the argument about rulers' education.",
         "The story alludes to Socrates' fate, but that allusion is not the question the image is introduced to answer."],
        "Connect the Cave to the questions about rulers and education that come just before it."),
      mk("ship", 0, "foundational", "Expertise and authority",
        "What does the ship analogy in Book VI contribute to the argument that leads into the Cave?", 2,
        ["It argues that sailors should elect their most skilled member as captain.",
         "It shows that practical crafts like navigation rank below philosophy.",
         "It separates winning control of the ship from knowing how to steer it.",
         "It shows that a city, like a ship, needs a single owner to direct it."],
        ["The analogy says nothing in favor of election; the crew's choices are part of what goes wrong.",
         "Navigation is used as a model of genuine expertise, not as something inferior.",
         "The sailors gain control by persuasion and force; the true navigator has the knowledge but looks useless to them.",
         "The shipowner in the analogy is not the expert; ownership is not what the image recommends."],
        "Compare getting a position of power with knowing what the job is for."),
      mk("sun", 1, "foundational", "The Sun analogy",
        "In the Sun analogy (506d–509c), the sun is to sight and visible things as what is to knowledge and intelligible things?", 3,
        ["The mind's own power of reasoning.",
         "The Forms that the mind comes to know.",
         "The opinions formed through the senses.",
         "The Good, as source of intelligibility."],
        ["Reasoning corresponds to the eye, the faculty that sees, not to the source of light.",
         "The Forms correspond to the visible objects that light makes available, not to the sun.",
         "Opinion belongs to the visible realm; the analogy places its counterpart of the sun beyond that realm.",
         "As the sun makes things visible to the eye, the Good is presented as making things intelligible to the mind."],
        "Ask what the sun does for seeing, and what the Good would do for understanding."),
      mk("beyond", 1, "intermediate", "The Good and being",
        "Besides making the objects of knowledge known, what does Socrates say at 509b that the Good gives them?", 0,
        ["Their being and essence.",
         "Their visibility to the eye.",
         "Their capacity to change.",
         "Their usefulness to the city."],
        ["As the sun gives visible things growth as well as visibility, the Good gives known things their being.",
         "Visibility is what the sun gives to visible things; the Good's counterpart concerns intelligibility and being.",
         "The passage says nothing of change; the objects of knowledge are, if anything, unchanging.",
         "The passage concerns the Good's relation to what is known, not civic usefulness."],
        "Recall the two things the sun gives to visible things, and carry both across the analogy."),
      mk("pluralist", 1, "intermediate", "A pluralist objection",
        "Which statement best captures the pluralist objection to the Sun analogy discussed in the chapter?", 0,
        ["Explanation and value may not trace back to one single principle.",
         "The analogy fails because the Good does not literally give off light.",
         "Plato gives no reason to think that knowledge is possible at all.",
         "The Good, unlike the sun, cannot be observed and so cannot be known."],
        ["The pluralist doubts that proving a theorem and judging a friendship answer to one principle.",
         "No one reads the analogy literally; the objection concerns the structure it proposes, not its imagery.",
         "The pluralist can grant that knowledge is possible while denying that it has a single source.",
         "The pluralist need not deny that the Good can be known; the doubt is that one principle explains everything."],
        "Suggesting that one principle explains everything is not the same as proving that it must."),
      mk("line", 2, "intermediate", "Dianoia and noesis",
        "On the Divided Line (509d–511e), what separates dianoia (discursive thought) from noesis (intellection)?", 1,
        ["Dianoia concerns things we see, while noesis concerns things grasped only by the mind.",
         "Dianoia reasons down from assumptions; noesis questions the assumptions themselves.",
         "Dianoia relies on argument, while noesis dispenses with argument altogether.",
         "Dianoia belongs to mathematics, while noesis belongs to astronomy and physics."],
        ["Both belong to the intelligible half of the Line; the visible half holds eikasia and pistis.",
         "Thought takes its hypotheses as starting points; dialectic treats them as steps toward an unhypothetical principle.",
         "Socrates describes dialectic as an activity of reasoning, so this reading has no support in the passage.",
         "Mathematics is Socrates' example of dianoia; dialectic is not assigned to the natural sciences."],
        "Compare reasoning from assumptions with asking why those assumptions deserve trust."),
      mk("diagram", 2, "foundational", "Images in mathematical reasoning",
        "A geometer reasons with a drawn triangle whose sides are slightly crooked. What does the Line passage take the proof to be about?", 1,
        ["The drawn figure, approximately, since its sides are close enough.",
         "The triangle itself, which the drawing only helps the mind think of.",
         "The geometer's mental picture of the figure, formed by imagination.",
         "Nothing real, since no perfect triangle could be drawn anywhere."],
        ["The proof would then hold only approximately, but its conclusion is exact; it concerns something else.",
         "Socrates says geometers use visible figures while thinking about what those figures resemble.",
         "The passage says the objects of proof are grasped by thought, not by any figure, drawn or imagined.",
         "That the triangle cannot be drawn perfectly is the point: the proof concerns what no drawing captures."],
        "Ask what the drawing helps with, and what the proof is actually about."),
      mk("ratio", 2, "intermediate", "A puzzle about the Line",
        "If each part of the Line is divided in the same ratio as the whole, the two middle segments come out equal. What does this show?", 2,
        ["That Plato took belief and mathematical thought to be equally reliable.",
         "That the construction is flawed, since every level ought to differ.",
         "That the equality follows from the construction, while its significance is left open.",
         "That all four segments are equal, so the hierarchy collapses."],
        ["The geometry alone cannot show what Plato meant; that needs textual argument.",
         "The equality follows from the construction Socrates describes, so it is not an error in it.",
         "The equality is a mathematical consequence; whether Plato intended it to mean anything remains disputed.",
         "Only the middle two segments are equal; the outer ones differ unless the original ratio is one to one."],
        "A fact about the lengths is one thing. What Plato means by it is another."),
      mk("prediction", 3, "foundational", "Prediction and explanation",
        "Some prisoners win honors for predicting which shadow will come next. On the chapter's reading, what do they lack?", 3,
        ["Any true beliefs at all about what passes in front of them.",
         "Reliable predictions, since their method is unsound.",
         "The capacity to learn, since they have never left the cave.",
         "An understanding of what produces the shadows and why."],
        ["Their predictions can be correct; the chapter allows them real if limited achievements.",
         "The story grants that their predictions succeed; success at prediction is not what they lack.",
         "Socrates insists the capacity is present in every soul (518c); what is missing is its direction.",
         "They track patterns without grasping the objects, fire and layout on which the shadows depend."],
        "Compare predicting the shadows with understanding what makes them."),
      mk("adjustment", 3, "foundational", "Resistance to understanding",
        "When first turned toward the fire, the freed prisoner thinks the shadows clearer than the things casting them. What does this detail suggest?", 2,
        ["That his judgment is sound, since he knows his own experience best.",
         "That painful experiences are a reliable sign that one is learning.",
         "That a better position can seem worse before one can make use of it.",
         "That the things he now sees are less real than the shadows."],
        ["His confidence rests on habit; the story uses it to show how familiarity can mislead.",
         "The chapter warns that discomfort accompanies error as easily as learning.",
         "Exposure to a better standpoint is not yet understanding of it; the capacity must adjust first.",
         "The story presents the reverse: the objects are more real, and his judgment is misled by habit."],
        "Ask why seeing something new doesn't mean understanding it at once."),
      mk("readings", 3, "intermediate", "Readings of the ascent",
        "Which statement expresses a metaphysical reading of the ascent rather than an epistemological or educational one?", 0,
        ["Appearances depend on more basic realities, and the ascent tracks that dependence.",
         "The prisoner's grounds for belief become steadily better at each stage of the climb.",
         "The prisoner's capacities to see and to understand are gradually reshaped.",
         "The prisoner ends up with far more information than those who stayed behind."],
        ["The metaphysical reading concerns what depends on what, not only how well the prisoner is placed to know it.",
         "This concerns the quality of his grounds for belief, which is the epistemological reading.",
         "This concerns the transformation of his abilities, which is the educational reading.",
         "The chapter rejects reading the ascent as a mere gain in information on any of the three readings."],
        "Ask what the metaphysical reading adds beyond better grounds and better abilities."),
      mk("turning", 4, "foundational", "Education as turning",
        "Which view of education does the image of turning the soul (518b–d) reject?", 3,
        ["That learning can at first be painful and resisted.",
         "That mathematics belongs in the training of future rulers.",
         "That some pupils understand more quickly than others.",
         "That education puts knowledge into souls that lack it."],
        ["The image accepts this: the prisoner's pain and resistance are part of the story, not what it rejects.",
         "The curriculum Socrates goes on to describe is largely mathematical.",
         "The passage says nothing against differences in aptitude; Book VII selects for them.",
         "Socrates compares that view to putting sight into blind eyes; the capacity is there and needs turning."],
        "Compare adding a power the soul lacks with turning a power it already has."),
      mk("skill", 4, "intermediate", "Intellect and orientation",
        "Socrates notes that clever but wicked people see sharply whatever they turn their minds to (518e–519a). What does this support?", 0,
        ["That the power to reason does not settle the ends it will serve.",
         "That intelligence and virtue are, in the end, one and the same capacity.",
         "That clever people should be barred from education altogether.",
         "That wickedness comes from a lack of intelligence."],
        ["The clever rogue reasons well toward bad ends, so education must also turn the soul toward the right objects.",
         "The example tells against this: the rogue has intelligence without virtue.",
         "Socrates' response is to turn such natures early, not to deny them education.",
         "The rogue's problem is not dullness; his sight is sharp but badly directed."],
        "Ask whether being good at reasoning tells you what the reasoning should be used for."),
      mk("dialectic", 4, "intermediate", "Refutation and formation",
        "Why does Socrates postpone the study of dialectic until later in life (537e–539d)?", 2,
        ["Because young minds cannot yet follow the abstract arguments dialectic requires.",
         "Because dialectic should be reserved for those already in office.",
         "Because refuting beliefs can unsettle people before better ones are found.",
         "Because older people are less likely ever to change their minds."],
        ["The young have just spent years on demanding mathematics; the worry is not their ability but what refutation does to them.",
         "Dialectic is part of the training that precedes office, not a privilege of holding it.",
         "Young people who learn to refute may abandon inherited convictions and gain nothing sound in their place.",
         "The worry concerns what refutation does to the young, not how flexible the old are."],
        "Think about what is left after a refutation takes beliefs away."),
      mk("return", 5, "intermediate", "The argument for return",
        "Glaucon asks whether compelling the philosophers to rule wrongs them. Which premise does Socrates' reply (519c–520e) supply beyond their knowledge?", 1,
        ["That ruling is in fact the most pleasant life open to them.",
         "That those formed by the city's education owe it a return.",
         "That ordinary citizens could not govern themselves at all.",
         "That knowing more makes a person morally better than others."],
        ["Socrates concedes the philosophers would prefer contemplation; the argument does not appeal to pleasure.",
         "The philosophers were educated by and for the city, so justice asks them to take their turn.",
         "The reply does not rest on this; even if true, it would not yet establish what the philosophers owe.",
         "The argument concerns obligations arising from benefit, not a ranking of persons by moral worth."],
        "Look for a premise about the philosophers' relationship to the city, not their knowledge."),
      mk("liberal", 5, "intermediate", "A political objection",
        "A critic grants that the city educated its philosophers and that they owe some contribution, but says the duty could be met by teaching or advising instead. Which claim does the critic contest?", 2,
        ["That the philosophers benefited from the city's education.",
         "That those who benefit owe some contribution in return.",
         "That the city may compel this particular form of contribution.",
         "That the city needs competent people in public office."],
        ["The critic grants this explicitly, so it is not the point in dispute.",
         "The critic grants that some contribution is owed, so this is not contested.",
         "The objection targets the means: compulsory political service rather than some other contribution.",
         "The objection can accept that competent officials are needed and still reject compulsion."],
        "Find the one premise the critic rejects, while accepting the rest."),
      mk("authority", 5, "intermediate", "Knowledge and legitimacy",
        "Someone convinced they have escaped the cave claims a right to direct others. On the chapter's account, what more would be needed?", 2,
        ["Nothing more, provided their conviction is sincere and strongly felt.",
         "Evidence that they know more, which would itself justify their authority.",
         "Evidence that they know more, and a separate case for political authority.",
         "Only proof that the beliefs they have left behind were mistaken from the start."],
        ["Sincerity is not evidence; the chapter says a claim to have escaped ignorance is not proof of it.",
         "Knowledge, even when real and shown, does not by itself confer a right to govern; that needs a further justification.",
         "Epistemic authority must be shown, and even then legitimate political authority needs further argument.",
         "Showing old beliefs false does not show the new ones true, nor that anyone should be ruled by them."],
        "Separate evidence that someone understands more from a reason to let them rule."),
      mk("descartes", 6, "intermediate", "Plato and Descartes",
        "Which comparison between the Cave and Descartes' wax example (Chapter 7) does the chapter support?", 1,
        ["Both raise doubts about whether an external world exists at all.",
         "Both look past immediate appearances, but within different projects.",
         "Both use the image of light to explain how the Forms are known.",
         "Both seek a certainty that no deceiving power could overturn."],
        ["Descartes raises such doubts elsewhere in the Meditations, but the Cave never doubts that a world exists beyond appearances.",
         "Each directs attention beyond what appears, but Plato's concern is the Good and education, Descartes' is certainty.",
         "Descartes' wax example does not involve the Forms, which belong to Plato's metaphysics.",
         "That aim belongs to Descartes' Meditations, not to the Cave."],
        "Find what both thinkers share, and where their aims differ."),
      mk("transfer", 6, "intermediate", "Applying the allegory responsibly",
        "A person abandons a familiar news source for another without comparing their reliability, and describes the change as leaving the cave. What does the allegory warrant here?", 2,
        ["That the new source is probably better, since leaving took courage.",
         "That the old source was unreliable, since the person outgrew it.",
         "That the switch, by itself, shows nothing about which source is better.",
         "That the person has risen from belief to thought on Plato's Line."],
        ["Courage and novelty do not establish reliability; a person can move into another restricted view.",
         "Leaving a source is not evidence against it; its record has to be assessed directly.",
         "The experience may feel like a reorientation, but better understanding must be shown with reasons others can check.",
         "The Line's stages concern kinds of cognition, not a change of news source."],
        "Ask what the analogy can't show without independent evidence.", true)
    ];
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END editorial revision intro-08
  // BEGIN editorial revision intro-02 (December 10)
  // Prose, reading and table kept. Question set replaced: 15 of 16 keys were the longest, most qualified option and
  // most distractors were implausible absolutes. Superseded items move unchanged into retiredChecks; replacements
  // carry "-ed3-" IDs. The rendered chapter before this block is kept in PHILOSOPHY_PRE_TEXTBOOK["intro-02"].
  {
    const id = "intro-02";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(chapter));
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed3-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("examined", 0, "foundational", "The examined life",
        "What does the chapter mean by an examined life?", 2,
        ["A life in which no decision is made until the relevant disputes are settled.",
         "A life given mainly to the formal study of philosophical texts.",
         "A life whose important beliefs and choices stay open to evaluation.",
         "A life in which inherited values are set aside for one's own."],
        ["The chapter says examination does not mean perpetual doubt; we often have to act before disputes are settled.",
         "Formal study is one form of examination, but the chapter's account is broader than that.",
         "The emphasis is on keeping beliefs, values and choices responsive to reasons.",
         "Examination may confirm inherited values as well as revise them; rejecting them is not the aim."],
        "Think about weighing reasons, not doubting everything."),
      mk("ends", 0, "foundational", "Ends and means",
        "Which question examines an end rather than the means to it?", 2,
        ["Which argument would best persuade the committee to award the honor?",
         "Is this the quickest way to win the honor?",
         "Is the honor worth making the center of one's working life?",
         "Which habits make recognition of this kind more likely?"],
        ["This asks how to obtain the honor, taking its value for granted.",
         "Speed is a matter of means; the question takes the value of the honor for granted.",
         "This asks whether the goal deserves its place, which is a question about ends.",
         "This predicts what will bring recognition, so it is still a question about means."],
        "Ask which question leaves the value of the goal open."),
      mk("apology", 1, "foundational", "The Apology",
        "What does the title of Plato's Apology refer to?", 0,
        ["A defense speech: Socrates' defense at his trial.",
         "Socrates' expression of regret for his conduct.",
         "An official record of the trial kept by the court.",
         "Plato's apology for writing about his teacher."],
        ["The Greek apologia means a speech in one's defense, and the work presents Socrates' defense.",
         "The English sense of regret is misleading here; Socrates does not apologize in that sense.",
         "The work is Plato's literary presentation, not a court transcript.",
         "The title concerns Socrates' defense, not anything Plato says about himself."],
        "Think about what Socrates is doing in court."),
      mk("sources", 1, "foundational", "Plato's Socrates and the historical Socrates",
        "Why does the chapter distinguish Plato's Socrates from the historical Socrates?", 2,
        ["Because Plato's dialogues are known to be largely invented.",
         "Because Xenophon's account is more reliable than Plato's.",
         "Because a literary portrait, however valuable, is not a transcript.",
         "Because Socrates left his own account, which differs from Plato's."],
        ["The chapter does not claim this; Plato's portrait remains a central source that must be interpreted.",
         "The sources differ, but the chapter does not rank Xenophon above Plato.",
         "Plato's dialogues are invaluable evidence, but they cannot be read as word-for-word records.",
         "Socrates wrote nothing; we know him only through Plato, Xenophon and others."],
        "Ask what kind of evidence a dialogue written by Plato gives us."),
      mk("oracle", 2, "foundational", "Recognizing ignorance",
        "Two people lack the answer to a question, but only one realizes it. On the Apology's account, what advantage does she have?", 1,
        ["She can be confident that the answer cannot be found.",
         "She knows where her knowledge ends, and can begin to inquire.",
         "None, since neither can answer and both are equally ignorant.",
         "She can be sure that the other person's answer is wrong."],
        ["Recognizing that she lacks an answer does not show that no one can find one.",
         "Not mistaking ignorance for knowledge is the small but real wisdom the oracle story describes.",
         "Their situations differ: one mistakes ignorance for knowledge and the other does not.",
         "Knowing her own limits gives her no special insight into whether the other's answer is right."],
        "Compare knowing the answer with knowing that you don't have it."),
      mk("humility", 2, "foundational", "Intellectual humility",
        "Which attitude does the chapter describe as intellectual humility?", 1,
        ["Withholding belief on any question where informed people disagree.",
         "Holding a view as firmly as the reasons allow, while open to revision.",
         "Deferring to anyone who has more experience of the subject.",
         "Treating one's own convictions as no better grounded than anyone else's."],
        ["Disagreement is a reason to reconsider, but the chapter does not require suspending belief whenever it occurs.",
         "Humility is a matter of fitting confidence to the available reasons and staying open to evidence.",
         "The chapter says humility does not mean deferring to everyone; experience is not always better reasons.",
         "Some convictions are better grounded than others; humility does not require pretending otherwise."],
        "Ask how firmly to hold a view, given how good the evidence is."),
      mk("craft", 2, "intermediate", "The scope of expertise",
        "What is Socrates' criticism of the craftspeople in the oracle narrative (Apology 21b–23b)?", 1,
        ["That what they knew of their crafts was not genuine knowledge at all.",
         "That they took their real expertise to extend to weightier matters.",
         "That they could not explain the meaning of what they made.",
         "That they claimed to know what the oracle had meant."],
        ["Socrates grants that they knew things he did not; their craft knowledge was real.",
         "The fault is stretching justified confidence beyond the domain where it was earned.",
         "That is his complaint about the poets, who produce fine work without being able to explain it.",
         "The craftspeople make no claim about the oracle; interpreting it is Socrates' own task."],
        "Identify what the craftspeople really did know, and where they went wrong."),
      mk("soul", 3, "foundational", "The care of the soul",
        "At Apology 29d–30b, what does Socrates criticize his fellow Athenians for?", 1,
        ["Pursuing wealth and honor, which he regards as worthless.",
         "Caring more for wealth and honor than for wisdom and their souls.",
         "Failing to share their wealth with the poor and with the city itself.",
         "Neglecting the gods for the sake of their private affairs."],
        ["Socrates does not call wealth worthless; his complaint concerns the order of their priorities.",
         "He asks them to reconsider what they value most, putting wisdom and the soul first.",
         "The passage concerns the ordering of what people care about, not a call for redistribution.",
         "Piety is at issue in the trial, but this passage concerns neglect of wisdom and the soul."],
        "Ask whether Socrates rejects external goods or reorders them."),
      mk("wealth", 3, "foundational", "Possessions and their use",
        "The chapter imagines two equally wealthy people who use their money in very different ways. What does the example show?", 3,
        ["That wealth is in itself a hindrance to anyone trying to live well.",
         "That generous people tend in time to become wealthy.",
         "That generous use of wealth is what makes a person good.",
         "That the use of possessions depends on judgment and character."],
        ["The example shows nothing against wealth; one of the two uses it well.",
         "The example concerns how wealth is used, not how it is acquired.",
         "The example concerns how character shapes the use of wealth, not what makes a person good.",
         "Since the wealth is the same and the uses differ, what differs is the person's judgment and character."],
        "Compare having something with using it well."),
      mk("external", 3, "intermediate", "The limits of an argument",
        "Which conclusion would need more argument than the wealth example provides?", 2,
        ["That character matters to how wealth is used.",
         "That wealth can be used well or badly.",
         "That wealth contributes nothing to a good life.",
         "That the same wealth can serve different ends."],
        ["This is exactly what the example illustrates, so it needs no further argument.",
         "The two people's different conduct shows this directly.",
         "The example shows that judgment matters to how wealth is used; showing that wealth adds nothing would need a separate argument. Aristotle, for instance, gives external goods a role.",
         "This follows from the example, since the two use the same wealth for different purposes."],
        "Find the claim that says more than the reason given supports."),
      mk("courage", 4, "intermediate", "Testing a definition",
        "Someone says all persistence is courageous, then agrees that persisting in a pointless and dangerous stunt is not. What follows?", 1,
        ["That persistence has nothing whatever to do with being courageous.",
         "That the claim and the judgment cannot both stand as stated.",
         "That courage must require a worthwhile goal.",
         "That the person's judgment about the stunt must be the mistake."],
        ["One counterexample limits the general claim; it does not show persistence is irrelevant to courage.",
         "The case is persistence without courage, so the unrestricted claim conflicts with the person's own judgment.",
         "That is one possible revision, but the conflict alone does not establish it.",
         "Either commitment could be revised; nothing shows that the particular judgment is the one at fault."],
        "Compare the general rule with the case the person admits is an exception."),
      mk("repair", 4, "intermediate", "Learning from an objection",
        "Someone finds that \"all persistence is courageous\" conflicts with their judgment that a pointless, dangerous stunt is not courageous. What response does the chapter suggest?", 2,
        ["Adopt the first alternative definition that avoids the stunt case.",
         "Drop the inquiry, since courage evidently resists definition.",
         "Decide which commitment to revise, then test the result on further cases.",
         "Keep the original claim, since it was stated first and is widely held."],
        ["Avoiding one counterexample is not enough; the new definition needs its own testing.",
         "One failed definition does not show that none can succeed; the Laches itself keeps inquiring.",
         "An objection can guide the search for a better account, which must then face new cases.",
         "Being stated first or widely held does not protect a claim from a counterexample."],
        "Ask what the objection shows, and what it leaves open."),
      mk("critoscope", 5, "intermediate", "Principle and application",
        "Someone accepts the Crito's principle that one must not return injustice for injustice, yet thinks Socrates should have escaped. What do they dispute?", 1,
        ["Whether one may ever return injustice for injustice.",
         "Whether escaping would itself be an act of injustice.",
         "Whether Socrates' conviction was in fact unjust.",
         "Whether staying alive matters to living well."],
        ["They accept that principle, so it is not what they dispute.",
         "The principle forbids escape only if escape is unjust, and that further claim is what they deny.",
         "Both sides can agree the conviction was unjust; the question is what follows for escape.",
         "Socrates holds that living well, not merely living, is what counts (48b); the dispute here is whether escape is unjust."],
        "Ask whether the disagreement is about the principle or about applying it here."),
      mk("tension", 5, "intermediate", "Apology and Crito",
        "Which apparent tension between the Apology and the Crito does the chapter discuss?", 0,
        ["He would defy an order to stop philosophizing, yet will not flee his sentence.",
         "He praises free speech at his trial, yet urges silence in his prison cell.",
         "He calls death nothing to fear, yet asks Crito to help him avoid it.",
         "He condemns the Laws at his trial, yet speaks on their behalf in prison."],
        ["The chapter asks how willingness to disobey one command fits with his refusal to escape.",
         "Socrates does not urge silence in the Crito; he continues to reason with his friend.",
         "It is Crito who urges escape; Socrates declines.",
         "The Apology does not condemn the Laws; the Crito's speech for them is not a reversal."],
        "Compare what Socrates says he would refuse to do with what he refuses to do in prison."),
      mk("action", 5, "intermediate", "Acting under uncertainty",
        "How does the chapter describe acting reflectively when a decision cannot wait for certainty?", 1,
        ["Postpone the action until the uncertainty has been removed.",
         "Act on the best reasons available while staying open to correction.",
         "Rely on settled principles to make the judgment for one.",
         "Follow one's first impression, since reflection takes time."],
        ["The chapter notes that circumstances often do not allow us to wait for certainty.",
         "Commitment and revisability can coexist: one acts on reasons without treating them as beyond correction.",
         "The chapter stresses that even examined principles need judgment in application.",
         "Reflection need not be slow, and a first impression is not yet a reason."],
        "Ask how to act well without waiting for a guarantee."),
      mk("life", 6, "intermediate", "Interpreting Apology 38a",
        "A thoughtful caregiver lives well without engaging in formal philosophical dialogue. Which interpretation of 38a does the case most directly challenge?", 1,
        ["That philosophy is valuable only as a means to living well.",
         "That only a life of explicit philosophical dialogue is worth living.",
         "That reflection can take forms other than formal argument.",
         "That Socrates was explaining why his own vocation mattered so much to him."],
        ["The case says nothing about why philosophy is valuable; it concerns whether every good life needs it.",
         "The caregiver appears to live well without such dialogue, so the strong reading faces a counterexample.",
         "This is the defender's reply to the case, not the view the case challenges.",
         "This narrower reading is untouched by the case; it is one way of avoiding the objection."],
        "Find the reading that says every good life requires something the caregiver lacks."),
      mk("worth", 6, "intermediate", "Value and moral standing",
        "Why does valuing philosophical inquiry not imply that people with little opportunity to pursue it are worth less?", 1,
        ["Because philosophy is no more valuable than any other human activity.",
         "Because an activity's value is not the worth of the people pursuing it.",
         "Because anyone can reflect, so the opportunities are in fact equal for all.",
         "Because moral worth depends on effort, not on what one achieves."],
        ["The point does not require denying philosophy's value; one can value it highly.",
         "Activities can be valuable while the people who cannot pursue them keep equal moral standing.",
         "The chapter stresses that opportunities for sustained reflection are unequally distributed.",
         "That is a separate thesis about moral worth; the point needs only the distinction between activities and persons."],
        "Ask whether valuing an activity is the same as ranking people by it."),
      mk("transfer", 6, "intermediate", "Cumulative application",
        "A philosopher is confident of an ethical conclusion until a colleague shows that the argument rests on a false factual premise. What is the best response?", 2,
        ["Keep the conclusion, since one false premise seldom changes a considered view.",
         "Give up the conclusion, since an argument with a false premise shows nothing.",
         "Re-examine the premise and ask whether other reasons still support the view.",
         "Adopt the colleague's conclusion, since the colleague has found the flaw."],
        ["Confidence does not repair the premise; the support for the conclusion has to be reassessed.",
         "A flawed argument fails to establish its conclusion, but the conclusion may still be true on other grounds.",
         "This fits confidence to the remaining reasons, as intellectual humility asks.",
         "Finding a flaw in one argument does not establish a rival conclusion."],
        "Ask which part of the argument was challenged, and whether the rest still stands.", true)
    ];
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END editorial revision intro-02
  // BEGIN editorial revision intro-11 (December 10)
  // Section 6 rewritten in plainer terms: the necessary a posteriori is kept (no later chapter treats it), while the
  // contingent a priori and Quine's critique of analyticity become a short pointer ahead. Question set replaced
  // (16 of 17 keys were the longest, most qualified option). Superseded items move unchanged into retiredChecks;
  // replacements carry "-ed2-" IDs. The rendered chapter before this block is kept in PHILOSOPHY_PRE_TEXTBOOK["intro-11"].
  {
    const id = "intro-11";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK[id] = JSON.parse(JSON.stringify(chapter));
    if (!/^Necessity, analyticity/.test(chapter.sections[6][0])) throw new Error("intro-11 revision: unexpected section 6");
    chapter.sections[6] = ["Necessity, analyticity and the a priori after Kant", [
      "Later philosophy separates three questions that earlier discussions often ran together. Is a claim necessary: could it have been false? Is it a priori: can it be known without relying on experience as evidence for it? Is it analytic: true simply in virtue of what its words mean? (This semantic notion is broader than Kant's test of whether a predicate is contained in a subject concept.) Kant had already pried analyticity apart from apriority, as the last section showed. What he kept was the link between necessity and the a priori: necessity and strict universality, he says, are sure marks of a priori cognition (B3–4). Since the 1970s many philosophers have doubted that link too.",
      "The most influential challenge came from Saul Kripke's lectures Naming and Necessity (delivered in 1970, first published in 1972 and as a book in 1980). Consider the claim that water is H₂O. Chemists discovered it; no one could have worked it out by reflecting on the word \"water\" or on how water looks and tastes. So it is known a posteriori. Kripke argued that it is nonetheless necessary. On his view, both \"water\" and \"H₂O\" pick out the same substance in every possible situation we consider, and in fact they pick out the same substance; so there is no possible situation in which water is not H₂O. Kripke considered a substance with all the familiar marks of water but a different chemical structure, and his verdict is that it would not be water. Hilary Putnam's \"Twin Earth\" (1975) makes a parallel case with a whole planet whose watery liquid has a different composition. If these arguments succeed, a truth can be necessary and still be discoverable only by investigation.",
      "Notice what carries the argument. The chemistry tells us what water is made of; it does not by itself tell us that \"water\" works the way Kripke says, or that a substance's chemical makeup is essential to it. Those further premises belong to theories of reference and essence that Volume IV examines. Kripke also argued for the reverse combination, truths that are contingent yet knowable a priori, and W. V. Quine, in \"Two Dogmas of Empiricism\" (1951), questioned from another direction whether any sharp line between analytic and synthetic truths can be drawn. Both debates are best taken up once the theory of reference is in hand; nothing in this chapter depends on settling them.",
      "The lesson for now is to ask each question separately. Whether a claim could have been false, how it can be known, and whether it is true by meaning are different questions, and none of them is settled by how a particular person first came to believe the claim."
    ]];
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed2-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("origin", 0, "foundational", "Acquisition and justification",
        "Suppose all our concepts come from experience. Which of the following does the chapter say does not follow?", 0,
        ["That every proposition using those concepts must be justified by observation.",
         "That a concept such as \"triangle\" was acquired through some experience.",
         "That some experience is needed before one can think about triangles.",
         "That someone lacking the concept could not entertain any theorem that uses it."],
        ["Where a concept comes from is one question; what justifies a belief using it is another.",
         "This simply restates the supposition for one concept.",
         "If concepts come from experience, some experience precedes thinking with them; this follows.",
         "Entertaining a theorem requires its concepts, so this follows from the supposition."],
        "Which option moves from a claim about origin to a claim about something else?"),
      mk("acquisition", 0, "foundational", "Acquisition and present warrant",
        "Someone learned from a teacher that two even numbers always sum to an even number, and later came to understand the proof. What does the chapter conclude?", 1,
        ["Her belief stays testimonial, since that is how she first acquired it.",
         "How she acquired the belief does not fix what now justifies it.",
         "Her belief was not justified at all until she understood the proof.",
         "Her later memory of the proof makes the belief an empirical one."],
        ["The origin of a belief does not determine its only possible support; she now has the proof as well.",
         "The teacher's word, the proof and her memory are different possible sources of support.",
         "Testimony from a reliable teacher can justify a belief before one understands the proof.",
         "Relying on memory of a proof does not make the proof's grounds observational."],
        "List every source of support she has now."),
      mk("proof", 1, "foundational", "A priori proof",
        "What grounds the general conclusion that the sum of two even integers is even?", 1,
        ["Checking many pairs of even numbers and finding no exception.",
         "The definition of evenness and the steps of the proof.",
         "The authority of the mathematicians who first proved it.",
         "Experience of combining collections of physical objects."],
        ["Checking cases can support the claim, but no number of cases shows that it holds for all integers.",
         "The proof uses only what it is to be even and valid steps about arbitrary integers.",
         "Authority can transmit warrant, but the proof supplies grounds of its own that do not rest on authority.",
         "The proof makes no assumption about how physical objects behave."],
        "Ask what each step of the proof depends on: observation, or definitions and logic."),
      mk("mixed", 1, "intermediate", "Mixed warrant",
        "A botanist uses that theorem to conclude that two separately counted groups of trees, each with an even number, have an even total. Why is this conclusion not purely a priori?", 2,
        ["Because mathematics cannot, strictly speaking, be applied to physical things.",
         "Because the theorem itself becomes contingent when it is applied.",
         "Because it also depends on the counts and on the groups not overlapping.",
         "Because evenness belongs to the trees rather than to their number."],
        ["Mathematics applies to physical things all the time; the point is what else the conclusion depends on.",
         "Applying a theorem does not change its status; the conclusion depends on further premises.",
         "A valid inference carries its empirical premises' support along with it.",
         "Evenness is a property of the number of trees; the question concerns the grounds of the conclusion."],
        "List every premise the botanist's conclusion uses."),
      mk("certainty", 1, "intermediate", "Apriority and certainty",
        "Which claim about a priori justification does the chapter accept?", 1,
        ["A priori beliefs cannot be mistaken, since no experience is involved.",
         "One can reason without empirical premises and still make a mistake.",
         "A priori justification requires that no experience was needed to acquire the concepts.",
         "A belief counts as a priori if it feels certain to the one who holds it."],
        ["The chapter warns against defining apriority as infallibility; one can misapply a rule.",
         "A priori reasoning can go wrong through a slip or an overlooked counterexample.",
         "The chapter rejects this: experience may be needed to acquire concepts without being evidence for the claim.",
         "The distinction concerns the source and structure of warrant, not how certain a belief feels."],
        "Ask whether reasoning without experience guarantees reasoning without error."),
      mk("testimony", 1, "intermediate", "Testimony and the a priori",
        "A student accepts a theorem solely because a reliable mathematician asserts it. What does the chapter say about this case?", 2,
        ["The theorem has become an empirical truth for this particular student.",
         "The student has no justification until she works through the proof.",
         "The theorem may be knowable a priori; how to classify her warrant is disputed.",
         "The student's warrant is empirical, since it rests entirely on trust in a speaker."],
        ["How the student came to believe it does not change the theorem's own status.",
         "Testimony can justify belief, though the kind of justification it gives is debated.",
         "Whether a proposition is knowable a priori differs from whether this student's route to it is.",
         "Some accounts say this, but the chapter treats it as one side of an open dispute, not a settled answer."],
        "Ask whose grounds are being classified: the theorem's, the mathematician's, or the student's."),
      mk("wax", 2, "foundational", "Descartes' wax",
        "Which view does Descartes' wax example (Meditation II) most directly put under pressure?", 1,
        ["That the wax really does change its qualities when it is heated.",
         "That grasping the wax is just having its present sensory qualities.",
         "That material things such as wax exist independently of the mind.",
         "That innate ideas are explicitly present in the mind at birth."],
        ["The example assumes the wax changes; that is what makes it useful.",
         "The wax survives the loss of all its present qualities, so grasping it involves more than they supply.",
         "The example concerns how we understand bodies, not whether they exist.",
         "The wax passage is not about innate ideas in this explicit form."],
        "Ask what the wax example says about understanding something that lasts through change."),
      mk("reply", 2, "intermediate", "An empiricist reply",
        "How might an empiricist respond to the wax argument, as the chapter presents the dispute?", 2,
        ["By denying that it is the same wax after it has melted.",
         "By insisting that perception is a merely passive list of sensory qualities.",
         "By granting that judgment is involved, but not that it is free of experience.",
         "By arguing that the judgment of sameness is itself just a further sensation."],
        ["That would deny the case's starting point rather than reply to the argument.",
         "The chapter notes that an empiricist need not hold this; perception involves memory and judgment.",
         "Judgment, memory and generalization can contribute without making the concepts or warrant independent of experience.",
         "The chapter's empiricist does not need this; judgment can involve memory and generalization without being a sensation."],
        "Ask what the empiricist can concede and still resist."),
      mk("locke", 3, "intermediate", "Locke against innate principles",
        "Locke observes that children do not assent to supposedly innate principles. Which version of innatism does this hit hardest?", 0,
        ["One on which innate principles are known explicitly by everyone from birth.",
         "One on which the mind has tendencies that experience only later brings out.",
         "One on which we have a general capacity to learn whatever we learn.",
         "One on which certain concepts are triggered by early experiences."],
        ["If principles are explicitly known by all, children's failure to assent is direct counterevidence.",
         "A dispositional view does not predict explicit assent, so the objection is not decisive against it.",
         "Locke treats this version separately (I.ii.5), arguing that it would make every truth anyone learns innate; the children objection targets the explicit version.",
         "A triggering view expects experience to be needed, so the absence of early assent fits it."],
        "Compare a belief someone actually holds with a built-in tendency they may never have noticed."),
      mk("reflection", 3, "foundational", "Locke on reflection",
        "Which of these is an idea of reflection, as Locke distinguishes it from sensation?", 1,
        ["The idea of red got from looking at an apple.",
         "The idea of comparing, got from noticing oneself compare.",
         "The idea of a golden mountain, formed in imagination.",
         "The idea of a bell's sound, heard ringing in the next room."],
        ["Colors come through the senses, so this is an idea of sensation.",
         "Reflection supplies ideas of the mind's own operations, such as comparing and willing.",
         "This combines ideas of sensation; the materials come from the senses.",
         "Sounds are received through hearing, so this is an idea of sensation."],
        "Ask which idea is about the mind's own activity rather than an outside object."),
      mk("leibniz", 3, "intermediate", "Leibniz's veined marble",
        "What does Leibniz's analogy of veins in marble represent?", 2,
        ["Truths already written in the mind in finished form.",
         "A mind equally receptive to every possible shape.",
         "A structure in the mind that favors certain truths.",
         "The claim that experience plays no part in knowing."],
        ["The veins must be brought out by work; the truths are not present ready-made.",
         "That is closer to the blank tablet Leibniz is opposing.",
         "The marble's veins make some figures more likely, as the mind's structure favors certain truths.",
         "Work on the marble corresponds to the role of experience in bringing truths out."],
        "Think about what the marble already contains before anyone carves it."),
      mk("hume", 4, "foundational", "Hume on matters of fact",
        "Why, for Hume, can past conjunctions not demonstrate what will happen next?", 1,
        ["Because we have not yet observed the conjunction nearly often enough.",
         "Because past cases could hold and the next differ, without contradiction.",
         "Because deductive arguments cannot contain general premises about nature.",
         "Because the future is always unlike the past in some respect."],
        ["More cases would not help; the gap is between any number of cases and the next one.",
         "Matters of fact have conceivable opposites, so no contradiction rules out a different outcome.",
         "Deduction can use general premises; the problem is finding one that is itself justified.",
         "Hume does not claim this; he asks what justifies expecting resemblance."],
        "What would a demonstration of the next case require?"),
      mk("circle", 4, "intermediate", "Inductive circularity",
        "Why is \"induction will work because it has worked before\" a problematic justification of induction?", 1,
        ["Because induction has not in fact succeeded in the past.",
         "Because it uses inductive reasoning to support induction.",
         "Because past success is only probable, not strictly certain.",
         "Because Hume denies that the past ever resembled the future."],
        ["The skeptic can grant past success; the problem lies elsewhere.",
         "Projecting past success to the future is the very kind of inference that needs defending.",
         "Uncertainty is not the issue; even a probable argument would need a justified link to the future.",
         "Hume grants the past regularities; he asks what justifies projecting them."],
        "Ask what links the cases we have seen to the cases we haven't."),
      mk("custom", 4, "intermediate", "Explanation and justification",
        "Hume explains our expectations by custom arising from repetition. What does this leave open?", 1,
        ["Whether the expectation actually forms after repetition.",
         "Whether the expectation is justified, not just how it arises.",
         "Whether custom is something we can observe in ourselves.",
         "Whether custom is itself a form of demonstrative reasoning."],
        ["The account is precisely an explanation of how the expectation forms.",
         "A psychological origin is not by itself a vindication; that is a further question.",
         "Hume's account draws on observation of the mind; this is not what remains open.",
         "Hume offers custom precisely as an alternative to demonstrative reasoning, so this is not left open."],
        "Is an account of how a belief forms also an account of whether it should be held?"),
      mk("kant", 5, "intermediate", "Synthetic a priori",
        "What kind of judgment does Kant think metaphysics must explain the possibility of?", 2,
        ["Judgments that report particular observations and so lack necessity.",
         "Judgments that merely unpack what a concept already contains.",
         "Judgments that extend knowledge yet are known independently of experience.",
         "Judgments known a priori precisely because they are analytic ones."],
        ["Such judgments are synthetic a posteriori and raise no special puzzle.",
         "Analytic judgments are explained by the concepts themselves; they raise no special puzzle either.",
         "Synthetic a priori judgments extend knowledge with a necessity that observation cannot supply.",
         "Analytic a priori judgments pose no special puzzle; Kant's problem concerns judgments that are not analytic."],
        "Keep two questions apart: what a judgment adds, and how it is known."),
      mk("order", 5, "intermediate", "Objective succession",
        "What does Kant's contrast between looking over a house and watching an event (Second Analogy) concern?", 1,
        ["Whether a house and an event are at bottom the same kind of thing.",
         "What makes a series of perceptions an order in the events themselves.",
         "Whether every causal law can be known without any empirical investigation.",
         "Whether we are free to choose the order in which we look at things."],
        ["The contrast is about temporal order, not about the categories of houses and events.",
         "We can survey a house in any order, but an event's order belongs to the event; Kant asks what grounds that.",
         "Kant explicitly leaves particular causal laws to empirical investigation.",
         "The house example shows that we can choose; the question is what distinguishes the event."],
        "Compare the order in which you look at things with the order in which things happen."),
      mk("kripke", 6, "intermediate", "The necessary a posteriori",
        "On Kripke's view, why is \"water is H₂O\" necessary even though it was discovered by experiment?", 2,
        ["Because chemists are now extremely confident that the identity holds without exception.",
         "Because it follows from what speakers ordinarily mean by the word \"water.\"",
         "Because both terms pick out the same substance in every possible situation, and in fact do.",
         "Because water could not have looked or tasted different from how it does."],
        ["Confidence is about our evidence, not about whether the claim could have been false.",
         "The identity was discovered, not found by analyzing meaning; that is why it is a posteriori.",
         "If both terms rigidly pick out one substance, and in fact the same one, there is no possible situation in which water is not H₂O.",
         "Kripke allows that water could have looked different; the necessity concerns its identity with H₂O, not its appearance."],
        "Separate what the word picks out, whether the identity could have been otherwise, and how we found it out."),
      mk("transfer", 7, "intermediate", "Cumulative application",
        "A philosopher holds that experience supplies our ordinary concepts, that logical proofs justify some truths without observation, and that some necessary truths are discovered empirically. What is the right assessment?", 1,
        ["The view is inconsistent, since one cannot be both a rationalist and an empiricist.",
         "The three claims concern different questions and can be held together.",
         "The view implies that experience is irrelevant to most of what we know.",
         "The view implies that logical truths are really truths about physical objects."],
        ["The historical labels do not divide every thesis into two exclusive camps.",
         "Acquisition, justification and modality are separate dimensions, though each claim needs its own defense.",
         "The view explicitly gives experience a role in concepts and in discovering necessary truths.",
         "Nothing in the view says this; logical proofs are said to justify without observation."],
        "Ask what each of the three claims is about, before asking whether they conflict.", true)
    ];
    chapter.references = chapter.references.map(r => /entries\/kripke\//.test(r[1])
      ? ["Rigid Designators — Stanford Encyclopedia of Philosophy (secondary; discusses Kripke, Naming and Necessity, 1980, and the necessary a posteriori)", "https://plato.stanford.edu/entries/rigid-designators/"] : r);
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END editorial revision intro-11
  // BEGIN navigation separated from references (December 10)
  // Links to other chapters of this library are navigation, not scholarship. Move them out of each chapter's
  // reference list into chapter.navigation (rendered as "Continue reading"), correct labels that no longer match
  // their target, and make every "Next chapter" entry point to the chapter that actually follows.
  {
    const site = "https://noumena000.github.io/Philosophy-Mastery/#";
    const relabel = {
      "Next step: Philosophical Questions and Methods (Chapter 3)": "Further study: Philosophical Questions and Methods (Chapter 3)",
      "Next chapter: Knowledge and Justification": "Next chapter: The Nature of Knowledge"
    };
    const added = { "intro-01": [["Next chapter: Philosophical Inquiry and the Examined Life (Chapter 2)", site + "intro-02"]] };
    for (const [id, chapter] of Object.entries(revisions)) {
      if (!chapter || !Array.isArray(chapter.references)) continue;
      const internal = chapter.references.filter(([, url]) => url.startsWith(site));
      if (!internal.length && !added[id]) continue;
      chapter.references = chapter.references.filter(([, url]) => !url.startsWith(site));
      const moved = internal.map(([label, url]) => [relabel[label] || label, url]);
      const nav = [...(added[id] || []), ...(chapter.navigation || []), ...moved];
      chapter.navigation = nav.filter(([, url], i) => nav.findIndex(([, u]) => u === url) === i)
        .sort((a, b) => (b[0].startsWith("Next chapter") ? 1 : 0) - (a[0].startsWith("Next chapter") ? 1 : 0));
    }
  }
  // END navigation separated from references
  // BEGIN textbook benchmark intro-01 · December 10, 2026
  {
    const chapter = revisions['intro-01'];
    window.PHILOSOPHY_PRE_TEXTBOOK = window.PHILOSOPHY_PRE_TEXTBOOK || {};
    window.PHILOSOPHY_PRE_TEXTBOOK['intro-01'] = JSON.parse(JSON.stringify(chapter));
    chapter.sections[0][1][0] = "An old friend reminds you of a promise you would rather forget. You remember making it; there is no dispute about the words you used. Yet a question remains: why should something you said last week govern what you do today? Perhaps your friend relied on you. Perhaps you freely undertook an obligation. Or perhaps the promise should give way to something more important. Knowing what happened does not yet tell us what to make of it.";
    chapter.sections[0][1][1] = "Similar puzzles arise elsewhere. We see the world every day, but what justifies our belief that it exists independently of us? We think of ourselves as the same people we were years ago, although our bodies, projects and beliefs have changed. Philosophy often begins where familiarity outruns understanding. Additional facts may help, but we also need to examine what we mean and which reasons support our answers.";
    chapter.sections[2][1][1] = "Almost everything about you changes over time, yet you still think you are the same person. What makes that so? Having the same body, remembering the same experiences, or maintaining some other connection? Metaphysics investigates the nature of reality, including what it means for something to persist through change. The problem of personal identity asks what makes a person the same person over time. Questions about time, causation, existence and possibility also belong to metaphysics.";
    chapter.sections[2][1][2] = "Someone guesses the right answer to a hard question. The belief is true, but we hesitate to call a lucky guess knowledge. What separates knowing from merely being right? Epistemology studies knowledge and justified belief, including their sources and limits. The question gets sharper when we notice how much of what we believe rests on other people, memory or perception.";
    chapter.sections[2][1][3] = "If all human beings are mortal and Socrates is a human being, then Socrates is mortal. What matters about this familiar example is that the conclusion must be true if the premises are true. The premises are the claims offered as reasons; the conclusion is the claim they support. Logic studies these relationships between claims and the standards for judging reasoning. It helps us distinguish whether a conclusion follows from whether it happens to be true.";
    chapter.sections[2][1][4] = "When is it right to keep a promise despite the cost? What makes a life good? Ethics investigates moral value, right action and the good life. Three familiar areas help organize its questions, although their boundaries are disputed. Normative ethics asks about standards of right action and goodness. Applied ethics investigates particular moral questions, such as what informed consent requires. Metaethics asks about the nature and status of morality, including whether moral judgments can be true or false. Political philosophy examines shared institutions: when is authority legitimate, and what does justice demand of a society?";
    chapter.sections[3][1][0] = "We can watch philosophy at work in Plato's Euthyphro. Socrates meets Euthyphro outside an Athenian court. Socrates faces an accusation of impiety, or disrespect toward the gods; Euthyphro has come to prosecute his own father. Piety here means religiously appropriate conduct or devotion, although precisely what makes conduct appropriate is the question at issue. Euthyphro is confident that he understands it well enough to justify his unusual decision.";
    chapter.sections[3][1][2] = "After an earlier proposal about what the gods love runs into the problem of divine disagreement, Euthyphro proposes that the pious is what all the gods love (9e). Socrates asks: do the gods love the pious because it is pious, or is it pious because the gods love it (10a)? The two options reverse the direction of explanation. In the first, piety explains the gods' love. In the second, the gods' love explains piety. These are claims about what makes something the way it is, not necessarily about which event happens earlier.";
    chapter.sections[5][1][1] = "Someone might say that promises generally ought to be kept because others reasonably rely on them. An argument, in the philosophical sense, offers reasons in support of a conclusion. Here reliance supplies the reason and the obligation to keep a promise is the conclusion. Is reliance really what gives promises their force? Can it explain a promise that no one acts on? These questions invite the argument's defender to explain the connection more fully.";
    chapter.vocabularyIntroductions = {
      'Philosophy': 'Philosophy is the systematic',
      'Metaphysics': 'Metaphysics investigates',
      'Personal identity': 'personal identity asks',
      'Epistemology': 'Epistemology studies',
      'Logic': 'Logic studies',
      'Ethics': 'Ethics investigates',
      'Normative ethics': 'Normative ethics asks',
      'Applied ethics': 'Applied ethics investigates',
      'Metaethics': 'Metaethics asks',
      'Political philosophy': 'Political philosophy examines',
      'Aesthetics': 'aesthetics (art',
      'Philosophy of mind': 'philosophy of mind (consciousness',
      'Philosophy of language': 'philosophy of language (meaning',
      'Piety': 'Piety here means',
      'Descriptive questions': 'Descriptive questions ask',
      'Conceptual questions': 'Conceptual questions ask',
      'Normative questions': 'Normative questions ask',
      'Argument': 'argument, in the philosophical sense',
      'Conceptual analysis': 'Conceptual analysis asks',
      'Counterexample': 'counterexample: a case',
      'Thought experiment': 'thought experiment is an imagined',
      'Intellectual humility': 'Intellectual humility means'
    };
    chapter.textbookNotes = [
      { section: 3, title: 'Philosopher profile · Plato and the voice of Socrates', prose: [
        'Plato (c. 427–347 BCE) wrote dialogues in which philosophy unfolds through exchanges between speakers. Socrates, his teacher, left no philosophical writings of his own. The Socrates we meet here is a character in a work by Plato: we should distinguish what the dialogue presents from what we can establish about the historical person.',
        'That literary form matters. A speaker can offer a proposal that the discussion later unsettles. Reading a dialogue requires following who accepts which claim, rather than treating every speech as a statement of Plato’s own doctrine.'
      ] },
      { section: 5, title: 'Key distinction · A sign and an explanation', prose: [
        'A prize may help us recognize an excellent performance without making it excellent. Likewise, agreement about which actions are pious need not settle what piety consists in. Socrates seeks an explanatory account, not merely a dependable way to pick out examples. This distinction does not show that recognition is useless; it shows that recognition and explanation do different jobs.'
      ] },
      { section: 6, title: 'Objection and reply · Is criticism enough?', prose: [
        'An objection: finding faults in answers is a modest achievement if philosophy promises wisdom about living. We may still have to act before we possess a satisfactory theory.',
        'A reply: criticism can remove a misleading reason for acting and identify what a better account must explain. That is useful, but it does not supply the missing positive guidance. A fair assessment asks both what a criticism establishes and what constructive work remains. Chapter 2 takes up the relation between examination and living well.'
      ] }
    ];
    chapter.summary = [
      'Philosophy examines fundamental questions by making possible answers answerable to reasons. Its branches overlap: a question about a promise can concern what it is, how we know it was made, and whether it ought to be kept. Describing a practice, explaining a concept and justifying an action are connected tasks, but success at one does not automatically settle the others.',
      'The Euthyphro shows how an apparently adequate answer can conceal a further question about explanation. An example is not yet a general account; a reliable sign is not necessarily what makes a thing the kind of thing it is. Arguments, counterexamples and thought experiments help us test such accounts. Identifying a precise failure can advance inquiry while leaving the final answer open.'
    ];
    chapter.primaryReading = {
      citation: 'Plato, Euthyphro 5d–6e, 9e–11b; H. N. Fowler translation (1914), numbered text. Begin at 5d–6e for the request for a definition, then compare 10a–11b for the direction of explanation.',
      url: 'https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg001.perseus-eng2:5/'
    };
    chapter.readingAnalysis = 'At 5d–6e, distinguish Euthyphro’s example from the general feature Socrates asks him to identify. At 9e, notice that the proposal concerns all the gods: the next objection therefore needs more than divine disagreement. At 10a–11b, follow the contrast between being loved and what explains that response. The judge-and-prize comparison in this chapter is a modern illustration, not an example taken from Plato. Consider whether the argument shows that the proposal cannot pick out pious acts, or that it fails to explain their piety. The single-answer review questions below let you test that distinction. Fowler and Jowett use older English; “holy” translates the term discussed here as “pious.” The numbers and letters are standard Stephanus references, which let you locate a passage across translations.';
    chapter.references = [
      ['Plato, Euthyphro 5d–6e and 9e–11b (primary; Fowler, 1914; numbered text)', chapter.primaryReading.url],
      ['Plato, Euthyphro (primary; Benjamin Jowett; older English, without standard passage numbers)', 'https://www.gutenberg.org/ebooks/1642'],
      ['Aristotle, Metaphysics I.2, 982b (primary; W. D. Ross translation; online text uses Part 2)', 'https://classics.mit.edu/Aristotle/metaphysics.1.i.html'],
      ['Bertrand Russell, The Problems of Philosophy (1912), chapter XV, “The Value of Philosophy” (primary)', 'https://www.gutenberg.org/ebooks/5827'],
      ['Paul Woodruff, “Plato’s Shorter Ethical Works,” §§2–3 and 13 (secondary; Stanford Encyclopedia of Philosophy)', 'https://plato.stanford.edu/entries/plato-ethics-shorter/']
    ];
    const mk = (slug, section, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: 'intro-01-ed3-' + slug, section, concept, question, answer, options, feedback, hint,
      difficulty: section < 4 ? 'foundational' : 'intermediate', cumulative, cross: cumulative
    });
    const fresh = [
      mk('promise', 0, 'Philosophical questions', 'You know exactly what was said when a promise was made. Which further question asks about its moral force?', 1,
        ['Did the hearer remember the words accurately?', 'Why should that undertaking govern what happens now?', 'How did the speaker acquire the habit of promising?', 'What consequences followed when similar promises were broken?'],
        ['This checks the evidence for what was said, rather than why it obligates.', 'This seeks the grounds of an obligation beyond establishing that the promise occurred.', 'A history of learning explains a practice without yet justifying its authority.', 'These facts may inform moral judgment, but the question itself describes outcomes.'], 'Separate establishing an event from explaining its authority.'),
      mk('wonder', 0, 'Wonder and inquiry', 'What makes the familiar promise puzzling in the opening of this chapter?', 2,
        ['The words have acquired an unfamiliar meaning.', 'The speaker has forgotten the original conversation.', 'The event is clear but its binding force needs explanation.', 'The hearer and speaker remember different commitments.'],
        ['The opening stipulates agreement about the words rather than a linguistic change.', 'The speaker remembers making the promise; the puzzle concerns its present authority.', 'Familiarity with making promises can coexist with uncertainty about why they obligate.', 'A disagreement over the facts would pose a different problem from this one.'], 'Identify what the opening leaves unsettled.'),
      mk('traditions', 1, 'Historical comparison', 'Two traditions discuss the self. What is the best starting point for comparing their arguments?', 0,
        ['Establish what each question means in its own setting.', 'Translate their key terms using a single shared definition.', 'Arrange their answers as stages of one historical problem.', 'Compare their conclusions before considering their premises.'],
        ['Context helps establish whether similar words actually address a sufficiently shared question.', 'A common definition may erase the very differences the comparison should investigate.', 'A single developmental story needs historical evidence rather than being assumed beforehand.', 'Similar conclusions can rest on different reasons and serve different philosophical purposes.'], 'Consider what must be established before calling two views rivals.'),
      mk('identity', 2, 'Metaphysics', 'Which investigation primarily concerns personal identity in the metaphysical sense introduced here?', 3,
        ['Whether it is fair to punish a changed person.', 'How reliably a witness remembers someone’s appearance.', 'Which neural processes allow recognition of a familiar face.', 'What makes someone persist as one person through change.'],
        ['This asks about justified treatment, though an account of identity may inform it.', 'This concerns the reliability of evidence about a person rather than their persistence.', 'This investigates recognition mechanisms, which differ from what constitutes being the same person.', 'This asks what persistence consists in, one of the metaphysical questions introduced here.'], 'Distinguish persistence from recognizing or treating a person.'),
      mk('knowledge', 2, 'Epistemology', 'A guess happens to be correct. Which question targets the epistemological puzzle?', 1,
        ['Was the person fortunate to receive that question?', 'What is missing that would turn being right into knowing?', 'Should the person receive credit for the correct answer?', 'How often does this person guess correctly on similar tasks?'],
        ['This asks about good fortune in receiving a question, rather than the status of belief.', 'The puzzle concerns what knowledge requires beyond arriving at a true belief by luck.', 'Credit and fairness concern evaluation of treatment, rather than directly defining knowledge.', 'Frequency supplies evidence about performance but does not itself state the knowledge question.'], 'Focus on the status of the belief.'),
      mk('logic', 2, 'Logic', 'The chapter’s mortality example illustrates which question about a deductive argument?', 0,
        ['Could its premises be true while its conclusion is false?', 'Does its conclusion describe an actual state of affairs?', 'What observation first led someone to accept its premises?', 'Does its conclusion explain why its premises are true?'],
        ['This tests whether the reasons guarantee the conclusion, the relation illustrated by the example.', 'Truth matters, but a true conclusion can also be supported by defective reasoning.', 'The origin of a belief differs from whether a conclusion follows from it.', 'An argument supports its conclusion; it need not explain its own premises in reverse.'], 'Distinguish the connection between claims from their separate truth.'),
      mk('ethics', 2, 'Branches of ethics', 'Which pair best distinguishes normative ethics from metaethics?', 2,
        ['What people approve; what their approval causes.', 'What consent requires; how hospitals record consent.', 'What makes conduct right; whether moral judgments can be true.', 'What counts as knowledge; whether thoughts depend on brains.'],
        ['Both questions describe moral psychology rather than distinguish ethical standards from their status.', 'The first is applied ethics; the second describes an institutional practice rather than metaethics.', 'The first asks about standards of conduct and the second about moral judgments themselves.', 'These concern epistemology and philosophy of mind, rather than the requested ethical distinction.'], 'Ask whether the issue concerns a standard or the status of morality.'),
      mk('definition', 3, 'Examples and definitions', 'Why does Socrates ask for more after Euthyphro names his own prosecution as a pious action?', 1,
        ['He needs evidence that the prosecution actually occurred.', 'He seeks what the proposed example shares with other pious acts.', 'He wants a less controversial example before discussing piety.', 'He needs to establish whether the gods know about the case.'],
        ['The philosophical request is for an account of piety, not verification of a court event.', 'A particular example does not yet identify what makes the whole class pious.', 'A less controversial example could still leave the general question about piety unanswered.', 'Divine awareness is not the missing element in the request for a general account.'], 'Compare identifying an instance with explaining a kind.'),
      mk('direction', 3, 'Direction of explanation', 'A judge gives a prize because a performance is excellent. What does the example distinguish?', 3,
        ['A performance’s artistic merit from its moral worth.', 'An early assessment from a later correction of it.', 'A sincere judgment from a judgment made for advantage.', 'A response to excellence from what makes it excellent.'],
        ['The example does not compare artistic merit with moral worth; it examines explanation.', 'No correction is described; the difference is explanatory rather than a change of verdict.', 'The judge’s sincerity is not in dispute; even accurate recognition leaves a further question.', 'The award responds to the quality, so receiving it need not constitute that quality.'], 'Identify the job done by the award in the explanation.'),
      mk('scope', 3, 'Limits of an objection', 'Euthyphro accepts that the gods love pious acts because they are pious. Which conclusion does Socrates then press?', 0,
        ['Being loved describes a response rather than explaining piety.', 'Divine disagreement prevents us from identifying pious actions.', 'Piety is whatever the best human judge approves of.', 'The gods love those acts because their commands create piety.'],
        ['Given the accepted direction, the response depends on the piety it was supposed to explain.', 'The proposal at this point concerns all the gods, so disagreement is not this objection.', 'A difficulty for divine approval does not establish human approval as the correct account.', 'This reverses the explanation Euthyphro has just accepted rather than following from it.'], 'Track the explanation accepted in this stage of the exchange.'),
      mk('types', 4, 'Kinds of question', 'Which question asks about a concept rather than a frequency or a moral verdict?', 2,
        ['How often do people keep promises to strangers?', 'When is it permissible to break a promise to a stranger?', 'What distinguishes a promise from a prediction?', 'Which words do speakers use most often when making promises?'],
        ['A frequency describes a pattern of conduct rather than what constitutes a promise.', 'This asks for a moral standard governing conduct, a normative question.', 'This investigates what makes an undertaking a promise rather than another kind of speech.', 'Common wording is evidence about usage, but its frequency does not itself define promising.'], 'Separate the nature of an act from its incidence or permissibility.'),
      mk('approval', 4, 'Facts and moral reasons', 'A speaker infers that a practice is right because most people approve of it. What would address the gap identified in the chapter?', 3,
        ['A larger survey confirming the strength of that approval.', 'A history showing why the practice became popular.', 'A description of the social effects of expressing approval.', 'An argument for treating approval as a source of moral authority.'],
        ['This strengthens the descriptive claim but leaves the link to rightness undefended.', 'A causal history explains the approval without yet justifying what people approve.', 'Effects may matter morally, but they need a defended connection to the claimed verdict.', 'This addresses the missing moral connection, though its conclusion would still need evaluation.'], 'Distinguish strengthening a premise from defending the connection.'),
      mk('science', 4, 'Philosophy and science', 'Research links pain experiences with neural activity. Which issue remains conceptually distinct from establishing that link?', 1,
        ['Which brain regions show the strongest measured association.', 'Whether the experience is identical to the associated activity.', 'How the association varies with different forms of treatment.', 'Whether the pattern recurs when the study is repeated.'],
        ['This refines the empirical description of the association rather than interpreting identity.', 'Correlation and identity are different claims; interpreting their relation requires further argument.', 'Variation with treatment is an empirical question that could inform later philosophical reasoning.', 'Replication tests the reliability of the finding, not whether an association constitutes identity.'], 'Ask what a correlation establishes and what identity would add.'),
      mk('counterexample', 5, 'Testing an account', 'Someone defines courage as absence of fear. A frightened rescuer acts courageously. If the case is accepted, what is wrong with the definition?', 0,
        ['It excludes a case that should count as courage.', 'It includes a case that should count as cowardice.', 'It mistakes public recognition for the cause of courage.', 'It confuses a prediction about conduct with a promise.'],
        ['The rescuer has courage without the condition the definition says courage requires.', 'That would require absence of fear without courage, a different kind of counterexample.', 'Recognition and explanatory direction matter elsewhere, but no public praise figures in this case.', 'The promise comparison illustrates a different conceptual distinction from courage and fear.'], 'Check which feature the rescuer has and which is absent.'),
      mk('memories', 5, 'Thought experiments', 'You continue to exist while another person has memories indistinguishable from yours. What does the imagined case directly put under pressure?', 2,
        ['The proposal that memories can provide evidence of identity.', 'The proposal that bodily continuity contributes to persistence.', 'The proposal that matching memories suffice for being you.', 'The proposal that people remember earlier experiences imperfectly.'],
        ['Evidence can be useful without being sufficient; the case targets the stronger identity claim.', 'The case does not by itself establish or defeat the role of bodily continuity.', 'The duplication challenges treating matching memories as enough to establish numerical identity.', 'The thought experiment stipulates matching memories rather than investigating ordinary memory errors.'], 'Identify the account tested by adding the second person.'),
      mk('progress', 6, 'Progress through criticism', 'A counterexample defeats a proposed account of courage. Which achievement can the critic claim without offering a replacement?', 1,
        ['The critic’s preferred rival has gained a successful proof.', 'Later accounts must answer this case or dispute its description.', 'Courage has been shown to resist any general explanation.', 'The remaining accounts have equal support after this result.'],
        ['A rival might share other defects; refuting one proposal does not establish another.', 'The criticism identifies an explanatory demand that later proposals must take seriously.', 'A local failure does not show that general explanation is impossible in principle.', 'Untested accounts can differ in support; this objection does not equalize their merits.'], 'Separate a constraint on future answers from a finished answer.'),
      mk('humility', 6, 'Intellectual humility', 'Which response best illustrates the intellectual humility defended in the chapter?', 3,
        ['Give rival positions equal weight whenever their supporters disagree.', 'Withhold judgment until the whole philosophical community reaches agreement.', 'Accept one’s inherited view until someone conclusively disproves it.', 'Defend the better-supported view while remaining open to objections.'],
        ['Disagreement does not establish equal support; humility still permits comparative evaluation.', 'Agreement may remain unavailable even where there are good reasons to prefer a position.', 'Inherited confidence can itself need justification rather than shifting the burden entirely to critics.', 'Acknowledging limits is compatible with judgment and a willingness to revise its grounds.'], 'Consider how openness to correction relates to giving reasons.'),
      mk('praise', 7, 'Cumulative application', 'A critic says public praise constitutes courage. Which case most directly challenges that claim?', 0,
        ['An unobserved rescue undertaken despite fear for a worthy end.', 'A courageous rescue that receives widespread public admiration.', 'A newspaper report that correctly describes a rescue as courageous.', 'A change in public opinion about whether a rescue occurred.'],
        ['If this is courage without praise, praise cannot be a necessary constitutive feature.', 'Courage together with praise is compatible with the account and therefore does not defeat it.', 'Accurate recognition can coexist with courage without explaining what makes the act courageous.', 'Changing beliefs about whether an event occurred does not directly separate courage from praise.'], 'Look for a case that separates the proposed property from the response.', true)
    ];
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END textbook benchmark intro-01
  // BEGIN textbook reconstruction intro-02 · December 11, 2026
  // Chapter 2 rebuilt to the Chapter 1 benchmark under the reconstruction directive. Main prose rewritten; Stephanus
  // locations checked against the Fowler (1914) numbered text. The section 4 example changes from courage to Cephalus
  // (Republic I 331c–d) so that Chapter 5 keeps the Laches; the two questions tied to the old example are retired
  // unchanged and replaced under new "-ed4-" IDs. All other "-ed3-" questions are kept with their IDs and answer keys.
  // The rendered chapter before this block is kept in PHILOSOPHY_PRE_RECONSTRUCTION["intro-02"].
  {
    const id = "intro-02";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    chapter.sections = [
      ["What is worth wanting?", [
        "The previous chapter closed with a distinction that brings philosophy close to ordinary life. Knowing how to achieve a goal is one thing; knowing whether the goal is worth achieving is another. A person can spend years becoming very good at getting what they want without once asking whether it deserves to be wanted. Skill can even hide the question. The better we become at pursuing something, the more natural it feels simply to go on pursuing it.",
        "Philosophers call the goal for the sake of which something is done an end, and the actions and resources that help us reach it means to that end. Someone who wants to be wealthy can ask which career pays best, which investment is safest and how much to save each month. These are sensible questions, but they are all questions about means. Whether wealth deserves so large a place in a human life is a question about the end itself. However skilled we become at answering the first kind of question, that skill does not answer the second.",
        "Ancient Greek ethics was organized around this second kind of question. Its central notion was eudaimonia, a word usually translated as “happiness” but closer in meaning to living well or flourishing: a life that goes well as a whole, rather than a passing feeling of contentment. Most ancient thinkers agreed that eudaimonia is what we ultimately want. They disagreed about what it consists in. Is it pleasure, honor, wealth, the exercise of virtue, wisdom, or some combination? A person who satisfies a harmful desire may well feel pleased. It is far less obvious that the satisfaction makes their life go better.",
        "This chapter follows the most famous ancient response to that question. It belongs to Socrates, and it is less a theory of the good life than a demand: that we examine what we take to be valuable rather than simply inheriting it. In this book, an examined life is one in which a person's important beliefs, values and choices remain open to reasoned evaluation. That does not mean living in perpetual doubt, or postponing every decision until philosophy has delivered a verdict. It means being willing to ask what our commitments rest on, and letting the answer make a difference to how we live."
      ]],
      ["Socrates before the Athenian jury", [
        "Socrates was born in Athens around 469 BCE and died there in 399 BCE. He is an unusual figure to find at the head of a philosophical tradition, because he wrote nothing. Everything we know about him comes from others: from Plato and Xenophon, who knew him and wrote dialogues and memoirs in which he appears; from the comic playwright Aristophanes, whose Clouds (423 BCE) mocked him as a teacher of verbal trickery; and from later remarks by Aristotle. These portraits do not always agree. The task of working out which views belonged to the historical man, and which to the character in other people's writings, is known as the Socratic problem. It has no agreed solution. This chapter speaks of “Socrates” as Plato presents him, while remembering that the presentation is Plato's.",
        "In 399 BCE three citizens, Meletus, Anytus and Lycon, brought Socrates to trial. The charges were impiety, understood as failing to recognize the gods the city recognized and introducing new divine beings, and corrupting the young (Apology 24b–c). References of this form are Stephanus numbers: the page and section divisions of a 1578 edition of Plato, reproduced in every scholarly edition and translation, so that a passage can be found in any version. A jury of several hundred citizens heard the case, voted him guilty and condemned him to death.",
        "The political background matters, though it should not be made to explain too much. Athens had lost its long war with Sparta in 404 BCE. A violent oligarchy, known as the Thirty, then ruled the city for about a year before democracy was restored. Some of the Thirty, including Critias, had been associates of Socrates, and an amnesty of 403 BCE barred prosecutions for political acts committed in those years. Political grievances therefore could not themselves be the formal charges, which is one reason some historians suspect that they lay behind them. The question is still debated. What the trial makes vivid is that philosophical questioning happens among people with fears, loyalties and memories. A persistent critic can look like a public benefactor to some citizens and a public danger to others.",
        "Plato's Apology presents Socrates' speech in his own defense. The title misleads modern readers: the Greek apologia means a defense speech, not an expression of regret, and Socrates apologizes for nothing. Nor is the work a transcript. Plato was present at the trial, as the Apology itself mentions (34a, 38b), but he wrote a literary work shaped by his own purposes. Even so, few texts have done more to define philosophy as a way of life rather than a body of doctrine. The puzzle that runs through the speech is simple to state. Why would anyone treat questioning his neighbors as so important that he would rather die than give it up?"
      ]],
      ["The wisdom of recognizing ignorance", [
        "Socrates explains his way of life through a story. His friend Chaerephon once went to the oracle of Apollo at Delphi and asked whether anyone was wiser than Socrates. The priestess answered that no one was (Apology 21a). Socrates says the answer baffled him. He was aware of no wisdom in himself, great or small, yet he assumed that the god could not be lying. So he set out to test the oracle by finding someone wiser than himself.",
        "He went first to a politician with a reputation for wisdom, and found that the man seemed wise to many people, and most of all to himself, but was not. Next he went to the poets. They produced fine and moving work, yet when he asked them what their poems meant, almost anyone standing by could explain the poems better than their authors. Their work came, he concluded, from a kind of inspiration rather than understanding. Last he went to the craftsmen, and here he did find real knowledge: they knew many fine things that he did not. But each of them, because he was skilled at his craft, also thought himself wisest about other matters of the greatest importance, and this mistake overshadowed the wisdom he had (21b–22e).",
        "The fairness of that last point is easy to miss. Socrates does not say that expertise is fraudulent. The craftsmen really do know things, and he says so. His charge is that they let a confidence properly earned in one domain spill over into domains where it was not earned. The pattern is familiar. A distinguished surgeon may know a great deal about the human body and nothing special about justice; an accomplished novelist may understand character without understanding economics. Knowledge can be real and still be local. The error lies in forgetting where its boundaries are.",
        "From these encounters Socrates draws his interpretation of the oracle. He is wiser than the others in one small respect: they think they know what they do not know, whereas he does not think he knows what he does not know (21d). This is what is usually called Socratic wisdom: the recognition of the limits of one's own knowledge, especially about the most important matters. By the end of the story Socrates suggests that the god used him as an example, as if to say that human wisdom is worth little or nothing (23a–b).",
        "The later slogan that Socrates “knew only that he knew nothing” simplifies this, and misleads. Socrates does claim to know some things in the Apology; at 29b, for example, he says that he knows it is bad and shameful to do wrong and to disobey one's better, whether god or human. The contrast he draws is not between complete knowledge and complete ignorance. It is between two people who both lack an answer, only one of whom realizes it. The second person is better placed, because only someone who notices a gap in their understanding has a reason to start filling it. Socratic wisdom is therefore close kin to the intellectual humility met in Chapter 1. It concerns fitting confidence to its grounds, not giving up confidence altogether. Humility in this sense does not mean deferring to everyone who disagrees, or treating every view as equally well grounded."
      ]],
      ["The care of the soul", [
        "The oracle story explains why Socrates questions people. His speech then explains what he hopes the questioning will achieve, and here the argument becomes openly ethical. At 29d–30b he imagines speaking to any Athenian he happens to meet. In effect he asks: are you not ashamed to care so much about making as much money as possible, and about reputation and honor, while giving no thought to wisdom and truth, or to making your soul as good as it can be?",
        "Talk of the soul (psychē) can sound remote to a modern reader. We need not decide here whether the soul is an immaterial thing that survives death; Socrates himself, near the end of the Apology, leaves the question of what death brings open (40c–41c). In the ethical setting of his defense, care of the soul means attention to the kind of person one is becoming: the quality of one's judgments, desires, beliefs and character. Someone who neglects their soul in this sense is not someone who skips religious observances. It is someone who works hard on everything except the capacities that decide how everything else will be used.",
        "Why should this concern come first? The Apology states the priority more than it argues for it, but Plato gives Socrates an argument elsewhere, in the Euthydemus (278e–281e), that turns on the difference between having something and using it well. External goods are advantages that lie outside a person's character, such as wealth, reputation, political power and influential friends. (Aristotle later classified health and strength separately, as goods of the body, but the same question arises for them.) Each can be used well or badly. Two equally wealthy people may use their fortunes in opposite ways, one relieving suffering, the other exploiting the vulnerable. The money is the same; what differs is the judgment and character of the person spending it. If the benefit we gain from external goods depends on how we use them, then the capacity to use them well looks more fundamental than the goods themselves.",
        "This line of thought is persuasive, but it is worth noticing exactly how much it shows. It shows that character matters to how external goods contribute to a life. It does not show that those goods contribute nothing. Someone in grinding poverty, constant pain or enforced isolation may be prevented from doing the very things that a good character would choose to do. Aristotle pressed this point in the Nicomachean Ethics. A good life, he argued, needs a certain supply of external resources, because it is impossible, or at least not easy, to act finely without them (I.8, 1099a31–b8; numbers of this form, from Immanuel Bekker's 1831 edition, do for Aristotle what Stephanus numbers do for Plato). Whether Socrates held the opposite view, that virtue by itself is sufficient for happiness, is one of the disputed questions of Socratic interpretation, taken up in the note below.",
        "We need not settle that dispute to feel the force of Socrates' challenge. It turns our attention from what we possess to the judgment with which we pursue and use it. A life can be rich in achievements and poor in any understanding of what those achievements are for. That was the condition Socrates diagnosed in his fellow citizens, and his remedy was not a lecture. It was a practice of questioning."
      ]],
      ["The conversation with oneself", [
        "What does that questioning look like in practice? Plato's dialogues often open with someone confidently stating what seems obvious, and then follow that confidence as it unravels. Chapter 1 showed this happening to Euthyphro's account of piety. A short and memorable example opens Plato's Republic, the long dialogue on justice whose central images are the subject of Chapter 8.",
        "Socrates is visiting the house of Cephalus, a wealthy old man, who remarks that one comfort of wealth is that it helps a person avoid cheating anyone or dying in debt. Socrates draws a general proposal out of the remark: perhaps justice is simply telling the truth and giving back whatever one has received. Then he offers a case. Suppose a friend lent you weapons while of sound mind, and later went mad and demanded them back. Should you return them, or tell him the whole truth about his condition? Surely one should do neither, and Cephalus agrees (Republic I, 331c–d).",
        "Look closely at what has happened. Cephalus has not been overruled by Socrates' authority, or given new information about weapons. He has been shown that two things he accepts cannot both be true as stated: a general claim drawn from his own remark (justice is giving back what one has received) and a judgment about a particular case (it would not be just to give the weapons back to a man who has lost his mind). Because his judgment about the case is the more secure of the two, the general claim must give way, at least in its unrestricted form. The table in this section sets out the steps.",
        "The refutation teaches more than it first appears to. Cephalus' confidence about the case shows that he already distinguishes just returning from unjust returning, even though he cannot yet say what the difference is. Perhaps justice requires attention to what our actions will do to others, or giving people what is good for them rather than merely what is theirs. Each repair raises new questions; in the Republic, Cephalus' son Polemarchus immediately takes over the argument and proposes one. Chapter 5 studies this pattern of proposal, counterexample and revision in detail through Plato's Laches, where the subject is courage.",
        "None of this requires another person. Socratic questioning can be turned inward. We may notice that a principle we hold firmly conflicts with a judgment about a case that we have equally good reason to trust. Reflection makes the conflict visible, but it does not tell us automatically which side to give up. Sometimes the principle should be revised. Sometimes the judgment about the case turns out to have been a prejudice. And sometimes a distinction we had overlooked removes the conflict altogether.",
        "This is why philosophical criticism need not be hostile. When a conversation aims at understanding rather than victory, discovering a weakness in one's own view is not a defeat. It is the beginning of a better-grounded view, and occasionally it reveals that the original view had stronger support than one realized."
      ]],
      ["When a principle becomes a way of life", [
        "The question of what it means to live by one's convictions is tested most severely in Plato's Crito. Socrates has been condemned to death. While he waits in prison for the sentence to be carried out, his old friend Crito arrives before dawn with a plan of escape. The money has been found and the arrangements made. Crito worries about losing an irreplaceable friend, about what people will say of friends who let him die, and about Socrates' duty to his young sons (Crito 44b–46a).",
        "Socrates takes these concerns seriously, but he insists that the question to settle is not whether escape would save his life, or what most people would think of it. What matters, he says, is not living but living well, and so the question is whether escaping would be just (48b–d). He reminds Crito of a principle they have long accepted together: one must never act unjustly, not even in return for injustice, and must not harm anyone, whatever one has suffered at their hands (49a–e).",
        "The principle alone does not settle the matter. To conclude that he must stay, Socrates also needs to show that escaping would be unjust. For this he imagines the Laws of Athens appearing and speaking to him. The Laws argue that the city gave him birth, upbringing and education, so that he stands to them almost as a child to a parent (50d–51c); that a citizen who thinks a law or verdict wrong may try to persuade the city, but must obey if he fails (51b–c); and that by remaining in Athens for seventy years, when he was free to leave with his property, Socrates agreed to abide by its laws and its verdicts (51d–53a).",
        "The last argument appeals to what philosophers now call tacit consent: agreement expressed in conduct, such as choosing to remain, rather than in words. It belongs to a larger question that the Crito was an early and influential text to pose, the question of political obligation: whether, and why, citizens have a moral duty to obey the laws of their state simply because they are its laws. That question returns in Volume V. Here it is enough to see that the Laws' reasoning has several parts, each of which can be challenged separately. The note below considers the best-known challenge to the argument from consent.",
        "A reader can accept Socrates' principle and still reject his conclusion. Perhaps someone condemned by an unjust verdict commits no injustice by refusing to cooperate with it. Such a reader does not dispute that one must never return injustice for injustice. They dispute whether escaping would be an injustice in the first place. Separating a principle from its application is one of the most useful habits of philosophical reading, because it locates exactly where two people part company.",
        "There is also a puzzle about Socrates' consistency. In the Apology he tells the jury that if they acquitted him on condition that he stop philosophizing, he would obey the god rather than them (29c–d). He also recalls that when the Thirty ordered him and four others to arrest Leon of Salamis for execution, he simply went home, at the risk of his life (32c–d). Here is a man ready to refuse commands, yet in the Crito he refuses to flee a sentence he believes unjust. One proposed reconciliation points to the Laws' own offer of “persuade or obey”: Socrates' open refusal and his attempt to convince the jury could count as persuasion carried out within the city's procedures, whereas secret flight would simply evade them. Another observes that the Thirty were not a lawful government at all. Whether such readings remove the tension, or whether the Laws of the Crito ask more than the Socrates of the Apology would grant, remains a matter of interpretation.",
        "Neither dialogue suggests that an examined life answers practical questions in advance. Principles need judgment to apply, and circumstances rarely wait for leisurely reflection. What the Crito displays is a way of acting under pressure: refusing to let fear or public opinion settle a question that ought to be settled by reasons, while acting on the best reasons one has and remaining open to their correction."
      ]],
      ["Is the examined life always the better life?", [
        "After the jury convicted him, Socrates had to propose an alternative penalty. Someone might ask, he says, whether he could not simply go into exile and live there quietly. This is the hardest point of all on which to persuade them. To keep quiet would be to disobey the god; and the greatest good for a human being is to discuss virtue every day and to examine oneself and others, because the unexamined life is not worth living for a human being (37e–38a). Few sentences in philosophy are quoted more often, and familiarity can hide how demanding it is.",
        "Read in its strongest sense, the claim makes philosophical examination a necessary condition of a worthwhile life: something that must be present for a life to be worth living at all, a notion Chapter 3 makes precise. Now picture someone who devotes their life to caring for others, judges wisely in practical matters and lives generously, but never takes part in anything resembling philosophical dialogue. It seems wrong to say that such a life is not worth living merely because its goodness has never been put into the language of argument.",
        "A defender of Socrates can reply that practical reflection of this kind already counts as examination. Someone who weighs others' needs, notices conflicting responsibilities and corrects their own mistaken judgments is not living unreflectively, whether or not they have ever read a page of philosophy. The reply makes the ideal more inclusive. It also raises a new question: how much reflection, and of what kind, is enough? The more modest the requirement becomes, the less distinctive the Socratic claim.",
        "The context suggests a further possibility. Socrates is not lecturing in the abstract; he is explaining to a jury why he cannot accept a quiet exile. On a narrower reading, he is stating what makes life worth living for him, a man who believes he has been given a mission to question his fellow citizens. On a broader reading, he is stating a truth about every human life. The Greek supports the broader reading at least to this extent: the life is said to be unlivable “for a human being” (anthrōpōi), not merely for Socrates. Even so, the sentence can be read as expressing an ideal of human excellence rather than a test that every worthwhile life must pass.",
        "There is also a moral distinction to keep in view, between the value of an activity and the worth of the people who do or do not pursue it. Opportunities for sustained reflection are unequally distributed. Poverty, illness, long working hours and the care of others can leave little time for study. Valuing philosophy highly does not require ranking people by how much of it their circumstances allow.",
        "What remains compelling in the Socratic ideal is the thought that inherited ambitions and convictions need not be accepted as final. We can examine our reasons, recognize the limits of what we understand and discover possibilities that habit had hidden. If philosophy begins in wonder, as Chapter 1 suggested, the examined life is one way of letting that wonder change how we understand ourselves.",
        "Socratic questioning is only one way of pursuing such understanding. Philosophers also analyze concepts, construct arguments from first principles, test theories against cases and imagine situations designed to isolate a single question. The next chapter asks what kinds of philosophical question there are, and which methods suit each."
      ]]
    ];
    chapter.objectives = [
      "Distinguish questions about ends from questions about means, and explain what the examined life asks of us.",
      "Explain Socratic wisdom and the care of the soul, and what each does and does not claim.",
      "Separate a principle from its application and identify where an objection to an argument applies."
    ];
    chapter.vocabularyIntroductions = {
      "End": "end, and the actions",
      "Means": "means to that end",
      "Eudaimonia": "eudaimonia, a word usually",
      "Examined life": "examined life is one in which",
      "Socratic problem": "Socratic problem. It has",
      "Socratic wisdom": "Socratic wisdom: the recognition",
      "Care of the soul": "care of the soul means",
      "External goods": "External goods are advantages",
      "Tacit consent": "tacit consent: agreement",
      "Political obligation": "political obligation: whether"
    };
    chapter.visuals = [{
      section: 4,
      caption: "How the weapons case tests a general claim (Republic I, 331c–d)",
      columns: ["Step", "In the Republic"],
      rows: [
        ["State the general claim", "Justice is telling the truth and giving back what one has received."],
        ["Introduce a case", "A friend who lent weapons has gone mad and asks for them back."],
        ["Locate the conflict", "Cephalus judges that returning them would not be just, so the claim and the judgment cannot both stand."],
        ["Revise and retest", "Ask what separates just from unjust returning; Polemarchus offers a new proposal, which is tested in turn."]
      ],
      alternative: "A general claim about justice is tested against a case. The case is one that Cephalus himself judges an exception, so the claim must be restricted or revised. The counterexample shows that the claim fails as stated; it does not by itself supply the correct account."
    }];
    chapter.textbookNotes = [
      { section: 1, title: "Philosopher profile · Socrates (c. 469–399 BCE)", prose: [
        "Socrates spent nearly his whole life in Athens, rarely leaving it except on military service; in the Apology he recalls fighting at Potidaea, Amphipolis and Delium (28e), and in the Crito the Laws remind him how seldom he left the city (52b). He was poor by the standards of the men he talked with, and in Plato's presentation he took no fees for his conversations, which set him apart from the paid teachers of rhetoric and argument known as sophists (Apology 19d–20c, 31b–c).",
        "Plato's earlier dialogues show him asking “What is it?” questions about courage, piety, justice and other virtues, and examining the answers he receives. Xenophon's Socrates is more conventional and more given to practical advice. When reading Plato, it helps to treat Socrates as a philosophical character whose arguments can be assessed on their merits, while marking any claim about the historical man as a historical claim that needs evidence of its own."
      ] },
      { section: 2, title: "Key distinction · Socratic wisdom is not skepticism", prose: [
        "Philosophical skepticism, studied in Chapter 10, questions whether knowledge of some broad kind is possible at all, or recommends suspending judgment. Socratic wisdom is something narrower. It is a person's recognition that they lack knowledge they might have thought they had, especially about how to live. It is compatible with knowing many other things, and the Apology gives Socrates several firm convictions.",
        "The two ideas are historically connected. Later members of Plato's Academy, beginning with Arcesilaus in the third century BCE, appealed to Socrates as a model for their own skeptical practice. Whether that appeal captures Socrates or transforms him is part of the Socratic problem."
      ] },
      { section: 3, title: "Philosophical debate · Is virtue enough for a good life?", prose: [
        "One position, often attributed to Socrates and later defended by the Stoics, holds that virtue is sufficient for happiness: a virtuous person is happy whatever befalls them. Its strongest support in the Apology is Socrates' claim that a worse man cannot harm a better (30c–d) and his closing assurance that no evil can come to a good person in life or in death (41c–d). The sentence near 30b is less decisive. Read in the conventional way, it says that wealth and other goods come from virtue. Read differently, it says that virtue makes wealth and everything else good for people, which would fit the view that other goods have value only in the hands of the virtuous. Translators divide between these readings.",
        "The opposing position, developed by Aristotle, holds that virtue is the most important element of a good life but not the whole of it. He agrees that a virtuous person will never become wretched, but denies that someone who meets misfortunes like those of Priam, the king of Troy who lost his sons and his city, can still be called blessed (Nicomachean Ethics I.9–10, 1100a5–9 and 1101a6–13). Each side has a serious consideration. The first explains why character, rather than luck, seems to deserve the credit for a good life. The second explains why we pity good people who suffer terrible losses. How to weigh those considerations remains a live question in ethics."
      ] },
      { section: 5, title: "Objection and reply · Does staying amount to consent?", prose: [
        "An objection, made famous by David Hume in his essay “Of the Original Contract”: remaining in a country shows agreement only if leaving was a real option. A poor peasant or craftsman who knows no foreign language, and lives from day to day on small wages, can hardly be said to choose freely to stay. If remaining is not a free choice, it cannot express consent.",
        "A reply on behalf of the Laws: Socrates' situation was unusually favorable to the argument. The Laws stress that he was explicitly free to emigrate with his property, that he rarely left the city even when he could, and that he could have proposed exile as his penalty at the trial (51d–52c). That reply may show that Socrates' own obligation was stronger than an ordinary citizen's. It does not rescue tacit consent as a general basis for political obligation, which is the use later theories wanted to make of it."
      ] }
    ];
    chapter.summary = [
      "The examined life begins with a distinction between means and ends: getting better at pursuing something does not show that it is worth pursuing. Plato's Apology presents Socrates' response to that problem as a way of life. His wisdom consisted in recognizing the limits of his own knowledge, not in claiming to know nothing, and his central ethical demand was that people care for the condition of their souls before their wealth and reputation. An argument Plato develops elsewhere suggests that character governs how external goods are used. Whether that also shows that those goods add nothing to a good life is disputed.",
      "Socratic questioning works by bringing a general claim into conflict with a judgment about a case, as when Cephalus' account of justice meets the weapons case. Such a conflict shows that something must be revised without showing which revision is correct. The Crito turns the method on Socrates' own life: a principle against returning injustice must be combined with further arguments, including an argument from tacit consent, before it settles what he should do. Finally, the claim that the unexamined life is not worth living can be read strongly, inclusively or as Socrates' account of his own vocation, and each reading carries different costs."
    ];
    chapter.primaryReading = {
      citation: "Plato, Apology 20e–23b (the oracle), 28e–30c (the care of the soul), 37e–38a (the unexamined life); then Crito 46b–49e and 50a–54d. H. N. Fowler translation (1914), numbered text.",
      url: "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg002.perseus-eng2:21/"
    };
    chapter.readingAnalysis = "In the oracle story (20e–23b), note the three groups Socrates examines and what each lacks: the politicians lack the wisdom they seem to have, the poets cannot explain their own work, and the craftsmen extend real knowledge beyond its domain. At 29d–30b, ask whether Socrates rejects external goods or only reorders them; compare the disputed sentence near 30b. At 37e–38a, notice that the famous claim answers the suggestion of a quiet exile. In the Crito, separate the shared principle (49a–e) from the Laws' arguments for applying it (50a–54d), and ask which premise you would challenge. The Fowler translation dates from 1914; a modern scholarly translation will read more naturally but uses the same Stephanus numbers.";
    chapter.references = [
      ["Plato, Apology 17a–42a, especially 20e–23b, 28e–30c, 32c–d and 37e–38a (primary; H. N. Fowler, 1914; numbered text)", chapter.primaryReading.url],
      ["Plato, Crito 43a–54e, especially 46b–49e and 50a–54d (primary; H. N. Fowler, 1914; numbered text)", "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg003.perseus-eng2:49/"],
      ["Plato, Republic I, 331b–d, the conversation with Cephalus (primary; Paul Shorey translation; numbered text)", "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg030.perseus-eng2:1.331/"],
      ["Plato, Apology (primary; Benjamin Jowett; older English, without standard passage numbers)", "https://www.gutenberg.org/ebooks/1656"],
      ["Xenophon, Memorabilia (primary; H. G. Dakyns translation; a second contemporary portrait of Socrates)", "https://www.gutenberg.org/ebooks/1177"],
      ["Aristotle, Nicomachean Ethics I.8, 1099a31–b8 (primary; W. D. Ross translation; online text uses Part 8)", "https://classics.mit.edu/Aristotle/nicomachaen.1.i.html"],
      ["“Socrates,” especially §2, “The Socratic problem” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/socrates/"],
      ["“Political Obligation,” §1.1 on the Crito and §1.3 on tacit consent and Hume (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/political-obligation/"]
    ];
    chapter.navigation = [
      ["Next chapter: Philosophical Questions and Methods", "https://noumena000.github.io/Philosophy-Mastery/#intro-03"],
      ["Further study: The Socratic Method (Chapter 5)", "https://noumena000.github.io/Philosophy-Mastery/#intro-05"],
      ["Further study: Plato's Allegory of the Cave (Chapter 8)", "https://noumena000.github.io/Philosophy-Mastery/#intro-08"],
      ["Optional deeper study: Argument reconstruction and interpretive charity (Volume II)", "https://noumena000.github.io/Philosophy-Mastery/#adv-method-01"],
      ["Optional deeper study: Legal validity, obligation and interpretation (Volume V)", "https://noumena000.github.io/Philosophy-Mastery/#adv-law-01"],
      ["Optional deeper study: Social epistemology (Volume IV)", "https://noumena000.github.io/Philosophy-Mastery/#adv-socialep-01"]
    ];
    chapter.reflection = "Choose a principle you hold about how to live. Find a case that seems to conflict with it, decide whether the principle or your judgment about the case should give way, and say what the revised view would need to explain.";
    chapter.model = "Suppose someone holds that one should always tell the truth. A case in which the truth would help a person harm someone seems to conflict with it. If the judgment about the case is the more secure, the principle might be restricted, but the revision must then explain what distinguishes the cases in which truthfulness gives way.";
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed4-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const added = {
      "intro-02-ed3-courage": mk("weapons", 4, "intermediate", "Testing a general claim",
        "Cephalus agrees that returning weapons to a friend who has gone mad would not be just. What follows for the proposal that justice is giving back what one has received?", 1,
        ["That returning what one has received has nothing to do with justice.",
         "That the proposal cannot stand in its unrestricted form.",
         "That justice consists in giving people what is good for them.",
         "That Cephalus' judgment about the weapons must be mistaken."],
        ["One case limits an unrestricted claim; it does not show that repaying debts is irrelevant to justice.",
         "The case is a return that is not just, so the general claim conflicts with a judgment Cephalus accepts.",
         "That is one possible repair, but the counterexample alone does not establish it.",
         "Either commitment could in principle be revised; Cephalus keeps the judgment because it is the more secure."],
        "Compare the general claim with the case Cephalus accepts as an exception."),
      "intro-02-ed3-repair": mk("revise", 4, "intermediate", "Learning from an objection",
        "After the weapons case, which next step does the chapter present as most productive?", 2,
        ["Adopt the first revised definition that avoids the weapons case.",
         "Abandon the inquiry, since justice evidently resists definition.",
         "Ask what separates just from unjust returning, then test the answer.",
         "Keep the original proposal, since Cephalus has long lived by it."],
        ["Avoiding one counterexample is not enough; a revision needs to be tested on new cases of its own.",
         "One failed proposal does not show that none can succeed; Polemarchus at once offers another.",
         "The secure judgment about the case points to a distinction that a better account must capture and then survive testing.",
         "Long acceptance does not protect a general claim from a case its holder accepts as a counterexample."],
        "Ask what the objection reveals that Cephalus already believes.")
    };
    const consent = mk("consent", 5, "intermediate", "Tacit consent",
      "The Laws argue that by remaining in Athens for seventy years Socrates agreed to obey its laws. Which objection questions whether remaining can count as agreement at all?", 1,
      ["Socrates never swore any formal oath of loyalty to the city of Athens.",
       "Remaining shows agreement only if leaving was a real option.",
       "The principle against returning injustice binds only private persons.",
       "The city wronged Socrates when it convicted him."],
      ["Tacit consent is meant to be agreement without words, so the absence of an oath does not answer the argument.",
       "Conduct can express consent only when there is a genuine alternative; this is the point of Hume's objection.",
       "That would challenge a different part of the Crito, not the argument from remaining in the city.",
       "Socrates himself raises this at Crito 50c, but it disputes whether the city kept its side, not whether staying was agreement."],
      "Ask what makes staying count as agreeing.");
    const leon = mk("leon", 5, "intermediate", "Apology and Crito",
      "Socrates refused the Thirty's order to arrest Leon of Salamis. What does this episode add to the puzzle about his refusal to escape?", 0,
      ["He did not hold that every command from those in power must be obeyed.",
       "He thought obedience mattered only when his own life was not at risk.",
       "He came to regret his earlier defiance once he himself faced death.",
       "He treated the Thirty's order and the court's verdict as equally lawful."],
      ["The episode shows a readiness to refuse orders, so his refusal to escape needs a narrower explanation.",
       "He refused the Thirty at the risk of his life, so personal safety was not what made obedience binding.",
       "Nothing in the Crito expresses regret for refusing the Thirty, and the chapter describes no such change.",
       "One proposed reconciliation depends precisely on the Thirty not being a lawful government at all."],
      "Compare an order he refused with a sentence he accepted.");
    const retired = [];
    const fresh = [];
    for (const q of chapter.checks) {
      if (added[q.id]) { retired.push(q); fresh.push(added[q.id]); }
      else fresh.push(q);
      if (q.id === "intro-02-ed3-critoscope") fresh.push(consent);
      if (q.id === "intro-02-ed3-tension") fresh.push(leon);
    }
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...retired];
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-02
  // BEGIN textbook reconstruction intro-03 · December 11, 2026
  // Chapter 3 brought to the textbook benchmark. The December 10 revision's argument and examples are kept; targeted
  // passages are rewritten for clarity and to stop repeating material that Chapter 2 now treats in full (the readings of
  // Apology 38a and the Laws' consent argument). Adds vocabulary anchors, considered judgments and Ross's prima facie
  // duties to the main text, three supporting notes, a summary and numbered primary texts. All 20 questions are kept
  // unchanged; two are added. The rendered chapter before this block is in PHILOSOPHY_PRE_RECONSTRUCTION["intro-03"].
  {
    const id = "intro-03";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    const S = chapter.sections;
    const swap = (s, p, from, to) => {
      if (!S[s][1][p].includes(from)) throw new Error("intro-03 anchor missing: " + from);
      S[s][1][p] = S[s][1][p].replace(from, to);
    };
    S[0][1][0] = "The last chapter followed Socrates' conviction that a good life requires examining what we believe and value. But wanting to examine a belief does not tell us how to do it. There are many ways of discovering that we have misunderstood something, and which one fits depends on what we are trying to understand. A historian, a mathematician and a judge all examine claims, yet they examine them in very different ways, and for good reason.";
    S[0][1][3] = "A philosophical method is a way of investigating a philosophical question and evaluating the answers proposed to it. Socrates' conversations are one example, and the history of philosophy contains many more. Some philosophers study concepts. Some ask what would follow if things were otherwise than they are. Others try to understand how our judgments about particular cases relate to more general principles, or try to recover what a difficult text from another age is actually claiming. What makes these methods interesting is not only that there are many of them, but that each yields a different kind of understanding, and each has limits that are worth knowing in advance.";
    swap(1, 3, "Two distinctions help us say exactly what the counterexample shows, and they will return throughout this book.",
      "Two distinctions help us say exactly what the counterexample shows. They are among the most useful tools in philosophy, and they will return throughout this book.");
    S[1][1].splice(4, 0, "A simple test keeps them apart. To show that something is not necessary for X, find a case of X without it. To show that something is not sufficient for X, find a case of it without X. The first kind of case is an X that lacks the feature; the second is the feature without the X. Mixing the two up is one of the commonest mistakes in assessing a counterexample.");
    S[3][1][3] = "The third response keeps an important part of the original conviction. The promise still gives a reason to keep the appointment; the rescue gives a stronger one. Both are what philosophers call pro tanto reasons, from the Latin for “to that extent”: each genuinely counts in favor of an action without necessarily settling what one ought to do all things considered, that is, once every relevant reason has been weighed. A pro tanto reason that has been outweighed has not vanished. That is one way to explain why the person who misses the appointment to perform a rescue may still owe the friend an explanation or an apology. Being justified in breaking the promise does not make it as though the promise had never been made.";
    S[3][1].splice(4, 0, "A closely related idea is due to the Oxford philosopher W. D. Ross. A prima facie duty, in Ross's terminology, is a feature of an act, such as its being the keeping of a promise, that makes the act right unless a weightier consideration in the same situation outweighs it. Fidelity to promises, making up for wrongs we have done, gratitude and not harming others are among his examples (The Right and the Good, 1930, ch. II). The note at the end of this section says more about his view.");
    S[2][1][1] = "Plato's Republic contains one of the most famous. In Book II, Glaucon tells the story of a shepherd (in Plato's text, an ancestor of Gyges the Lydian, though the tale is usually known as the ring of Gyges) who finds a ring that makes its wearer invisible and uses it to seize power (Republic 359c–360d). Glaucon is not reporting his own considered view. He is restating, as forcefully as he can, the popular opinion that people act justly only because they fear being caught, and he asks Socrates to answer it. The ring removes the risk of being caught while leaving the wearer's ordinary desires untouched, and so isolates a single question: is justice worth having for its own sake, or only for the reputation and safety it brings? The story does not settle that question. It sharpens it, and much of the rest of the Republic is Socrates' attempt to reply. The guided reading at the end of the chapter looks at the passage in detail.";
    S[3][1][7] = S[3][1][7].replace("Rawls anticipates the idea in A Theory of Justice and draws the contrast between narrow and wide equilibrium explicitly in a later paper", "Rawls already distinguishes two kinds of equilibrium in A Theory of Justice (§9) and names them narrow and wide in a later paper");
    if (!S[3][1][7].includes("already distinguishes two kinds")) throw new Error("intro-03 Rawls sentence not found");
    S[4][1][4] = S[4][1][4].replace("the strongest plausible reading of a position while staying answerable to the evidence", "the strongest reading of a position that the text and its context make plausible");
    if (!S[4][1][4].includes("text and its context make plausible")) throw new Error("intro-03 charity sentence not found");

    swap(3, 5, "We bring our considered judgments about particular cases and our more general principles into a defensible relationship by revising each in the light of the other.",
      "We bring our judgments about particular cases and our more general principles into a defensible relationship by revising each in the light of the other. The judgments that enter this process are not just any reactions. Considered judgments, as Rawls calls them, are those we hold with confidence and make with adequate information, when we are not upset or frightened and have nothing to gain either way.");
    S[4][1][1] = "Chapter 2 distinguished several readings of Socrates' claim that the unexamined life is not worth living. On a strong reading, explicit philosophical examination is essential to every worthwhile human life. On a narrower reading, which gives more weight to the setting of the Apology, Socrates is explaining to a jury why he cannot give up his own vocation. Choosing between such readings is an interpretive task, and it has its own standards of evidence. That one reading seems easier to defend today does not show that it is the better reading of Plato's text.";
    S[5][1][4] = "We can now return to the promise we started with. The distinction between a prediction and an undertaking concerns the nature of promising. The comparison between an ordinary appointment and an urgent rescue concerns the strength of the reasons a promise creates. Chapter 2 raised a third question through Plato's Crito, where the personified Laws of Athens argue that by living in the city for seventy years, when he was free to leave, Socrates in effect agreed to abide by its judgments (Crito 50a–53a). He made no explicit promise. So before we can evaluate the argument we must interpret it: what kind of agreement do the Laws claim, how does conduct come to constitute it, and how does it fit the principle that one must never do injustice (49a–e)? Readers still disagree about the answers. Interpreting and evaluating are distinct tasks, but here, as often, the first must come before the second.";
    chapter.vocabularyIntroductions = {
      "Philosophical method": "philosophical method is a way",
      "Necessary condition": "necessary condition is something that must",
      "Sufficient condition": "sufficient condition is something whose",
      "Pro tanto reason": "pro tanto reasons, from the Latin",
      "Prima facie duty": "prima facie duty, in Ross",
      "Reflective equilibrium": "reflective equilibrium. We bring",
      "Considered judgment": "Considered judgments, as Rawls",
      "Wide reflective equilibrium": "Wide reflective equilibrium therefore",
      "Historical interpretation": "Historical interpretation investigates",
      "Argument reconstruction": "Argument reconstruction is a related",
      "Interpretive charity": "Interpretive charity means"
    };
    chapter.textbookNotes = [
      { section: 1, title: "Key distinction · Testing necessity and sufficiency", prose: [
        "Suppose someone claims that being a mammal is necessary and sufficient for living on land. A whale is a mammal that does not live on land, so being a mammal is not sufficient. A lizard lives on land without being a mammal, so being a mammal is not necessary either. Each counterexample targets one half of the claim, and neither tells us what does explain where animals live.",
        "Philosophical definitions are often offered as sets of conditions that are jointly necessary and sufficient. That ambition has critics. Ludwig Wittgenstein, discussing the concept of a game (Philosophical Investigations §§66–67), suggested that some concepts apply because of overlapping “family resemblances” rather than a single shared feature. Even so, asking what is necessary and what is sufficient is still a precise way to say what a proposed definition claims and where a case tells against it."
      ] },
      // The debate note on how thought experiments teach (Norton and Brown) was withdrawn on December 11: Chapter 6,
      // Section 4, treats the same debate fully.
      { section: 3, title: "Key concept · Ross on prima facie duties", prose: [
        "In The Right and the Good (1930), W. D. Ross set out a position between two influential alternatives. Against utilitarianism, he held that we have several distinct duties that cannot all be reduced to producing the best outcome: the duty to keep a promise, for example, is grounded in the promise itself, not in its results. Against Kant-style views on which some duties admit no exceptions, he held that every such duty can be outweighed. Some are generally weightier than others (not harming, for instance, usually weighs more than helping), but no rule settles every conflict in advance. We must judge the particular case.",
        "Ross admitted that prima facie was an unfortunate phrase, for two reasons. A prima facie duty is not strictly a duty at all, but a feature of an act that tends to make it right; and the phrase suggests something that only appears to bind and might vanish on inspection, whereas he meant a real moral consideration that continues to count when outweighed. That is why many philosophers now prefer the language of pro tanto reasons. Ross's view leaves a hard question open: if no rule settles conflicts, what makes one weighing of duties correct rather than another?"
      ] },
      { section: 4, title: "Objection and reply · Does charity distort the history of philosophy?", prose: [
        "An objection: reading every author in the strongest light risks turning past philosophers into versions of ourselves. If we always supply the premise that makes an argument best by our standards, we may attribute views that no ancient or medieval writer could have held, and lose sight of what was genuinely different about their thought.",
        "A reply: charity, properly understood, is constrained by evidence and by context. It asks for the strongest reading that the evidence makes plausible, given what the author believed, the questions the author faced and the language the author used, not the reading that makes the author agree with us. Where improving an argument requires a premise the author did not hold, the improvement should be labeled a reconstruction, as recommended above. The objection is a useful warning, but it is a warning against careless charity, not against charity itself."
      ] }
    ];
    chapter.summary = [
      "Philosophical questions come in different kinds, and a method suited to one may be useless for another. Descriptive questions ask what is the case, conceptual questions what something is, and normative questions what ought to be. Conceptual analysis tests proposed definitions against cases; the distinction between necessary and sufficient conditions says exactly what a counterexample shows and what it leaves open. Some thought experiments vary one factor while holding others fixed; others sharpen a question without answering it.",
      "When principles and particular judgments conflict, reflective equilibrium revises each in the light of the other, starting from considered judgments and, in its wide form, exposing the results to rival theories and background knowledge. Outweighed reasons, like Ross's prima facie duties, continue to count, and may leave a residue such as an apology owed. Reading philosophers requires interpretation before evaluation: reconstruction and charity are valuable but must stay answerable to the text. Each method has its own achievement and its own limits."
    ];
    chapter.primaryReading = {
      citation: "Plato, Republic II, 357a–360d, focusing on the ring of Gyges at 359c–360d (Paul Shorey translation; numbered text).",
      url: "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg030.perseus-eng2:2.359/"
    };
    chapter.readingAnalysis = chapter.readingAnalysis.replace(
      "The Jowett translation is a historical public-domain English edition; any numbered translation will let you find the Stephanus references.",
      "The linked Shorey translation gives the Stephanus numbers in the text; Jowett's older translation, listed in the references, does not.")
      .replace("Socrates places it in the highest class.", "Socrates places it among goods valued both for themselves and for their consequences, the class he calls the finest (358a).");
    if (!chapter.readingAnalysis.includes("the class he calls the finest")) throw new Error("intro-03 reading analysis anchor missing");
    chapter.references = [
      ["Plato, Republic II, 357a–360d (primary; Paul Shorey translation; numbered text)", chapter.primaryReading.url],
      ["Plato, Euthyphro 5d–6e (primary; H. N. Fowler, 1914; numbered text)", "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg001.perseus-eng2:5/"],
      ["Plato, Crito 49a–53a (primary; H. N. Fowler, 1914; numbered text)", "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg003.perseus-eng2:49/"],
      ["Plato, Republic (primary; Benjamin Jowett; older English, without standard passage numbers)", "https://www.gutenberg.org/ebooks/1497"],
      ["W. D. Ross, The Right and the Good (1930), ch. II, discussed in Anthony Skelton, “William David Ross” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/william-david-ross/"],
      ["John Rawls, A Theory of Justice (1971; revised edition 1999), §§4 and 9 (primary; publisher's page)", "https://www.hup.harvard.edu/books/9780674000780"],
      ["Norman Daniels, Justice and Justification: Reflective Equilibrium in Theory and Practice (1996) (secondary)", "https://doi.org/10.1017/CBO9780511624988"],
      ["“Reflective Equilibrium” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/reflective-equilibrium/"],
      ["“Thought Experiments,” §§4.2–4.3 on Brown and Norton (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/thought-experiment/"]
    ];
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed4-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const ross = mk("ross", 3, "intermediate", "Prima facie duties",
      "On Ross's view, how is a conflict between keeping a promise and preventing harm to be settled?", 3,
      ["By calculating which action will produce the best overall outcome.",
       "By a fixed ranking that places one kind of duty above the other.",
       "By keeping the promise, since a duty of fidelity admits no exceptions.",
       "By judgment about the particular case, since no rule settles every conflict."],
      ["Ross rejected the view that rightness is simply a matter of producing the best outcome; a promise binds because it was made.",
       "Ross thought some duties generally weigh more than others, but he denied that any ranking settles every conflict in advance.",
       "Ross held that every prima facie duty, fidelity included, can be outweighed by a weightier consideration.",
       "Ross leaves the weighing of conflicting duties to judgment about the case, which his critics see as a gap in the view."],
      "Ask what, for Ross, is left once rules run out.");
    const history = mk("anachronism", 4, "intermediate", "Charity and history",
      "A critic says that interpretive charity turns past philosophers into modern ones. Which reply best fits the account of charity in this chapter?", 1,
      ["Anachronism is acceptable whenever it yields a stronger argument.",
       "Charity seeks the strongest reading that the author's context makes plausible.",
       "Charity should give way to reading every text as literally as possible.",
       "Charity matters only for authors whose conclusions are still accepted."],
      ["A stronger argument that the author could not have held should be labeled a reconstruction, not attributed to the author.",
       "Constraining charity by the author's beliefs, questions and language is what guards it against anachronism.",
       "Literalism ignores context and unstated assumptions; the objection warns against careless charity, not charity itself.",
       "Fair interpretation is owed to every author, including those whose conclusions we reject."],
      "Ask what charity is constrained by.");
    const fresh = [];
    for (const q of chapter.checks) {
      fresh.push(q);
      if (q.id === "intro-03-ed3-protanto") fresh.push(ross);
      if (q.id === "intro-03-ed3-reconstruct") fresh.push(history);
    }
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-03
  // BEGIN textbook reconstruction intro-04 · December 11, 2026
  // Chapter 4 brought to the textbook benchmark. The exposition (premises, deduction, conditionals, induction,
  // abduction, objections) is kept in sequence with targeted rewrites: an explicit definition of soundness, the problem
  // of induction named, Peirce and Harman distinguished, and rebutting and undercutting defeaters added to Section 6.
  // The question bank is replaced: most feedback restated the answer in a few words and several distractors were not
  // plausible. All 19 active items move unchanged into retiredChecks; the 20 replacements carry "-ed3-" IDs.
  // The rendered chapter before this block is kept in PHILOSOPHY_PRE_RECONSTRUCTION["intro-04"].
  {
    const id = "intro-04";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    const S = chapter.sections;
    const swap = (s, p, from, to) => {
      if (!S[s][1][p].includes(from)) throw new Error("intro-04 anchor missing: " + from);
      S[s][1][p] = S[s][1][p].replace(from, to);
    };
    swap(0, 0, "In the earlier chapters, we met philosophers whose views are worth considering even when we disagree with them.",
      "Socrates questioned his fellow citizens; Cephalus' account of justice met a counterexample he accepted, and his son Polemarchus tried to repair it; Glaucon challenged Socrates to show that justice is worth having for its own sake. Each of them was doing something more than stating an opinion.");
    swap(0, 0, "Their questions are compelling not just because of who raises them.", "What made these exchanges worth following was not who took part in them.");
    swap(2, 6, "A deductive argument is sound when it is valid and all its premises are true.",
      "A sound argument is a deductive argument that is valid and has only true premises.");
    S[3][1].splice(0, 6,
      "Philosophers often explore the implications of a position without first deciding whether it is true. The basic tool is the conditional: a claim that one thing holds provided another does. “If it rained last night, the street is wet” is a conditional. It does not say that it rained, or that the street is wet; it says how the two are connected.",
      "A conditional has two parts. The antecedent is the part introduced by “if”: here, that it rained. The consequent is the part that follows from it: that the street is wet. Suppose we accept the conditional and then learn that it did rain. We can conclude that the street is wet. This pattern, affirming the antecedent and inferring the consequent, is traditionally called modus ponens. Its name matters less than the relationship it describes.",
      "A second valid pattern runs the other way. Suppose we accept the same conditional but find the street dry. Then it cannot have rained, since rain would have made the street wet. Denying the consequent and inferring the denial of the antecedent is called modus tollens. It is valid because accepting the antecedent would force us to accept a consequent we have already rejected.",
      "A little notation lets us write these patterns compactly. Let P stand for the antecedent and Q for the consequent. The arrow → means “if ... then,” and ¬ means “not.” Modus ponens has the form P → Q; P; therefore Q. Modus tollens has the form P → Q; ¬Q; therefore ¬P. The patterns hold whatever P and Q are about. Take a conditional from the previous section: if an argument is sound, its conclusion is true. Told that an argument is sound, we may infer by modus ponens that its conclusion is true. Told that its conclusion is false, we may infer by modus tollens that it is not sound. The symbols let us see the shared structure without being distracted by the subject matter; they don't introduce a new kind of reasoning.",
      "There is a tempting inference that resembles modus ponens but is quite different. If it rained, the street is wet. The street is wet. Therefore it rained. But a burst water main or a street-cleaning truck could have wet the street. The same mistake can be made about arguments: if an argument is sound, its conclusion is true; its conclusion is true; therefore it is sound. The unsound argument about birds in the previous section has a true conclusion, so a true conclusion cannot show that an argument is sound.",
      "This mistake is called affirming the consequent. In notation it has the form P → Q; Q; therefore P. A true consequent can have sources other than the antecedent. This also recalls Chapter 3: the antecedent is sufficient for the consequent, but the consequent is not sufficient for the antecedent. Being sound is enough to guarantee a true conclusion; a true conclusion is not enough to guarantee soundness.");
    swap(4, 1, "Reasoning from observed cases to unobserved ones is a familiar kind of induction.",
      "Reasoning from observed cases to unobserved ones is called induction, in one familiar sense of that word.");
    swap(4, 4, "Hume's difficulty isn't resolved just by collecting more examples of successful prediction.",
      "Hume's difficulty isn't resolved just by collecting more examples of successful prediction. This is the problem of induction: the difficulty of showing how reasoning from observed to unobserved cases can be justified without assuming the very kind of reasoning that is in question.");
    swap(4, 5, "his account of custom or habit explains why we naturally form expectations from repeated experience.",
      "his account of custom or habit explains why we naturally form expectations from repeated experience (E 5.5–5.6).");
    S[5][1][2] = "This is often called abduction, or inference to the best explanation. Charles Sanders Peirce used the word abduction for the kind of reasoning by which explanatory hypotheses are first proposed. The phrase “inference to the best explanation” became current after Gilbert Harman's 1965 paper of that title, and it usually stresses something slightly different: the grounds for preferring one hypothesis to its competitors once they are on the table.";
    S[6][1].splice(4, 0, "The philosopher John Pollock gave names to this difference. A defeater is a consideration that weakens or cancels the support a reason gives for a conclusion. A rebutting defeater is a reason to think the conclusion false. An undercutting defeater is a reason to doubt that the evidence supports the conclusion, without being any reason to think the conclusion false. The absent eyewitness is an undercutting defeater: it removes the support the report gave, but it is not by itself a reason to think the event did not happen.");
    S[2][1][9] = "Here both premises are true, but the conclusion is false. Belonging to the same broad class doesn't make one class part of the other. A situation in which an argument's premises are true and its conclusion false shows that the argument is not valid, and so that no argument of the same form is guaranteed to be valid. In formal logic, a structure that represents such a situation for an argument form is called a countermodel; Volume II develops the idea.";
    S[6][1][2] = "By contrast, someone might argue that a belief is true and therefore counts as knowledge. A critic can answer with a lucky true belief: someone glances at a stopped clock that happens, by coincidence, to show the right time. The objection doesn't deny that the belief is true. It denies that truth alone gives adequate grounds for the conclusion. If we supply the argument's missing premise, that every true belief is knowledge, the objection becomes a counterexample to that premise.";
    chapter.model = "Premises: the park is reachable by bus; there is a reason to maintain public amenities that people can reach. Conclusion: the city should fund the park's maintenance. The argument is not deductive: it offers a pro tanto reason rather than a guarantee. An objection might grant both premises and challenge the link, since other urgent needs could outweigh the reason. That objection targets the support, not the truth of the premises.";
    chapter.primaryReading = { citation: "Aristotle, Prior Analytics I.1, 24b18–20 (A. J. Jenkinson translation); David Hume, Enquiry concerning Human Understanding IV, especially Part II, E 4.14–4.23.", url: chapter.primaryReading.url };
    chapter.vocabularyIntroductions = {
      "Conclusion": "conclusion. The claims offered",
      "Premise": "premises. An argument doesn",
      "Enthymeme": "enthymeme. Supplying",
      "Deductive validity": "deductive validity.",
      "Sound argument": "sound argument is a deductive",
      "Conditional": "conditional: a claim that one thing",
      "Modus ponens": "modus ponens. Its name",
      "Modus tollens": "modus tollens. It is valid",
      "Affirming the consequent": "affirming the consequent. In notation",
      "Antecedent": "antecedent is the part introduced",
      "Consequent": "consequent is the part that follows",
      "Induction": "induction, in one familiar",
      "Problem of induction": "problem of induction: the difficulty",
      "Abduction": "abduction, or inference",
      "Rebutting defeater": "rebutting defeater is a reason",
      "Undercutting defeater": "undercutting defeater is a reason"
    };
    chapter.textbookNotes = [
      { section: 1, title: "Going further · What Aristotle meant by an enthymeme", prose: [
        "Today an enthymeme usually means an argument with an unstated premise. Aristotle's own use was different. In the Rhetoric he calls the enthymeme a rhetorical syllogism: the kind of deduction a speaker uses before a public audience, often drawing on what is usually or probably true rather than on what must be true (I.2, 1356b4–5, 1357a30–33). He adds that such arguments often have fewer premises than a full syllogism, because when a premise is familiar the hearers supply it themselves (1357a16–19). The modern sense draws on that remark, although scholars dispute how closely it matches Aristotle's idea."
      ] },
      { section: 2, title: "Philosopher profile · Aristotle (384–322 BCE)", prose: [
        "Aristotle studied in Plato's Academy for about twenty years and, after a long period away from Athens, founded his own school there, the Lyceum. His writings on reasoning, later gathered under the title Organon (“instrument”), include the Prior Analytics, the first systematic theory of valid inference. Its subject is the syllogism: an argument with two premises and a conclusion, each saying that all, some or none of one kind of thing belongs, or does not belong, to another, like the arguments about dogs and mammals in this section.",
        "For more than two thousand years Aristotle's syllogistic was the core of logic as it was taught. Modern logic, transformed by Gottlob Frege's Begriffsschrift (1879), can represent relations and patterns of generality that the syllogism cannot express. It keeps Aristotle's central idea: whether an argument is valid depends on its form, not on its subject matter."
      ] },
      { section: 4, title: "Philosophical debate · Answering Hume", prose: [
        "Philosophers have answered the problem of induction in several ways, and none is universally accepted. Hume's own answer is given in Section V of the Enquiry, titled “Sceptical Solution of these Doubts.” He explains our inductive expectations by custom or habit, which he calls the great guide of human life, without claiming to have justified them by reasoning (E 5.5–5.6).",
        "Karl Popper argued that science can do without induction: theories are never confirmed by their successes, only tested by serious attempts to refute them. Critics reply that we still rely on well-tested theories when we predict and act, which seems to bring inductive trust back in. P. F. Strawson argued that asking whether induction is reasonable is confused, because being reasonable about unobserved cases simply means proportioning belief to inductive evidence. Others grant that induction can only be supported inductively, but argue that a method which is in fact reliable can give knowledge without a non-circular justification. Each answer has to explain why good evidence is good, and the debate continues."
      ] },
      { section: 5, title: "Objection and reply · The best of a bad lot", prose: [
        "An objection, pressed by Bas van Fraassen in Laws and Symmetry (1989): inference to the best explanation can at most select the best of the hypotheses someone has thought of. If the true explanation is not among them, the best of a bad lot is still a bad hypothesis. Why think the true explanation is usually among those we consider?",
        "A reply: in practice we rarely reason from a fixed list. The gardener checks for disease and root damage, looks for signs of possibilities not yet considered, and holds the best explanation with the confidence that the comparison warrants. The objection shows that explanatory support is comparative and fallible. Whether it shows more, for instance that we should not believe even our best scientific theories, is a further question, taken up in Volume VI."
      ] }
    ];
    chapter.summary = [
      "An argument offers premises as reasons for a conclusion. What decides a claim's role is its relation to other claims, not its position in a sentence, and arguments differ from explanations, which account for something already accepted. Many arguments leave premises unstated. Supplying them clarifies the reasoning and often exposes the assumption that most needs defense, but a supplied premise should not be attributed to an author without evidence. A deductive argument is valid when its premises cannot all be true while its conclusion is false, and sound when it is also free of false premises. Truth, validity and soundness are three different questions.",
      "Conditional reasoning has valid patterns, modus ponens and modus tollens, and a tempting invalid one, affirming the consequent. Not all good reasoning is deductive. Induction extends observed patterns to new cases, and Hume asked what could justify it without circularity. Abduction favors the hypothesis that best explains the evidence, comparatively and fallibly. Finally, objections differ in what they establish: some challenge a premise, some the link between premises and conclusion, and some undercut the evidence without showing that the conclusion is false."
    ];
    chapter.references = [
      ["Aristotle, Prior Analytics I.1, 24b18–20 (primary; A. J. Jenkinson translation)", "https://classics.mit.edu/Aristotle/prior.1.i.html"],
      ["Aristotle, Rhetoric I.2, 1356b–1357a, on the enthymeme (primary; W. Rhys Roberts translation; online text uses Part 2)", "https://classics.mit.edu/Aristotle/rhetoric.1.i.html"],
      ["David Hume, An Enquiry concerning Human Understanding IV, especially Part II, E 4.14–4.23 (primary; numbered text)", "https://davidhume.org/texts/e/4"],
      ["David Hume, An Enquiry concerning Human Understanding V, E 5.5–5.6, on custom (primary; numbered text)", "https://davidhume.org/texts/e/5"],
      ["Leah Henderson, “The Problem of Induction,” especially §§4.1 and 5.2 (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/induction-problem/"],
      ["Igor Douven, “Abduction,” especially §2 on the argument of the bad lot (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/abduction/"]
    ];
    chapter.reflection = "Reconstruct an argument you have recently heard for a practical conclusion. State its premises, supply any unstated premise it needs, and say whether the argument is meant to be deductive, inductive or explanatory. Then identify the strongest objection and say what kind of objection it is.";
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed3-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("premise", 0, "foundational", "Premise and conclusion",
        "“Children deserve moral consideration, for they are human beings, and every human being deserves moral consideration.” Which claim is the conclusion?", 2,
        ["Every human being deserves moral consideration.", "Children are human beings.", "Children deserve moral consideration.", "Only human beings deserve moral consideration."],
        ["This general principle is offered as a reason, so it is a premise.",
         "This links children to the principle; it is the second premise.",
         "This is the claim that the other two statements are offered to support.",
         "The argument never says this; it would add an exclusivity claim the passage does not make."],
        "Ask what the speaker is trying to show, and what is offered as the reason."),
      mk("roles", 0, "foundational", "The role of a claim",
        "A claim defended in one chapter of a treatise is relied on in a later chapter when the author argues for something else. What is its role in the later argument?", 0,
        ["A premise, since there it supports another claim.", "A conclusion, since it was once argued for.", "Neither, since a claim cannot change its role.", "An explanation, since it is already accepted."],
        ["A claim's role depends on its place in a particular argument, and in the later one it gives support.",
         "Having been defended earlier does not fix its role in every later argument.",
         "The same claim can be a conclusion in one argument and a premise in another.",
         "Accepted claims can serve as premises; being accepted does not make a claim an explanation."],
        "Ask what the claim is doing in the argument where it now appears."),
      mk("explain", 0, "foundational", "Argument and explanation",
        "An inquiry report, written after a bridge fell into a river, states: “The bridge collapsed because corrosion had weakened its supports.” What is the sentence mainly doing?", 1,
        ["Arguing that the bridge collapsed, using corrosion as evidence.", "Explaining what caused a collapse the report treats as known.", "Arguing that corrosion is the only possible cause of collapse.", "Defining what the collapse of a bridge consists in."],
        ["The collapse is not in doubt, so the sentence is not trying to establish it.",
         "When a fact is accepted and the question is why, “because” introduces an explanation.",
         "The sentence names one cause; it makes no claim that no other cause is possible.",
         "The sentence gives a cause of an event, not an account of what such an event is."],
        "Ask what is already accepted and what is being supplied."),
      mk("implicit", 1, "foundational", "Unstated premises",
        "“The action breaks a promise, so it is morally wrong.” Which added premise would make the argument deductively valid?", 2,
        ["Some actions that break promises are morally wrong.", "Most people believe that breaking promises is wrong.", "Every action that breaks a promise is morally wrong.", "Breaking a promise gives a reason against an action."],
        ["“Some” does not guarantee that this particular action is among the wrong ones.",
         "A claim about what people believe does not connect this action to its being wrong.",
         "With this premise the conclusion must follow; whether the premise is true is a separate question.",
         "A reason against an action may be outweighed, so this supports the conclusion without guaranteeing it."],
        "Ask what would have to be true for the conclusion to follow with no exceptions."),
      mk("qualify", 1, "intermediate", "Validity and a doubtful premise",
        "Chapter 3 suggested that a promise may justifiably be broken to perform an urgent rescue. What does that suggest about the premise that makes the promise argument valid?", 1,
        ["That the premise is true, since it makes the argument valid.", "That it may be false, so the argument may be valid but unsound.", "That the argument was never really about promises at all.", "That the conclusion is false whenever a promise is broken."],
        ["Validity concerns the link between premises and conclusion, not whether any premise is true.",
         "If some promise-breaking is permissible, the universal premise is false, and the valid argument is unsound.",
         "The argument is plainly about promises; the issue is whether its linking premise is true.",
         "A doubtful premise leaves the conclusion unsupported, not false; the action may be wrong for other reasons."],
        "Separate whether the premise links to the conclusion from whether the premise is true."),
      mk("charity", 1, "intermediate", "Supplying premises fairly",
        "An interpreter supplies a premise that would make an ancient argument valid, but nothing in the text suggests the author accepted it. How should the premise be presented?", 2,
        ["As the author's view, since charity favors the strongest version.", "As an error, since unstated premises should never be supplied.", "As a proposed reconstruction, kept apart from the text itself.", "As proof that the original argument was simply invalid."],
        ["Charity is answerable to the text, and attributing an unsupported premise goes beyond the evidence.",
         "Supplying premises is often needed to understand an argument; the issue is how to label them.",
         "The repair may be valuable, but its status as the interpreter's proposal rather than the author's claim should be clear.",
         "An argument stated without a premise may still rely on an assumption the author took for granted; the question is attribution."],
        "Separate the merit of a premise from the evidence that the author held it."),
      mk("valid", 2, "foundational", "Deductive validity",
        "Which question tests whether an argument is deductively valid?", 0,
        ["Could the premises all be true while the conclusion is false?", "Are the premises all true in the actual world?", "Is the conclusion something most people would accept?", "Would the conclusion be true even without the premises?"],
        ["Validity means that this combination is impossible, so this is exactly the question to ask.",
         "That bears on soundness; a valid argument can have false premises.",
         "How widely a conclusion is accepted says nothing about whether it follows from the premises.",
         "A conclusion can be true on independent grounds without following from these premises."],
        "Think about the link between premises and conclusion, not about whether either is true."),
      mk("unsound", 2, "foundational", "Validity and soundness",
        "All birds are mammals; all mammals are animals; therefore all birds are animals. How should this argument be classified?", 1,
        ["Sound, because its conclusion is true.", "Valid but unsound, because a premise is false.", "Invalid, because one of its premises is false.", "Invalid, because its conclusion does not follow."],
        ["Soundness requires true premises as well as validity, and the first premise is false.",
         "The conclusion follows from the premises, but “all birds are mammals” is false.",
         "A false premise does not break the link between premises and conclusion; the form is valid.",
         "If both premises were true, the conclusion would have to be true, so it does follow."],
        "Check the form first, then check the premises."),
      mk("cats", 2, "foundational", "Showing invalidity",
        "All birds are animals; all cats are animals; therefore all cats are birds. What best shows that this argument is invalid?", 2,
        ["One of its premises is false.", "It draws a conclusion about cats from claims about animals.", "Its premises are true and its conclusion is false.", "Its conclusion is false, whatever the premises say."],
        ["Both premises are true, so the trouble is not a false premise.",
         "Valid arguments often reach conclusions about one group from claims about others.",
         "A case with true premises and a false conclusion shows that the premises do not guarantee the conclusion.",
         "A false conclusion alone does not show invalidity, since a valid argument with a false premise can have one."],
        "Are the premises true? Is the conclusion?"),
      mk("truth", 2, "foundational", "Truth and validity",
        "Someone reaches a true conclusion by an invalid argument. What follows?", 2,
        ["The argument is valid after all, since its conclusion is true.", "The conclusion must be false, since the reasoning was invalid.", "The conclusion is true, but this argument does not establish it.", "The argument is sound, since soundness needs a true conclusion."],
        ["Validity concerns whether the premises guarantee the conclusion, which a true conclusion cannot show.",
         "Invalid reasoning fails to establish a conclusion, but it does not make the conclusion false.",
         "The truth of a conclusion and the quality of the support for it are separate questions.",
         "Soundness requires validity and true premises; a true conclusion is not enough."],
        "Judge the conclusion and the reasoning separately."),
      mk("symbols", 3, "foundational", "Reading notation",
        "Let P be “the argument is sound” and Q be “its conclusion is true.” What does P → Q say?", 1,
        ["The argument is sound, and its conclusion is true.", "If the argument is sound, its conclusion is true.", "If its conclusion is true, the argument is sound.", "The argument is sound only because its conclusion is true."],
        ["That would assert both claims; the arrow asserts only a conditional link between them.",
         "The arrow is read “if ... then,” with P as the antecedent and Q as the consequent.",
         "This reverses the arrow; it is the converse, and it does not follow from P → Q.",
         "The arrow states a conditional, not that one claim explains or causes the other."],
        "Read the arrow as “if ... then,” keeping the order of P and Q."),
      mk("ponens", 3, "foundational", "Modus ponens",
        "If an argument is sound, its conclusion is true. This argument is sound. What follows, and by which pattern?", 0,
        ["Its conclusion is true, by modus ponens.", "Its conclusion is true, by modus tollens.", "Nothing follows until the conclusion is checked separately.", "Its conclusion is true, by affirming the consequent."],
        ["Affirming the antecedent of a conditional licenses its consequent; that is modus ponens.",
         "Modus tollens starts by denying the consequent, but here the antecedent is affirmed.",
         "The conditional and its antecedent together guarantee the consequent; no separate check is needed.",
         "Affirming the consequent would start from Q, but here the second premise affirms P."],
        "Ask which part of the conditional the second premise asserts."),
      mk("tollens", 3, "foundational", "Modus tollens",
        "Given P → Q and ¬Q, what follows?", 3,
        ["P", "Q", "Nothing follows about P.", "¬P"],
        ["If P were true, Q would have to be true, which contradicts ¬Q.",
         "The second premise denies Q, so asserting Q would contradict it.",
         "Supposing P leads to Q, which contradicts ¬Q, so something does follow: ¬P.",
         "Denying the consequent of a conditional licenses denying its antecedent: this is modus tollens."],
        "Suppose P were true. Would that fit with ¬Q?"),
      mk("converse", 3, "foundational", "Affirming the consequent",
        "If an argument is sound, its conclusion is true. This argument's conclusion is true. So the argument is sound. What is wrong with this reasoning?", 2,
        ["The first premise is false, since sound arguments can have false conclusions.", "It denies the antecedent of the conditional.", "Unsound arguments can also have true conclusions.", "Nothing, since it has the form of modus ponens."],
        ["The first premise is true: valid form and true premises guarantee a true conclusion.",
         "It denies nothing; it affirms the consequent and then infers the antecedent.",
         "Being sound is enough for a true conclusion but not required for one, so this is affirming the consequent.",
         "Modus ponens affirms the antecedent; this argument affirms the consequent instead."],
        "Ask whether anything other than soundness could make a conclusion true."),
      mk("induction", 4, "intermediate", "Inductive reasoning",
        "Every carefully tested sample of a metal has expanded when heated under the same conditions. What best describes the prediction that the next sample will expand?", 1,
        ["A deduction: the earlier samples guarantee the result.", "An induction: well supported but not guaranteed.", "An abduction: it explains why the samples expanded.", "Unsupported, since induction cannot be justified."],
        ["Past samples do not logically entail how the next will behave; there is no contradiction in its differing.",
         "Reasoning from observed to unobserved cases can give strong grounds without certainty.",
         "The prediction concerns a further case; it does not propose an explanation of what was observed.",
         "Hume questions how induction is justified; the chapter does not conclude that inductive evidence gives no support."],
        "Ask whether the evidence could be exactly as described and the prediction still fail."),
      mk("hume", 4, "intermediate", "The problem of induction",
        "Someone defends induction by pointing out that it has worked well in the past. Why does Hume think this reply fails?", 2,
        ["Because induction has in fact often failed in the past.", "Because past success is irrelevant to what we should expect.", "Because it uses induction to justify induction.", "Because only deduction can ever give reasons for belief."],
        ["Hume's point does not depend on a poor record; a perfect record would face the same problem.",
         "Hume does not simply assert irrelevance; he argues that the reply cannot show relevance without circularity.",
         "Inferring future success from past success is itself an inductive step, so the reply assumes what is in question.",
         "Hume shows that deduction cannot connect past and future here, not that it is the only source of reasons."],
        "Ask what kind of inference the reply itself relies on."),
      mk("abduction", 5, "intermediate", "Inference to the best explanation",
        "A plant wilts in dry soil. The gardener checks for disease and root damage, finds no sign of either, and concludes that lack of water is the likeliest cause. What kind of reasoning is this?", 1,
        ["Deduction, since the evidence rules out every alternative.", "Abduction, favoring the explanation that best fits the evidence.", "Induction, generalizing from many observed wilting plants.", "Affirming the consequent, which makes the inference worthless."],
        ["The gardener has checked some alternatives, not all, so the conclusion is favored rather than guaranteed.",
         "Comparing rival explanations and favoring the best one is inference to the best explanation.",
         "The reasoning concerns the cause in this plant, not a generalization from a sample of plants.",
         "As a deduction it would be fallacious, but as an explanatory inference it can give real support."],
        "Ask what the gardener is comparing."),
      mk("rivals", 5, "intermediate", "Comparing explanations",
        "Two rival theories both predict an observation equally well, and it then occurs. What does the observation show about the rivals?", 2,
        ["That the theory proposed first gains the most support.", "That both theories are proved true by deduction.", "Nothing about which is better, since both expected it equally.", "That both are now confirmed enough to accept together."],
        ["When a theory was proposed is irrelevant; an observation both predict equally well favors neither.",
         "Inferring a theory from its successful prediction would be affirming the consequent.",
         "An observation that both theories make equally expected cannot favor either; evidence they predict differently is needed.",
         "Conflicting rivals cannot both be accepted, and this observation gives no reason to prefer one of them."],
        "Ask what you would expect to see if one theory were right and the other wrong."),
      mk("witness", 6, "intermediate", "Rebutting and undercutting",
        "A report was offered as eyewitness testimony, but the witness turns out not to have been present. What kind of objection is this?", 0,
        ["Undercutting: it removes the report's support, not the event.", "Rebutting: it gives evidence that the event did not occur.", "A counterexample: it shows that the reported claim is false.", "No real objection, since the event might have happened anyway."],
        ["It attacks the link between the report and the event, leaving the event itself unrefuted.",
         "A rebutting defeater would be evidence against the event; this concerns only the report's basis.",
         "Nothing here is a case in which the reported claim fails; the objection concerns the evidence.",
         "The event may have occurred, but this testimony no longer supports believing that it did."],
        "Separate the claim from the reason given for believing it."),
      mk("transfer", 6, "intermediate", "Cumulative evaluation",
        "A philosopher offers two independent arguments for a claim, and a critic shows that one of them has a false premise. What is the right response?", 1,
        ["Conclude that the claim is false, since its support has failed.", "Grant that one argument fails and assess the other on its merits.", "Infer that the second argument probably shares the same flaw.", "Set the criticism aside, since a second argument exists anyway."],
        ["Losing one argument does not show the claim false, and another argument remains.",
         "Independent arguments stand or fall separately, so the second must be evaluated in its own right.",
         "Independence means that a flaw in one gives no reason, by itself, to doubt the other.",
         "The failed argument should still be acknowledged; a second argument does not rescue the first."],
        "Ask whether the criticism hits the claim itself or only one argument for it.", true)
    ];
    // Spread correct answers across positions (source order; the reader also shuffles display order per ID).
    const place = { implicit: 3, qualify: 3, unsound: 3, rivals: 3, truth: 0, charity: 0 };
    for (const q of fresh) {
      const to = place[q.id.slice((id + "-ed3-").length)];
      if (to === undefined) continue;
      const [opt] = q.options.splice(q.answer, 1); q.options.splice(to, 0, opt);
      const [fb] = q.feedback.splice(q.answer, 1); q.feedback.splice(to, 0, fb);
      q.answer = to;
    }
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-04
  // BEGIN textbook reconstruction intro-05 · December 11, 2026
  // Chapter 5 brought to the textbook benchmark. The exposition of the Laches is kept; targeted additions define
  // virtue (aretē), explain hoplite warfare, give Plato's own examples (Plataea, the well-divers) with locations,
  // name the unity of the virtues and gloss aporia. The question bank is replaced: the correct answer was the unique
  // longest option in 13 of 17 items and much feedback restated the key. All 17 active items move unchanged into
  // retiredChecks; the 18 replacements carry "-ed3-" IDs. Prior state: PHILOSOPHY_PRE_RECONSTRUCTION["intro-05"].
  {
    const id = "intro-05";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    const S = chapter.sections;
    const swap = (s, p, from, to) => {
      if (!S[s][1][p].includes(from)) throw new Error("intro-05 anchor missing: " + from);
      S[s][1][p] = S[s][1][p].replace(from, to);
    };
    swap(0, 0, "By the end, the participants find themselves facing a problem about the nature of virtue itself.",
      "By the end, the participants find themselves facing a problem about the nature of virtue itself. Virtue here translates the Greek aretē, which means excellence: whatever makes a thing good at what it does. A Greek could speak of the aretē of a knife or a horse. In a person, the virtues are qualities such as courage, justice, moderation, piety and wisdom, which make someone good at living well. The word therefore carries less of the moralizing tone that “virtue” can have in English.");
    swap(0, 1, "Socrates steers the conversation in a different direction.",
      "Socrates, who has served in battle alongside Laches (181b), steers the conversation in a different direction. He insists that such a question should be decided by knowledge, not by a show of hands (184d–e).");
    swap(1, 0, "especially in hoplite warfare.",
      "especially in hoplite warfare, in which heavily armed citizen infantry fought in a close formation that collapsed if men broke ranks.");
    swap(1, 1, "Soldiers can show courage by retreating strategically.",
      "Soldiers can show courage by retreating strategically; Socrates mentions the Scythian horsemen, who fight while withdrawing, and the Spartans at Plataea, who fell back and then turned to win the battle (191a–c).");
    swap(2, 5, "Socrates considers cases where knowledge or skill makes a task less dangerous than it would be for someone without that knowledge.",
      "Socrates considers cases where knowledge or skill makes a task less dangerous than it would be for someone without that knowledge. A soldier who holds his position because he has calculated that reinforcements are coming and the enemy is weaker, or a trained diver going down into a well, endures with wisdom; a man who dives in without any skill seems more daring, yet his endurance is less wise (192e–193c).");
    swap(2, 5, "A soldier who holds his position because he has calculated that reinforcements are coming and the enemy is weaker,", "A soldier who holds his position because he has calculated that reinforcements are coming and the enemy is weaker, compared with a man in the opposite camp who holds out without those advantages,");
    swap(2, 5, "Laches is inclined to count some of the latter cases as more courageous.", "Laches is inclined to count the less skilled man as the more courageous (193b–d).");
    swap(0, 4, "Its purpose is not to lead", "As the method is presented here, its purpose is not to lead");
    swap(4, 2, "A physician, for example,", "Laches objects with the example of a physician, and Nicias replies (195b–d): a physician");
    chapter.objectives = chapter.objectives.map(o => o.replace("contradictions", "inconsistencies"));
    swap(3, 0, "is often called the Socratic elenchus. Its distinctive feature is",
      "is often called the Socratic elenchus, from a Greek word for testing or cross-examination. The distinctive feature of the elenchus is");
    swap(4, 5, "Perhaps the virtues are much more closely connected than our ordinary classifications suggest.",
      "Perhaps the virtues are much more closely connected than our ordinary classifications suggest. That possibility is known as the unity of the virtues: the view that the virtues cannot be possessed separately, or even that they are at bottom a single kind of knowledge. Plato's Protagoras (329c–334c, 349a–360e) explores it at length.");
    swap(5, 0, "Philosophers often call this kind of unresolved puzzlement aporia.",
      "Philosophers often call this kind of unresolved puzzlement aporia, from the Greek for having no way through.");
    chapter.vocabularyIntroductions = {
      "Virtue": "Virtue here translates",
      "Socratic method": "Socratic method is a form",
      "Elenchus": "elenchus, from a Greek word",
      "Equivocation": "equivocation: using",
      "Unity of the virtues": "unity of the virtues: the view",
      "Aporia": "aporia, from the Greek"
    };
    chapter.textbookNotes = [
      { section: 0, title: "Historical context · Laches and Nicias", prose: [
        "Both of Socrates' conversation partners were real Athenian generals of the Peloponnesian War. Laches was killed at the battle of Mantinea in 418 BCE. Nicias, a cautious and pious commander, led the Athenian expedition to Sicily, whose failure in 413 BCE ended in his surrender and execution; the historian he had argued against the expedition before being made one of its three commanders (Thucydides VI.8–24), and Thucydides records that he delayed the army's retreat on the advice of seers after an eclipse of the moon (VII.50).",
        "Plato wrote the dialogue years after these events, and his first readers knew how both men's lives ended. Some passages would have read with sharp irony. In the dialogue, Nicias agrees that a general should command the seer rather than be commanded by him (198e–199a), and he defines courage as a kind of knowledge."
      ] },
      { section: 3, title: "Philosophical debate · Can the elenchus show that a view is false?", prose: [
        "An elenchus shows that a respondent's beliefs are inconsistent. Yet Socrates often speaks as if he has shown that a particular proposal is false. How can inconsistency within one person's beliefs establish falsehood? Gregory Vlastos called this the problem of the elenchus, in “The Socratic Elenchus” (Oxford Studies in Ancient Philosophy 1, 1983).",
        "Vlastos proposed that Socrates assumes something substantial: that anyone who holds a false moral belief also holds true beliefs that entail its denial, so that examination will always expose the false one. Vlastos found support for this in the Gorgias (474b, 479e–480b). Critics doubt that the texts commit Socrates to so strong an assumption, and some argue that he claimed less than Vlastos supposed: only that a proposal cannot be maintained together with other things the respondent accepts. On that reading the elenchus tests people's beliefs rather than proving theses, which fits the chapter's emphasis on what refutation does and does not establish."
      ] },
      { section: 4, title: "Key concept · Aristotle on courage", prose: [
        "Aristotle treats each virtue as a mean: a middle state between a vice of excess and a vice of deficiency. Courage is the mean concerned with fear and confidence. The courageous person fears the right things, for the right reason, in the right way and at the right time, and faces danger for the sake of what is noble (Nicomachean Ethics III.7). On one side lies cowardice; on the other, rashness, and an excess of fearlessness for which Aristotle says there is no name.",
        "He also lists states that resemble courage without being it (III.8). Among them is the confidence of professional soldiers, who seem brave because experience shows them that many dangers are empty, and who may flee when the danger turns out to be real. In the same passage he remarks that Socrates thought courage was knowledge (1116b4–5). His own view is that knowledge of this kind can make a person bold without making them courageous, which bears directly on the puzzle of the diver in the Laches."
      ] }
    ];
    chapter.summary = [
      "Plato's Laches begins with a practical question about educating young men and turns, through Socrates' questioning, into an inquiry into courage. Laches first identifies courage with standing firm in battle; examples of courageous retreat show that standing firm is not necessary for courage, and a modern example, a soldier held in place by paralysis, suggests that it is not sufficient. His second proposal, endurance of the soul, runs into foolish endurance, and the qualification “wise endurance” runs into cases where the less skilled seem more daring.",
      "The elenchus works by drawing out conflicts among a respondent's own commitments. It can show that a set of beliefs cannot all be true without showing which belief to give up, and it depends on sincere assent and stable meanings. Nicias' account, courage as knowledge of what is to be feared, threatens to turn courage into knowledge of good and evil in general, raising the question of the unity of the virtues. The dialogue ends in aporia, but with a clearer sense of what an adequate account must explain."
    ];
    chapter.primaryReading = {
      citation: "Plato, Laches 190d–193d (W. R. M. Lamb translation, 1924; numbered text); optional extension 194d–199e.",
      url: "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg019.perseus-eng2:192/"
    };
    chapter.references = [
      ["Plato, Laches 178a–201c, especially 190d–193d and 194d–199e (primary; W. R. M. Lamb, 1924; numbered text)", chapter.primaryReading.url],
      ["Plato, Laches (primary; the same Lamb translation on the Modern Translation Project, with Stephanus numbers)", "https://moderntranslationproject.com/plato/laches/lamb/text/"],
      ["Aristotle, Nicomachean Ethics III.6–9 (primary; W. D. Ross translation)", "https://classics.mit.edu/Aristotle/nicomachaen.3.iii.html"],
      ["Paul Woodruff, “Plato's Shorter Ethical Works” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/plato-ethics-shorter/"]
    ];
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed3-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("end", 0, "foundational", "Means and ends",
        "The fathers ask whether training in fighting in armor will benefit their sons. Why does Socrates turn the conversation toward courage?", 0,
        ["Because judging a training requires knowing what it is meant to produce.", "Because the generals had shown they knew nothing about military training.", "Because the fathers had asked him directly for a definition of courage.", "Because the question of training could be settled by taking a vote."],
        ["Whether a means serves its end can only be judged once the end is understood, and courage is the part of virtue the training is meant to produce (190d).",
         "The generals are experienced; the dialogue questions whether experience settles what courage is.",
         "The fathers asked a practical question about training; Socrates is the one who changes the subject.",
         "Socrates insists that such a question be settled by knowledge rather than by a majority (184d–e)."],
        "Ask what you would need to know to judge whether a training does any good."),
      mk("virtue", 0, "foundational", "Virtue",
        "What Greek word does “virtue” translate in this chapter, and what does it mean?", 1,
        ["Aretē: a settled habit of obeying the city's laws.", "Aretē: excellence, the qualities that make one good at living well.", "Eudaimonia: a lasting feeling of contentment with all of one's achievements.", "Aretē: the courage and skill that make a good soldier."],
        ["Lawfulness may be part of one virtue, but aretē means excellence in general, not obedience.",
         "Aretē covers courage, justice, moderation and wisdom, the excellences of a good human life.",
         "Eudaimonia means flourishing (Chapter 2), and it is not a feeling; virtue translates a different word.",
         "Courage is one virtue among several; a person's aretē also includes justice, moderation and wisdom."],
        "Recall the word the chapter glosses as excellence."),
      mk("method", 0, "foundational", "The Socratic method",
        "Which aim best describes the Socratic method as the chapter presents it?", 2,
        ["Leading a partner, step by step, to a conclusion chosen in advance.", "Collecting expert opinions and adopting the most widely shared one.", "Finding what a claim means, what supports it and whether it fits other beliefs.", "Showing that every proposed definition can eventually be refuted by a counterexample."],
        ["The chapter contrasts the method with steering someone toward a predetermined conclusion.",
         "Expert opinion is examined in the Laches, not simply adopted.",
         "Clarifying a claim, its reasons and its fit with other commitments is what the questioning aims at.",
         "Refutation is a frequent result, not the aim; the method seeks understanding."],
        "Separate what often happens in a Socratic conversation from what it is for."),
      mk("necessity", 1, "foundational", "Necessary conditions",
        "Laches accepts that a soldier can show courage in a well-judged retreat. Which claim does this case defeat?", 3,
        ["Standing firm is sometimes courageous.", "Standing firm can be evidence of courage.", "Some courageous acts, at least, involve standing firm.", "Every courageous act involves standing firm."],
        ["A courageous retreat is compatible with other cases in which standing firm is courageous.",
         "Something can be evidence of courage without being required for it.",
         "The retreat leaves other courageous acts of standing firm untouched.",
         "The retreat is courage without standing firm, so standing firm is not necessary for courage."],
        "Which claim would a single case of this kind refute?"),
      mk("sufficiency", 1, "foundational", "Sufficient conditions",
        "Which case would show that standing firm is not sufficient for courage?", 1,
        ["A soldier retreats in good order so as to protect his wounded comrades.", "A soldier stays at his post only because paralysis stops him moving.", "A soldier stands firm for a worthy cause despite great fear.", "A coward runs away at the first sight of the enemy."],
        ["That would test necessity: it is a case of courage without standing firm.",
         "Standing firm is present while courage is absent, so standing firm is not enough for courage.",
         "Here standing firm and courage both seem present, so nothing is defeated.",
         "Neither standing firm nor courage is present, so the case tests neither direction."],
        "Look for the proposed condition without the quality it is meant to guarantee."),
      mk("behavior", 1, "intermediate", "Behavior and virtue",
        "Why does the chapter say that outward behavior cannot by itself settle whether an act was courageous?", 1,
        ["Because courage is a feeling, and feelings are hidden from every outside observer.", "Because the same action can come from different motives and understanding.", "Because the agent's own report is the best evidence of bravery.", "Because courage depends on the outcome rather than the action."],
        ["Courage involves more than a feeling and often shows in action; the point is that one action can have different sources.",
         "Someone calm through ignorance of danger differs from someone who understands it and still responds well.",
         "Reports can mislead; the chapter claims only that behavior alone does not settle the question.",
         "The chapter locates the difference in motive and understanding, not in how things turn out."],
        "Compare two people who act alike for different reasons."),
      mk("chain", 2, "foundational", "Following the reasoning",
        "Suppose all endurance is courageous and all courage is admirable. What follows from these two claims?", 1,
        ["All admirable acts are acts of endurance.", "All endurance is admirable.", "Some courage is not a form of endurance.", "Nothing follows until we know more about courage."],
        ["This reverses the direction; the claims say nothing about every admirable act.",
         "Chaining the two universal claims carries endurance through courage to admirability.",
         "Nothing in the claims implies this; they are compatible with all courage being endurance.",
         "The two claims together already guarantee a conclusion about endurance."],
        "Trace endurance through the first claim and then the second."),
      mk("conflict", 2, "foundational", "Identifying the conflict",
        "Laches holds that all endurance is courageous and all courage admirable. He also accepts that foolish endurance is not admirable. What follows?", 1,
        ["It shows that courage is not admirable after all.", "It makes the set of commitments inconsistent.", "It proves that endurance has nothing to do with courage.", "It is irrelevant, since it concerns harm rather than courage."],
        ["That is one possible response, but the conflict alone does not single it out.",
         "If all endurance is admirable but some is not, the commitments cannot all be true together.",
         "The conflict shows that the unrestricted claim fails, not that endurance is irrelevant to courage.",
         "It concerns admirability, which links it directly to the claim that courage is admirable."],
        "Can all three commitments be true at once?"),
      mk("diagnosis", 2, "foundational", "What inconsistency shows",
        "Three commitments turn out to be inconsistent. What does the inconsistency alone establish?", 2,
        ["That the most recently adopted commitment is false.", "That the most doubtful commitment is the false one.", "That at least one of them is false, but not which.", "That the questioner's own view must be correct."],
        ["The order in which beliefs were adopted does not show which one is false.",
         "Logic alone does not say which is false; judging which is most doubtful needs further reasons.",
         "Logic shows that the set cannot all be true; further reasons are needed to decide what to revise.",
         "Exposing a conflict in someone's beliefs does not establish any rival view."],
        "Separate what logic shows from what judgment must decide."),
      mk("wells", 2, "intermediate", "Wise endurance under pressure",
        "Socrates compares a trained diver with a man who dives into a well without skill (192e–193c). Which point troubles the account of courage as wise endurance?", 0,
        ["Laches counts the unskilled diver more courageous, though less wise.", "Diving into wells is too unusual to tell us much about courage.", "The skilled diver faces no real danger, so shows no endurance.", "Wisdom seems to make endurance unnecessary in skilled tasks."],
        ["If the less wise endurance is the more courageous, courage cannot simply be wise endurance.",
         "Socrates chooses ordinary dangerous tasks precisely because they seem to call for daring.",
         "The skilled diver still endures danger; the issue is which endurance Laches counts as more courageous.",
         "The skilled diver still endures; the trouble is that Laches ranks the less wise endurance higher."],
        "Ask which diver Laches calls more courageous, and why that matters."),
      mk("elenchus", 3, "intermediate", "The elenchus",
        "What does a Socratic elenchus typically show?", 0,
        ["That a respondent's claim conflicts with other things the respondent accepts.", "That the respondent's view conflicts with what the questioner himself believes about it.", "That a respondent's claim is false, together with the true alternative.", "That the respondent has no real beliefs about the subject at all."],
        ["The method tests a position against commitments the respondent already holds.",
         "A clash with the questioner's beliefs only restates a disagreement; the elenchus works from the respondent's own commitments.",
         "An elenchus can expose inconsistency without supplying a true replacement.",
         "The method depends on the respondent's beliefs; it examines them rather than denying that they exist."],
        "Whose commitments does the questioning draw on?"),
      mk("assent", 3, "intermediate", "Fair examination",
        "A respondent agrees to a premise only to end an embarrassing exchange. Why does the chapter think this weakens the examination?", 0,
        ["Pressured agreement may not reflect what the respondent believes.", "Premises must be proved before anyone may agree to them.", "Embarrassment shows that the premise must be false.", "A respondent's agreement matters less than the questioner's logic."],
        ["The elenchus tests a person's considered beliefs, so agreement given under pressure gives a false picture.",
         "Socratic examination begins from what participants accept, not from proven premises.",
         "Embarrassment says nothing about a premise's truth; the problem is what the agreement reveals.",
         "The elenchus works from the respondent's own commitments, so sincere agreement matters a great deal."],
        "What is the examination supposed to be testing?"),
      mk("equivocation", 3, "intermediate", "Equivocation",
        "In one premise “wise” means technically effective; in the next it means morally justified. What is the problem?", 0,
        ["Equivocation: the inference looks valid only because a word shifts meaning.", "Circularity: the argument assumes its own conclusion as a premise.", "Affirming the consequent: the argument reverses a conditional.", "None, since technical skill and moral judgment usually go together."],
        ["If the two senses differ, the premises no longer connect and the inference fails.",
         "Nothing here assumes the conclusion; the problem is a shift in a term's meaning.",
         "No conditional is reversed; the trouble lies in what “wise” means in each premise.",
         "Even if they often coincide, the premises use the word differently, and the inference depends on one sense."],
        "Does “wise” mean the same thing in both premises?"),
      mk("nicias", 4, "intermediate", "Nicias' account",
        "Nicias defines courage as knowledge of what is to be feared and what is not. Why is this an advance on defining it as endurance?", 0,
        ["It explains why ignorant boldness need not be courage.", "It identifies courage with a visible pattern of behavior.", "It shows that experts in any skill are the most courageous.", "It settles the question that the earlier accounts left open."],
        ["Tying courage to understanding separates appropriate confidence from boldness that comes from not seeing the danger, such as the fearlessness of children or animals (196e–197c).",
         "It does the opposite, locating courage in judgment rather than in observable conduct.",
         "The physician example shows that knowing outcomes in a skill is not knowledge of good and evil.",
         "The dialogue goes on to find a serious difficulty with this account too."],
        "Ask what a definition in terms of knowledge can exclude that endurance cannot."),
      mk("physician", 4, "intermediate", "Knowledge of value",
        "A physician knows how an illness will progress. Why is that not yet the knowledge Nicias' account requires?", 1,
        ["Because physicians are rarely in any physical danger.", "Because knowing what will happen is not knowing whether it is good or bad.", "Because medical knowledge is less certain than military knowledge.", "Because courage depends more on feeling than on any kind of knowledge."],
        ["The point concerns the kind of knowledge involved, not the physician's own risk.",
         "Courage on Nicias' account needs knowledge of value, which goes beyond predicting outcomes.",
         "The chapter compares kinds of knowledge, not degrees of certainty.",
         "Nicias' account makes knowledge central; the question is which knowledge it must be."],
        "Separate predicting an outcome from judging whether it is to be feared."),
      mk("unity", 4, "intermediate", "Courage and virtue as a whole",
        "Socrates argues that knowledge of what is to be feared would have to be knowledge of all goods and evils (198a–199e). Why is that a problem for Nicias?", 1,
        ["Because such knowledge could be gained only through long military experience.", "Because courage would then be the whole of virtue, not one part.", "Because fear concerns the past rather than the future.", "Because Nicias had earlier defined courage as endurance."],
        ["The difficulty concerns what the knowledge would cover, not how it is acquired.",
         "The participants treated courage as one part of virtue, and the account erases that distinction.",
         "Fear concerns expected evils; the problem is that the relevant knowledge cannot be confined to them.",
         "Endurance was Laches' proposal; Nicias defined courage as a kind of knowledge."],
        "Ask what else knowledge of all goods and evils would include."),
      mk("aporia", 5, "intermediate", "Aporia",
        "The Laches ends in aporia. What have the participants nevertheless gained?", 2,
        ["An agreed definition of courage that they decide to keep.", "Proof that courage cannot be defined by anyone.", "Specific demands that any better account of courage must meet.", "Little, since an inquiry that reaches no conclusion has achieved little."],
        ["Aporia means they lack an agreed account; no definition is accepted at the end.",
         "Failing to find a definition in one conversation does not show that none exists.",
         "Each failed proposal names a demand that a better account of courage will have to meet.",
         "The chapter argues that identifying specific failures is a real achievement, because it constrains and guides future accounts."],
        "What does each failed proposal teach?"),
      mk("transfer", 5, "intermediate", "Applying the method",
        "Someone defines a just decision as any decision a majority approves. Which question begins a Socratic examination most effectively?", 0,
        ["Would a vote to seize a minority's homes for no reason be just?", "Isn't majority rule the fairest system of decision anyone has ever devised?", "Why should anyone care what a majority happens to think?", "Will you admit that your definition is simply wrong?"],
        ["A case the speaker would likely accept as unjust tests the definition against their own commitments.",
         "This invites agreement with a related view instead of testing the definition against a case.",
         "This dismisses the view instead of drawing out its consequences.",
         "Socratic questioning examines a view's consequences; it does not demand a concession."],
        "Which question tests the definition against something the speaker already believes?", true)
    ];
    const place = { behavior: 3, chain: 3, physician: 2, wells: 2, elenchus: 3, transfer: 3 };
    for (const q of fresh) {
      const to = place[q.id.slice((id + "-ed3-").length)];
      if (to === undefined) continue;
      const [opt] = q.options.splice(q.answer, 1); q.options.splice(to, 0, opt);
      const [fb] = q.feedback.splice(q.answer, 1); q.feedback.splice(to, 0, fb);
      q.answer = to;
    }
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-05
  // BEGIN textbook reconstruction intro-06 · December 11, 2026
  // Chapter 6 reconstructed. Section 0 now opens with Galileo's falling-bodies argument instead of repeating the ring of
  // Gyges from Chapter 3; named sources replace anonymous attributions (Kripke and Putnam, Descartes, Russell's stopped
  // clock, the safety theorists, Foot and Thomson, Aquinas, Schwitzgebel and Cushman). Chapter 3's debate note on
  // thought experiments is withdrawn there, since Section 4 of this chapter treats the same debate fully. The question
  // bank is replaced (11 of 15 keys were the longest option); all 15 active items move unchanged into retiredChecks.
  // Prior state: PHILOSOPHY_PRE_RECONSTRUCTION["intro-06"].
  {
    const id = "intro-06";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    const S = chapter.sections;
    const swap = (s, p, from, to) => {
      if (!S[s][1][p].includes(from)) throw new Error("intro-06 anchor missing: " + from);
      S[s][1][p] = S[s][1][p].replace(from, to);
    };
    S[0][1][1] = "One of the most celebrated examples comes from the history of science. In his Dialogues Concerning Two New Sciences (1638), Galileo considers the Aristotelian view that heavier bodies fall faster than lighter ones. Imagine, his spokesman suggests, a heavy stone tied to a light one. On that view the light stone, falling more slowly, should hold the heavy one back, so the pair should fall more slowly than the heavy stone alone. But the pair is heavier than the heavy stone, so by the same view it should fall faster. The theory yields two incompatible predictions about a single case.";
    S[0][1][2] = "Galileo performs no experiment here. He takes the theory's own principle, applies it to an imagined arrangement and shows that the principle contradicts itself. The natural conclusion is that weight does not determine the speed of fall in the simple way the theory claimed. The example shows how much careful imagining can accomplish. It also shows why care is needed, because the argument rests on assumptions, such as treating the tied stones as a single body, that a defender of the old view might question.";
    swap(0, 4, "Such an idealization lets one relationship stand out more clearly.",
      "An idealization is a deliberate simplification that sets aside factors known to be present, so that one relationship stands out more clearly.");
    swap(1, 2, "Possibility under the actual laws of nature is called nomological possibility.",
      "Possibility under the actual laws of nature is called nomological possibility, from the Greek nomos, law.");
    swap(1, 4, "An influential account holds that water's being H₂O is metaphysically necessary.",
      "An influential account, developed in the 1970s by Saul Kripke and Hilary Putnam, holds that water's being H₂O is metaphysically necessary, even though it was discovered by investigation rather than by reflection.");
    swap(2, 1, "On a familiar account, knowledge is believing a proposition that is true while being justified in believing it.",
      "On a familiar account, knowledge is believing a proposition that is true while being justified in believing it. This is often called the justified true belief analysis of knowledge.");
    swap(2, 7, "So they are not jointly sufficient.",
      "So they are not jointly sufficient. Cases with this structure, in which justification, belief and truth are all present without knowledge, are now called Gettier cases.");
    swap(2, 8, "But consider another familiar kind of example.",
      "But consider an example Bertrand Russell gave in Human Knowledge (1948), years before Gettier wrote.");
    swap(2, 9, "One family of responses stresses safety.",
      "One family of responses, developed in different forms by Ernest Sosa and Duncan Pritchard, stresses safety. (Timothy Williamson uses a related condition without offering it as part of an analysis of knowledge.)");
    S[3][1][0] = "A different kind of thought experiment appears when philosophers examine how moral principles relate to particular judgments. The best-known family of cases began with Philippa Foot's 1967 paper “The Problem of Abortion and the Doctrine of the Double Effect.” Judith Jarvis Thomson developed the cases in a series of papers, gave the puzzle its name, and in “The Trolley Problem” (1985) asked why apparently similar rescue situations seem to call for different moral responses. The trolley problem, in her sense, is the problem of explaining that difference.";
    swap(3, 1, "In another imagined rescue, five people can be saved by using a person as the instrument of their rescue.",
      "In another, Thomson's footbridge case, a bystander can stop the trolley only by pushing a large man off a bridge into its path; he will die, and the five will be saved.");
    swap(3, 4, "The doctrine of double effect is sometimes invoked to explain contrasts like this.",
      "The doctrine of double effect is sometimes invoked to explain contrasts like this. It is usually traced to Thomas Aquinas's discussion of killing in self-defense (Summa Theologiae II-II, q. 64, a. 7).");
    swap(4, 5, "The order of presentation may have influenced their responses, even though it seems irrelevant to the underlying moral question.",
      "The order of presentation may have influenced their responses, even though it seems irrelevant to the underlying moral question. Studies have found exactly this: the same pairs of cases, presented in opposite orders, draw different verdicts. Eric Schwitzgebel and Fiery Cushman found such order effects even among professional philosophers (Mind & Language, 2012).");
    S[0][1][5] = "Moral philosophy uses imagined cases in the same way, as Glaucon's ring of Gyges showed in Chapter 3.";
    S[1][1][5] = "These distinctions matter more when we turn to consciousness. In the Sixth Meditation, Descartes argued that because he could clearly and distinctly conceive of his mind existing without his body, the two must be distinct. Contemporary versions imagine a philosophical zombie: a being physically identical to one of us but without any conscious experience. Physicalism, the view that everything about the mind is ultimately physical, implies that such zombies are impossible. A physicalist can grant that we seem able to conceive of zombies and still deny that conceiving shows possibility. The dispute can't be settled just by insisting that one can imagine the scenario. We need some reason to think that what we conceive represents a genuine metaphysical possibility, and a careful argument must avoid building the disputed possibility into its description of the case.";
    swap(1, 3, "You can grasp these distinctions without studying modal logic.", "You can grasp these distinctions without studying modal logic, the formal logic of possibility and necessity.");
    swap(4, 5, "Suppose different groups meet logically equivalent cases in different orders and reach different moral conclusions.", "Suppose different groups meet the same pair of cases in opposite orders and reach different moral conclusions.");
    swap(2, 1, "We have already seen why a true belief need not be knowledge.", "We saw in Chapter 3 why a true belief need not be knowledge.");
    swap(3, 3, "One possible explanation concerns the difference between harm as a means and harm as a side effect.", "One possible explanation concerns the difference between harm as a means and harm as a side effect. In the footbridge case, the large man's body is what stops the trolley; in the switch case, the one person's death is not what saves the five.");
    swap(3, 5, "A consequentialist may argue", "A consequentialist, who holds that the rightness of an act depends only on its consequences, may argue");
    swap(3, 6, "In the variant, the person on the diverted track has a different causal role in the rescue.", "In the variant, the side track loops back to the main line, so the trolley would return and kill the five unless the one person's body stops it. That person now has a causal role in the rescue much like the man on the footbridge. Thomson herself judged that diverting the trolley remains permissible.");
    swap(4, 3, "has defended a rationalist reading of certain scientific thought experiments, on which the insight can't be fully captured by an ordinary empiricist reconstruction.", "has defended a rationalist reading of certain scientific thought experiments, on which reason grasps something directly, so that the insight can't be fully captured by reconstructing it as an argument from experience. (Chapter 11 introduces rationalism and empiricism.)");
    chapter.vocabularyIntroductions = {
      "Idealization": "idealization is a deliberate",
      "Logical possibility": "Logical possibility is about",
      "Metaphysical possibility": "Metaphysical possibility is about",
      "Nomological possibility": "nomological possibility, from the Greek",
      "Epistemic possibility": "Epistemic possibility is about",
      "Philosophical zombie": "philosophical zombie: a being",
      "Justified true belief": "justified true belief analysis",
      "Disjunction": "disjunction. In the ordinary",
      "Epistemic luck": "epistemic luck.",
      "Gettier case": "Gettier cases.",
      "Trolley problem": "trolley problem, in her sense",
      "Doctrine of double effect": "doctrine of double effect is sometimes",
      "Intuition": "intuition is often used"
    };
    chapter.textbookNotes = [
      { section: 1, title: "Going further · From conceivability to possibility", prose: [
        "Arguments like Descartes' move from what can be conceived to what is possible. Kripke and Putnam's work on water made that move look risky: someone could seem to conceive of water that is not H₂O, yet on their view no such thing is possible. Defenders of conceivability arguments reply that we must be careful about what exactly is conceived. What someone ignorant of chemistry imagines may be a watery liquid that is not H₂O, and that is perfectly possible.",
        "David Chalmers has developed a sophisticated version of this reply and uses it to defend an argument from the conceivability of zombies against physicalism (The Conscious Mind, 1996). Kripke himself, it should be added, used a conceivability argument against identifying the mind with the brain. Critics hold that conceivability is at best evidence of possibility that can be outweighed, especially in areas, like consciousness, where our concepts may mislead us. Volume IV returns to the debate."
      ] },
      { section: 2, title: "Philosopher profile · Edmund Gettier (1927–2021)", prose: [
        "Gettier was a young philosopher at Wayne State University when he published “Is Justified True Belief Knowledge?” in Analysis in 1963. The paper is about three pages long. He reportedly wrote it in part to satisfy expectations that he publish, and he published almost nothing else in his career.",
        "Few papers have had a larger effect. For decades epistemologists proposed additions to the justified true belief analysis, and for nearly every addition someone constructed a new Gettier case. Some philosophers concluded that knowledge cannot be analyzed into simpler conditions at all, a view Timothy Williamson has defended. Whether that conclusion is warranted is still debated."
      ] },
      { section: 3, title: "Philosophical debate · What can trolley cases teach?", prose: [
        "Critics object that trolley cases are too artificial to teach much: they stipulate certainty about outcomes, remove every alternative, and ask about strangers on railway tracks. Real decisions, the objection runs, involve uncertainty, relationships and institutions, and judgments formed about cartoonish cases may not carry over.",
        "Defenders reply that the artificiality is the point. Like a controlled experiment, a trolley case isolates one feature, such as whether harm is a means or a side effect, so that its moral relevance can be tested. Questions with this structure arise in medical triage, in public-health policy and in debates about how automated systems should be designed. The disagreement is partly about method: how far a principle supported by stylized cases should guide judgment in messy ones."
      ] }
    ];
    chapter.summary = [
      "A thought experiment is an imagined case used to investigate a question. Galileo's tied stones purport to show that a theory can be refuted by its own principles without any new observation, and idealizations such as frictionless motion isolate a relationship by setting other factors aside. But not everything describable is possible. Logical, metaphysical, nomological and epistemic possibility come apart, and an argument from what can be conceived to what is possible must not assume the possibility it hopes to prove.",
      "If their verdicts are right, Gettier cases show that justified true belief is not sufficient for knowledge, without showing what knowledge is; responses such as safety must face new cases in turn. Trolley cases test whether the number of lives saved alone settles what one ought to do, and whether the difference between harm as a means and harm as a side effect explains our judgments. Since judgments about cases can be swayed by irrelevant features of presentation, they are evidence to be weighed. A case can be challenged for its coherence, its verdict or the explanation of its verdict."
    ];
    chapter.objectives = [
      "Identify the role an imagined case plays in an argument, and distinguish kinds of possibility.",
      "Explain what Gettier cases and trolley cases do and do not establish.",
      "Control for competing explanations of a verdict, and judge how far intuitions can be trusted."
    ];
    chapter.readingAnalysis = chapter.readingAnalysis.replace("In Republic II 359c–360d, Glaucon's ring presents a challenge to Socrates concerning justice and motivation.",
      "Galileo's argument about falling bodies appears in the First Day of his Dialogues Concerning Two New Sciences (1638); Glaucon's ring, discussed in Chapter 3, is at Republic II 359c–360d.");
    chapter.references = [
      ["Judith Jarvis Thomson, “The Trolley Problem,” Yale Law Journal 94 (1985), 1395–1415 (primary)", "https://doi.org/10.2307/796133"],
      ["Edmund Gettier, “Is Justified True Belief Knowledge?” Analysis 23 (1963), 121–123 (primary)", "https://doi.org/10.1093/analys/23.6.121"],
      ["Plato, Republic II, 359c–360d (primary; Paul Shorey translation; numbered text)", "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0059.tlg030.perseus-eng2:2.359/"],
      ["“Thought Experiments,” especially §§4.2–4.3 on Brown and Norton (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/thought-experiment/"],
      ["“Doctrine of Double Effect” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/double-effect/"],
      ["“The Analysis of Knowledge” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/knowledge-analysis/"],
      ["“Reflective Equilibrium” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/reflective-equilibrium/"]
    ];
    chapter.navigation = [
      ["Next chapter: Appearance and Reality", "https://noumena000.github.io/Philosophy-Mastery/#intro-07"],
      ["Further study: The Nature of Knowledge (Chapter 9)", "https://noumena000.github.io/Philosophy-Mastery/#intro-09"],
      ["Optional deeper study: Knowledge, epistemic luck and safety (Volume IV)", "https://noumena000.github.io/Philosophy-Mastery/#adv-epistemology-01"],
      ["Optional deeper study: Physicalism and the knowledge argument (Volume IV)", "https://noumena000.github.io/Philosophy-Mastery/#adv-mind-01"]
    ];
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed2-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("galileo", 0, "foundational", "A thought experiment in science",
        "In Galileo's thought experiment, a heavy stone is tied to a light one. What does the case show about the view that heavier bodies fall faster?", 0,
        ["The view yields two incompatible predictions about one case.", "Heavy and light bodies have been observed to fall at the same rate.", "Tying two objects together changes the way that they fall.", "The view holds for stones but not for other kinds of bodies."],
        ["Applying the view's own principle, the pair should fall both slower and faster than the heavy stone alone.",
         "Galileo's argument here imagines a case; it reports no observation.",
         "The argument does assume the tied stones affect each other, but its conclusion is the contradiction, not a claim about tying.",
         "The contradiction arises for any heavy and light bodies, so it does not rescue the view for stones."],
        "Apply the theory to the pair in two different ways."),
      mk("idealization", 0, "foundational", "Idealization",
        "Physicists sometimes reason about motion without friction. What is such an idealization for?", 1,
        ["To describe how objects actually move in ordinary conditions.", "To let one relationship stand out by setting a known factor aside.", "To show that friction does not really exist in nature.", "To replace experiments, which are unnecessary once a case is imagined."],
        ["Ordinary motion involves friction; the idealization deliberately leaves it out.",
         "Setting friction aside makes the relationship under study easier to see.",
         "Leaving a factor out of a model does not deny that it exists.",
         "The chapter stresses that imagining a result is not the same as observing it."],
        "Ask what is gained by leaving something out."),
      mk("gyges", 0, "foundational", "What a story can establish",
        "Glaucon's ring of Gyges removes the risk of being caught. What does the story not establish by itself?", 0,
        ["How people would actually behave if they could not be caught.", "That the question of justice's value can be sharpened by a case.", "That reputation and justice can be separated in imagination.", "That a question can be posed without settling its answer."],
        ["An imagined story is not an observation of behavior, and even such facts would not settle what is worth valuing.",
         "Sharpening the question is exactly what the story does.",
         "The story does separate them; that is how it isolates its question.",
         "Posing a question without answering it is just what the story does."],
        "Separate what a story can show from what only observation could show."),
      mk("modal", 1, "foundational", "Kinds of possibility",
        "A scenario breaks the actual laws of nature but involves no contradiction. What can we say from this information alone?", 0,
        ["It is logically possible but not nomologically possible.", "It is metaphysically impossible, since it breaks natural law.", "It is nomologically possible, since it contains no contradiction.", "It is impossible in every sense, since it breaks a natural law."],
        ["Consistency gives logical possibility; conflict with the actual laws rules out nomological possibility.",
         "Whether it is metaphysically possible needs further argument; breaking actual laws does not settle it.",
         "Nomological possibility requires consistency with the actual laws, which this scenario breaks.",
         "It involves no contradiction, so it is logically possible; breaking a law rules out only some kinds of possibility."],
        "Which kind of possibility depends on the laws of nature, and which only on consistency?"),
      mk("necessity", 1, "foundational", "Counterexamples to necessity",
        "A theory says that feeling fear is necessary for courage. Which possible case would refute it?", 1,
        ["A fearful person who acts with courage.", "A courageous act performed without fear.", "A fearful person who runs from danger.", "A fearless person who does nothing brave."],
        ["This case has both features, so it is consistent with the claim.",
         "Courage present with the proposed requirement absent refutes a claim of necessity.",
         "Fear without courage would bear on sufficiency, not on necessity.",
         "Without courage present, the case cannot show that courage is possible without fear."],
        "For a necessity claim, look for the thing without the requirement."),
      mk("conceive", 1, "intermediate", "Conceivability and possibility",
        "A philosopher argues: “I can conceive of my mind existing without anything physical, so a nonphysical mind is possible.” What does a physicalist most directly challenge?", 0,
        ["The step from what is conceivable to what is possible.", "Whether the philosopher is really conscious at all.", "Whether imagined cases have any place in philosophy.", "Whether the scenario is logically consistent as described."],
        ["Conceiving a scenario may not show that it is genuinely possible, especially where our concepts may mislead us.",
         "The physicalist accepts that the philosopher is conscious; the dispute is about what consciousness is.",
         "Physicalists use thought experiments too; the challenge concerns this particular inference.",
         "A physicalist may grant logical consistency and still deny metaphysical possibility."],
        "Which step takes us from what we can think to how things could be?"),
      mk("leila", 2, "intermediate", "Epistemic luck",
        "In the lecturer case, what makes Leila's true belief fall short of knowledge?", 0,
        ["It is true only by a coincidence unrelated to her evidence.", "Her evidence was poor, so she was never justified.", "Her conclusion is false, since the lecturer is not in the library.", "Disjunctions cannot be known, however good the evidence."],
        ["She reached the truth through a mistaken belief and a lucky coincidence: epistemic luck.",
         "The case stipulates excellent evidence; the trouble lies elsewhere.",
         "The disjunction is true, because the lecturer is at the station.",
         "Many disjunctions are known; the problem is how this one came to be true."],
        "Ask what connects her evidence to the fact that makes her belief true."),
      mk("jtb", 2, "intermediate", "What a Gettier case shows",
        "If a Gettier case succeeds, what does it show about justified true belief?", 2,
        ["That truth is not required for knowledge.", "That knowledge cannot be analyzed into any set of conditions.", "That justification, truth and belief are not jointly sufficient.", "That justification plays no real role in what makes belief knowledge."],
        ["Gettier cases involve true beliefs; they say nothing against truth being required.",
         "Refuting one analysis leaves others open, and many have been proposed.",
         "All three conditions are present without knowledge, so together they do not guarantee it.",
         "The case shows that justification is not enough with truth and belief, not that it is irrelevant."],
        "What is present in the case, and what is still lacking?"),
      mk("clock", 2, "intermediate", "Safety",
        "Why is Russell's stopped clock a natural case for a safety account of knowledge?", 0,
        ["Reading it a few minutes earlier or later would have yielded a false belief.", "The clock-reader's belief turns out on inspection to be false after all.", "Stopped clocks give the reader no justification of any kind.", "The reader reasons explicitly from a false premise about the clock."],
        ["The belief is true, but the same way of forming it would easily have produced error in nearby circumstances.",
         "The clock happens to show the right time, so the belief is true; safety concerns nearby cases.",
         "Glancing at an apparently working clock ordinarily gives justification.",
         "Whether a false premise is involved is disputed; safety explains the case without settling that."],
        "Ask what would have happened had the clock been read at another moment."),
      mk("disjunction", 2, "foundational", "Disjunction",
        "Leila infers “the lecturer is in the library or at the station” from “the lecturer is in the library.” Why is this inference valid?", 1,
        ["Because she has excellent evidence for the premise.", "Because a disjunction is true if either alternative is true.", "Because the conclusion turns out to be true.", "Because the library and the station are both places she could check."],
        ["Evidence bears on whether the premise is justified, not on whether the conclusion follows.",
         "If the premise is true, one alternative is true, so the disjunction must be true.",
         "A true conclusion does not make an inference valid, as Chapter 4 showed.",
         "Validity depends on the form of the inference, not on what its alternatives describe."],
        "Recall when a statement with “or” is true."),
      mk("outcome", 3, "intermediate", "What the trolley cases pressure",
        "Two rescue cases each save five at the cost of one, yet many people judge them differently. Which principle comes under direct pressure?", 0,
        ["That the immediate number of lives alone settles what to do.", "That consequentialism in general has been refuted.", "That saving lives is morally important.", "That moral judgments about imagined cases are generally unreliable."],
        ["If the numbers are the same and the judgments differ, the numbers alone cannot be decisive, if the judgments are justified.",
         "A consequentialist can count further consequences, so the cases do not refute every version.",
         "Both cases involve saving lives; the judgments do not deny its importance.",
         "The cases are used as evidence; nothing in them alone shows such judgments to be worthless."],
        "What do the two cases share, and what do they not share?"),
      mk("means", 3, "intermediate", "Means and side effects",
        "In the footbridge case the man's body stops the trolley; in the switch case the one person's death saves no one. What does this difference show by itself?", 1,
        ["That the first plan is forbidden and the second permitted.", "That the harm plays a different causal role in the two plans.", "That the agent in the second plan does not foresee the harm.", "That consequences do not matter to the morality of rescue."],
        ["The difference may matter to some theories, but it does not by itself settle permissibility.",
         "In one plan the harm produces the rescue; in the other it merely accompanies it.",
         "The harm is foreseen in both plans; the difference concerns its role.",
         "The plans have the same consequences; the difference concerns how they come about."],
        "Separate describing a difference from judging what it implies."),
      mk("loop", 3, "intermediate", "The looping track",
        "Why does Thomson's looping-track variant matter to the debate?", 2,
        ["It shows that trolley cases are too artificial to matter.", "It increases the number of people who can be saved.", "It tests whether means versus side effect explains the verdicts.", "It shows that diverting the trolley is wrong after all."],
        ["That is a separate criticism of trolley cases; the variant is used to test one proposed explanation.",
         "The numbers are unchanged; what changes is the causal role of the one person.",
         "In the loop the one person's body stops the trolley; if diverting still seems permissible, the distinction may not explain the verdicts.",
         "Thomson herself judged diversion still permissible in the loop; the variant tests an explanation."],
        "What changes about the one person's role when the track loops?"),
      mk("dde", 3, "intermediate", "The doctrine of double effect",
        "Which statement fits the doctrine of double effect as the chapter describes it?", 2,
        ["Any harm that is foreseen is thereby intended.", "A harmful side effect is permissible whatever its size.", "Intended harm and merely foreseen harm can differ morally.", "An act is permissible whenever the agent means well."],
        ["The doctrine depends on distinguishing harm that is foreseen from harm that is intended.",
         "Familiar versions require proportionality, so a side effect can still be impermissible.",
         "The doctrine distinguishes the two, subject to further conditions such as proportionality.",
         "Good intentions are not enough; the means used and proportionality also matter."],
        "What distinction does the doctrine rely on, and what conditions does it add?"),
      mk("norton", 4, "intermediate", "Thought experiments as arguments",
        "On John Norton's view, what do scientific thought experiments contribute?", 2,
        ["A direct insight into laws of nature that no argument captures.", "Little, since knowledge of nature comes from real experiments.", "What argument from prior knowledge yields, made vivid.", "New observations made inside the imagination."],
        ["That is closer to James Robert Brown's view, which Norton rejects.",
         "Norton thinks thought experiments can give knowledge, through the arguments they contain.",
         "On Norton's account the imagined story dramatizes premises and inferences based on what we already know.",
         "Imagined cases yield no observations; on Norton's view their force is that of argument."],
        "Where, for Norton, does the knowledge come from?"),
      mk("order", 4, "intermediate", "Order effects",
        "The same pair of cases, presented in opposite orders, draws different verdicts. What is the best immediate response?", 1,
        ["Conclude that moral intuitions are useless as evidence.", "Ask whether irrelevant presentation is shaping the judgments.", "Adopt whichever verdict the larger group reached.", "Ignore the result, since trained philosophers would not be affected."],
        ["Order effects call for scrutiny of particular judgments, not wholesale rejection.",
         "If the order is irrelevant to the moral question, a difference it causes is a reason for caution.",
         "A majority verdict may reflect the same distortion; agreement is not proof.",
         "Schwitzgebel and Cushman found order effects among professional philosophers too."],
        "Should the order of presentation matter to the right answer?"),
      mk("objection", 5, "intermediate", "Kinds of objection to a case",
        "A critic accepts that a case is possible and agrees with its verdict, but explains the verdict by consent rather than intention. What kind of objection is this?", 2,
        ["A coherence objection.", "A verdict objection.", "An explanatory objection.", "An objection from equivocation."],
        ["That would dispute whether the case is possible, which this critic accepts.",
         "That would reject the judgment about the case, which this critic shares.",
         "Accepting the case and its verdict while disputing why the verdict holds is an explanatory objection.",
         "Nothing here turns on a word shifting meaning; the dispute concerns what explains the verdict."],
        "Which of the three things does the critic dispute?"),
      mk("transfer", 5, "intermediate", "Cumulative application",
        "A well-supported principle conflicts with an attractive judgment about an imagined case. Which response fits reflective equilibrium?", 2,
        ["Keep the principle, since it is better supported than one case.", "Keep the case judgment, since principles must fit the cases.", "Examine the grounds of each and revise whichever is weaker.", "Keep whichever of the two one happened to hold first."],
        ["Being well supported does not make a principle immune to revision.",
         "Principles can also correct judgments about cases; neither has automatic priority.",
         "Judgments and principles are adjusted in the light of each other, according to their grounds.",
         "Which belief came first gives it no better claim; what matters is the grounds for each."],
        "Does either side have automatic priority?", true)
    ];
    const place = { gyges: 3, conceive: 3, clock: 3, outcome: 3, norton: 0 };
    for (const q of fresh) {
      const to = place[q.id.slice((id + "-ed2-").length)];
      if (to === undefined) continue;
      const [opt] = q.options.splice(q.answer, 1); q.options.splice(to, 0, opt);
      const [fb] = q.feedback.splice(q.answer, 1); q.feedback.splice(to, 0, fb);
      q.answer = to;
    }
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-06
  // BEGIN textbook reconstruction intro-07 · December 11, 2026
  // Chapter 7 brought to the textbook benchmark. The prose was already connected; this pass names the arguments and the
  // people behind them: the argument from illusion is now set out in steps with its original defenders (Broad, Price,
  // Ayer) and Austin's objections; intentionalism, naive realism, disjunctivism and the causal argument are attributed;
  // indirect realism is defined where it first appears. Added: sixteen glossary terms, four notes, a summary,
  // objectives, further navigation and a new question bank (all 20 active items replaced; the 16 previous active items
  // move unchanged into retiredChecks). Prior state: PHILOSOPHY_PRE_RECONSTRUCTION["intro-07"].
  {
    const id = "intro-07";
    const chapter = revisions[id];
    window.PHILOSOPHY_PRE_RECONSTRUCTION = window.PHILOSOPHY_PRE_RECONSTRUCTION || {};
    window.PHILOSOPHY_PRE_RECONSTRUCTION[id] = JSON.parse(JSON.stringify(chapter));
    const S = chapter.sections;
    const swap = (s, p, from, to) => {
      if (!S[s][1][p].includes(from)) throw new Error("intro-07 anchor missing: " + from);
      S[s][1][p] = S[s][1][p].replace(from, to);
    };
    swap(1, 4, "Nor can our grasp of the wax's power to change be a limited set of mental images. We can see that it can change in more ways than we could ever picture one by one.",
      "Nor can it be an image formed in the imagination. The wax can take on more shapes than imagination could ever run through one by one, yet we understand that it can.");
    swap(1, 5, "we need the intellect.",
      "we need the intellect. Descartes says the wax is perceived by the mind alone, and not by sight, touch or imagination (AT VII 31).");
    swap(2, 4, "This argument motivates the sense-datum theory.",
      "This argument motivates the sense-datum theory, a view associated in the early twentieth century with G. E. Moore, Bertrand Russell, C. D. Broad, H. H. Price and A. J. Ayer.");
    swap(2, 6, "A defender of indirect realism might point to reliable causal connections.",
      "A defender of indirect realism, the view that we perceive physical things by way of awareness of something else, might point to reliable causal connections.");
    swap(2, 7, "Bertrand Russell's The Problems of Philosophy opens", "Bertrand Russell's The Problems of Philosophy (1912) opens");
    swap(2, 7, "George Berkeley's Three Dialogues, written much earlier,", "George Berkeley's Three Dialogues (1713), written much earlier,");
    swap(3, 1, "Intentionalist theories understand perception in terms of its representational content: the way it presents the world as being.",
      "Intentionalist theories understand perception in terms of its representational content: the way it presents the world as being. Gilbert Harman, Fred Dretske and Michael Tye developed influential versions in the 1990s.");
    swap(3, 4, "This suggests that experience points us outward, toward apparent features of the world.",
      "This suggests that experience points us outward, toward apparent features of the world. Harman and Tye made the observation central to their views, and it is often traced back to G. E. Moore.");
    swap(3, 5, "In the technical literature, this view is often called naive realism.",
      "In the technical literature, this view is often called naive realism, and the word naive is not meant as criticism. M. G. F. Martin and John Campbell are among its prominent defenders.");
    swap(4, 3, "Disjunctivism rejects the demand that a successful perception and an indistinguishable hallucination must share the same basic experiential nature.",
      "Disjunctivism rejects what is often called the common kind assumption: the demand that a successful perception and an indistinguishable hallucination must share the same basic experiential nature. The position was first clearly stated by J. M. Hinton in work from the 1960s and 1970s, and was developed by Paul Snowdon, John McDowell and M. G. F. Martin.");
    swap(4, 6, "A related challenge comes from scientific knowledge of perception.",
      "A related challenge, often called the causal argument and associated with Howard Robinson, comes from scientific knowledge of perception.");
    swap(5, 3, "Epistemological disjunctivism points to a further possibility.",
      "Epistemological disjunctivism, of which John McDowell is the best-known defender, points to a further possibility.");
    // New paragraphs (higher index first, so earlier indices stay valid).
    S[2][1].splice(6, 0, "The most famous attack on this style of argument came from J. L. Austin. He gave lectures on perception at Oxford in 1947, and they were published after his death as Sense and Sensibilia (1962). Austin pointed out that cases like the coin that looks elliptical from an angle are not what ordinary speakers call illusions, so the argument's starting point is less innocent than it seems. He also challenged the continuity step: showing that a special kind of object is needed in one case does not show that it is present in every case that feels similar. And he thought that philosophers had built a theory on a handful of poorly examined words such as “see” and “look”. Whether Austin refuted the sense-datum theory or only forced its defenders to state it more carefully is still debated.");
    S[2][1].splice(4, 0, "Philosophers call this line of thought the argument from illusion. Versions of it were developed by C. D. Broad, H. H. Price and A. J. Ayer between the 1920s and 1940, and it can be set out in three steps. First, in the yellow-wall case, what we are immediately aware of is not the wall, since the wall is not yellow. Second, there is no sharp line between illusory and ordinary experiences: a wall seen under a slightly warm lamp, then a warmer one, then an orange one, gives no point at which the kind of awareness could suddenly change. So whatever account suits the illusion must suit ordinary perception too. Third, we are never immediately aware of ordinary objects themselves, only of items that have the qualities those objects appear to have. Each step can be questioned, and the questions are where the philosophy lies.");
    chapter.vocabularyIntroductions = {
      "Veridical perception": "veridical perception, from illusion",
      "Illusion": "illusion, an object is there",
      "Hallucination": "hallucination, a person has an experience as of",
      "Sense-datum": "sense-datum is something we are immediately aware of",
      "Argument from illusion": "argument from illusion. Versions of it",
      "Indirect realism": "indirect realism, the view that we perceive",
      "Intentionality": "intentionality. In philosophy",
      "Intentionalism": "Intentionalism is a family of positions",
      "Phenomenal character": "phenomenal character of experience, meaning",
      "Transparency of experience": "transparency of experience.",
      "Naive realism": "naive realism, and the word naive",
      "Argument from hallucination": "argument from hallucination adds an assumption",
      "Disjunctivism": "Disjunctivism rejects what is often",
      "Common kind assumption": "common kind assumption: the demand",
      "Epistemological disjunctivism": "Epistemological disjunctivism, of which",
      "Factive": "factive sense of seeing"
    };
    chapter.textbookNotes = [
      { section: 1, title: "Going further · Imagination and intellect in the wax passage", prose: [
        "Descartes distinguishes three things in the wax passage: sensing the wax, imagining it and understanding it. Imagination, for him, is a kind of picturing. The wax, he argues, can take on more shapes than imagination could ever run through, so our grasp of it as a changeable body cannot consist in any picture or series of pictures. He says it is perceived by the mind alone (Meditation II, AT VII 31). Nothing in this requires denying that sensory experience supplies the occasion for the judgment.",
        "His larger aim is to show that the mind is better known to us than any body. If even our grasp of a piece of wax depends on the mind's own activity, he argues near the end of the passage (AT VII 33–34), then the nature of the mind is more evident than the nature of the wax. A reader can find the wax example convincing about the role of judgment without accepting that further conclusion."
      ] },
      { section: 2, title: "Philosopher profile · J. L. Austin (1911–1960)", prose: [
        "John Langshaw Austin taught philosophy at Oxford and is associated with ordinary language philosophy, the practice of attending closely to how words such as “see”, “look” and “illusion” are used before building theories about what they mean. His lectures on perception, given in 1947, were published as Sense and Sensibilia in 1962, two years after his death, reconstructed from his notes.",
        "The book's wit made it famous, and many readers took it to have ended the sense-datum theory. The historical picture is more mixed. The theory lost its dominant position in the 1950s and 1960s, and Austin was one cause among several. Wilfrid Sellars attacked the idea of a pure sensory “given” in 1956, and in 1957 Roderick Chisholm charged the theory with a fallacy: inferring, from the fact that something appears elliptical, that what we are aware of must be an elliptical item. Whether Austin's criticisms refute the sense-datum theory, or only show that its classic defenses were careless, is still discussed."
      ] },
      { section: 3, title: "Going further · Is transparency enough?", prose: [
        "The transparency observation is an observation about introspection, and not everyone accepts what it is said to show. Even if attending to an experience reveals only the colors and shapes of the scene, it does not follow that everything about what the experience is like is fixed by what it represents. Ned Block and others have argued that two experiences could represent the same thing and differ in what they are like.",
        "A second worry is that the representational content has to be specified. Intentionalists differ over whether it includes only simple features such as color and shape or also high-level features such as being a pine tree. Dretske held that only low-level properties are represented in experience, while Christopher Peacocke has defended richer contents. The disagreement matters because it affects what the theory can say about what a particular experience is like."
      ] },
      { section: 4, title: "Philosophical debate · Is the common kind assumption plausible?", prose: [
        "Howard Robinson's causal argument is aimed at the disjunctivist. Suppose a hallucination is produced by exactly the brain processes that occur in a particular real perception. If the same immediate causes produce the same immediate effects, the effects should be experiences of the same kind. So successful perception and hallucination would share a basic nature after all.",
        "Disjunctivists typically reply by rejecting the principle that the same proximate cause always yields the same immediate effect. A more careful version of the challenge, associated with Mark Johnston and M. G. F. Martin, presses them to accept that the two cases share some common mental element. Others, such as Susanna Siegel, have questioned Martin's own arguments for the view. Neither side has an agreed decisive argument, which is part of why the topic is still active."
      ] }
    ];
    chapter.summary = [
      "Perception can present how things appear without our making any mistake: a coin looks elliptical from an angle and we still see it as round. Philosophers separate three questions about this, one about what experience is like, one about what the perceptual event is, and one about what experience gives us reason to believe, and answering one does not settle the others. Descartes' wax shows that recognizing a body as one changing thing involves judgment beyond its present sensible qualities, though that does not show that we could do without the senses. Veridical perception, illusion and hallucination differ in the relation between an experience and its apparent object, not in whether the person's belief is true.",
      "The argument from illusion, developed by Broad, Price and Ayer and criticized by Austin, concludes that we are never aware of ordinary objects themselves, but it depends on the assumption that appearing yellow requires something yellow. Intentionalists explain error as inaccurate representation, naive or relational realists hold that real objects help make up successful perception, and the argument from hallucination presses both. Disjunctivism rejects the assumption that a perception and an indistinguishable hallucination must share a basic nature, and epistemological disjunctivism adds that seeing that a tree is present is a factive reason a deceptive experience lacks. In everyday life we correct appearances with further evidence and inference to the best explanation, which improves our grounds without reaching Descartes' certainty."
    ];
    chapter.objectives = [
      "Distinguish veridical perception, illusion and hallucination, and the three kinds of question a theory of perception must answer.",
      "Reconstruct the argument from illusion and the argument from hallucination, and identify the assumption each depends on.",
      "Compare sense-datum, intentionalist and relational accounts, and explain what perception does and does not give us reason to believe."
    ];
    chapter.references = [
      ...chapter.references,
      ["“Sense-Data” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/sense-data/"],
      ["“The Contents of Perception” (secondary; Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/perception-contents/"]
    ];
    chapter.navigation = [
      ["Next chapter: Plato’s Allegory of the Cave", "https://noumena000.github.io/Philosophy-Mastery/#intro-08"],
      ["Further study: The Nature of Knowledge (Chapter 9)", "https://noumena000.github.io/Philosophy-Mastery/#intro-09"],
      ["Further study: Skepticism and Certainty (Chapter 10)", "https://noumena000.github.io/Philosophy-Mastery/#intro-10"],
      ["Optional deeper study: Husserl on intentionality (Volume IV)", "https://noumena000.github.io/Philosophy-Mastery/#adv-phenomenology-01"],
      ["Optional deeper study: Physicalism and the knowledge argument (Volume IV)", "https://noumena000.github.io/Philosophy-Mastery/#adv-mind-01"]
    ];
    const mk = (slug, section, difficulty, concept, question, answer, options, feedback, hint, cumulative = false) => ({
      id: id + "-ed2-" + slug, section, concept, question, answer, options, feedback, hint,
      difficulty, cumulative, cross: cumulative
    });
    const fresh = [
      mk("kinds", 0, "foundational", "Three kinds of question",
        "A philosopher asks whether seeing a tree is a direct relation to the tree or an inner state that represents it. In the chapter's terms, what kind of question is this?", 2,
        ["A phenomenological question, about how things are experienced.",
         "An epistemological question, about what experience gives us reason to believe.",
         "A metaphysical question, about the nature of the perceptual event itself.",
         "A psychological question, which only research on the brain can answer."],
        ["That kind of question asks what it is like for a tree to look green.",
         "That kind of question asks when seeing something justifies a belief about it.",
         "Correct: it asks what the perceptual event is, a relation or a representing state.",
         "The chapter treats this as a philosophical question that science informs but does not settle."],
        "Ask whether the question is about experience, the event, or justification."),
      mk("coin", 0, "foundational", "Appearance without error",
        "A round coin seen from an angle looks elliptical, and the viewer still takes it to be round. What does the case show?", 0,
        ["How something appears can differ from how it is without any mistake by the viewer.",
         "The coin has changed shape temporarily and then returned to normal as the viewing angle shifted.",
         "The viewer must be hallucinating the round coin from memory of coins.",
         "Perception is unreliable whenever the viewing angle is not straight on."],
        ["Correct: allowing for perspective, the viewer is not deceived about the coin.",
         "The coin itself has not changed; only the angle of view has changed.",
         "Seeing the coin as round while it looks elliptical is not hallucination.",
         "Perspective effects do not make perception unreliable, since the viewer adjusts for them."],
        "Does the viewer end up believing anything false?"),
      mk("wax", 1, "foundational", "The piece of wax",
        "As the wax melts, its scent, texture and shape change, yet we judge it to be the same wax. What does Descartes take this to show?", 3,
        ["The wax is not a body at all but a bundle of ideas in the mind.",
         "Recognizing the wax requires no sensory experience of any kind whatever.",
         "A series of mental images could capture every change that the wax might possibly undergo.",
         "Understanding the wax as one changing body involves judgment beyond its present qualities."],
        ["Descartes treats the wax as an extended body; he does not reduce it to ideas.",
         "The discussion starts from sensory experience of the wax; it does not deny the senses.",
         "Descartes argues that the wax can change in more ways than images could capture.",
         "Correct: the judgment of sameness reaches beyond the qualities given to the senses now."],
        "What stays the same when every sensible quality has changed?"),
      mk("waxnot", 1, "intermediate", "Limits of the wax argument",
        "Which claim does the chapter say the wax argument does not by itself show?", 1,
        ["That recognizing the wax involves more than its present sensible qualities.",
         "That we could understand bodies without any sensory experience whatever.",
         "That the wax can change in more ways than we could picture one by one.",
         "That the judgment of sameness goes beyond the qualities the senses give now."],
        ["The argument does support this claim, so it is not the one asked about.",
         "Correct: an empiricist could hold that our concepts of body develop through experience.",
         "This is part of what the argument says, so it is not the claim asked about.",
         "This is the argument's main point, so it is not the claim asked about."],
        "Look for what an empiricist could still say about the origin of concepts."),
      mk("dream", 1, "intermediate", "The dream hypothesis",
        "Why does the dream hypothesis widen Descartes' challenge beyond a bent straw or a distant object that looks wrong?", 1,
        ["Dreams show that the senses mislead us only under unusual conditions.",
         "A dream can seem entirely ordinary, so visible error is no guide to spotting it.",
         "Dreams prove that no material objects exist outside the mind of the dreamer.",
         "Dreams are always recognizably different from ordinary waking experience somehow."],
        ["The hypothesis matters precisely because dreams need not look unusual at all.",
         "Correct: a flawless-seeming dream moves doubt from odd cases to ordinary ones.",
         "The dream hypothesis raises doubt; it does not prove that no objects exist.",
         "Descartes' point is that a dream need not carry any obvious mark."],
        "What if the dream contained nothing odd to notice?"),
      mk("classify", 2, "foundational", "Illusion, hallucination and veridical perception",
        "A visitor knows the lighting is unusual, so she does not believe the wall is yellow. It still looks yellow to her. How should the case be classified?", 3,
        ["A hallucination, because her belief about the wall is not mistaken.",
         "Veridical perception, because she judges the wall's color correctly.",
         "Not a philosophical case at all, because she holds no false belief about the wall.",
         "An illusion, because the wall is there but looks to have a property it lacks."],
        ["A hallucination would involve no matching object, but the wall is really present.",
         "The wall does not look white to her, so the perception is not accurate.",
         "The classification concerns the experience, so a correct belief does not remove it.",
         "Correct: illusion concerns how the experience relates to its object, not what she believes."],
        "Is an object present, and does it appear as it is?"),
      mk("illusionarg", 2, "intermediate", "The argument from illusion",
        "In the argument from illusion, what work does the step denying any sharp line between illusory and ordinary experiences do?", 0,
        ["It extends the conclusion about illusions to perception in general.",
         "It shows that illusions never mislead anyone about anything at all.",
         "It establishes that the white wall is really yellow after all.",
         "It proves that physical objects exist independently of any mind."],
        ["Correct: without it, the argument would apply only to unusual cases.",
         "The step concerns the range of cases covered, not whether illusions mislead.",
         "The wall is stipulated to be white, and the step does not change that.",
         "The argument is directed against direct awareness of objects, not for their existence."],
        "Ask how the argument gets from odd cases to every case."),
      mk("sdassume", 2, "intermediate", "A hidden assumption",
        "What substantial assumption does the move from a yellow-looking wall to a yellow sense-datum depend on?", 2,
        ["That no ordinary object can ever really be yellow in any light.",
         "That the white wall is itself slightly yellow in some small respect.",
         "That experiencing something as yellow requires awareness of something yellow.",
         "That every perceptual belief formed under strange or unusual light must be false."],
        ["Ordinary objects can be yellow, and the argument does not deny it.",
         "The wall is stipulated to be white, so this is not assumed.",
         "Correct: this is the assumption that an intentionalist can reject.",
         "The argument concerns what we are aware of, not whether beliefs are false."],
        "What would have to be true for the yellow to be 'somewhere'?"),
      mk("austin", 2, "advanced", "Austin's objections",
        "Which of Austin's objections targets the step from one case to every phenomenally similar case?", 2,
        ["That ordinary speakers never use the word see in everyday conversation about vision.",
         "That the coin seen at an angle cannot look elliptical to anyone.",
         "That needing a special object in one case does not show it is in all similar cases.",
         "That sense-data are really identical with processes in the brain."],
        ["Austin attended to how ordinary words are used; he did not deny that they are used.",
         "He questioned whether such cases count as illusions, not whether the coin looks elliptical.",
         "Correct: this is his challenge to the continuity step of the argument.",
         "The chapter says sense-data are not just neural processes, and this is not Austin's objection."],
        "Which step of the argument is about continuity?"),
      mk("indirect", 2, "intermediate", "Indirect realism",
        "Why does a sense-datum theory not have to lead to idealism?", 1,
        ["Because sense-data are themselves ordinary physical objects in the world around us.",
         "Because it can allow a mind-independent world that we meet only indirectly.",
         "Because it denies that experience exists apart from physical objects.",
         "Because idealism is simply another name for the sense-datum theory."],
        ["Sense-data are items of awareness, not the ordinary objects experience is about.",
         "Correct: indirect realism accepts independent objects, known through causal links or best explanation.",
         "The theory takes experience seriously; it does not deny that experience exists.",
         "Idealism denies mind-independent matter, while indirect realism accepts it."],
        "Can we reach a real object by way of something else?"),
      mk("intentional", 3, "foundational", "Intentionality",
        "In this chapter, what does the word intentionality mean?", 0,
        ["The directedness of a mental state toward an object, property or situation.",
         "Choosing deliberately what one will look at or listen to in a given scene.",
         "Forming a plan to act in a particular way at some later time.",
         "The effort required to hold one's attention steadily on a single thing."],
        ["Correct: an experience can be directed at a tree without anyone deciding that it should be.",
         "This is the everyday sense of intention, which the chapter sets aside here.",
         "Planning is a different matter from the directedness of a mental state.",
         "Attention is not what the word names in this discussion."],
        "The word is a technical one, not the everyday word."),
      mk("analogy", 3, "intermediate", "Representation and error",
        "How does the comparison with a sentence help the intentionalist explain illusion?", 3,
        ["It shows that experiences are literally composed of words and the meanings of words.",
         "It shows that misrepresentation never occurs in ordinary perception.",
         "It shows that every experience must contain a private yellow object.",
         "It shows that a state can misdescribe a wall as yellow without anything yellow in it."],
        ["The chapter says the comparison is only an analogy, not a claim about words.",
         "The point is the opposite: representations can be inaccurate.",
         "The intentionalist uses the analogy to avoid such private objects.",
         "Correct: a sentence calling a white wall yellow contains nothing yellow, yet it misdescribes the wall."],
        "A false sentence can be about something it gets wrong."),
      mk("transparency", 3, "intermediate", "Transparency of experience",
        "According to the transparency observation, what do we seem to find when we attend to our visual experience?", 3,
        ["A private inner screen with its own colors and shapes to be inspected.",
         "A blank field with no features that we could describe.",
         "Only sensations located in our own eyes and bodies.",
         "The colors and shapes of things in the scene before us."],
        ["The observation says we do not normally find such a private surface.",
         "Experience is not found to be empty; it seems filled with features of the scene.",
         "The attention seems directed outward, not at sensations in the body.",
         "Correct: this is why experience seems to point us outward toward the world."],
        "Where does attention seem to land?"),
      mk("constitution", 3, "advanced", "Causation and constitution",
        "Which claim belongs to the relational realist and is not simply shared with the intentionalist?", 0,
        ["That a perceptual encounter with a tree is the event it is partly because the tree is present.",
         "That light, objects and neural activity all play causal roles in bringing about every perception.",
         "That we can be aware of ordinary objects without first inferring that they exist.",
         "That the outward-looking character of perception is something a theory must explain."],
        ["Correct: this is the claim that the object helps constitute the experience.",
         "Everyone in the discussion accepts causal roles, so it is not distinctive.",
         "A representationalist can accept this, as the chapter says.",
         "Both views accept this demand, so it does not separate them."],
        "Which claim is about what the event is made of, not what causes it?"),
      mk("halluarg", 4, "intermediate", "The argument from hallucination",
        "The argument from hallucination moves from 'the two experiences cannot be told apart' to 'they are the same basic kind of event.' What does the chapter say about this step?", 2,
        ["It is a valid deduction, so it needs no further defense or explanation.",
         "It merely restates the premise in slightly different words, adding nothing new.",
         "It needs a defense, because indistinguishable events need not share a nature.",
         "It is refuted by the mere fact that hallucinations occur."],
        ["The chapter says the second claim is not just another way of saying the first.",
         "The two claims are different, so the step is not a restatement.",
         "Correct: events can be indistinguishable to us while differing in their underlying natures.",
         "The occurrence of hallucinations is what the argument starts from."],
        "Is 'cannot be told apart' the same claim as 'the same kind'?"),
      mk("disj", 4, "intermediate", "Disjunctivism",
        "Which statement fits disjunctivism as the chapter presents it?", 1,
        ["A person can always tell which kind of experience they are having at the time.",
         "A perception and an indistinguishable hallucination need not share a basic nature.",
         "Hallucinations never occur at all, so the argument has no starting point.",
         "Perception is always an inner picture of an outer object, never a direct relation."],
        ["The theory does not require that a person can always tell the two apart.",
         "Correct: it rejects the common kind assumption about the two experiences.",
         "Disjunctivists accept that hallucinations occur; they dispute what follows.",
         "That describes a different view of perception, which disjunctivism rejects."],
        "Which assumption is the target?"),
      mk("causal", 4, "advanced", "The causal argument",
        "How can a relational theorist reply to the claim that matching brain processes must produce the same kind of experience?", 0,
        ["By denying that internal causes alone fix the nature of an event partly made of a relation.",
         "By denying that brain processes play any role whatever in perception or experience.",
         "By accepting that hallucinations are really perceptions of ordinary objects after all.",
         "By insisting that the two experiences can in fact be told apart by introspection."],
        ["Correct: matching internal causes need not make two such relational events the same.",
         "The reply accepts that internal processes are alike and play a role.",
         "The relational theorist does not need to treat hallucinations as perceptions.",
         "The case stipulates experiences that cannot be told apart by introspection."],
        "What fixes the identity of an event partly made of a relation?"),
      mk("factive", 5, "intermediate", "A factive ground",
        "What makes seeing that a tree is present a factive ground, in the chapter's sense?", 2,
        ["It can never be mistaken about the tree's color or about its size.",
         "It is open only to people who already know they are not hallucinating.",
         "Its obtaining entails that the tree is present, which merely seeming to see one does not.",
         "It is simply a belief that is produced by a reliable psychological process."],
        ["Factive does not mean infallible about every detail of the tree.",
         "The chapter separates having such a reason from having independent proof of it.",
         "Correct: a factive ground is one whose obtaining entails the truth of the proposition.",
         "A belief produced reliably is a different kind of epistemic status from a factive ground."],
        "Compare 'seeing that p' with 'seeming to see that p'."),
      mk("straw", 5, "intermediate", "Correcting appearances",
        "We take the bent-looking straw out of the water and measure it. What do such corrections show?", 3,
        ["They remove every possibility of skeptical doubt about the world.",
         "They show that appearances never count as any kind of evidence.",
         "They are worthless, because they depend on further experience.",
         "They improve our grounds without giving a standpoint outside all perception."],
        ["The chapter says the corrections do not refute the global skeptic.",
         "Appearances remain evidence; the corrections simply improve on a first appearance.",
         "The chapter says that dependence on further experience does not make them worthless.",
         "Correct: better grounds are available even without a standpoint outside all perception."],
        "Improvement does not require a perfect standpoint."),
      mk("abduction", 5, "advanced", "Choosing between explanations",
        "Preferring the hypothesis that better explains a wider range of observations is an example of which kind of reasoning from Chapter 4, and what does it deliver?", 1,
        ["Modus ponens, which guarantees the truth of its conclusion.",
         "Abduction, which supports a preference without deductive certainty.",
         "Affirming the consequent, which the chapter treats as a valid pattern.",
         "A countermodel, which shows that an argument form is invalid."],
        ["Modus ponens is a deductive pattern and does not describe this comparison.",
         "Correct: inference to the best explanation gives grounds for preferring one explanation.",
         "Affirming the consequent is an invalid pattern, as Chapter 4 explains.",
         "A countermodel is a tool for showing invalidity, not for choosing explanations."],
        "Recall the term for inference to the best explanation.", true)
    ];
    chapter.retiredChecks = [...(chapter.retiredChecks || []), ...chapter.checks];
    chapter.checks = fresh;
  }
  // END textbook reconstruction intro-07
})();

/*
 * VERSION 2.0 EDITORIAL PASS · December 12, 2026
 *
 * This overlay adds the next layer of textbook apparatus without replacing
 * stable chapter or question identifiers. The prose additions are deliberately
 * attached to the assembled chapter objects so the reader, exports and tests
 * consume the same reviewed data.
 */
(() => {
  "use strict";
  const base = [...(window.PHILOSOPHY_LESSONS || []), ...(window.PHILOSOPHY_ADVANCED || []), ...(window.PHILOSOPHY_NEW_CHAPTERS || [])];
  const chapter = id => window.PHILOSOPHY_REVISIONS?.[id] || base.find(c => c.id === id);
  const add = (id, section, ...paragraphs) => {
    const c = chapter(id);
    if (c?.sections?.[section]) c.sections[section][1].push(...paragraphs);
  };
  const apparatus = (id, summary, notes) => {
    const c = chapter(id);
    if (!c) return;
    if (!c.summary?.length) c.summary = summary;
    if (!c.textbookNotes?.length) c.textbookNotes = notes;
    c.developmentStatus = c.developmentStatus || "V2 editorial apparatus added; independent scholarly review remains pending.";
  };

  // Foundations 8–12: the prose was already substantial, but the reader had
  // no end-of-chapter synthesis or optional scholarly layer.
  apparatus("intro-08", [
    "Plato’s cave is an image of education, intellectual disorientation and the difficulty of recognizing that one’s familiar world is partial. The prisoners do not merely lack information; their habits make the shadows appear to be the natural measure of reality. Release therefore involves changes in attention, desire and judgment as well as the acquisition of propositions.",
    "The allegory does not by itself settle whether Plato’s Forms, the philosopher’s rule or the return to the cave should be accepted. Its lasting philosophical force lies in the questions it raises about appearance, expertise, education, political responsibility and the conditions under which inquiry can correct a settled outlook."
  ], [
    { section: 1, title: "Image, analogy and argument", prose: ["The cave is not a literal theory of perception. It is an extended image whose parts invite comparison with claims elsewhere in the Republic. A careful reader should ask which comparison illuminates the argument and where the image stops carrying explanatory weight."] },
    { section: 3, title: "Education and coercion", prose: ["The passage says that education turns the whole person rather than simply placing knowledge into an empty mind. That claim creates a further problem: when does guidance liberate judgment, and when does it impose a new set of shadows?"] },
    { section: 5, title: "Interpretive caution", prose: ["The allegory has received religious, political, psychological and epistemological interpretations. They should not be treated as interchangeable. The primary text supports questions about these interpretations, but does not automatically endorse every later use of the image."] }
  ]);
  apparatus("intro-09", [
    "Knowledge is more demanding than true belief, but the demand is not captured by one uncontested formula. Justification, reliability, safety, intellectual ability and social conditions each illuminate part of the problem while creating new counterexamples or questions about epistemic responsibility.",
    "The chapter’s central lesson is methodological. A proposed analysis should be tested against cases that vary one feature at a time, and the result should be distinguished from a final theory. Gettier cases, skeptical arguments and social dependence on testimony all show why knowledge is both an individual and a relational achievement."
  ], [
    { section: 2, title: "The Gettier problem", prose: ["Gettier cases challenge a simple analysis of knowledge by separating truth, justification and luck. They do not by themselves prove that one particular replacement condition is correct; they show that the relationship among the conditions needs further explanation."] },
    { section: 4, title: "Reliability and agency", prose: ["A reliable process may produce knowledge without conscious access to its reliability, while an agent may be responsible for neglecting available reasons. The epistemology of knowledge therefore overlaps with questions about agency, testimony and intellectual virtue."] },
    { section: 6, title: "Social knowledge", prose: ["Much ordinary knowledge depends on other people, institutions and practices of record-keeping. A complete account must explain not only when an individual belief is well formed, but also how trust, expertise and power affect the distribution of reasons."] }
  ]);
  apparatus("intro-10", [
    "Skepticism is not one argument but a family of challenges. Local skepticism questions a particular source or class of beliefs; global skepticism questions whether ordinary belief has an adequate foundation at all. Replies may defend certainty, fallibilist knowledge, contextual standards or practical entitlement.",
    "The chapter does not establish that skepticism is either wholly correct or easily defeated. Its philosophical value is diagnostic: it forces us to identify what our ordinary claims presuppose, what kinds of error matter, and whether a demand for certainty is itself a reasonable standard for knowledge."
  ], [
    { section: 2, title: "The skeptical standard", prose: ["A skeptical argument becomes clearer when its standard is made explicit. Does the skeptic require logical certainty, immunity from every error possibility, or merely a reason to doubt? Different standards produce different arguments and different replies."] },
    { section: 4, title: "Closure and context", prose: ["The closure principle says that knowledge of one proposition can transmit through a known entailment. Contextualist replies argue that what counts as knowing can vary with the conversational standards in force. The dispute concerns both logic and the practical use of the word know."] },
    { section: 6, title: "Living with fallibility", prose: ["Rejecting certainty need not mean abandoning inquiry. Fallibilist reasoning asks whether a belief is sufficiently supported, open to correction and responsibly formed given the stakes of the decision."] }
  ]);
  apparatus("intro-11", [
    "Rationalism and empiricism are useful labels for contrasting emphases, not perfectly uniform historical schools. Descartes, Locke, Leibniz, Berkeley and Hume disagree within and across the labels about innate ideas, experience, mathematics, causation and the limits of certainty.",
    "The enduring issue is how different sources of cognition cooperate. Experience supplies contact with the world, but concepts organize what experience can reveal; reason can clarify implications, but reasoning alone may not tell us which contingent facts obtain."
  ], [
    { section: 1, title: "Historical labels", prose: ["The rationalist–empiricist contrast became especially influential in later histories of philosophy. It should be used as a map for questions rather than as a rigid classification that erases disagreements among the philosophers grouped under either name."] },
    { section: 3, title: "Causation and habit", prose: ["Hume’s discussion of causation distinguishes what is observed from the necessity the mind supplies. Whether that necessity is psychological, conceptual or metaphysical remains a major point of disagreement, not a simple rejection of science."] },
    { section: 5, title: "The a priori and the a posteriori", prose: ["A proposition’s justification and its modal status are different questions. A claim may be justified through experience while necessary, or justified without experience while contingent under a particular conception of necessity. The distinctions require careful attention to the argument, not just its vocabulary."] }
  ]);
  apparatus("intro-12", [
    "The nature of reality can be approached through questions about substance, properties, events, time, causation, possibility and dependence. No single contrast—material versus immaterial, appearance versus reality or mind versus world—exhausts metaphysics.",
    "Metaphysical theories earn consideration by explaining phenomena, respecting distinctions and surviving objections. Their conclusions often depend on views about knowledge and language, which is why metaphysics cannot be isolated completely from epistemology or philosophy of mind."
  ], [
    { section: 1, title: "Substance and properties", prose: ["A substance–property picture asks what exists independently and what depends on something else. Contemporary metaphysics also considers events, processes, relations and structures, so the older vocabulary should be treated as one framework among several."] },
    { section: 3, title: "Time and persistence", prose: ["Questions about whether the past and future exist, and about how an object persists through change, connect metaphysics to personal identity and the philosophy of time. The chapter introduces these problems; the later advanced chapters develop competing accounts."] },
    { section: 5, title: "What would count as progress?", prose: ["Metaphysical inquiry does not usually proceed by observing a single decisive object. Progress may consist in clarifying commitments, exposing contradictions, showing that a proposed distinction cannot do the work assigned to it, or connecting a view with better-developed theories elsewhere."] }
  ]);

  // Method and Logic 1–2: add synthesis and scholarly orientation before the
  // shorter formal chapters ask the reader to use these tools.
  const methodNotes = {
    "adv-method-01": ["Argument reconstruction is interpretation under constraints: charity improves a weak reading only when the text or context permits it.", "The distinction between an author’s stated premise and an interpreter’s charitable repair should remain visible throughout a reconstruction.", "A strong reconstruction should make disagreement easier by showing exactly which premise or inference another reader rejects."],
    "adv-method-02": ["Conceptual analysis is not limited to dictionary definition. It tests proposed conditions against cases, purposes and neighboring concepts.", "Counterexamples can show that a condition is unnecessary, insufficient, or relevant only under a restricted use of a concept.", "Family-resemblance approaches and prototype-based accounts may supplement, rather than simply replace, classical necessary-and-sufficient analysis."],
    "adv-method-03": ["Reflective equilibrium is a method of mutual adjustment, not a guarantee that the final view is true or free from historical prejudice.", "Wide equilibrium adds relevant background theories and evidence to the comparison of judgments and principles.", "A revision is intellectually responsible when it improves coherence without being motivated merely by the desire to avoid an inconvenient case."]
  };
  for (const id of Object.keys(methodNotes)) apparatus(id, ["This chapter presents a method for making philosophical disagreement more explicit. The method does not eliminate judgment; it disciplines judgment by requiring reasons, alternatives and responses to objections.", "Apply the method to a new example only after identifying what the original argument actually claims. The result should state both what the method clarifies and what it leaves unresolved."], [{section:1,title:"Method in practice",prose:[methodNotes[id][0]]},{section:2,title:"Limits and alternatives",prose:[methodNotes[id][1]]},{section:3,title:"Transfer task",prose:[methodNotes[id][2]]}]);
  for (const id of ["adv-logic-01", "adv-logic-02"]) apparatus(id, ["Formal reasoning is valuable because it separates the validity of a form from the truth of a premise and from the interpretation of an ordinary-language claim. Those distinctions must remain visible when symbols become more complex.", "The methods in this volume are tools for inquiry rather than substitutes for philosophical judgment. A formally valid argument can begin with a false premise, and a formally invalid argument can still provide inductive or explanatory support."], [{section:1,title:"Validity and interpretation",prose:["Before applying a proof or model, state what each symbol means and which assumptions are being made. Formal precision begins with semantic discipline."]},{section:3,title:"From proof to philosophy",prose:["A proof establishes a relation among formulas. It does not by itself establish that the formulas capture the philosophical claim under discussion."]},{section:5,title:"Further study",prose:["The next chapters extend these ideas to quantifiers, modal operators, nonclassical consequence, probability and tableaux. Each extension changes what counts as a model or a permissible inference."]}]);

  // Logic 3–7: these chapters were the most compressed section of Volume II.
  const logicAdditions = {
    "adv-logic-03": [
      "Quantifier scope is not a decorative feature of notation. It determines whether a claim concerns one common object or a potentially different object for each individual. The difference between ∀x∃y Rxy and ∃y∀x Rxy can therefore change the conclusion of an argument about evidence, institutions or dependence.",
      "A first-order model supplies a domain and assigns extensions to predicates and relations. To test a universal claim, look for a member of the domain that violates its conditional; to test an existential claim, provide a witness. This model-based practice connects formal logic to the counterexample method used throughout philosophy.",
      "Quantifier reasoning also requires attention to domain restrictions. ‘Every physician is licensed’ can be true relative to a domain of physicians and patients while a careless translation may quantify over all objects. A symbolization key should state the intended domain whenever it matters."
    ],
    "adv-logic-04": [
      "Modal logic asks not only whether a proposition is true, but whether it is true at a world or across a range of relevant possibilities. A Kripke frame represents worlds and an accessibility relation; a model then assigns truth at those worlds.",
      "The accessibility relation carries philosophical assumptions. Reflexivity, symmetry and transitivity correspond to different modal systems, and they should not be added merely because a formula feels intuitively plausible. A necessity claim is evaluated relative to the space of possibilities the argument has made relevant.",
      "Modal reasoning must be distinguished from ordinary prediction. A proposition can be contingently true even if it is known, and a proposition can be necessary without being known a priori under every theory of modality."
    ],
    "adv-logic-05": [
      "Classical consequence is not the only way to model reasoning with inconsistent information. In a paraconsistent system, a contradiction need not entail every proposition; in a relevant system, the connection between premises and conclusion matters in addition to truth preservation.",
      "The point is not that contradictions are harmless. An inconsistent database, testimony record or theory may contain both useful and defective information. A nonclassical logic asks how inference should proceed without allowing one local conflict to trivialize the entire system.",
      "Comparing logics requires fixing the question being asked: which formulas are designated, which connectives preserve truth, and which structural rules are accepted? A verdict about validity is incomplete until the consequence relation is named."
    ],
    "adv-logic-06": [
      "Bayesian reasoning begins with a prior probability, evidence and a likelihood model. Bayes’ theorem is not a machine that produces an objective answer without assumptions; it makes the assumptions about prior uncertainty and evidential fit explicit.",
      "Natural frequencies can make base-rate reasoning easier to inspect. If a rare condition produces many false positives, the proportion of positive tests that are genuine may remain modest even when the test is sensitive and specific. The philosophical lesson concerns evidence, not merely arithmetic.",
      "Dependent evidence must not be counted as though each observation were independent. Repeated reports from the same source, correlated measurements or evidence selected after the fact can make confidence look stronger than the underlying support warrants."
    ],
    "adv-logic-07": [
      "A semantic tableau develops the conditions under which a formula or set of formulas could be true. A closed branch contains a clash; an open branch records a possible assignment and can often be read as a countermodel.",
      "The method is therefore connected to both proof and model construction. To show that a formula is unsatisfiable, every branch must close. To show that it is satisfiable, one open branch is enough, provided its literals can be assigned consistently.",
      "Tableaux are especially useful when a truth table would become unwieldy. They also make scope visible: a quantifier rule must be applied with care because a witness or fresh name can affect what the branch represents."
    ]
  };
  for (const [id, ps] of Object.entries(logicAdditions)) {
    const c = chapter(id);
    if (c) { for (let i=0;i<Math.min(ps.length,c.sections.length);i++) add(id,i,ps[i]); }
    apparatus(id, ["This chapter extends the formal toolkit by changing the objects being represented or the standards by which inference is evaluated. The extension should be learned as a controlled change in assumptions, not as a new collection of symbols.", "The philosophical use of a formal system depends on interpretation. After solving a formal exercise, return to the original claim and ask what the model or proof does—and does not—establish."], [{section:1,title:"Modeling choices",prose:["A formal result is relative to its language, domain, semantics and consequence relation. Naming those choices is part of a rigorous solution."]},{section:2,title:"Worked transfer",prose:["Translate one ordinary argument into the chapter’s formalism, identify the relevant model or derivation, and then explain the result in ordinary language."]},{section:3,title:"Limits of the method",prose:["Formal success does not settle an empirical or normative premise. It identifies the commitments that a broader philosophical argument must defend."]}]);
  }
  for (const id of ["adv-logic-03", "adv-logic-04", "adv-logic-05", "adv-logic-06", "adv-logic-07"]) {
    const c = chapter(id);
    c.primaryReading = c.primaryReading || { citation: "Magnus, Button, Trueman and Zach, forall x: Calgary, relevant chapters on formal systems and models.", url: "https://forallx.openlogicproject.org/html/" };
    c.primaryReading.url = c.primaryReading.url || "https://forallx.openlogicproject.org/html/";
  }

  // Applied logic chapters: give the new material a genuine textbook arc and
  // transfer tasks instead of leaving it as a compact reference sheet.
  const applied = {
    "critical-13": [
      "Translation begins with interpretation. Before assigning a connective, identify the claims a speaker is committing to and ask which cases would make the sentence false. ‘The policy is fair if it is transparent’ may be a material conditional, a causal claim, a rule of justification or an ordinary-language biconditional depending on context. Formalization should preserve the intended commitment and record uncertainty when context does not decide it.",
      "Natural language can hide structure through punctuation, emphasis and conversational shortcuts. ‘The committee will approve the proposal if the evidence is strong and the method is transparent’ normally gives a joint antecedent. It does not say that evidence alone or transparency alone guarantees approval. ‘Either the study is replicated or the conclusion is withdrawn, but not both’ requires an exclusive disjunction, while an ordinary alternative may permit both.",
      "A useful translation worksheet has four passes: list the atomic claims, locate the main connective, test a case that should make the sentence false, and read the formula back into English. If the back-translation sounds stronger or weaker than the original, revise the key or state the additional assumption."
    ],
    "critical-14": [
      "Necessary and sufficient language is directional. A condition is necessary when the target cannot obtain without it; it is sufficient when the condition guarantees the target. A condition can be necessary without being sufficient, sufficient without being necessary, both, or neither. Treating these as labels attached to a concept rather than relations between two propositions creates many philosophical errors.",
      "The words ‘only if’ introduce a necessary condition, while ‘if’ ordinarily introduces a sufficient condition. ‘A valid argument is sound only if its premises are true’ gives soundness → true premises. It does not say that true premises are sufficient for soundness, because validity remains required. This is why translating the whole conditional before evaluating it is safer than relying on a phrase in isolation.",
      "Counterexamples should be designed against the direction actually asserted. To challenge necessity, find the concept without the condition. To challenge sufficiency, find the condition without the concept. A case that merely shows the condition is common, useful or correlated does not settle either logical relation."
    ],
    "critical-15": [
      "Quantifier scope changes the structure of an argument. ‘Every researcher consulted a source’ can mean that each researcher consulted at least one source, not that one source was consulted by everyone. In a formal reconstruction, the order of universal and existential quantifiers records this difference and prevents an apparently plausible conclusion from being smuggled into the premise.",
      "Assumption questions require a controlled test. Negate the proposed assumption while holding the stated premises fixed. If the argument’s support collapses, the assumption is necessary for that line of reasoning. A sufficient assumption is different: add a premise and ask whether the conclusion now follows, rather than merely becoming more probable.",
      "Argument evaluation combines reconstruction with judgment. Identify the conclusion, separate explicit premises from assumptions, clarify ambiguous terms, choose the appropriate standard of support, and test the strongest objection. A deductive countermodel, an inductive rival explanation and a pragmatic concern are different kinds of criticism and should not be treated as interchangeable."
    ]
  };
  for (const [id, ps] of Object.entries(applied)) {
    const c = chapter(id); if (!c) continue;
    for (let i=0;i<ps.length;i++) add(id,i,ps[i]);
    apparatus(id, ["This applied workshop connects formal notation with the ordinary language and philosophical arguments that motivate it. The aim is not symbol manipulation for its own sake, but disciplined control over what an argument says.", "After completing the chapter, translate an unfamiliar argument, state any interpretive assumptions, and explain the result without relying on symbols alone."], [{section:1,title:"A caution about translation",prose:["Formal notation can make a distinction visible while still depending on an interpretation of the sentence. Record the interpretation rather than presenting it as inevitable when the context is genuinely ambiguous."]},{section:2,title:"A caution about conditionals",prose:["Material implication captures one truth-functional pattern. Ordinary ‘if’ can also suggest causation, relevance, explanation or counterfactual dependence; those additional commitments require separate analysis."]},{section:3,title:"Transfer to philosophy",prose:["Use the formal result to locate the philosophical burden of proof. A valid form does not make a premise true, but it can show exactly which premise a critic must challenge."]}]);
  }

  // Second pass: add worked transfer material so these units function as
  // chapters rather than expanded glossaries. Each example changes one
  // variable at a time and makes the inferential burden explicit.
  const deeperLogic = {
    "adv-logic-03": [
      "Worked case: ‘Every study cited a source’ can be represented as ∀x(Study(x) → ∃y(Source(y) ∧ Cited(x,y))). A careless reader may infer ∃y(Source(y) ∧ ∀x(Study(x) → Cited(x,y))). The first formula allows each study to cite a different source; the second requires one source common to all studies. A model with two studies and two different sources satisfies the first and falsifies the second.",
      "Relations also require direction. ‘Every supervisor reviewed a student’s work’ does not entail that every student’s work was reviewed by every supervisor. Nor does it entail that a student reviewed a supervisor’s work. Translating the arguments with two-place predicates makes the direction of the relation visible and blocks a common subject-object reversal.",
      "A model is not a miniature physical world. It is a precise interpretation chosen to test a formula. A countermodel therefore need not be realistic in every respect; it must satisfy the premises and falsify the conclusion under the stipulated language and domain. The philosophical question is whether that model represents a genuine possibility relevant to the original claim."
    ],
    "adv-logic-04": [
      "Suppose a proposition is true at the actual world but false at one accessible world. It is true there, but not necessary there. If it is true at every accessible world, it is necessary relative to that frame. The phrase ‘relative to’ matters: changing the accessibility relation changes the modal verdict.",
      "Accessibility can represent more than physical possibility. In epistemic logic, accessible worlds may be those compatible with an agent’s evidence; in deontic applications, they may represent permissible alternatives. The same notation can support different philosophical interpretations, but the interpretation must be stated before a result is treated as an argument about knowledge or obligation.",
      "A modal counterexample should identify the world, the accessibility relation and the valuation that make the target formula fail. This is the modal analogue of a truth-table row and a first-order countermodel. It shows why the formula is not valid in the chosen system, not that the philosophical thesis is meaningless."
    ],
    "adv-logic-05": [
      "Consider a medical record containing both ‘the patient is allergic’ and ‘the patient is not allergic.’ A classical system may allow an explosion principle that makes every conclusion derivable once the contradiction is accepted. A paraconsistent system can preserve the local conflict while preventing unrelated conclusions from following automatically. The choice is a design response to inconsistent information, not a declaration that contradictions are true in ordinary reality.",
      "Relevant logics add a different concern: a premise should bear an appropriate connection to the conclusion. Classical validity can be satisfied vacuously in some cases, while relevance-sensitive systems reject inferences whose premises have no role in supporting the conclusion. Comparing systems helps clarify what philosophers mean by ‘follows.’",
      "When evaluating a nonclassical argument, do not import classical intuitions without checking the rules. Ask whether negation behaves classically, whether disjunction preserves familiar introduction and elimination rules, and which formulas count as designated. A short derivation can be invalid in one system and valid in another."
    ],
    "adv-logic-06": [
      "Suppose a disease affects one person in one hundred and a test detects ninety-nine percent of cases but produces false positives for five percent of healthy people. Among a large group, the positive results can contain more false positives than genuine cases. The calculation does not show that the test is useless; it shows why sensitivity must be combined with prevalence and specificity.",
      "Bayesian confirmation is comparative. Evidence supports one hypothesis more than another when the evidence is more expected under the first hypothesis, given the background information. A dramatic observation can still provide little confirmation if it was nearly as likely under the competing explanation.",
      "A rational update is not necessarily a numerical certainty. Priors may be disputed, likelihoods may be estimated poorly and evidence may be dependent. The formalism is valuable partly because it exposes those disagreements instead of hiding them inside an unqualified conclusion."
    ],
    "adv-logic-07": [
      "For a tableau of P ∧ Q, the conjunction rule places both P and Q on the same branch because both must hold. For P ∨ Q, the tableau branches because either disjunct may satisfy the formula. The visual structure mirrors the conditions for truth and explains why a closed branch represents an impossible combination.",
      "To read an open branch as a model, collect the literals assigned to each atomic sentence and check that no pair conflicts. If the branch leaves a sentence unassigned, choose a value that preserves consistency. This is not guesswork: the open branch records a permitted way for the formulas to be true.",
      "Quantifier tableaux require additional discipline. A universal statement can be applied to relevant names already present, while an existential statement normally requires a fresh witness. Reusing a name too quickly can accidentally impose an identity that the premises never supplied."
    ]
  };
  for (const [id, ps] of Object.entries(deeperLogic)) {
    for (let i=0;i<ps.length;i++) add(id, i % 4, ps[i]);
  }
  const deeperApplied = {
    "critical-13": [
      "Consider ‘The proposal is approved if the review is complete.’ Let A mean approval and R mean completed review. The ordinary sentence may be translated R → A, but the context may also imply that review is causally responsible for approval or that it is one institutional requirement among several. A formal translation captures the asserted direction; it does not settle the richer pragmatic interpretation.",
      "Ambiguity should sometimes be preserved. ‘The researcher interviewed every student or faculty member’ may concern two groups, a choice between groups, or a disjunction applying to each individual. When two readings produce different arguments, list both and explain what additional context would select one.",
      "Translation is therefore a philosophical skill as well as a logical one. It requires sensitivity to ordinary language, awareness of hidden commitments and the willingness to distinguish what a sentence literally entails from what a speaker suggests."
    ],
    "critical-14": [
      "A definition can be evaluated with a two-direction table. Ask whether the proposed condition is required whenever the concept applies, and whether the condition is enough whenever it obtains. If one direction fails, specify the case and say whether the failure is a problem for necessity, sufficiency or both.",
      "Conditional reasoning also exposes invalid arguments in public and professional settings. ‘If the intervention works, the symptoms improve; the symptoms improved; therefore the intervention worked’ affirms the consequent. Improvement may have resulted from another treatment, natural recovery or measurement error. The invalidity identifies an alternative explanation; it does not prove which explanation is correct.",
      "Contraposition is valid for the material conditional, but ordinary-language rules may carry exceptions or defeasible assumptions. A legal, moral or scientific conditional can be defeated by context even when its simple symbolic form appears valid. Formalization should therefore be paired with an examination of the rule’s intended scope."
    ],
    "critical-15": [
      "The negation test is local to a line of support. If an argument relies on the assumption that a source is competent, denying that assumption may undermine the inference without making the conclusion false. Other evidence may still support the conclusion, and the argument may be repaired with a different premise.",
      "To evaluate a sufficient assumption, combine it with every stated premise and search for a countermodel. If one remains, the assumption is not sufficient for a deductive conclusion. If no countermodel exists under the formalization, explain the derivation and then ask whether the added premise is acceptable or merely stipulates the conclusion.",
      "A mature argument evaluation distinguishes four questions: What is being claimed? What reasons are offered? What assumptions connect them? What degree of support is warranted? This sequence prevents a critic from answering a stronger claim than the author made or treating a challenge to justification as a refutation of truth."
    ]
  };
  for (const [id, ps] of Object.entries(deeperApplied)) for (let i=0;i<ps.length;i++) add(id, (i + 1) % 4, ps[i]);

  const workedExamples = {
    "adv-logic-03": [
      "A useful exercise is to construct two models with the same domain but different relation extensions. In one model, each student has a distinct adviser; in another, one adviser is related to every student. The two models can agree on some universal claims while disagreeing about the stronger common-witness claim. This is why models are more informative than verbal reassurance.",
      "When a quantified argument seems persuasive, identify whether its conclusion introduces a witness, reverses a relation, or changes the order of dependence. Each move can be tested by a small model before philosophical interpretation is added."
    ],
    "adv-logic-04": [
      "The familiar claim that a square has four sides is necessary under the relevant concept, while the claim that a particular object is a square may be contingent. Modal logic helps keep these levels apart: necessity can concern a proposition’s truth across worlds, a concept’s rules, or a statement’s status in a system.",
      "An objection to a modal argument should therefore ask which modality is intended. A physical possibility, a metaphysical possibility and an epistemic possibility may have different accessible worlds. Treating them as one space can make an argument appear stronger than it is."
    ],
    "adv-logic-05": [
      "The choice of consequence relation can be practical as well as theoretical. A legal database, scientific theory or safety-critical system may need to isolate inconsistent records while still deriving limited conclusions. The logic should be judged by whether its rules fit the explanatory and decision-making purpose.",
      "A paraconsistent treatment does not license arbitrary assertion. It preserves constraints by refusing certain inferences, and those refusals must be made explicit. The resulting system may sacrifice some classical principles to avoid a more damaging form of triviality."
    ],
    "adv-logic-06": [
      "The likelihood ratio is often more informative than the raw probability of a result. Evidence that is common under both hypotheses does little to discriminate between them, while evidence much more expected under one hypothesis changes the comparative case. This distinction explains why dramatic evidence can be weak evidence.",
      "A Bayesian model is also a communication device. When two investigators disagree, they can ask whether the disagreement concerns priors, likelihoods, background assumptions or the reliability of the data. That is more productive than treating the numerical conclusion as self-interpreting."
    ],
    "adv-logic-07": [
      "Tableaux can expose the difference between proving a conclusion from premises and testing whether premises plus the negation of the conclusion are jointly satisfiable. If every branch closes, the negation cannot coexist with the premises; if a branch remains open, it supplies a possible countermodel.",
      "The method also teaches a general philosophical habit: make hidden alternatives visible. A branch is not a rhetorical possibility but a structured record of what the premises permit. Closing it requires a contradiction that is displayed, not merely asserted."
    ],
    "critical-13": [
      "Try the translation procedure on a philosophical claim: ‘A person is responsible only if the action is voluntary.’ Let R mean responsibility and V mean voluntariness. The basic form is R → V. It does not say that voluntariness is sufficient for responsibility; coercion may be absent while knowledge, control or agency remains disputed.",
      "Now compare ‘A person is responsible if the action is voluntary.’ That gives V → R on the ordinary reading, a much stronger claim. The difference between the two sentences is small in English but philosophically decisive. It can determine whether an objection should seek a responsible involuntary action or a voluntary action lacking responsibility."
    ],
    "critical-14": [
      "Suppose a court says that a conviction is justified only if the evidence is legally admissible. Admissibility is necessary for justification under that rule, but not sufficient: reliability, relevance and the standard of proof may also be required. The example shows why adding a familiar condition to a definition does not automatically complete the definition.",
      "A sufficient condition can likewise be defeasible in ordinary language. ‘If the alarm sounds, evacuate’ functions as a rule, but an emergency coordinator may suspend it when evacuation creates greater danger. Formalization can represent the rule’s default structure, while practical reasoning must determine whether an exception applies."
    ],
    "critical-15": [
      "Consider the argument: every transparent study is auditable; this study is auditable; therefore it is transparent. The conclusion reverses the conditional and commits the converse error. An auditable study might be auditable for another reason. A counterexample is a study that is audited through a process that does not require transparency as defined in the first premise.",
      "For an argument from testimony, distinguish the assumption that a speaker is competent from the assumption that the speaker is sincere, informed about this subject and reporting accurately in this context. A single broad assumption can hide several smaller commitments, and identifying them makes the disagreement more precise."
    ]
  };
  for (const [id, ps] of Object.entries(workedExamples)) for (let i=0;i<ps.length;i++) add(id, i % 4, ps[i]);
})();

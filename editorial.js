Warning: truncated output (original token count: 381846)
... 478805 bytes omitted ...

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

Ordinary-language investigation supplies a complementary caution. Words function within practices, and an apparent paradox can arise when an expression is detached from the circumstances that give it a role. Clarifying use may dissolve a particular problem without showing that all philosophical questions are linguistic confusion. It may also reveal that a single familiar word covers several concepts requiring different accounts. Methodological modesty concerns the scope of the result, not a reluctance to reach any result.

Philosophical progress can consist in a refutation, a better distinction, a new explanatory connection or a more accurate interpretation. Those achievements must be assessed separately. Showing that an argument is invalid does not show its conclusion false. Recovering an author's meaning does not prove the author's doctrine. Finding a useful replacement concept does not show that the old concept was never used correctly. Philosophical rigor depends on keeping the conclusion proportionate to the inquiry that supports it.

The next stage of study returns to these methods in substantive debates. Knowledge tests analysis through epistemic luck; ethics tests equilibrium through conflicts of reasons; metaphysics tests the movement from conceivability to possibility; philosophy of language tests the relation between meaning and use. The methods earn their place through those investigations. They are not a sequence of steps that can substitute for the philosophical problems themselves.`]
  ], ["Plato, Euthyphro 5d–6e and 10a–11b (Jowett translation); compare Edmund Gettier, ‘Is Justified True Belief Knowledge?’ Analysis 23(6), 1963, pp. 121–123, Case II.", "https://www.gutenberg.org/ebooks/1642"],
  "Compare the demand for a general account at 5d–6e with the later demand for an explanatory nature at 10a–11b. These are related but not identical standards. Then read Gettier's Case II, identifying separately the justification-preserving inference, the fact that makes the belief true and the judgment that knowledge is absent. The chapter's promise and rescue cases are original illustrations, not examples attributed to Plato or Gettier.",
  [["Plato, Euthyphro — primary text", "https://www.gutenberg.org/ebooks/1642"], ["Gettier (1963), Analysis 23(6):121–123 — primary article", "https://doi.org/10.1093/analys/23.6.121"], sep("Analysis", "analysis"), sep("Reflective Equilibrium", "reflective-equilibrium"), sep("Transcendental Arguments", "transcendental-arguments"), sep("Experimental Philosophy", "experimental-philosophy"), sep("Hermeneutics", "hermeneutics")], [
    q("projects",0,"Kinds of inquiry","A philosopher asks which relation should govern concern for a future person even if numerical identity fails. Which project is foregrounded?",1,["Reporting ordinary uses of the phrase 'same person'.","Evaluating the normative significance of a relation.","Identifying the neural cause of memory.","Establishing a definition of numerical identity by usage alone."],["That would concern descriptive linguistic evidence.","The question concerns what should matter, distinguished from what identity consists in.","Causal mechanisms may inform the inquiry but are not its target.","The question explicitly leaves identity open."],"Ask what kind of answer the word 'should' demands."),
    q("sufficient",1,"Analysis and counterexample","Suppose a coherent case satisfies J, T and B but lacks knowledge. Which proposed conditional does it refute?",0,["(J ∧ T ∧ B) → K","K → T","K → J","K → B"],["Its antecedent is true and consequent false in the stipulated case.","A case without knowledge does not refute a knowledge requirement.","Necessity would require knowledge without J.","Necessity would require knowledge without B."],"A counterexample to a conditional makes its antecedent true and consequent false."),
    q("plato",1,"Examples and explanations","Why does supplying one pious act fail to answer the demand at Euthyphro 5d–6e as reconstructed here?",3,["An example cannot provide evidence relevant to a definition.","The requested account must deny every ordinary judgment.","The proposed act has to be impious if the answer is inadequate.","Identifying an instance does not yet explain what makes the range of instances pious."],["Examples can constrain an account without constituting one.","The demand seeks explanation, not systematic reversal.","A genuine instance may still fail to provide the requested account.","The shortfall concerns the explanatory scope of the answer."],"Separate getting a case right from giving a general account."),
    q("forecast",1,"Sufficiency and contextual control","A forecast about one's behavior is explicitly understood by both parties as no undertaking. What does this show against 'promising is forecasting one's behavior'?",2,["No promise forecasts conduct.","Some promises must lack forecasts.","Forecasting is not sufficient for promising in the stipulated sense.","A forecast without a promise must be factually false."],["One forecast without a promise allows cases with both.","That would require a different countercase.","The proposed condition is present while the target is absent.","Truth about behavior and undertaking an obligation are distinct."],"Keep the direction of the counterexample fixed."),
    q("modal",2,"Conceivability and possibility","An imagined case is offered against a thesis about all metaphysically possible subjects. Which challenge most directly concerns its modal relevance?",1,["The case cannot be produced with current technology.","The description may conceal a metaphysical impossibility.","The case has never been reported historically.","The imagined subject has no conventional name."],["Technological limits do not delimit metaphysical possibility.","An impossible case cannot refute a universal restricted to possibilities.","Actual occurrence is not required for a modal counterexample.","A name is not required for a coherent possibility."],"Identify the domain quantified over by the thesis."),
    q("control",2,"Controlled comparison","Two moral cases differ in intention and outcome; judgments differ. What is warranted about intention's role?",0,["The comparison does not isolate it from the outcome difference.","Intention has been shown to be irrelevant.","Intention has been shown to be the sole cause of the difference.","Neither factor could explain the changed judgment."],["The result permits multiple explanations until the variables are separated.","Failure to isolate is not proof of irrelevance.","Outcome remains a competing explanation.","Either factor or their interaction may matter."],"Ask what alternative explanation the comparison leaves available."),
    q("survey",2,"Empirical and normative evidence","A well-designed survey establishes that a philosophical verdict varies with presentation order. What follows most directly?",3,["The opposite verdict is true.","No participant understands the question.","Philosophical truth depends on the order used.","An unqualified claim that the verdict is stable across presentations needs revision."],["Instability does not establish the opposite answer.","Variation could arise without universal misunderstanding.","An effect on judgment is not thereby an effect on truth.","The evidence bears directly on stability, with further work needed on reliability."],"Match the inference to what the study measured."),
    q("reason",3,"Pro tanto reasons","A promise supplies a genuine reason to attend, but urgent rescue justifies absence. Which account preserves both judgments?",2,["Promising never supplies reasons.","Every genuine reason fixes the final obligation.","A pro tanto reason can retain its force while being outweighed.","The rescue retroactively proves that no promise was made."],["This abandons the first judgment.","This makes the stated combination impossible.","The distinction separates a contributing reason from the overall requirement.","The scenario need not deny the original undertaking."],"Distinguish a reason's presence from its decisiveness."),
    q("wide",3,"Reflective equilibrium","What principally distinguishes the wider inquiry described in this chapter from mere internal consistency?",0,["Engagement with alternatives and relevant background theories that can challenge existing judgments.","A ban on changing first principles.","The requirement that every initial intuition be preserved.","The adoption of whatever view has the most adherents."],["This provides critical pressure beyond fit within a selected set.","Principles remain revisable.","Considered judgments are not infallible.","Popularity does not replace reasons."],"Ask how the inquiry exposes a coherent prejudice to criticism."),
    q("transcendental",4,"Necessary conditions","Given Y and the claim that Y is possible only if X, where does the main philosophical burden of the argument to X lie?",1,["In showing that X causally preceded Y.","In defending X as necessary, with the scope required for the conclusion.","In proving that Y is merely probable.","In showing that X is sufficient for Y."],["A condition of possibility need not be a temporally earlier cause.","The valid form does not establish the disputed necessity premise.","Y is granted in the argument as stated.","Sufficiency reverses the relevant direction."],"The connective carries a claim stronger than association."),
    q("interpret",4,"Interpretation and reconstruction","An editor gives an ancient author a modern premise that strengthens the argument but is unsupported by the text. How should the result be presented?",3,["As a literal translation because the argument is improved.","As the uniquely correct historical interpretation.","As proof that the original argument was valid.","As a contemporary reconstruction distinguished from the historical attribution."],["An added premise is not translation.","Charity does not establish historical evidence.","A strengthened argument does not validate its predecessor.","This preserves the benefit while identifying its authorial status."],"Separate the merit of an argument from evidence of its origin."),
    q("explicate",5,"Explication","A precise replacement concept improves a theory while departing from some ordinary uses. Which evaluation fits explication?",2,["Any departure from ordinary usage is automatically disqualifying.","Precision alone establishes the replacement's usefulness.","Assess its theoretical purpose, relevant similarities and costs of lost distinctions.","Treat adoption as proof that the old concept was always incoherent."],["Explication allows revision for a justified purpose.","An exact concept can be unhelpful.","The replacement is judged by multiple standards appropriate to its aim.","A useful replacement does not retroactively invalidate all old uses."],"A replacement is assessed differently from a usage report."),
    q("necessity",1,"Counterexample direction","A critic finds knowledge without condition C. Which conclusion is directly supported, if the case verdict is accepted?",1,["C is not sufficient for knowledge.","C is not necessary for knowledge.","No analysis involving C can ever be useful.","Knowledge never involves C."],["Insufficiency requires C without knowledge.","Knowledge without C defeats the requirement that all knowledge has C.","A failed necessity claim does not rule out every theoretical role.","A single exception does not establish universal absence."],"Write the proposed necessity claim as K → C.",true),
    q("scope",5,"Scope of philosophical results","A valid counterexample defeats one theory, and its author favors a rival. What is still required to establish the rival?",0,["Positive reasons for the rival that go beyond defeating the first theory.","A demonstration that the rival uses different terminology.","Evidence that the first theory was once influential.","Proof that the counterexample is logically inconsistent."],["Multiple alternatives can remain after a local refutation.","Terminological difference does not establish truth.","Influence is irrelevant to the rival's warrant.","An inconsistent case undermines the refutation."],"Eliminating one option need not leave only one.",true),
    q("transfer",5,"Purpose and warrant","A legal philosopher proposes a concept of responsibility designed to improve fair attribution. Which two tasks must be distinguished?",3,["Counting adherents and counting citations.","Proving that all ordinary uses are equivalent and forbidding revision.","Establishing etymology and treating it as morally decisive.","Describing existing usage and defending the normative purpose of the proposed revision."],["These do not assess the concept's purpose or warrant.","The project is explicitly revisionary.","Etymology does not settle a normative standard.","The proposal needs both clarity about its relation to usage and justification of its purpose."],"A designed concept can be clear while serving an indefensible aim.",true)
  ], {section: 5, caption: "Different achievements, different limits", alternative: "Conceptual, modal, interpretive and normative inquiries warrant different conclusions; none automatically settles the others.", columns: ["Inquiry", "Possible achievement", "Not established by that alone"], rows: [["Analysis", "A sufficiency claim is refuted", "All necessary conditions fail"], ["Interpretation", "An author's position is recovered", "That position is true"], ["Experiment", "A judgment varies with framing", "The opposite judgment is correct"], ["Explication", "A concept serves a stated purpose", "That purpose is justified"]]});
  revise("adv-metaethics-01", [
    ["What kind of claim is a moral claim?", `To say that cruelty is wrong appears to do several things at once. It presents a verdict as correct, directs criticism toward conduct, and often expresses a practical opposition to that conduct. Metaethics asks how these features belong together. Does a moral judgment represent a fact? Does it express a practical attitude? If there are moral truths, what explains them, and how could we know them? The problems arise from moral thought itself, not merely from a wish to classify philosophical schools.

Agreement about a first-order judgment does not settle these questions. Two people may agree that gratuitous cruelty is wrong while disagreeing about whether wrongness is a natural property, an irreducibly normative property, or best understood through the practical commitments expressed in condemnation. Conversely, people who share a metaethical theory may disagree about punishment, distribution or obligations to animals. Metaethics and normative ethics constrain one another without standing in a one-to-one relation.

Three distinctions organize the inquiry. A semantic question concerns the meaning and truth conditions of moral sentences. A metaphysical question concerns what, if anything, moral thought represents. An epistemological question concerns warrant and knowledge. Moral psychology adds questions about judgment, desire and action. A theory can do well on one dimension and poorly on another. Explaining why moral judgment motivates does not yet explain why a moral inference is valid; recognizing truth conditions does not supply a method for knowing when they are satisfied.

The label 'realism' itself requires care. A minimal characterization combines cognitivism with the claim that at least some positive moral judgments are true. Stronger characterizations add independence from actual or idealized attitudes. This chapter specifies independence when it is at issue rather than assuming every realist is committed to the same metaphysics. Moral facts could concern human practices without simply being whatever an individual approves. Human dependence, response dependence and arbitrary subjectivity are different theses.`],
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
    q("transfer",5,"Prediction and confirmation","A metaphysical theory predicts an observ…202152 tokens truncated…ard runs away at the first sight of the enemy."],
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

window.PHILOSOPHY_CARDS=[
  [
    "belief",
    "What is a belief?",
    "Acceptance of a proposition as true. Example: believing the library is open, even if it is closed.",
    "intro-09"
  ],
  [
    "truth",
    "How does truth differ from justification?",
    "Truth concerns whether a claim is correct; justification concerns the grounds for accepting it. A lucky guess may be true.",
    "intro-09"
  ],
  [
    "jtb",
    "What is the justified true belief analysis?",
    "A traditional proposed analysis of knowledge as belief, truth and justification. Its sufficiency is challenged by Gettier cases.",
    "intro-09"
  ],
  [
    "luck",
    "What is epistemic luck?",
    "Accuracy that is accidental in an epistemically relevant way. Example: reading the right time from a stopped clock.",
    "intro-09"
  ],
  [
    "necessary",
    "What is a necessary condition?",
    "A condition that must obtain for the target to obtain. Truth is ordinarily considered necessary for propositional knowledge.",
    "intro-09"
  ],
  [
    "sufficient",
    "What is a sufficient condition?",
    "A condition that guarantees the target. Truth alone is not sufficient for knowledge.",
    "intro-09"
  ],
  [
    "skepticism",
    "What is philosophical skepticism?",
    "A family of challenges to the possibility or extent of knowledge or justification.",
    "intro-10"
  ],
  [
    "closure",
    "What does epistemic closure concern?",
    "Whether knowledge extends to appropriately recognized consequences of what is known; exact formulations matter.",
    "intro-10"
  ],
  [
    "fallibilism",
    "What is fallibilism?",
    "The broad view that knowledge may be compatible with some possibility of error.",
    "intro-10"
  ],
  [
    "certainty",
    "How does feeling certain differ from knowing?",
    "Subjective confidence can be mistaken. Epistemic certainty concerns the status of the belief, not just confidence.",
    "intro-10"
  ],
  [
    "apriori",
    "What is a priori justification?",
    "Justification independent of experiential evidence in the relevant sense, such as understanding a proof.",
    "intro-11"
  ],
  [
    "aposteriori",
    "What is a posteriori justification?",
    "Justification dependent on experience, such as observing whether a road is icy.",
    "intro-11"
  ],
  [
    "rationalism",
    "What does rationalism emphasize?",
    "The role of reason in knowledge, including potentially substantive knowledge not derived solely from sensory experience.",
    "intro-11"
  ],
  [
    "empiricism",
    "What does empiricism emphasize?",
    "Experience as a source of concepts or knowledge; it need not reject reasoning.",
    "intro-11"
  ],
  [
    "metaphysics",
    "What is metaphysics?",
    "Inquiry into fundamental features of reality, such as existence, identity and dependence.",
    "intro-12"
  ],
  [
    "ontology",
    "What is ontology?",
    "Inquiry into what exists and the kinds of entities there are.",
    "intro-12"
  ],
  [
    "universal",
    "What is a universal?",
    "A proposed repeatable entity such as a property shared by multiple objects; its existence is disputed.",
    "intro-12"
  ],
  [
    "contingency",
    "What is a contingent truth?",
    "A truth that could have been false in the relevant sense. Example: this book is on this shelf.",
    "intro-12"
  ],
  [
    "parsimony",
    "What is ontological parsimony?",
    "Avoiding unnecessary commitments to entities, other things equal. It is not a guarantee of truth.",
    "intro-12"
  ],
  [
    "premise",
    "What is a premise?",
    "A claim offered as a reason in an argument.",
    "intro-04"
  ],
  [
    "counterexample",
    "What is a counterexample?",
    "A case that conflicts with a general claim; one genuine exception defeats an unrestricted universal generalization.",
    "intro-03"
  ],
  [
    "aporia",
    "What is aporia?",
    "A state of puzzlement or impasse that may reveal limitations of a proposed account.",
    "intro-05"
  ],
  [
    "allegory",
    "What is an allegory?",
    "A narrative whose elements carry significance beyond their literal roles.",
    "intro-08"
  ],
  [
    "charity",
    "What is charitable reconstruction?",
    "Seeking a strong, reasonable reading while respecting the actual commitments of the speaker.",
    "intro-04"
  ]
];
window.PHILOSOPHY_TOOLS=function({el,link,button,main,state,save,render,id}){
const day=86400000;
if(id==="flashcards"){
el("h2","Flashcard review",main);el("p","Recall the answer before revealing it. Your confidence sets the next review interval; this is a simple educational schedule, not a measure of mastery.",main);
const cards=window.PHILOSOPHY_CARDS;const now=Date.now();let queue=cards.filter(c=>(state.cards[c[0]]?.due||0)<=now);el("p",queue.length+" cards due out of "+cards.length,main);
const zone=el("section","",main);function show(){zone.replaceChildren();if(!queue.length){el("p","No more cards in this session.",zone);button("Review all cards",zone,()=>{queue=[...cards];show()});return}const [key,q,a,chapter]=queue[0];el("h3",q,zone);button("Reveal explanation",zone,()=>{zone.replaceChildren();el("h3",q,zone);el("p",a,zone);link("Related lesson","#"+chapter,zone);el("p","How well did you recall the explanation?",zone);[["Again",0],["Tomorrow",1],["Three days",3],["One week",7]].forEach(([label,days])=>button(label,zone,()=>{state.cards[key]={due:Date.now()+days*day,interval:days};save();queue.shift();show()}))})}show();return true}
if(id==="knowledge"){
el("h2","Knowledge and skepticism laboratory",main);el("p","Compare cases while holding the proposition fixed: it is noon. The question is whether the believer's evidence connects to the truth.",main);
const label=el("label","Choose a case",main),sel=el("select","",label);
const cases=[
["working","Normally functioning clock","Yes","Yes","Ordinarily adequate","An ordinary candidate for knowledge: the working clock supports a true belief."],
["stopped","Clock stopped at noon yesterday","Yes","Yes","Apparently adequate; disputed","A stopped-clock case raises the problem of epistemic luck. The belief is accidentally correct relative to its source."],
["guess","Lucky guess without evidence","Yes","Yes","Absent in the stipulated case","A true belief alone does not establish knowledge."],
["wrong","Misread clock at noon","Yes","No","Depends on the circumstances","The person believes it is 11:00, which is false. The case changes the proposition to illustrate the truth condition."]
];cases.forEach(c=>{const o=el("option",c[1],sel);o.value=c[0]});const result=el("section","",main);result.setAttribute("aria-live","polite");function show(){const c=cases.find(x=>x[0]===sel.value);result.replaceChildren();el("p","Belief: "+c[2],result);el("p","Truth: "+c[3],result);el("p","Justification: "+c[4],result);el("p",c[5],result)}sel.addEventListener("change",show);show();link("Read the knowledge chapter","#intro-09",main);
el("h3","Test the skeptical argument",main);el("p","If I know I am at a desk, I can know that I am not merely dreaming of being at a desk. I cannot know that I am not merely dreaming. Therefore I do not know I am at a desk.",main);const l=el("label","Which step would you challenge?",main),s=el("select","",l);const opts=[["closure","The first premise (closure)","Explain why knowledge would not extend to the recognized consequence in this case."],["hypothesis","The second premise (excluding the hypothesis)","Explain what evidence could justify rejecting the skeptical alternative, and consider the skeptic's reply."],["form","The inference","The displayed form is modus tollens and is deductively valid. A challenge should target a premise or how the premises are formulated."]];opts.forEach(o=>{const x=el("option",o[1],s);x.value=o[0]});const out=el("p","",main);out.setAttribute("role","status");function feedback(){out.textContent=opts.find(o=>o[0]===s.value)[2]}s.addEventListener("change",feedback);feedback();link("Read the skepticism chapter","#intro-10",main);return true}
if(id==="map"){
el("h2","Argument mapping workshop",main);el("p","Separate claims and their roles. Linked reasons work together; convergent reasons offer independent support. An objection challenges a claim or its support.",main);const fields=[["p1","Premise 1"],["p2","Premise 2"],["conclusion","Conclusion"],["objection","Objection"],["reply","Reply"]];const inputs={};fields.forEach(([k,t])=>{const l=el("label",t,main);const ta=el("textarea","",l);ta.value=state.map[k]||"";inputs[k]=ta;ta.addEventListener("input",()=>{state.map[k]=ta.value;save();draw()})});const l=el("label","Relationship between premises",main),s=el("select","",l);[["linked","Linked (work together)"],["convergent","Convergent (independent reasons)"]].forEach(([v,t])=>{const o=el("option",t,s);o.value=v});s.value=state.map.relation||"linked";s.addEventListener("change",()=>{state.map.relation=s.value;save();draw()});const map=el("section","",main);map.className="argument-map";function node(t,v){const n=el("div","",map);n.className="map-node";el("strong",t,n);el("p",v||"Not entered yet",n)}function draw(){map.replaceChildren();node("Premise 1",inputs.p1.value);node("Premise 2",inputs.p2.value);el("p",s.value==="linked"?"↓ Together provide support ↓":"↓ Each independently provides support ↓",map);node("Conclusion",inputs.conclusion.value);el("p","↓ Challenged by ↓",map);node("Objection",inputs.objection.value);el("p","↓ Addressed by ↓",map);node("Reply",inputs.reply.value)}draw();const d=el("details","",main);el("summary","Example of linked reasoning",d);el("p","All public libraries are public amenities. This building is a public library. Therefore this building is a public amenity. Neither premise establishes that conclusion alone. An objection might challenge whether the building is still a library. A reply would supply evidence of its present use.",d);el("p","The map records intended relationships; it does not automatically establish validity or truth.",main);return true}
return false};

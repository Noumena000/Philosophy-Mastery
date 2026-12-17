// Chapter narration uses only published section data. Study records are independent.
window.PhilosophyAudio = (() => {
  "use strict";
  const key = "philosophy-mastery:audio:1";
  let prefs = {}, dispose = () => {}, continuation = "";
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (stored && typeof stored === "object" && !Array.isArray(stored)) prefs = stored;
  } catch {}
  const save = () => { try { localStorage.setItem(key,JSON.stringify(prefs)); } catch {} };
  const names = {"¬":"not","∧":"and","∨":"or","→":"implies","↔":"if and only if","∀":"for every","∃":"there exists","⊨":"entails","∴":"therefore","≠":"is not equal to","≤":"less than or equal to","≥":"greater than or equal to","⊢":"derives"};
  function split(text) {
    const clean = text.replace(/[¬∧∨→↔∀∃⊨∴≠≤≥⊢]/gu, c => " "+names[c]+" ").replace(/\s+/g," ").trim();
    const sentences = typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter("en",{granularity:"sentence"}).segment(clean), x=>x.segment)
      : [clean];
    const result=[];
    for (let sentence of sentences) {
      sentence=sentence.trim();
      while(sentence.length>175) {
        const space=sentence.lastIndexOf(" ",175);
        const cut=space>0?space:175;
        result.push(sentence.slice(0,cut));
        sentence=sentence.slice(cut).trim();
      }
      if(sentence)result.push(sentence);
    }
    return result;
  }
  function mount(parent,chapter,volume,route={}) {
    dispose();
    const auto=continuation===chapter.id;
    continuation="";
    const root=document.createElement("section");
    root.className="listen";
    root.setAttribute("aria-label","Chapter audio");
    parent.append(root);
    const engine=window.speechSynthesis;
    if(!engine || !window.SpeechSynthesisUtterance) {
      root.textContent="Read aloud is unavailable in this browser. Try your device’s spoken content controls.";
      dispose=()=>{};
      return;
    }
    root.innerHTML=`<div class="listen-line">
      <button type="button" class="speak">Read aloud</button>
      <button type="button" class="stop">Stop</button>
      <button type="button" class="back-audio" aria-label="Previous sentence">↶ Back</button>
      <button type="button" class="ahead" aria-label="Next sentence">Next ↷</button>
      <label>Speed <select class="speed"></select></label>
    </div>
    <div class="listen-position"></div>
    <progress aria-label="Audio position in chapter"></progress>
    <div class="spoken" aria-live="off"></div>
    <details><summary>Voice, sections and continuous play</summary>
      <label>Start at <select class="part"></select></label>
      <label>Voice <select class="voice"></select></label>
      <label><input type="checkbox" class="next-book"> Continue to the next chapter in this volume</label>
      <button type="button" class="restart">Start over</button>
      <p>Reads section headings and prose. Some voices use online services. Playback may stop when the screen locks. Pause saves your place in this browser and resumes at the current sentence.</p>
    </details><div role="status"></div>`;
    const get=s=>root.querySelector(s);
    const play=get(".speak"),status=get("[role=status]"),rate=get(".speed"),voices=get(".voice"),part=get(".part"),next=get(".next-book");
    const entries=[],starts=[];
    chapter.sections.forEach(([title,paras],section)=>{
      starts.push(entries.length);
      part.add(new Option((section+1)+". "+title,section));
      [title,...[paras].flat()].forEach((paragraph,p)=>{
        for(const text of split(paragraph))entries.push({text,section,paragraph:p-1});
      });
    });
    const last=entries.length-1;
    const saved=prefs[chapter.id];
    let index=Number.isInteger(saved)&&saved>=0&&saved<=last?saved:0;
    if(auto)index=0;
    else if(route.explicit && (route.paragraph!=null || entries[index].section!==route.section)){
      index=Math.max(0,entries.findIndex(x=>x.section===route.section && x.paragraph===(route.paragraph??-1)));
    }
    let active=null,playing=false,finished=false,highlight=null;
    const following=volume[volume.indexOf(chapter)+1];
    next.checked=prefs.continue===true;
    next.onchange=()=>{prefs.continue=next.checked;save();};
    for(const speed of [0.5,0.75,0.9,1,1.1,1.25,1.5,1.75,2])rate.add(new Option(speed+"×",speed));
    rate.value=String(prefs.rate||1);
    if(!rate.value)rate.value="1";
    function list(){
      voices.replaceChildren(new Option("Browser default",""));
      for(const v of engine.getVoices().filter(v=>/^en\b/i.test(v.lang))){
        voices.add(new Option(v.name+" · "+v.lang+(v.localService?" · local":" · online"),v.voiceURI));
      }
      voices.value=prefs.voice||"";
      if(!voices.value)voices.value="";
    }
    list();
    engine.addEventListener?.("voiceschanged",list);
    function draw(){
      const e=entries[index];
      part.value=String(e.section);
      play.textContent=playing?"Pause":finished?"Replay":index?"Resume":"Read aloud";
      get(".stop").disabled=!playing&&!index;
      get(".back-audio").disabled=index===0;
      get(".ahead").disabled=index===last;
      get(".listen-position").textContent=finished?"Chapter complete":"Section "+(e.section+1)+" of "+starts.length+" · "+chapter.sections[e.section][0];
      get("progress").max=entries.length;
      get("progress").value=finished?entries.length:index;
      get(".spoken").textContent=playing||index&&!finished?e.text:"";
      highlight?.classList.remove("speaking-now");
      highlight=document.getElementById("section-"+(e.section+1)+(e.paragraph>=0?"-p-"+(e.paragraph+1):""));
      if(playing)highlight?.classList.add("speaking-now");
      prefs[chapter.id]=finished?0:index;
      save();
    }
    function halt(){
      playing=false;
      if(active){active=null;engine.cancel();}
    }
    function fail(){
      halt();draw();
      status.textContent="Playback stopped. Try another voice or check device speech settings.";
    }
    function speak(){
      playing=true;finished=false;status.textContent="";draw();
      const u=new SpeechSynthesisUtterance(entries[index].text);
      active=u;
      const selected=engine.getVoices().find(v=>v.voiceURI===voices.value);
      if(selected)u.voice=selected;
      u.lang=selected?.lang||"en-US";u.rate=Number(rate.value);
      u.onerror=()=>{if(active===u)fail();};
      u.onend=()=>{
        if(active!==u)return;
        active=null;
        if(index<last){index++;speak();return;}
        playing=false;finished=true;draw();
        status.textContent="Chapter complete.";
        if(next.checked&&following){
          continuation=following.id;
          location.hash=following.id;
        }
      };
      try {engine.speak(u);}catch{fail();}
    }
    function move(to){
      const run=playing;halt();finished=false;index=to;status.textContent="";
      if(run)speak();else draw();
    }
    play.onclick=()=>{
      if(playing){halt();draw();status.textContent="Paused.";return;}
      if(finished)index=0;
      speak();
    };
    get(".stop").onclick=()=>{halt();move(0);status.textContent="Stopped. Returned to the beginning.";};
    get(".restart").onclick=()=>move(0);
    get(".back-audio").onclick=()=>move(Math.max(0,index-1));
    get(".ahead").onclick=()=>move(Math.min(last,index+1));
    part.onchange=()=>move(starts[Number(part.value)]);
    rate.onchange=()=>{prefs.rate=Number(rate.value);move(index);};
    voices.onchange=()=>{prefs.voice=voices.value;move(index);};
    const suspend=()=>{halt();draw();};
    window.addEventListener("pagehide",suspend);
    dispose=()=>{
      halt();highlight?.classList.remove("speaking-now");
      engine.removeEventListener?.("voiceschanged",list);
      window.removeEventListener("pagehide",suspend);
    };
    draw();
    if(auto)speak();
  }
  return {mount,close(){dispose();dispose=()=>{};}};
})();

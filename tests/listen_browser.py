"""Deterministic transport checks with a simulated speech queue."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'),args=['--no-sandbox'])
 urls=[(root/'index.html').as_uri()+'#critical-01']
 if os.getenv('COMPANION'):urls.append(Path(os.environ['COMPANION']).resolve().as_uri())
 for url in urls:
  p=b.new_page()
  p.set_default_timeout(3500)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script('''window.SpeechSynthesisUtterance=class {constructor(t){this.text=t}};
  const synth=new EventTarget(); window.queue=[];
  synth.getVoices=()=>[{name:"A",lang:"en-US",voiceURI:"a",localService:true}];
  synth.speak=u=>queue.push(u);synth.cancel=()=>{};
  Object.defineProperty(window,'speechSynthesis',{value:synth})''')
  p.goto(url)
  p.locator('.speak').wait_for()
  assert p.evaluate('queue.length===0')
  p.click('.listen summary')
  for width in (320,390,768,1440):
   p.set_viewport_size(dict(width=width,height=800))
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
  p.select_option('.voice','a')
  p.click('.speak')
  p.evaluate('queue.at(-1).onend()')
  p.click('.speak')
  p.evaluate('queue.at(-1).onend()')
  assert p.evaluate('queue.length===2')
  p.reload()
  assert p.inner_text('.speak')=='Resume'
  p.click('.speak')
  p.select_option('.speed','1.25')
  assert p.evaluate('queue.at(-1).rate===1.25 && queue.at(-1).voice.voiceURI==="a"')
  p.click('.ahead')
  p.click('.back-audio')
  p.click('.listen summary')
  p.select_option('.part','2')
  assert 'Section 3' in p.inner_text('.listen-position')
  p.evaluate('queue.at(-1).onerror()')
  assert 'stopped' in p.inner_text('.listen [role=status]')
  p.click('.stop')
  p.check('.next-book')
  p.click('.speak')
  p.evaluate('''()=>{for(let i=0;i<1000&&!location.hash.includes("critical-02");i++){
   if(queue.at(-1).text.length>175)throw Error('oversize');
   queue.at(-1).onend();
  }}''')
  p.wait_for_function('location.hash==="#critical-02" && document.querySelector(".speak").textContent==="Pause"')
  assert not errors,errors
  print('Passed',url)
  p.close()
 b.close()

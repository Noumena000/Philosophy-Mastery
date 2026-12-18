const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const app = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
const source = app.slice(app.indexOf("  let stopNarration"), app.indexOf('  window.addEventListener("pagehide", () => stopNarration())'));
function fixture(supported = true, wholeOnly = false, minimizable = false) {
  const nodes = [], spoken = [];
  let cancelled = 0, minimized = 0;
  const modes = [];
  const engine = { speak(s) { spoken.push(s); }, cancel() { cancelled++; spoken.at(-1)?.onerror?.(); } };
  function el(tag, text, parent) {
    const node = { tag, textContent: text, attrs: {}, addEventListener(event, fn) { this[event] = fn; }, setAttribute(k,v) { this.attrs[k] = v; } };
    nodes.push(node); return node;
  }
  function button(label, parent, click) { const b = el("button", label, parent); b.click = click; return b; }
  function select(label, choices, parent) { const s = el("select", label, parent); s.value = choices[0][0]; return s; }
  const chapter = { title: "Philosophy", sections: [["One", ["First sentence. ".repeat(60)]], ["Two", ["Second paragraph."]]] };
  const context = vm.createContext({ el, button, select, window: supported ? { speechSynthesis:engine, SpeechSynthesisUtterance: class {} } : {}, SpeechSynthesisUtterance: class { constructor(text) { this.text=text; } }, document:{documentElement:{lang:"en"}}, chapter, wholeOnly, onMinimize: minimizable ? () => minimized++ : null, onMode: mode => modes.push(mode) });
  vm.runInContext(source + "\nnarrationPlayer(chapter, 1, {}, wholeOnly, onMinimize, onMode);", context);
  return { spoken, nodes, cancelled: () => cancelled, cancelRoute: () => vm.runInContext("stopNarration()", context),
    play: nodes.find(n=>n.textContent==="▶ Listen"), stop: nodes.find(n=>n.textContent==="Stop"),
    minimize: nodes.find(n=>n.textContent==="Minimize"), minimized: () => minimized, modes,
    scope: nodes.find(n=>n.textContent==="Listen to"), speed: nodes.find(n=>n.textContent==="Speed"),
    status: nodes.find(n=>n.attrs.role==="status") };
}
test("section playback starts at its heading and completes", () => {
  const f=fixture(); f.play.click(); assert.equal(f.spoken[0].text,"Two");
  f.spoken[0].onend(); assert.equal(f.spoken[1].text,"Second paragraph.");
  f.spoken[1].onend(); assert.equal(f.status.textContent,"Reading complete.");
});
test("pause, rate change, resume, cancel and stale callbacks", () => {
  const f=fixture(); f.play.click(); f.spoken[0].onend(); const last=f.spoken.at(-1);
  f.play.click(); assert.equal(f.play.textContent,"Resume"); last.onend(); assert.equal(f.spoken.length,2);
  f.speed.value="1.25"; f.speed.change(); f.play.click();
  assert.equal(f.spoken.at(-1).rate,1.25); assert.equal(f.spoken.at(-1).text,last.text);
  f.cancelRoute(); const count=f.spoken.length; f.spoken.at(-1).onend(); assert.equal(f.spoken.length,count);
  assert.ok(f.cancelled()>=2);
});
test("whole chapter uses bounded chunks in order and excludes UI", () => {
  const f=fixture(true,true); f.play.click();
  while(f.play.textContent==="Pause") f.spoken.at(-1).onend();
  assert.equal(f.spoken[0].text,"Philosophy"); assert.equal(f.spoken[1].text,"One");
  assert.equal(f.spoken.at(-1).text,"Second paragraph.");
  assert.ok(f.spoken.every(x=>x.text.length<=180)); assert.ok(f.spoken.length>6);
  assert.equal(f.status.textContent,"Reading complete.");
});
test("speech failure provides actionable feedback and stop resets", () => {
  const f=fixture(); f.play.click(); f.spoken[0].onerror();
  assert.match(f.status.textContent,/interrupted/); assert.equal(f.play.textContent,"Resume");
  f.stop.click(); assert.equal(f.stop.disabled,true); assert.equal(f.status.textContent,"Stopped.");
});
test("unsupported browsers show fallback without inert controls", () => {
  const f=fixture(false); assert.equal(f.play,undefined);
  assert.ok(f.nodes.some(n=>/unavailable in this browser/.test(n.textContent)));
});

test("minimizing leaves playback active and reports mode to the toolbar", () => {
  const f=fixture(true, false, true);
  f.play.click(); assert.equal(f.modes.at(-1),"playing");
  f.minimize.click(); assert.equal(f.minimized(),1);
  assert.equal(f.cancelled(),0); f.spoken.at(-1).onend();
  assert.equal(f.spoken.at(-1).text,"Second paragraph.");
  f.play.click(); assert.equal(f.modes.at(-1),"paused");
});

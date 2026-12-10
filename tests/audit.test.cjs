const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
global.window = {};
for (const file of ["lessons", "advanced-lessons", "learning-tools", "curriculum", "revisions", "rewrites", "editorial", "study"]) require("../" + file + ".js");
const revisions = window.PHILOSOPHY_REVISIONS;
const implies = (p, q) => !p || q;
const valuations = [];
for (const p of [false, true]) for (const q of [false, true]) for (const r of [false, true]) valuations.push({p,q,r});
const models = predicates => valuations.filter(v => predicates.every(f => f(v)));
const countermodels = (premises, conclusion) => models(premises).filter(v => !conclusion(v));

test("new logic worked arguments have the asserted models and countermodels", () => {
  const ac = countermodels([v=>implies(v.p,v.q),v=>v.q],v=>v.p);
  assert.ok(ac.length && ac.every(v=>!v.p && v.q));
  assert.equal(countermodels([v=>implies(v.p,v.q),v=>!v.q],v=>!v.p).length,0);
  assert.equal(countermodels([v=>v.p||v.q,v=>implies(v.p,v.r),v=>implies(v.q,v.r)],v=>v.r).length,0);
  assert.deepEqual(countermodels([v=>v.p||v.q,v=>implies(v.p,v.r)],v=>v.r),[{p:false,q:true,r:false}]);
  assert.equal(models([v=>v.p||v.q,v=>!v.p,v=>!v.q]).length,0);
  for (const {p,q} of valuations) {
    assert.equal(implies(p,q), !p||q);
    assert.equal(implies(p,q), implies(!q,!p));
    assert.equal((p&&!q)||(!p&&q), p!==q);
    assert.equal(p||q,!(!p&&!q));
  }
  const questions = revisions["adv-logic-01"].checks;
  for (const [slug,answer] of [["scope",0],["counter",1],["removed",2],["normalform",2],["emptyrows",1]]) {
    assert.equal(questions.find(q=>q.id.endsWith("-"+slug)).answer,answer);
  }
});

test("truth-table visual agrees with the semantic claim on every row", () => {
  const visual = revisions["adv-logic-01"].visuals[0];
  for (const [ps,qs,conditional,status,conclusion] of visual.rows) {
    const p=ps==="T",q=qs==="T";
    assert.equal(conditional==="T",implies(p,q));
    assert.equal(conclusion==="T",p);
    assert.equal(status.includes("countervaluation"),implies(p,q)&&q&&!p);
  }
});

test("audit replacements retain each superseded question and its saved answer", () => {
  for (const id of ["adv-logic-01","adv-metaphysics-01"]) {
    const before=window.PHILOSOPHY_PRE_EDITORIAL[id];
    const after=revisions[id];
    for (const old of before.checks) {
      assert.deepEqual(after.retiredChecks.find(q=>q.id===old.id),old);
      assert.ok(!after.checks.some(q=>q.id===old.id));
      const state={answers:{[old.id]:old.answer},questionBookmarks:{[old.id]:true},
        attempts:{[old.id]:[{at:1000,choice:old.answer,correct:true,confidence:2}]}};
      const restored=window.PHILOSOPHY_STUDY.restore({},{
        format:"philosophy-mastery",version:1,state});
      assert.equal(restored.answers[old.id],old.answer);
      assert.equal(restored.questionBookmarks[old.id],true);
      assert.deepEqual(restored.attempts[old.id],state.attempts[old.id]);
    }
  }
});

test("offline activation removes older editions and retains the new edition and unrelated caches", async () => {
  const handlers={},deleted=[];
  let waited;
  const retained="philosophy-mastery-edition-audit-2";
  const context={
    URL,Promise,
    self:{registration:{scope:"https://example.test/course/"},clients:{claim:async()=>{}},
      addEventListener:(name,fn)=>handlers[name]=fn},
    caches:{keys:async()=>["philosophy-mastery-edition-5",retained,"other-site"],
      delete:async key=>{deleted.push(key);return true;}}
  };
  vm.runInNewContext(fs.readFileSync(require.resolve("../offline.js"),"utf8"),context);
  handlers.activate({waitUntil:promise=>waited=promise});
  await waited;
  assert.deepEqual(deleted,["philosophy-mastery-edition-5"]);
});

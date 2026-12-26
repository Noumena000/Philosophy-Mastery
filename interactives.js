// SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
// Reusable teaching components for the reader and for the static editions.
//
// Every component is local-only (no network, no AI service, no storage) and has two renderings of the same
// specification: a live one for the web reader and a plain-text equivalent (lists and tables) that is also
// shown in print, inside a "Text version" disclosure, and in every HTML, PDF and EPUB edition.
// Specifications live in interactives-data.js and are checked by validate() before they are rendered.
(() => {
  "use strict";

  const TYPES = ["layers", "argument", "matrix", "grid", "thought", "timeline", "levels", "dialectic", "truth"];
  const KINDS = { timeline: ["person", "text", "event"], dialectic: ["proposal", "objection", "revision", "concession", "question", "aporia"] };

  // ---------- Propositional logic (pure; used by the "truth" component and by tests) ----------
  function tokenize(source) {
    const tokens = [];
    for (let i = 0; i < source.length;) {
      const c = source[i];
      if (/\s/.test(c)) { i++; continue; }
      if (source.startsWith("<->", i)) { tokens.push({ t: "iff" }); i += 3; continue; }
      if (source.startsWith("->", i)) { tokens.push({ t: "imp" }); i += 2; continue; }
      if ("¬~!".includes(c)) tokens.push({ t: "not" });
      else if ("∧&".includes(c)) tokens.push({ t: "and" });
      else if ("∨|".includes(c)) tokens.push({ t: "or" });
      else if (c === "→") tokens.push({ t: "imp" });
      else if (c === "↔") tokens.push({ t: "iff" });
      else if (c === "(" || c === ")") tokens.push({ t: c });
      else if (/[A-Z]/.test(c)) tokens.push({ t: "var", name: c });
      else throw new Error("Unexpected character “" + c + "” in " + source);
      i++;
    }
    return tokens;
  }

  // Precedence, loosest to tightest: ↔, →, ∨, ∧, ¬. The conditional groups to the right.
  function parse(source) {
    const tokens = tokenize(source);
    let at = 0;
    const peek = () => tokens[at] && tokens[at].t;
    const take = type => {
      if (peek() !== type) throw new Error("Expected " + type + " in " + source);
      return tokens[at++];
    };
    function iff() {
      let left = imp();
      while (peek() === "iff") { at++; left = { k: "iff", l: left, r: imp() }; }
      return left;
    }
    function imp() {
      const left = or();
      if (peek() === "imp") { at++; return { k: "imp", l: left, r: imp() }; }
      return left;
    }
    function or() {
      let left = and();
      while (peek() === "or") { at++; left = { k: "or", l: left, r: and() }; }
      return left;
    }
    function and() {
      let left = not();
      while (peek() === "and") { at++; left = { k: "and", l: left, r: not() }; }
      return left;
    }
    function not() {
      if (peek() === "not") { at++; return { k: "not", a: not() }; }
      if (peek() === "(") { at++; const inner = iff(); take(")"); return inner; }
      return { k: "var", n: take("var").name };
    }
    const tree = iff();
    if (at !== tokens.length) throw new Error("Unexpected input in " + source);
    return tree;
  }

  function evaluate(node, valuation) {
    switch (node.k) {
      case "var": return valuation[node.n];
      case "not": return !evaluate(node.a, valuation);
      case "and": return evaluate(node.l, valuation) && evaluate(node.r, valuation);
      case "or": return evaluate(node.l, valuation) || evaluate(node.r, valuation);
      case "imp": return !evaluate(node.l, valuation) || evaluate(node.r, valuation);
      case "iff": return evaluate(node.l, valuation) === evaluate(node.r, valuation);
      default: throw new Error("Unknown node");
    }
  }

  const SYMBOL = { and: "∧", or: "∨", imp: "→", iff: "↔" };
  function format(node, top = true) {
    if (node.k === "var") return node.n;
    if (node.k === "not") return "¬" + format(node.a, false);
    const text = format(node.l, false) + " " + SYMBOL[node.k] + " " + format(node.r, false);
    return top ? text : "(" + text + ")";
  }

  function variables(node, found = new Set()) {
    if (node.k === "var") found.add(node.n);
    else for (const child of [node.a, node.l, node.r]) if (child) variables(child, found);
    return found;
  }

  // The complete truth table, all-true row first. Mode "argument": premises and conclusion.
  // Mode "formulas": a list of formulas, classified and (for two formulas) compared.
  function analyse(spec) {
    const sources = spec.mode === "argument" ? [...spec.premises, spec.conclusion] : spec.formulas;
    const trees = sources.map(parse);
    const names = [...new Set(trees.flatMap(tree => [...variables(tree)]))].sort();
    const rows = [];
    for (let k = 0; k < 2 ** names.length; k++) {
      const valuation = {};
      names.forEach((name, i) => { valuation[name] = !((k >> (names.length - 1 - i)) & 1); });
      rows.push({ valuation, values: trees.map(tree => evaluate(tree, valuation)) });
    }
    const result = { names, trees, texts: trees.map(tree => format(tree)), rows };
    if (spec.mode === "argument") {
      const last = trees.length - 1;
      for (const row of rows) {
        row.premisesTrue = row.values.slice(0, last).every(Boolean);
        row.counter = row.premisesTrue && !row.values[last];
      }
      result.counterRows = rows.filter(row => row.counter);
      result.valid = result.counterRows.length === 0;
      result.vacuous = result.valid && !rows.some(row => row.premisesTrue);
    } else {
      result.classes = trees.map((_, i) => {
        const column = rows.map(row => row.values[i]);
        return column.every(Boolean) ? "tautology" : column.some(Boolean) ? "contingent" : "contradiction";
      });
      if (trees.length === 2) result.equivalent = rows.every(row => row.values[0] === row.values[1]);
    }
    return result;
  }

  // ---------- Validation ----------
  const filled = value => typeof value === "string" && value.trim().length > 0;
  const prose = value => Array.isArray(value) && value.length > 0 && value.every(filled);

  function validate(spec, sectionCount) {
    const errors = [];
    const bad = message => errors.push((spec && spec.id || "?") + ": " + message);
    if (!spec || typeof spec !== "object") return ["interactive is not an object"];
    if (!filled(spec.id)) bad("missing id");
    if (!TYPES.includes(spec.type)) { bad("unknown type " + spec.type); return errors; }
    if (!Number.isInteger(spec.section) || spec.section < 0 || (sectionCount !== undefined && spec.section >= sectionCount)) bad("section out of range");
    if (!filled(spec.title)) bad("missing title");
    if (!filled(spec.lead)) bad("missing lead");
    const each = (list, min, check, what) => {
      if (!Array.isArray(list) || list.length < min) return bad(what + " needs at least " + min);
      list.forEach((item, i) => check(item, i));
    };
    switch (spec.type) {
      case "layers":
        each(spec.levels, 2, (l, i) => { if (!filled(l.label) || !prose(l.prose)) bad("level " + i + " incomplete"); }, "levels");
        break;
      case "argument": {
        const ids = new Set();
        each(spec.premises, 2, (p, i) => {
          if (!filled(p.id) || !filled(p.text)) bad("premise " + i + " incomplete");
          if (ids.has(p.id)) bad("duplicate premise id " + p.id);
          ids.add(p.id);
        }, "premises");
        if (!spec.conclusion || !filled(spec.conclusion.text)) bad("missing conclusion");
        for (const r of spec.replies || []) {
          if (!filled(r.name) || !filled(r.text) || !ids.has(r.target)) bad("reply " + r.name + " is incomplete or targets no premise");
        }
        break;
      }
      case "matrix":
        each(spec.cols, 2, c => { if (!filled(c.id) || !filled(c.label)) bad("column incomplete"); }, "cols");
        each(spec.rows, 2, r => {
          if (!filled(r.label) || !filled(r.scenario)) bad("row incomplete");
          for (const c of spec.cols || []) {
            const cell = r.cells && r.cells[c.id];
            if (!cell || !filled(cell.verdict) || !filled(cell.why)) bad("cell " + r.label + "/" + c.id + " incomplete");
          }
        }, "rows");
        break;
      case "grid":
        each(spec.cols, 2, c => { if (!filled(c)) bad("column label missing"); }, "cols");
        each(spec.rows, 1, r => { if (!filled(r) && (spec.rows || []).length > 1) bad("row label missing"); }, "rows");
        each(spec.items, 3, it => {
          if (!filled(it.text) || !filled(it.why) || !filled(it.hint)) bad("item incomplete: " + it.text);
          if (!Array.isArray(it.where) || !it.where.length || !it.where.every(([r, c]) =>
            Number.isInteger(r) && Number.isInteger(c) && r >= 0 && r < spec.rows.length && c >= 0 && c < spec.cols.length)) bad("item placement invalid: " + it.text);
        }, "items");
        break;
      case "thought":
        each(spec.stages, 2, s => {
          if (!filled(s.text) || !filled(s.question)) bad("stage incomplete");
          each(s.choices, 2, c => { if (!filled(c.label) || !filled(c.reply)) bad("choice incomplete"); }, "choices");
        }, "stages");
        if (!prose(spec.debrief)) bad("missing debrief");
        break;
      case "timeline":
        each(spec.items, 3, it => {
          if (!Number.isFinite(it.sort) || !filled(it.when) || !filled(it.label) || !filled(it.text)) bad("timeline item incomplete");
          if (!KINDS.timeline.includes(it.kind)) bad("timeline kind " + it.kind);
          if (it.kind === "person" && (!it.profile || !filled(it.profile.tradition) || !prose(it.profile.ideas))) bad("person without profile: " + it.label);
        }, "items");
        break;
      case "levels":
        each(spec.items, 2, it => { if (!filled(it.label) || !filled(it.text)) bad("level incomplete"); }, "items");
        break;
      case "dialectic":
        each(spec.steps, 3, s => {
          if (!filled(s.speaker) || !filled(s.text) || !filled(s.note)) bad("step incomplete");
          if (!KINDS.dialectic.includes(s.kind)) bad("step kind " + s.kind);
        }, "steps");
        break;
      case "truth":
        try {
          if (!["argument", "formulas"].includes(spec.mode)) bad("mode");
          else {
            const a = analyse(spec);
            if (a.names.length > 4) bad("more than four variables");
            if (spec.mode === "argument") {
              if (!spec.expect || spec.expect.valid !== a.valid) bad("expected validity does not match the truth table (computed " + a.valid + ")");
              if (!prose(spec.afterword)) bad("missing afterword");
            } else if (!spec.expect || JSON.stringify(spec.expect.classes) !== JSON.stringify(a.classes) ||
              (a.equivalent !== undefined && spec.expect.equivalent !== a.equivalent)) bad("expected classification does not match the truth table (computed " + a.classes + ")");
          }
        } catch (error) { bad(error.message); }
        break;
      default:
    }
    return errors;
  }

  // Every learner-visible string of a specification, for search.
  function searchText(spec) {
    const out = [];
    (function walk(value, key) {
      if (typeof value === "string") { if (!["id", "type", "kind", "tone", "target", "mode"].includes(key)) out.push(value); }
      else if (Array.isArray(value)) value.forEach(v => walk(v, key));
      else if (value && typeof value === "object") for (const k of Object.keys(value)) walk(value[k], k);
    })(spec);
    return out.join(" ");
  }

  // ---------- DOM helpers ----------
  function make(tag, text, parent, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    if (parent) parent.append(node);
    return node;
  }
  function control(label, parent, handler, cls) {
    const b = make("button", label, parent, cls);
    b.type = "button";
    b.addEventListener("click", handler);
    return b;
  }
  function list(items, parent, cls) {
    const ul = make("ul", "", parent, cls);
    for (const item of items) make("li", item, ul);
    return ul;
  }
  const label = (text, parent) => make("p", text, parent, "ix-label");
  const truthWord = value => value ? "T" : "F";

  function truthTable(a, spec, parent) {
    const table = make("table", "", parent, "ix-table");
    make("caption", spec.mode === "argument" ? "Complete truth table. The last column says what happens in each row." : "Complete truth table", table);
    const head = make("tr", "", make("thead", "", table));
    for (const name of a.names) make("th", name, head).scope = "col";
    a.texts.forEach((text, i) => {
      const th = make("th", text, head);
      th.scope = "col";
      if (spec.mode === "argument") th.setAttribute("title", i === a.texts.length - 1 ? "Conclusion" : "Premise " + (i + 1));
    });
    if (spec.mode === "argument") make("th", "Status", head).scope = "col";
    const body = make("tbody", "", table);
    for (const row of a.rows) {
      const tr = make("tr", "", body, row.counter ? "is-counter" : row.premisesTrue ? "is-premises" : "");
      for (const name of a.names) make("td", truthWord(row.valuation[name]), tr);
      for (const value of row.values) make("td", truthWord(value), tr);
      if (spec.mode === "argument") make("td", row.counter ? "premises true, conclusion false: countermodel" : row.premisesTrue ? "premises and conclusion true" : "a premise is false", tr);
    }
    return table;
  }

  function verdict(a, spec) {
    if (spec.mode === "argument") {
      if (!a.valid) return "Invalid: " + a.counterRows.length + " row" + (a.counterRows.length > 1 ? "s make" : " makes") + " every premise true and the conclusion false. Each such row is a countermodel.";
      return a.vacuous ? "Valid, but only vacuously: no row makes every premise true." : "Valid: no row makes every premise true and the conclusion false.";
    }
    const parts = a.texts.map((text, i) => text + " is " + a.classes[i] + ".");
    if (a.equivalent !== undefined) parts.push(a.equivalent ? "The two formulas have the same value in every row, so they are equivalent." : "The two formulas differ in at least one row, so they are not equivalent.");
    return parts.join(" ");
  }

  // ---------- Static (text) equivalents ----------
  const STATIC = {
    layers(spec, box) {
      for (const level of spec.levels) {
        label(level.label + (level.hint ? " (" + level.hint + ")" : ""), box);
        for (const p of level.prose) make("p", p, box);
      }
    },
    argument(spec, box) {
      label("The argument in standard form", box);
      const ul = make("ul", "", box, "ix-plain");
      for (const p of spec.premises) make("li", p.id + ". " + p.text + (p.implicit ? " [unstated in the text; supplied by the reconstruction]" : ""), ul);
      make("li", "Therefore: " + spec.conclusion.text, ul);
      const targeted = spec.premises.filter(p => p.challenge || (spec.replies || []).some(r => r.target === p.id));
      if (targeted.length) {
        label("Where the argument can be resisted", box);
        const resist = make("ul", "", box);
        for (const p of targeted) {
          const li = make("li", p.challenge ? p.id + ": " + p.challenge : p.id + ":", resist);
          const replies = (spec.replies || []).filter(r => r.target === p.id);
          if (replies.length) list(replies.map(r => r.name + ". " + r.text), li);
        }
      }
    },
    matrix(spec, box) {
      const table = make("table", "", box, "ix-table");
      make("caption", spec.caption || "Verdicts of each view in each case", table);
      const head = make("tr", "", make("thead", "", table));
      make("th", spec.rowHeading || "Case", head).scope = "col";
      for (const c of spec.cols) make("th", c.label, head).scope = "col";
      const body = make("tbody", "", table);
      for (const r of spec.rows) {
        const tr = make("tr", "", body);
        make("th", r.label, tr).scope = "row";
        for (const c of spec.cols) make("td", r.cells[c.id].verdict, tr);
      }
      for (const r of spec.rows) {
        label(r.label, box);
        make("p", r.scenario, box);
        list(spec.cols.map(c => c.label + " (" + r.cells[c.id].verdict + "): " + r.cells[c.id].why), box);
      }
    },
    grid(spec, box) {
      // A printed grid with sentences in its cells wraps one word per line, so each cell becomes a labelled list.
      make("p", spec.caption || "Where each example belongs, and why", box, "ix-caption");
      spec.rows.forEach((rowLabel, r) => {
        spec.cols.forEach((colLabel, c) => {
          const here = spec.items.filter(it => it.where.some(([ri, ci]) => ri === r && ci === c));
          if (!here.length) return;
          label((spec.rows.length > 1 ? rowLabel + " · " : "") + colLabel, box);
          list(here.map(it => it.text + " — " + it.why), box);
        });
      });
    },
    thought(spec, box) {
      spec.stages.forEach((stage, i) => {
        label("Case " + (i + 1), box);
        make("p", stage.text, box);
        make("p", stage.question, box);
        list(stage.choices.map(c => "If you answer “" + c.label + "”: " + c.reply), box);
      });
      label("Debrief", box);
      for (const p of spec.debrief) make("p", p, box);
    },
    timeline(spec, box) {
      const ol = make("ol", "", box, "ix-plain");
      for (const it of [...spec.items].sort((a, b) => a.sort - b.sort)) {
        const li = make("li", it.when + " — " + it.label + " (" + it.kind + "). " + it.text, ol);
        if (it.profile) {
          const p = it.profile;
          list([
            "Tradition: " + p.tradition,
            ...(p.works && p.works.length ? ["Works: " + p.works.join("; ")] : []),
            "Ideas: " + p.ideas.join(" ")
          ], li);
        }
      }
    },
    levels(spec, box) {
      const ol = make("ol", "", box);
      for (const it of spec.items) make("li", it.label + (it.subtitle ? " (" + it.subtitle + ")" : "") + ". " + it.text, ol);
      if (spec.note) make("p", spec.note, box);
    },
    dialectic(spec, box) {
      const ol = make("ol", "", box);
      for (const s of spec.steps) make("li", s.speaker + " (" + s.kind + "): " + s.text + " What this move does: " + s.note, ol);
      if (spec.outcome) make("p", spec.outcome, box);
    },
    truth(spec, box) {
      const a = analyse(spec);
      if (spec.mode === "argument") {
        label("The argument", box);
        list([...spec.premises.map((p, i) => "Premise " + (i + 1) + ": " + a.texts[i]), "Conclusion: " + a.texts[a.texts.length - 1]], box);
      }
      truthTable(a, spec, box);
      make("p", verdict(a, spec), box);
      if (spec.afterword) for (const p of spec.afterword) make("p", p, box);
    }
  };

  // ---------- Live renderers ----------
  const LIVE = {
    layers(spec, box) {
      const group = make("fieldset", "", box, "ix-choice");
      make("legend", "Explanation depth", group);
      const panel = make("div", "", box, "ix-panel");
      panel.setAttribute("aria-live", "polite");
      const show = i => {
        panel.replaceChildren();
        for (const p of spec.levels[i].prose) make("p", p, panel);
      };
      const start = spec.start !== undefined ? spec.start : (spec.levels.length === 3 ? 1 : 0);
      spec.levels.forEach((level, i) => {
        const row = make("label", "", group);
        const radio = make("input", "", row);
        radio.type = "radio";
        radio.name = spec.id + "-depth";
        radio.checked = i === start;
        radio.addEventListener("change", () => show(i));
        row.append(" " + level.label + (level.hint ? " — " + level.hint : ""));
      });
      show(start);
    },

    argument(spec, box) {
      const hasImplicit = spec.premises.some(p => p.implicit);
      const items = [];
      let open = null;
      if (hasImplicit) {
        const row = make("label", "", box);
        const check = make("input", "", row);
        check.type = "checkbox";
        check.addEventListener("change", () => { for (const item of items) if (item.p.implicit) item.li.hidden = !check.checked; });
        row.append(" Show the unstated premise" + (spec.premises.filter(p => p.implicit).length > 1 ? "s" : ""));
      }
      make("p", "Select a premise to see how it can be resisted.", box, "ix-hint");
      const premises = make("ul", "", box, "ix-premises");
      spec.premises.forEach(p => {
        const li = make("li", "", premises, p.implicit ? "is-implicit" : "");
        li.hidden = Boolean(p.implicit);
        const b = control("", li, () => choose(p, b), "ix-premise");
        b.setAttribute("aria-pressed", "false");
        make("span", p.id, b, "ix-tag");
        b.append(" " + p.text);
        if (p.implicit) make("span", " (unstated)", b, "ix-kind");
        items.push({ li, b, p });
      });
      make("p", "∴ " + spec.conclusion.text, box, "ix-conclusion");
      const detail = make("div", "", box, "ix-detail");
      detail.setAttribute("role", "status");
      function choose(p, b) {
        const closing = open === p;
        for (const item of items) item.b.setAttribute("aria-pressed", String(item.b === b && !closing));
        detail.replaceChildren();
        open = closing ? null : p;
        if (closing) return;
        label("Resisting " + p.id, detail);
        make("p", p.challenge || "No standard challenge to this premise is recorded here.", detail);
        const replies = (spec.replies || []).filter(r => r.target === p.id);
        if (replies.length) {
          label("Positions that reject or weaken " + p.id, detail);
          list(replies.map(r => r.name + ". " + r.text), detail);
        }
      }
    },

    matrix(spec, box) {
      const bar = make("div", "", box, "ix-choices");
      bar.setAttribute("role", "group");
      bar.setAttribute("aria-label", spec.rowHeading || "Choose a case");
      const panel = make("div", "", box, "ix-panel");
      panel.setAttribute("aria-live", "polite");
      const buttons = spec.rows.map((r, i) => {
        const b = control(r.label, bar, () => show(i));
        b.setAttribute("aria-pressed", "false");
        return b;
      });
      function show(i) {
        buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
        panel.replaceChildren();
        make("p", spec.rows[i].scenario, panel);
        const cards = make("div", "", panel, "ix-cards");
        for (const c of spec.cols) {
          const cell = spec.rows[i].cells[c.id];
          const card = make("div", "", cards, "ix-card tone-" + (cell.tone || "mixed"));
          make("span", c.label, card, "ix-theory");
          make("span", cell.verdict, card, "ix-verdict");
          make("p", cell.why, card);
        }
      }
      show(0);
    },

    grid(spec, box) {
      const placed = new Set();
      let current = null;
      const pool = make("div", "", box, "ix-choices");
      pool.setAttribute("role", "group");
      pool.setAttribute("aria-label", "Examples to place");
      const status = make("p", "Select an example, then choose where it belongs. Nothing here is scored or saved.", box, "ix-status");
      status.setAttribute("role", "status");
      const board = make("div", "", box, "ix-board");
      board.style.setProperty("--cols", String(spec.cols.length));
      const cells = new Map();
      spec.rows.forEach((rowLabel, r) => {
        spec.cols.forEach((colLabel, c) => {
          const name = (spec.rows.length > 1 ? rowLabel + " · " : "") + colLabel;
          const cell = make("div", "", board, "ix-cell");
          cell.setAttribute("role", "group");
          cell.setAttribute("aria-label", name);
          label(name, cell);
          cells.set(r + "," + c, make("ul", "", cell, "ix-plain"));
          const place = control("Place the selected example here", cell, () => attempt(r, c));
          place.setAttribute("aria-label", "Place the selected example in " + name);
        });
      });
      const buttons = spec.items.map((it, i) => {
        const b = control(it.text, pool, () => {
          current = i;
          buttons.forEach((other, j) => other.setAttribute("aria-pressed", String(i === j)));
          status.textContent = "Selected: “" + it.text + "”. Choose the column where it belongs.";
        });
        b.setAttribute("aria-pressed", "false");
        return b;
      });
      function put(i, r, c) {
        placed.add(i);
        buttons[i].hidden = true;
        make("li", spec.items[i].text, cells.get(r + "," + c));
      }
      function attempt(r, c) {
        if (current === null) { status.textContent = "Select an example first."; return; }
        const it = spec.items[current];
        if (it.where.some(([ri, ci]) => ri === r && ci === c)) {
          put(current, r, c);
          status.textContent = "Yes. " + it.why;
          current = null;
        } else {
          status.textContent = "Not quite. " + ((it.notes && it.notes[r + "," + c]) || it.hint);
        }
      }
      const tools = make("div", "", box);
      control("Show all placements", tools, () => {
        spec.items.forEach((it, i) => { if (!placed.has(i)) put(i, it.where[0][0], it.where[0][1]); });
        status.textContent = "All examples placed. Read the text version below for the reason behind each.";
      });
      control("Start again", tools, () => {
        placed.clear();
        current = null;
        for (const found of cells.values()) found.replaceChildren();
        buttons.forEach(b => { b.hidden = false; b.setAttribute("aria-pressed", "false"); });
        status.textContent = "Select an example, then choose where it belongs. Nothing here is scored or saved.";
      });
    },

    thought(spec, box) {
      const stage = make("div", "", box, "ix-panel");
      stage.setAttribute("aria-live", "polite");
      function show(i) {
        stage.replaceChildren();
        const s = spec.stages[i];
        label("Case " + (i + 1) + " of " + spec.stages.length, stage);
        make("p", s.text, stage);
        make("p", s.question, stage, "ix-question");
        const choices = make("div", "", stage, "ix-choices");
        choices.setAttribute("role", "group");
        choices.setAttribute("aria-label", "Possible answers");
        const reply = make("div", "", stage, "ix-detail");
        reply.setAttribute("role", "status");
        const buttons = s.choices.map(c => {
          const b = control(c.label, choices, () => {
            buttons.forEach(o => o.setAttribute("aria-pressed", String(o === b)));
            reply.replaceChildren();
            label("If you answer “" + c.label + "”", reply);
            make("p", c.reply, reply);
            if (!reply.querySelector("button")) {
              control(i + 1 < spec.stages.length ? "Vary the case →" : "Debrief →", reply, () => next(i));
            }
          });
          b.setAttribute("aria-pressed", "false");
          return b;
        });
      }
      function next(i) {
        if (i + 1 < spec.stages.length) { show(i + 1); stage.querySelector("button").focus(); return; }
        stage.replaceChildren();
        label("Debrief", stage);
        for (const p of spec.debrief) make("p", p, stage);
        control("Start again", stage, () => show(0));
      }
      show(0);
    },

    timeline(spec, box) {
      const kinds = [...new Set(spec.items.map(i => i.kind))];
      const filter = make("select", "", make("label", "Show ", box));
      for (const [value, text] of [["all", "everything"], ...kinds.map(k => [k, { person: "people", text: "texts", event: "events" }[k]])]) make("option", text, filter).value = value;
      const ol = make("ol", "", box, "ix-track");
      const detail = make("div", "", box, "ix-detail");
      detail.setAttribute("role", "status");
      const items = [...spec.items].sort((a, b) => a.sort - b.sort).map(it => {
        const li = make("li", "", ol);
        const b = control("", li, () => select(it, b));
        b.setAttribute("aria-pressed", "false");
        make("span", it.when, b, "ix-when");
        b.append(" " + it.label);
        make("span", " · " + it.kind, b, "ix-kind");
        return { it, li, b };
      });
      function select(it, b) {
        for (const item of items) item.b.setAttribute("aria-pressed", String(item.b === b));
        detail.replaceChildren();
        label(it.label + " · " + it.when, detail);
        make("p", it.text, detail);
        if (it.profile) {
          list([
            "Tradition: " + it.profile.tradition,
            ...(it.profile.works && it.profile.works.length ? ["Works: " + it.profile.works.join("; ")] : []),
            ...it.profile.ideas
          ], detail);
        }
      }
      filter.addEventListener("change", () => { for (const item of items) item.li.hidden = filter.value !== "all" && item.it.kind !== filter.value; });
      make("p", "Select an entry to read about it.", box, "ix-hint");
    },

    levels(spec, box) {
      const stack = make("div", "", box, "ix-stack");
      stack.setAttribute("role", "group");
      stack.setAttribute("aria-label", spec.stackLabel || "Levels");
      const detail = make("div", "", box, "ix-detail");
      detail.setAttribute("role", "status");
      const buttons = spec.items.map(it => {
        const b = control("", stack, () => {
          buttons.forEach(o => o.setAttribute("aria-pressed", String(o === b)));
          detail.replaceChildren();
          label(it.label + (it.subtitle ? " · " + it.subtitle : ""), detail);
          make("p", it.text, detail);
        }, "ix-level");
        b.style.flexGrow = String(it.size || 1);
        b.setAttribute("aria-pressed", "false");
        make("span", it.label, b, "ix-theory");
        if (it.subtitle) make("span", it.subtitle, b, "ix-kind");
        return b;
      });
      make("p", spec.hint || "Select a level to read about it.", box, "ix-hint");
    },

    dialectic(spec, box) {
      const ol = make("ol", "", box, "ix-steps");
      const tools = make("div", "", box);
      let shown = 0;
      const status = make("p", "", box, "ix-status");
      status.setAttribute("role", "status");
      const nextButton = control("", tools, () => reveal(shown + 1));
      control("Show every move", tools, () => reveal(spec.steps.length));
      function reveal(count) {
        while (shown < Math.min(count, spec.steps.length)) {
          const s = spec.steps[shown++];
          const li = make("li", "", ol, "kind-" + s.kind);
          make("span", s.speaker + " · " + s.kind, li, "ix-kind");
          make("p", s.text, li);
          make("p", s.note, li, "ix-note");
        }
        const done = shown >= spec.steps.length;
        nextButton.hidden = done;
        if (!done) nextButton.textContent = "Next move (" + (shown + 1) + " of " + spec.steps.length + ")";
        status.textContent = done && spec.outcome ? spec.outcome : "";
        if (!done) status.textContent = "Before you continue: what would you say next?";
      }
      reveal(1);
    },

    truth(spec, box) {
      const a = analyse(spec);
      const state = {};
      for (const name of a.names) state[name] = spec.start ? spec.start[name] !== false : true;
      const group = make("fieldset", "", box, "ix-choice");
      make("legend", "Try a valuation", group);
      const result = make("div", "", box, "ix-detail");
      result.setAttribute("role", "status");
      for (const name of a.names) {
        const row = make("label", "", group);
        const check = make("input", "", row);
        check.type = "checkbox";
        check.checked = state[name];
        check.addEventListener("change", () => { state[name] = check.checked; paint(); });
        row.append(" " + name + " is true");
      }
      function paint() {
        result.replaceChildren();
        const values = a.trees.map(tree => evaluate(tree, state));
        list(a.texts.map((text, i) => {
          const role = spec.mode === "argument" ? (i === a.texts.length - 1 ? "Conclusion " : "Premise " + (i + 1) + " ") : "";
          return role + (role ? ": " : "") + text + " is " + (values[i] ? "true" : "false");
        }), result);
        if (spec.mode === "argument") {
          const premises = values.slice(0, -1).every(Boolean);
          const conclusion = values[values.length - 1];
          make("p", premises && !conclusion
            ? "Every premise is true and the conclusion is false: this valuation is a countermodel, so the argument is invalid."
            : premises ? "Every premise and the conclusion are true here. One such valuation does not show validity; the argument must hold in every row."
              : "A premise is false here, so this valuation is silent about the argument.", result);
        } else if (a.trees.length === 2) {
          make("p", values[0] === values[1] ? "Same value under this valuation." : "Different values under this valuation, so the formulas are not equivalent.", result);
        }
      }
      paint();
      const toggle = control("Show the complete truth table", box, () => {
        full.hidden = !full.hidden;
        toggle.textContent = full.hidden ? "Show the complete truth table" : "Hide the complete truth table";
        toggle.setAttribute("aria-expanded", String(!full.hidden));
      });
      toggle.setAttribute("aria-expanded", "false");
      const full = make("div", "", box, "ix-panel");
      full.hidden = true;
      truthTable(a, spec, full);
      make("p", verdict(a, spec), full, "ix-verdict-line");
      for (const p of spec.afterword || []) make("p", p, full);
    }
  };

  function render(spec, parent, mode = "live", level = mode === "static" ? "h4" : "h3") {
    const figure = make("figure", "", parent, "ix ix-" + spec.type);
    figure.dataset.ixId = spec.id;
    figure.dataset.ixMode = mode;
    figure.setAttribute("role", "group");
    figure.setAttribute("aria-labelledby", spec.id + "-title");
    make(level, spec.title, figure, "ix-title").id = spec.id + "-title";
    make("p", spec.lead, figure, "ix-lead");
    if (mode === "static") { STATIC[spec.type](spec, figure); return figure; }
    LIVE[spec.type](spec, make("div", "", figure, "ix-live"));
    const text = make("details", "", figure, "ix-text");
    make("summary", "Text version of this exercise", text);
    STATIC[spec.type](spec, text);
    return figure;
  }

  window.PHILOSOPHY_IX = { TYPES, parse, evaluate, format, analyse, validate, searchText, render };
})();

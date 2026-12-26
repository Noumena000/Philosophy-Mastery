// SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
// Static teaching figures: a small drawing kit for diagrams described as data in figures-data.js.
//
// Every figure is SVG drawn here (no third-party artwork, no network, nothing saved). The same specification has
// two renderings: "live" uses the reader's theme colours, "static" uses fixed colours on a light ground so that
// HTML, PDF and EPUB editions look the same everywhere. describe() writes the text equivalent from the same data,
// so the words a screen reader hears cannot drift from the picture.
(() => {
  "use strict";

  const W = 400, PAD = 12;
  const STATIC = { ink: "#202a30", muted: "#4b6067", line: "#8fa5a4", accent: "#245d60", paper: "#ffffff",
    soft: "#dfecea", warm: "#f6e6cd", rust: "#8f4a1b" };
  const FONT = "Helvetica Neue, Helvetica, Arial, sans-serif";
  const TYPES = ["flow", "tree", "timeline", "scale", "quad", "nest", "venn", "lanes", "graph", "bars", "dots", "art"];
  // Box tones: a = main, b = contrast, n = neutral, k = solid, x = missing, unstated or rejected (dashed).
  const TONES = {
    a: { fill: "soft", stroke: "accent", text: "ink" }, b: { fill: "warm", stroke: "rust", text: "ink" },
    n: { fill: "paper", stroke: "line", text: "ink" }, k: { fill: "accent", stroke: "accent", text: "paper" },
    x: { fill: "paper", stroke: "rust", text: "ink", dash: "5 4" }
  };

  // ---------- Text ----------
  const escape = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Approximate Helvetica advance widths. Layout must not depend on a browser, because exports and tests use it too.
  function measure(text, size, bold) {
    let units = 0;
    for (const c of String(text).replace(/\u00ad/g, "")) {
      units += "iljI.,:;'’|!".includes(c) ? .27 : "frt()[]- ‘“”".includes(c) ? .35 : "mwMW→↔⊨⊢—".includes(c) ? .87 :
        /[A-Z□◇∀∃∧∨¬=+?&]/.test(c) ? .7 : .555;
    }
    return units * size * (bold ? 1.07 : 1);
  }
  // Breaks at spaces and explicit newlines. A soft hyphen marks where a long word may break if it does not fit.
  function wrap(text, width, size, bold) {
    const lines = [];
    for (const part of String(text).split("\n")) {
      let line = "";
      const words = part.split(" ").flatMap(word => measure(word, size, bold) <= width ? [word.replace(/\u00ad/g, "")] :
        word.split("\u00ad").map((piece, i, all) => i < all.length - 1 ? piece + "-" : piece));
      for (const word of words) {
        const next = line ? line + " " + word : word;
        if (line && measure(next, size, bold) > width) { lines.push(line); line = word; } else line = next;
      }
      lines.push(line);
    }
    return lines;
  }
  function lines(rows, x, y, o = {}) {
    const size = o.size || 15, lead = size * 1.25;
    return rows.map((row, i) => `<text x="${r1(x)}" y="${r1(y + i * lead)}" font-size="${size}"` +
      `${o.bold ? ' font-weight="700"' : ""} text-anchor="${o.anchor || "middle"}" fill="@${o.fill || "ink"}">${escape(row)}</text>`).join("");
  }
  const r1 = n => Math.round(n * 10) / 10;

  // ---------- Shapes ----------
  const rect = (x, y, w, h, fill, stroke, o = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.r ?? 7}"` +
    ` fill="${fill === "none" ? "none" : "@" + fill}"${stroke ? ` stroke="@${stroke}" stroke-width="${o.sw || 1.4}"` : ""}${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
  const path = (d, stroke, o = {}) => `<path d="${d}" fill="${o.fill ? "@" + o.fill : "none"}"${stroke ? ` stroke="@${stroke}" stroke-width="${o.sw || 1.6}"` : ""}` +
    `${o.dash ? ` stroke-dasharray="${o.dash}"` : ""} stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill, stroke) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="@${fill}"${stroke ? ` stroke="@${stroke}" stroke-width="1.6"` : ""}/>`;
  function arrow(x, y, u, v, o = {}) {
    const a = Math.atan2(v - y, u - x), c = o.color || "muted";
    const tip = (px, py, t) => path(`M${r1(px)} ${r1(py)}L${r1(px - 9 * Math.cos(t - .42))} ${r1(py - 9 * Math.sin(t - .42))}` +
      `L${r1(px - 9 * Math.cos(t + .42))} ${r1(py - 9 * Math.sin(t + .42))}Z`, null, { fill: c });
    const e = o.plain ? 0 : 6, s = o.both ? 6 : 0;
    return path(`M${r1(x + s * Math.cos(a))} ${r1(y + s * Math.sin(a))}L${r1(u - e * Math.cos(a))} ${r1(v - e * Math.sin(a))}`, c, { dash: o.dash, sw: o.sw }) +
      (o.plain ? "" : tip(u, v, a)) + (o.both ? tip(x, y, a + Math.PI) : "");
  }
  // A box sized to its text: bold main line(s) and an optional smaller note.
  function boxSize(text, note, w, size = 15) {
    const main = text ? wrap(text, w - 16, size, true) : [], sub = note ? wrap(note, w - 16, 13) : [];
    return { main, sub, size, h: 16 + main.length * size * 1.25 + (sub.length ? sub.length * 16.25 + (main.length ? 3 : 0) : 0) };
  }
  function box(x, y, w, h, b, tone = "a", o = {}) {
    const t = TONES[tone], tall = b.main.length * b.size * 1.25 + (b.sub.length ? b.sub.length * 16.25 + (b.main.length ? 3 : 0) : 0);
    let top = y + (h - tall) / 2;
    let out = rect(x, y, w, h, t.fill, t.stroke, { dash: t.dash, r: o.r });
    out += lines(b.main, x + w / 2, top + b.size, { size: b.size, bold: true, fill: t.text });
    top += b.main.length * b.size * 1.25 + (b.main.length ? 3 : 0);
    return out + lines(b.sub, x + w / 2, top + 12.5, { size: 13, fill: t.text });
  }
  const item = v => Array.isArray(v) ? { text: v[0], note: v[1] || "", tone: v[2] || "a" } : { text: v, note: "", tone: "a" };
  function chip(text, x, y, o = {}) {
    const rows = wrap(text, o.w || 130, 13), w = Math.max(...rows.map(r => measure(r, 13))) + 8, h = rows.length * 16.25;
    return rect(x - w / 2, y - h / 2 - 1, w, h + 2, "paper", null, { r: 3 }) +
      lines(rows, x, y - h / 2 + 12, { size: 13, fill: o.fill || "muted" });
  }

  // ---------- Layouts. Each returns [height, markup]. ----------
  const draw = {
    // Steps down the page, with optional labels on the arrows and an optional return path.
    flow(f) {
      const right = f.loop ? 74 : 0, w = Math.min(330, W - 2 * PAD - right), x = right ? PAD : (W - w) / 2;
      let y = PAD, out = "";
      const mids = [];
      f.steps.map(item).forEach((s, i) => {
        if (i) {
          const label = f.links && f.links[i - 1], rows = label ? wrap(label, w - 40, 13) : [];
          const gap = Math.max(26, rows.length * 16.25 + 12);
          out += arrow(x + (label ? 22 : w / 2), y, x + (label ? 22 : w / 2), y + gap);
          out += lines(rows, x + 36, y + (gap - rows.length * 16.25) / 2 + 12, { size: 13, anchor: "start", fill: "muted" });
          y += gap;
        }
        const b = boxSize(s.text, s.note, w);
        out += box(x, y, w, b.h, b, s.tone);
        mids.push(y + b.h / 2);
        y += b.h;
      });
      if (f.loop) {
        const a = mids[0], z = mids[mids.length - 1], u = x + w;
        out += path(`M${u} ${r1(z)}H${u + 32}V${r1(a)}`, "rust") + arrow(u + 32, a, u, a, { color: "rust" }) +
          chip(f.loop, u + 40, (a + z) / 2, { w: 62, fill: "rust" });
      }
      return [y + PAD, out];
    },
    // One idea divided into kinds: up to three across, otherwise a list on a spine.
    tree(f) {
      const kids = f.kids.map(item), root = boxSize(f.root, f.note, 300);
      let out = box(50, PAD, 300, root.h, root, "k"), y = PAD + root.h;
      if (kids.length <= 3 && !f.list) {
        const gap = 10, w = (W - 2 * PAD - gap * (kids.length - 1)) / kids.length, bs = kids.map(k => boxSize(k.text, k.note, w, kids.length === 3 ? 14 : 15));
        const h = Math.max(...bs.map(b => b.h)), mid = y + 15;
        out += path(`M200 ${r1(y)}V${r1(mid)}M${r1(PAD + w / 2)} ${r1(mid)}H${r1(W - PAD - w / 2)}`, "muted");
        kids.forEach((k, i) => {
          const x = PAD + i * (w + gap);
          out += arrow(x + w / 2, mid, x + w / 2, y + 32) + box(x, y + 32, w, h, bs[i], k.tone);
        });
        return [y + 32 + h + PAD, out];
      }
      let last = y;
      for (const k of kids) {
        const b = boxSize(k.text, k.note, 312);
        y += 11;
        out += box(74, y, 312, b.h, b, k.tone);
        last = y + b.h / 2;
        out += arrow(56, last, 74, last);
        y += b.h;
      }
      return [y + PAD, path(`M56 ${r1(PAD + root.h)}V${r1(last)}`, "muted") + out];
    },
    timeline(f) {
      let y = PAD + 4, out = "", first = 0, last = 0;
      f.items.forEach(([when, label, note, tone], i) => {
        const main = wrap(label, 262, 15, true), sub = note ? wrap(note, 262, 13) : [], date = wrap(when, 84, 13, true);
        out += lines(date, 92, y + 14, { size: 13, bold: true, anchor: "end", fill: "accent" }) +
          lines(main, 124, y + 14, { size: 15, bold: true, anchor: "start" }) +
          lines(sub, 124, y + 14 + main.length * 18.75, { size: 13, anchor: "start", fill: "muted" });
        last = y + 9;
        if (!i) first = last;
        out += dot(108, last, 5.5, tone === "b" ? "warm" : "accent", tone === "b" ? "rust" : "accent");
        y += Math.max(date.length * 16.25, main.length * 18.75 + sub.length * 16.25) + 14;
      });
      return [y + 2, path(`M108 ${first}V${r1(last)}`, "line", { sw: 2 }) + out];
    },
    // Positions between two poles, one track per item so that labels never collide.
    scale(f) {
      const a = 22, z = W - 22;
      const L = wrap(f.ends[0], 165, 13, true), R = wrap(f.ends[1], 165, 13, true);
      let y = PAD + 13, out = lines(L, a - 8, y, { size: 13, bold: true, anchor: "start", fill: "accent" }) +
        lines(R, z + 8, y, { size: 13, bold: true, anchor: "end", fill: "rust" });
      y += Math.max(L.length, R.length) * 16.25 - 4;
      out += arrow(a - 8, y, z + 8, y, { both: true });
      y += 10;
      for (const [pos, label, note] of f.items) {
        const main = wrap(label, 350, 15, true), sub = note ? wrap(note, 350, 13) : [];
        y += 14;
        out += lines(main, a - 8, y + 4, { bold: true, anchor: "start" });
        y += main.length * 18.75;
        out += lines(sub, a - 8, y + 2, { size: 13, anchor: "start", fill: "muted" });
        y += sub.length * 16.25 + 2;
        out += path(`M${a - 8} ${r1(y)}H${z + 8}`, "line", { sw: 3 }) + dot(a + (z - a) * pos / 100, y, 7, "accent", "paper");
        y += 14;
      }
      return [y + 2, out];
    },
    quad(f) {
      const n = f.cols.length, longest = Math.max(...f.rows.flatMap(row => wrap(row, 1, 13, true)).map(word => measure(word, 13, true))),
        side = Math.max(86, Math.ceil(longest) + PAD + 8), w = (W - PAD - side - 6 - (n - 1) * 6) / n, x = i => side + 6 + i * (w + 6);
      const heads = f.cols.map(c => wrap(c, w - 4, 13, true)), hh = Math.max(...heads.map(h => h.length)) * 16.25;
      let y = PAD + hh + 4, out = heads.map((h, i) => lines(h, x(i) + w / 2, PAD + 13, { size: 13, bold: true, fill: "accent" })).join("");
      f.rows.forEach((row, r) => {
        const cells = f.cells[r].map(item), bs = cells.map(c => boxSize(c.text, c.note, w, 14)), head = wrap(row, side - PAD - 2, 13, true);
        const h = Math.max(...bs.map(b => b.h), head.length * 16.25 + 8, 44);
        out += lines(head, PAD, y + (h - head.length * 16.25) / 2 + 12.5, { size: 13, bold: true, anchor: "start", fill: "accent" });
        cells.forEach((c, i) => { out += box(x(i), y, w, h, bs[i], c.tone); });
        y += h + 6;
      });
      return [y + PAD - 6, out];
    },
    // Regions inside regions. A point sits in the ring it names, outside every smaller one.
    nest(f) {
      const n = f.rings.length, rings = f.rings.map(item);
      const head = rings.map(r => boxSize(r.text, r.note, W - 2 * PAD - 60)), tops = [], points = rings.map((_, i) => (f.points || []).filter(p => p[1] === i));
      let y = PAD;
      head.forEach((h, i) => { tops.push(y); y += h.h + 2; });
      const ends = [];
      for (let i = n - 1; i >= 0; i--) {
        if (points[i].length && i < n - 1) y += 8;
        for (const p of points[i]) { p.y = y; y += wrap(p[0], 270, 14).length * 17.5 + 8; }
        y += 8;
        ends[i] = y;
      }
      let out = "";
      rings.forEach((r, i) => {
        const x = PAD + i * 13, t = TONES[r.tone === "a" ? ["n", "a", "b", "n"][i % 4] : r.tone];
        out += rect(x, tops[i], W - 2 * x, ends[i] - tops[i], t.fill, t.stroke, { r: 18, dash: t.dash });
        out += lines(head[i].main, 200, tops[i] + 22, { bold: true, fill: t.text }) +
          lines(head[i].sub, 200, tops[i] + 22 + head[i].main.length * 18.75 - 2, { size: 13, fill: t.text });
      });
      points.flat().forEach(p => {
        const x = PAD + n * 13 + 12;
        out += dot(x, p.y + 7, 5, "rust") + lines(wrap(p[0], 270, 14), x + 13, p.y + 12, { size: 14, anchor: "start",
          fill: TONES[rings[p[1]].tone === "k" ? "k" : "a"].text });
      });
      return [y + PAD, out];
    },
    venn(f) {
      const cy = 118, r = 98, part = (t, x, w) => { const l = wrap(t, w, 13.5); return lines(l, x, cy + 16 - l.length * 8.4, { size: 13.5 }); };
      const a = wrap(f.a, 170, 15, true), b = wrap(f.b, 170, 15, true), up = Math.max(a.length, b.length) * 18.75;
      return [cy + r + PAD + up, `<g transform="translate(0 ${up})">` +
        `<circle cx="136" cy="${cy}" r="${r}" fill="@soft"/><circle cx="264" cy="${cy}" r="${r}" fill="@warm" fill-opacity=".75"/>` +
        `<circle cx="136" cy="${cy}" r="${r}" fill="none" stroke="@accent" stroke-width="1.6"/><circle cx="264" cy="${cy}" r="${r}" fill="none" stroke="@rust" stroke-width="1.6"/>` +
        part(f.onlyA, 98, 112) + part(f.onlyB, 302, 112) + part(f.both, 200, 62) + "</g>" +
        lines(a, 105, PAD + 10, { bold: true, fill: "accent" }) + lines(b, 295, PAD + 10, { bold: true, fill: "rust" })];
    },
    // Parallel columns: a heading and either a chain (arrows) or a plain list.
    lanes(f) {
      const n = f.cols.length, gap = 10, w = (W - 2 * PAD - gap * (n - 1)) / n, x = i => PAD + i * (w + gap), size = n > 2 ? 13 : 14;
      const heads = f.cols.map(c => boxSize(c[0], "", w, n > 2 ? 14 : 15)), hh = Math.max(...heads.map(h => h.h));
      let out = heads.map((h, i) => box(x(i), PAD, w, hh, h, "k")).join(""), y = PAD + hh;
      const rows = Math.max(...f.cols.map(c => c[1].length));
      for (let r = 0; r < rows; r++) {
        const g = f.list ? 7 : 22, bs = f.cols.map(c => c[1][r] === undefined ? null : item(c[1][r])), sized = bs.map(b => b && boxSize(b.note ? b.text : "", b.note || b.text, w, size));
        const h = Math.max(...sized.map(s => s ? s.h : 0));
        bs.forEach((b, i) => {
          if (!b) return;
          if (!f.list) out += arrow(x(i) + w / 2, y, x(i) + w / 2, y + g);
          out += box(x(i), y + g, w, h, sized[i], b.tone === "a" && i % 2 ? "b" : b.tone);
        });
        y += g + h;
      }
      return [y + PAD, out];
    },
    // Freely placed nodes. nodes: id: [x, y, text, tone, width, note]; edges: [from, to, label, "dash"|"both"|"plain"|"no"].
    graph(f) {
      const at = {}, order = Object.entries(f.nodes);
      let h = f.h || 0;
      for (const [id, [x, y, text, tone, w = 110, note]] of order) {
        const b = boxSize(text, note, w, 14);
        at[id] = { x, y, w, h: b.h, b, tone: tone || "a" };
        h = Math.max(h, y + b.h / 2 + PAD);
      }
      const top = Math.min(...Object.values(at).map(n => n.y - n.h / 2));
      if (top < PAD) { for (const n of Object.values(at)) n.y += PAD - top; h += PAD - top; }
      const edge = (p, q) => {
        const dx = q.x - p.x, dy = q.y - p.y, k = Math.min(dx ? (p.w / 2 + 3) / Math.abs(dx) : 9, dy ? (p.h / 2 + 3) / Math.abs(dy) : 9);
        return [p.x + dx * k, p.y + dy * k];
      };
      let out = "", labels = "";
      for (const [a, b, label, style = "", shift] of f.edges) {
        const [x, y] = edge(at[a], at[b]), [u, v] = edge(at[b], at[a]);
        const dash = /dash|no/.test(style) ? "5 4" : null, color = /no/.test(style) ? "rust" : "muted";
        out += arrow(x, y, u, v, { dash, color, both: /both/.test(style), plain: /plain/.test(style) });
        const mx = (x + u) / 2 + (shift ? shift[0] : 0), my = (y + v) / 2 + (shift ? shift[1] : 0);
        if (/no/.test(style)) labels += path(`M${r1((x + u) / 2 - 6)} ${r1((y + v) / 2 - 6)}l12 12m0 -12l-12 12`, "rust", { sw: 2.6 });
        if (label) labels += chip(label, mx, my, { w: 110 });
      }
      for (const [, n] of Object.entries(at)) out += box(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, n.b, n.tone);
      return [h, out + labels];
    },
    // Labelled bars from zero on one shared scale.
    bars(f) {
      let y = PAD, out = "";
      const max = f.max || Math.max(...f.rows.map(r => r[1]));
      for (const [label, value, shown, tone] of f.rows) {
        const l = wrap(label, 370, 14, true), t = TONES[tone || "a"];
        out += lines(l, PAD, y + 13, { size: 14, bold: true, anchor: "start" });
        y += l.length * 17.5 + 3;
        const w = Math.max(2, value / max * 290);
        out += rect(PAD, y, w, 20, t.fill, t.stroke, { r: 3 }) + lines([shown ?? String(value)], PAD + w + 8, y + 15, { size: 14, anchor: "start" });
        y += 32;
      }
      return [y, out];
    },
    // One mark per case, so that a base rate can be counted. groups: [count, label, tone].
    dots(f) {
      const per = f.per || 27, step = (W - 2 * PAD) / per;
      let y = PAD, out = "";
      for (const [count, label, tone] of f.groups) {
        const l = wrap(label, 370, 14, true), t = TONES[tone];
        out += lines(l, PAD, y + 13, { size: 14, bold: true, anchor: "start" });
        y += l.length * 17.5 + 6 + step / 2;
        for (let i = 0; i < count; i++) out += dot(PAD + step * (i % per + .5), y + step * Math.floor(i / per), r1(step * .36), t.fill, t.stroke);
        y += step * Math.ceil(count / per) + 4;
      }
      return [y + 4, out];
    },
    art(f) { return ART[f.art](f); }
  };

  // ---------- Drawn scenes ----------
  const person = (x, y, s = 1, c = "ink") => `<g transform="translate(${x} ${y}) scale(${s})">` + dot(0, -25, 5.5, c) +
    path("M0 -19V-6M-8 -13H8M0 -6L-6 6M0 -6L6 6", c, { sw: 2.6 }) + "</g>";
  const say = (t, x, y, o = {}) => lines(wrap(t, o.w || 150, o.size || 13.5, o.bold), x, y, { size: 13.5, ...o });
  const ART = {
    trolley() {
      const cart = (x, y) => rect(x, y - 20, 40, 17, "accent", null, { r: 4 }) + rect(x + 6, y - 16, 9, 6, "paper", null, { r: 1 }) +
        rect(x + 20, y - 16, 9, 6, "paper", null, { r: 1 }) + dot(x + 10, y - 2, 4, "ink") + dot(x + 30, y - 2, 4, "ink");
      const five = (x, y) => [0, 1, 2, 3, 4].map(i => person(x + i * 14, y, .8)).join("");
      const row = (y, title, art, note) => say(title, PAD, y + 14, { bold: true, anchor: "start", size: 15, w: 370 }) + art + say(note, PAD, y + 134, { anchor: "start", w: 376, fill: "muted" });
      const main = y => path(`M${PAD} ${y}H388`, "ink", { sw: 3 });
      const out = row(4, "Switch", main(66) + path("M120 66C160 66 160 108 200 108H388", "accent", { sw: 3 }) + cart(20, 66) + five(316, 60) + person(340, 102, .8, "rust") +
          say("side track", 236, 100, { fill: "accent" }), "The one is on the side track. The death is foreseen, but it is not what saves the five.") +
        row(172, "Loop", main(234) + path("M120 234C160 234 160 280 205 280H300C350 280 352 262 352 238", "accent", { sw: 3 }) + arrow(352, 262, 352, 238, { color: "accent" }) +
          cart(20, 234) + five(264, 228) + person(250, 274, .8, "rust") + say("rejoins the main line", 200, 298, { fill: "accent" }), "") +
        say("Without the one, the trolley would come back round to the five.", PAD, 318, { anchor: "start", w: 376, fill: "muted" }) +
        row(346, "Footbridge", main(462) + cart(20, 462) + five(316, 456) + path("M150 462V404H250V462M150 404H250", "muted", { sw: 4 }) +
          person(180, 397, .8) + person(208, 397, 1, "rust") + arrow(222, 392, 250, 440, { color: "rust", dash: "4 4" }), "") +
        say("The man’s body is what stops the trolley.", PAD, 486, { anchor: "start", w: 376, fill: "muted" });
      return [500, out];
    },
    caveJourney() {
      const ground = "M0 330V96C40 70 96 78 132 108C160 132 190 146 230 146L254 176L278 146C304 124 350 110 400 110V330Z";
      const wall = "M14 316V136C40 112 92 112 120 140L124 190H176L230 146", low = "M278 146L206 254H132V316H14";
      const mark = (n, x, y, c) => dot(x, y, 10, c || "accent") + lines([n], x, y + 5, { size: 13, bold: true, fill: "paper" });
      const out = path(ground, null, { fill: "soft" }) + path(wall + "H278L206 254H132V316Z", null, { fill: "paper" }) + path(wall + low, "muted") +
        dot(352, 38, 18, "warm", "rust") + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180;
          return path(`M${r1(352 + 23 * Math.cos(t))} ${r1(38 + 23 * Math.sin(t))}L${r1(352 + 30 * Math.cos(t))} ${r1(38 + 30 * Math.sin(t))}`, "rust", { sw: 2 }); }).join("") +
        path("M378 111V92M378 94C360 96 360 72 378 70C396 72 396 96 378 94Z", "accent", { fill: "soft" }) + person(318, 120, .8) +
        path("M92 300q-9 -12 0 -26q3 8 7 6q8 12 -1 20Z", "rust", { fill: "warm" }) + person(48, 306, .85) + person(150, 249, .8) + person(216, 233, .8) +
        rect(20, 172, 5, 46, "ink", null, { r: 1 }) + path("M296 128C268 132 252 150 238 168C214 198 186 208 150 206", "rust", { dash: "5 4" }) + arrow(150, 206, 98, 236, { color: "rust", dash: "5 4" }) +
        mark("1", 34, 268) + mark("2", 112, 268) + mark("3", 183, 238) + mark("4", 296, 104) + mark("5", 308, 40) + mark("6", 206, 196, "rust");
      const key = ["1  Shadows on the wall are all the prisoner knows", "2  Turned toward the fire: the light hurts", "3  A slow, rough climb", "4  Outside: reflections, then things themselves",
        "5  Last of all the sun, and how it explains the rest", "6  Back down, clumsy in the dark"];
      return [454, out + key.map((k, i) => lines([k], 14, 350 + i * 18, { size: 13.5, anchor: "start" })).join("")];
    },
    sunAnalogy() {
      const side = (x, head, top, mid, low, c, bg) => rect(x, 12, 184, 252, bg, c) + say(head, x + 92, 34, { bold: true, size: 15, fill: c }) +
        dot(x + 92, 72, 20, "paper", c) + arrow(x + 80, 92, x + 46, 164, { color: c }) + arrow(x + 104, 92, x + 138, 164, { color: c }) + say(top, x + 92, 77, { bold: true }) +
        say(mid, x + 46, 184, { w: 84 }) + say(low, x + 138, 184, { w: 84 }) + arrow(x + 58, 214, x + 126, 214, { color: c, both: true });
      return [276, side(12, "The visible", "Sun", "The eye, able to see", "Things, able to be seen", "rust", "warm") +
        side(204, "The intelligible", "Good", "The mind, able to know", "Forms, able to be known", "accent", "soft") +
        say("light", 104, 236) + say("truth", 296, 236)];
    },
    ship() {
      const hull = (x, y, tones) => tones.map((t, i) => rect(x + i * 15, y, 15, 24, TONES[t].fill, TONES[t].stroke, { r: 0 })).join("") +
        path(`M${x + 45} ${y}V${y - 46}L${x + 76} ${y - 12}H${x + 45}`, "muted", { fill: "paper" });
      return [312, say("The ship as first built", 200, 24, { bold: true, w: 300 }) + hull(155, 78, "bbbbbb".split("")) +
        arrow(180, 112, 100, 160) + arrow(220, 112, 300, 160) + chip("planks replaced one by one", 90, 132, { w: 100 }) + chip("old planks kept, then rebuilt", 314, 132, { w: 104 }) +
        hull(55, 216, "aaaaaa".split("")) + hull(255, 216, "bbbbbb".split("")) + say("Repaired ship", 100, 262, { bold: true }) + say("continuous history", 100, 280, { fill: "muted" }) +
        say("Reassembled ship", 300, 262, { bold: true }) + say("original matter", 300, 280, { fill: "muted" }) + path("M168 226H232M168 234H232M192 244L208 216", "rust", { sw: 2.4 }) ];
    },
    straw() {
      const glass = (x) => path(`M${x} 50L${x + 10} 190H${x + 100}L${x + 110} 50`, "muted", { sw: 2.4 }) + path(`M${x + 4} 100H${x + 106}L${x + 100} 189H${x + 10}Z`, null, { fill: "soft" }) + path(`M${x + 4} 100H${x + 106}`, "accent");
      return [258, glass(40) + path("M62 22L88 100", "rust", { sw: 6 }) + path("M88 100L96 180", "rust", { sw: 6 }) + glass(250) + path("M272 22L325 180", "rust", { sw: 6 }) +
        say("How it looks", 95, 216, { bold: true }) + say("bent at the waterline", 95, 236, { fill: "muted" }) + say("How it is", 305, 216, { bold: true }) + say("one straight straw", 305, 236, { fill: "muted" })];
    },
    galileo() {
      const stone = (x, y, r, t) => dot(x, y, r, TONES[t].fill, TONES[t].stroke), fall = (x, y, l) => arrow(x, y, x, y + l, { sw: 2.4 });
      return [300, say("The old theory: heavier falls faster", 200, 24, { bold: true, w: 380, size: 15 }) +
        stone(48, 72, 20, "b") + fall(48, 98, 74) + say("heavy", 48, 194) + stone(118, 72, 11, "a") + fall(118, 90, 36) + say("light", 118, 194) +
        path("M172 44V200", "line") + stone(270, 72, 20, "b") + path("M290 72H310", "ink", { sw: 2.4 }) + stone(321, 72, 11, "a") + say("tied together", 296, 194) +
        say("?", 296, 146, { size: 36, bold: true, fill: "rust" }) +
        say("Light stone drags, so the pair is slower than the heavy stone.", 105, 226, { w: 172 }) + say("Pair weighs more, so the pair is faster than the heavy stone.", 296, 226, { w: 172 }) +
        say("Both cannot be true.", 200, 288, { bold: true, fill: "rust", w: 300 })];
    },
    barns() {
      const barn = (x, y, real) => real ? path(`M${x} ${y}V${y - 32}L${x + 24} ${y - 52}L${x + 48} ${y - 32}V${y}Z`, "rust", { fill: "warm", sw: 2 }) + rect(x + 16, y - 22, 16, 22, "rust", null, { r: 0 }) :
        path(`M${x} ${y}V${y - 32}L${x + 24} ${y - 52}L${x + 48} ${y - 32}V${y}Z`, "muted", { fill: "paper", dash: "4 3" }) + path(`M${x + 24} ${y - 40}L${x + 40} ${y}`, "muted", { sw: 2 });
      return [234, path("M0 136H400", "line", { sw: 2 }) + [12, 78, 210, 276, 340].map(x => barn(x, 136, false)).join("") + barn(144, 136, true) +
        path("M0 176H400", "muted", { dash: "14 10", sw: 2.4 }) + rect(150, 160, 38, 15, "accent", null, { r: 5 }) + dot(159, 177, 4.5, "ink") + dot(179, 177, 4.5, "ink") + arrow(168, 156, 168, 141, { color: "accent" }) +
        say("façade", 58, 32) + say("the one real barn", 168, 62, { bold: true, fill: "rust" }) + say("façade", 300, 32) + arrow(58, 38, 40, 78) + arrow(74, 38, 100, 78) + arrow(280, 38, 238, 78) + arrow(302, 38, 300, 78) + arrow(324, 38, 360, 78) +
        say("“That’s a barn.” True, but the same look a moment earlier or later would have misled.", 200, 206, { w: 370 })];
    },
    archer() {
      const target = (x, y) => dot(x, y, 26, "paper", "accent") + dot(x, y, 17, "soft", "accent") + dot(x, y, 7, "accent");
      const row = (y, t, line, n) => person(30, y + 14, 1.3) + path(`M44 ${y - 16}q14 14 0 28`, "ink", { sw: 2.2 }) + target(330, y) + line + say(t, 188, y + 44, { bold: true, w: 370 }) + say(n, 188, y + 62, { fill: "muted", w: 370 });
      return [262, row(44, "Accurate, skilled, and apt", arrow(56, 42, 322, 44, { color: "accent" }), "It hits because of the archer’s skill.") +
        path("M12 126H388", "line") +
        row(180, "Accurate, but not apt", path("M56 178L180 146", "rust") + arrow(180, 146, 322, 178, { color: "rust" }) + path("M168 136q6 -8 14 -2t14 -2M168 144q6 -8 14 -2t14 -2", "muted"), "A poor shot, carried in by a gust. Compare a Gettier case.")];
    },
    table() {
      const eye = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + path("M-12 0Q0 -10 12 0Q0 10 -12 0Z", "accent", { fill: "paper" }) + dot(0, 0, 3.5, "accent") + "</g>";
      return [286, path("M130 118L230 96L300 130L196 156Z", "rust", { fill: "warm", sw: 2 }) + path("M130 118V176M196 156V214M300 130V188", "rust", { sw: 4 }) + path("M230 104V150", "rust", { dash: "4 4", sw: 2 }) +
        eye(40, 60, 25) + arrow(56, 70, 126, 108, { color: "accent" }) + eye(200, 262, 90) + arrow(200, 244, 200, 220, { color: "accent" }) + eye(362, 60, 155) + arrow(346, 70, 296, 118, { color: "accent" }) +
        say("one side seen now", 74, 34, { w: 130 }) + say("another profile", 336, 34, { w: 120 }) + say("yet another", 262, 266) + say("One table, given through all of them", 206, 66, { bold: true, w: 160 }) + say("hidden leg: expected, not seen", 338, 214, { w: 104, fill: "muted" })];
    },
    marble() {
      const block = (x, veins) => path(`M${x} 40L${x + 22} 26H${x + 132}L${x + 110} 40ZM${x + 110} 40L${x + 132} 26V150L${x + 110} 166Z`, "muted", { fill: "soft" }) + rect(x, 40, 110, 126, "paper", "muted", { r: 0 }) + veins;
      return [262, block(28, say("no marks", 83, 108, { fill: "muted" })) + block(236, path("M291 58C276 58 274 80 282 90C262 98 258 120 260 158M291 58C306 58 308 80 300 90C320 98 324 120 322 158M278 124L272 158M304 124L310 158", "rust", { dash: "7 3", sw: 2.2 })) +
        say("Locke", 94, 194, { bold: true, size: 15 }) + say("Experience supplies all the materials of thought.", 94, 214, { w: 165 }) + say("Leibniz", 302, 194, { bold: true, size: 15 }) + say("Veins incline the stone to one figure. Work still brings it out.", 302, 214, { w: 170 })];
    },
    heap() {
      const pile = (x, n) => { let out = "", k = 0; for (let r = n; r > 0; r--) for (let i = 0; i < r; i++, k++) out += dot(x + (i - (r - 1) / 2) * 11, 128 - (n - r) * 9.5, 5, "warm", "rust"); return out; };
      return [226, path("M8 135H392", "line", { sw: 2 }) + pile(66, 9) + pile(186, 6) + pile(276, 3) + pile(356, 1) + arrow(116, 90, 148, 90) + arrow(220, 100, 254, 100) + arrow(298, 112, 340, 112) +
        say("clearly a heap", 66, 158, { w: 100 }) + say("still a heap?", 186, 158, { w: 90 }) + say("now?", 276, 158) + say("clearly not", 356, 158, { w: 76 }) + say("Take away one grain at a time. No single step seems to make the difference.", 200, 192, { w: 360, fill: "muted" })];
    },
    billiards() {
      const t = (x, a, b, move, l) => rect(x, 20, 116, 78, "soft", "accent", { r: 5 }) + dot(x + a, 60, 11, "paper", "ink") + dot(x + b, 60, 11, "rust") + move + say(l, x + 58, 118);
      return [212, t(12, 24, 80, arrow(54, 60, 74, 60), "first moves") + t(142, 56, 80, "", "contact") + t(272, 56, 88, arrow(374, 60, 386, 60), "second moves") +
        say("Seen: one event, then the other.", 200, 150, { w: 370, bold: true }) + say("Not seen: a bond that makes the second follow the first. For Hume, repetition gives us the expectation instead.", 200, 172, { w: 360, fill: "muted" })];
    },
    boxes() {
      const carton = (x) => path(`M${x} 64L${x + 24} 48H${x + 124}L${x + 100} 64ZM${x + 100} 64L${x + 124} 48V124L${x + 100} 142Z`, "rust", { fill: "warm" }) + rect(x, 64, 100, 78, "warm", "rust", { r: 0 }) + rect(x + 18, 84, 64, 34, "paper", "rust", { r: 2 }) + lines(["SOAP"], x + 50, 107, { size: 16, bold: true, fill: "rust" });
      return [246, carton(36) + carton(240) + path("M222 146H380V166H222Z", "accent", { fill: "soft" }) + path("M20 146H180", "line", { sw: 2 }) + say("In the storeroom", 98, 194, { bold: true }) + say("packaging", 98, 212, { fill: "muted" }) +
        say("On the plinth", 300, 194, { bold: true }) + say("a sculpture", 300, 212, { fill: "muted" }) + say("Same look. Different history, theory and setting.", 200, 238, { w: 380 }) + say("looks just like", 200, 100, { w: 60, fill: "muted" })];
    },
    lights() {
      const bulb = x => dot(x, 62, 13, "warm", "rust") + path(`M${x - 5} 75V82H${x + 5}V75`, "rust");
      return [276, say("Back in time", 98, 24, { bold: true, size: 15 }) + say("Dependence now", 302, 24, { bold: true, size: 15 }) + path("M200 14V200", "line") +
        [0, 1, 2, 3].map(i => rect(14 + i * 44, 92, 28, 28, i ? "soft" : "paper", "accent", { r: 3, dash: i ? null : "4 3" }) + (i < 3 ? arrow(42 + i * 44, 106, 57 + i * 44, 106) : "")).join("") +
        say("Each event has an earlier cause. The series may have no first member.", 98, 148, { w: 168 }) +
        bulb(250) + bulb(302) + bulb(354) + path("M250 82V104H354V82M302 82V118", "muted") + rect(268, 120, 68, 28, "accent", null) + lines(["current"], 302, 139, { size: 13.5, bold: true, fill: "paper" }) +
        say("The light depends on the current at every moment.", 302, 172, { w: 168 }) + say("“First” in these arguments need not mean earliest. It can mean what everything else depends on.", 200, 232, { w: 350, fill: "muted" })];
    },
    rod() {
      const cell = (x, y, w, hot) => rect(x, y, w, 26, hot ? "warm" : "soft", hot ? "rust" : "accent", { r: 3 });
      return [262, say("Endurance", 14, 26, { bold: true, anchor: "start", size: 15 }) + cell(14, 40, 120, true) + cell(266, 40, 120, false) + path("M142 49H258M142 57H258", "ink", { sw: 2 }) + chip("the whole rod, twice", 200, 53) +
        say("warm at noon", 74, 86) + say("cool at one", 326, 86) + path("M12 110H388", "line") + say("Perdurance", 14, 138, { bold: true, anchor: "start", size: 15 }) + cell(14, 152, 186, true) + cell(200, 152, 186, false) +
        say("noon part", 107, 170) + say("one-o’clock part", 293, 170) + arrow(14, 196, 386, 196) + chip("time", 200, 196) + say("One extended thing, with unlike parts, as a road can vary in width.", 200, 226, { w: 340, fill: "muted" })];
    },
    rescue() {
      const crowd = (n, x, y, s, c, per) => Array.from({ length: n }, (_, i) => person(x + i % per * 16 * s * 1.1, y + Math.floor(i / per) * 38 * s, s, c)).join("");
      return [276, say("Case 1: equal stakes", 14, 24, { bold: true, anchor: "start", size: 15, w: 370 }) + crowd(1, 70, 80, 1.1, "rust", 1) + crowd(5, 240, 80, 1.1, "accent", 5) + say("one death", 70, 108) + say("five deaths", 280, 108) + say("or", 158, 72, { fill: "muted" }) +
        path("M12 126H388", "line") + say("Case 2: unequal stakes", 14, 152, { bold: true, anchor: "start", size: 15, w: 370 }) + crowd(1, 70, 212, 1.1, "rust", 1) + crowd(45, 218, 180, .55, "muted", 15) + say("one death", 70, 242) + say("mild, brief discomfort for very many", 288, 246, { w: 190 }) + say("or", 158, 204, { fill: "muted" })];
    }
  };

  // ---------- Text equivalents ----------
  const end = s => /[.?!…”]$/.test(s) ? s : s + ".";
  const said = v => { const i = item(v), note = i.note.replace(/\.$/, ""); return (i.text && note ? i.text + " (" + note + ")" : i.text || note) + (i.tone === "x" ? " [dashed]" : ""); };
  const flat = s => s.replace(/\u00ad/g, "").replace(/\n/g, " ");
  const tell = {
    flow: f => "Steps in order: " + f.steps.map((s, i) => (i && f.links && f.links[i - 1] ? "— " + f.links[i - 1] + " → " : i ? "→ " : "") + said(s)).join(" ") + (f.loop ? ". The last step returns to the first: " + f.loop : ""),
    tree: f => f.root + (f.note ? " (" + f.note + ")" : "") + " divides into: " + f.kids.map(said).join("; "),
    timeline: f => "In order: " + f.items.map(i => i[0] + ", " + i[1] + (i[2] ? " (" + i[2].replace(/\.$/, "") + ")" : "")).join("; "),
    scale: f => "Positions from “" + f.ends[0] + "” to “" + f.ends[1] + "”: " + f.items.slice().sort((a, b) => a[0] - b[0]).map(i => i[1] + (i[2] ? " (" + i[2].replace(/\.$/, "") + ")" : "")).join("; "),
    quad: f => f.rows.map((r, i) => r + ": " + f.cols.map((c, j) => c + ", " + said(f.cells[i][j])).join("; ")).join(". "),
    nest: f => "Regions from outermost to innermost: " + f.rings.map(said).join("; ") + ((f.points || []).length ? ". Marked cases: " + f.points.map(p => p[0] + ", inside “" + item(f.rings[p[1]]).text + "”" + (p[1] < f.rings.length - 1 ? " but outside “" + item(f.rings[p[1] + 1]).text + "”" : "")).join("; ") : ""),
    venn: f => "Two overlapping circles. Only " + f.a + ": " + f.onlyA + ". Only " + f.b + ": " + f.onlyB + ". Both: " + f.both,
    lanes: f => f.cols.map(c => c[0] + ": " + c[1].map(said).join(f.list ? "; " : " → ")).join(". "),
    graph: f => { const n = id => f.nodes[id][2]; const alone = Object.keys(f.nodes).filter(id => !f.edges.some(e => e[0] === id || e[1] === id));
      return Object.values(f.nodes).filter(v => v[5]).map(v => v[2] + ": " + v[5]).concat(f.edges.map(([a, b, l, s = ""]) => n(a) + (/no/.test(s) ? " does not lead to " : /both/.test(s) ? " ↔ " : /plain/.test(s) ? " — " : " → ") + n(b) + (l ? " (" + l + ")" : "")), alone.map(n)).join("; "); },
    bars: f => f.rows.map(r => r[0] + ": " + (r[2] ?? r[1])).join("; "),
    dots: f => f.groups.map(g => g[1] + ": " + g[0] + " marks").join("; "),
    art: f => f.alt
  };
  const describe = f => end(flat(f.title)) + " " + end(flat(tell[f.type](f)));

  // ---------- Rendering ----------
  function svg(f, mode) {
    const [height, body] = draw[f.type](f), h = Math.ceil(height), live = mode === "live";
    const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" font-family="${FONT}"` +
      (live ? ` role="img" aria-label="${escape(describe(f))}">` : ">" + rect(0, 0, W, h, "paper", null, { r: 0 })) + body + "</svg>";
    return markup.replace(/"@(\w+)"/g, (_, name) => live ? `"var(--fig-${name})"` : `"${STATIC[name]}"`);
  }
  function render(f, parent, mode) {
    const doc = parent.ownerDocument, figure = doc.createElement("figure");
    figure.className = "fig";
    figure.dataset.figure = f.id;
    if (mode === "live") figure.insertAdjacentHTML("beforeend", svg(f, "live"));
    else {
      const image = doc.createElement("img"), bytes = new TextEncoder().encode(svg(f, "static"));
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      image.src = "data:image/svg+xml;base64," + btoa(binary);
      image.alt = describe(f);
      image.width = W;
      figure.append(image);
    }
    const caption = doc.createElement("figcaption"), title = doc.createElement("b");
    title.textContent = flat(f.title);
    caption.append(title, " " + f.caption);
    figure.append(caption);
    parent.append(figure);
  }
  function validate(f, sections) {
    const errors = [], bad = m => errors.push((f.id || "?") + ": " + m);
    if (!/^[a-z0-9-]+$/.test(f.id || "")) bad("missing id");
    if (!TYPES.includes(f.type)) { bad("unknown type " + f.type); return errors; }
    if (!Number.isInteger(f.section) || f.section < 0 || f.section >= sections) bad("section out of range");
    if (!f.title || !f.caption || f.caption.length < 30) bad("needs a title and a caption");
    if (f.type === "art" && (!ART[f.art] || (f.alt || "").length < 60)) bad("a drawn scene needs a drawing and a description");
    if (f.type === "graph") for (const e of f.edges) if (!f.nodes[e[0]] || !f.nodes[e[1]]) bad("edge to a missing node " + e);
    if (f.type === "quad" && (f.cells.length !== f.rows.length || f.cells.some(r => r.length !== f.cols.length))) bad("incomplete grid");
    if (!errors.length) try { const s = svg(f, "static"); if (/NaN|undefined|@/.test(s + describe(f))) bad("incomplete drawing"); } catch (error) { bad(error.message); }
    return errors;
  }

  window.PHILOSOPHY_FIGURES_KIT = { TYPES, svg, describe, render, validate };
})();

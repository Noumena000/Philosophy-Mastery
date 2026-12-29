// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
(() => {
  "use strict";
  const key = "philosophy-mastery:v1";
  const release = "2026.12-textbook-1";
  const study = window.PHILOSOPHY_STUDY;
  const revisions = window.PHILOSOPHY_REVISIONS || {};
  const lessons = [...window.PHILOSOPHY_LESSONS, ...window.PHILOSOPHY_ADVANCED,
    ...(window.PHILOSOPHY_NEW_CHAPTERS || [])].map(l => ({ ...l, ...revisions[l.id] }));
  const byId = new Map(lessons.map(l => [l.id, l]));
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const books = window.PHILOSOPHY_VOLUMES.map((book, index) => ({
    ...book, numeral: roman[index],
    parts: book.parts.map((part, index) => ({
      ...part, number: index + 1, chapters: part.chapters.map(id => byId.get(id))
    }))
  }));
  // Keep the published volume numbers stable while recommending the new introductory path.
  const readingOrder = [...books.slice(0, 1), ...books.filter(b => b.id === "critical-thinking"), ...books.slice(1).filter(b => b.id !== "critical-thinking")];
  const chapterInfo = new Map();
  for (const book of books) for (const part of book.parts) {
    part.chapters.forEach((chapter, i) => chapterInfo.set(chapter.id,
      { book, part, number: part.number + "." + (i + 1) }));
  }
  const bank = lessons.flatMap(chapter => chapter.checks.map((q, i) => {
    const section = q.section ?? (i === 0 ? 2 : chapter.sections.length - 1);
    return { ...q, section, chapter, concept: q.concept || chapter.sections[section][0],
      difficulty: q.difficulty || "foundational" };
  }));
  const questionLookup = new Map(bank.map(q => [q.id, q]));
  const selected = chapters => chapters.flatMap(c => c.checks.map(q => questionLookup.get(q.id)));
  const allChapters = book => book.parts.flatMap(p => p.chapters);
  const defaults = { done: {}, notes: {}, answers: {}, bookmarks: {}, cards: {}, map: {},
    readingNotes: {}, confidence: {}, attempts: {}, questionBookmarks: {}, readingPositions: {}, theme: "light" };
  const state = study.merge(defaults, {});
  let storageError = false;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) Object.assign(state, study.merge(defaults, saved));
  } catch {
    storageError = true;
  }

  const main = document.getElementById("main");
  const nav = document.getElementById("chapters");
  const notice = document.getElementById("storage-notice");
  let persisted = JSON.stringify(state);
  function save(replaceUnreadable = false) {
    try {
      let latest;
      try {
        latest = JSON.parse(localStorage.getItem(key));
      } catch (error) {
        if (!replaceUnreadable) throw error;
      }
      const previous = JSON.parse(persisted);
      const delta = study.changes(previous, state);
      const next = study.merge(latest || previous, delta);
      localStorage.setItem(key, JSON.stringify(next));
      Object.assign(state, next);
      persisted = JSON.stringify(next);
      storageError = false;
      notice.textContent = "";
      return true;
    } catch {
      notice.textContent = "Progress could not be saved. Download a backup before closing this page.";
      return false;
    }
  }
  if (storageError) notice.textContent = "Saved progress could not be read. The original browser record was preserved.";

  function el(tag, text, parent) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (parent) parent.append(node);
    return node;
  }

  function link(label, href, parent) {
    const anchor = el("a", label, parent);
    anchor.href = href;
    return anchor;
  }

  function button(label, parent, handle) {
    const control = el("button", label, parent);
    control.type = "button";
    control.addEventListener("click", handle);
    return control;
  }

  function heading(title, parent = main, level = "h1") {
    return el(level, title, parent);
  }

  function paragraphs(content, parent) {
    (Array.isArray(content) ? content : [content]).forEach(p => el("p", p, parent));
  }

  function select(label, options, parent) {
    const menu = el("select", "", el("label", label + " ", parent));
    for (const [value, title] of options) el("option", title, menu).value = value;
    return menu;
  }

  function details(label, parent) {
    const node = el("details", "", parent);
    el("summary", label, node);
    return node;
  }

  function download(filename, contents, type) {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function readingRoute(chapter, section) {
    return "#" + chapter.id + (section == null ? "" : "/section-" + (section + 1));
  }

  // Bare chapter links remain valid. Explicit section routes always open a focused section.
  function readerMode() {
    return state.readerMode === "continuous" || state.readerMode === "sections" ? state.readerMode :
      (window.matchMedia("(max-width: 850px)").matches ? "sections" : "continuous");
  }

  function readerRoute(chapter, parts) {
    const n = chapter.sections.length;
    const validSection = value => {
      const match = /^section-([1-9]\d*)$/.exec(value || "");
      const index = match ? Number(match[1]) - 1 : -1;
      return index >= 0 && index < n ? index : null;
    };
    const mode = parts[0] === "continuous" ? "continuous" :
      parts[0] === "contents" ? "contents" :
      parts[0] === "review" ? "review" :
      validSection(parts[0]) !== null ? "sections" : readerMode();
    const section = validSection(mode === "continuous" ? parts[1] : parts[0]) ?? 0;
    const p = /^p-([1-9]\d*)$/.exec(parts[mode === "continuous" ? 2 : 1] || "");
    const prose = chapter.sections[section]?.[1];
    const count = Array.isArray(prose) ? prose.length : 1;
    const paragraph = p && Number(p[1]) <= count ? Number(p[1]) - 1 : null;
    return { mode, section, paragraph, explicit: validSection(mode === "continuous" ? parts[1] : parts[0]) !== null };
  }

  function resumeRoute(chapter) {
    const pos = state.readingPositions?.[chapter.id];
    if (!pos || !Number.isInteger(pos.section) || pos.section < 0 || pos.section >= chapter.sections.length)
      return readingRoute(chapter);
    const prose = chapter.sections[pos.section][1];
    const count = Array.isArray(prose) ? prose.length : 1;
    const paragraph = Number.isInteger(pos.paragraph) && pos.paragraph >= 0 && pos.paragraph < count ?
      "/p-" + (pos.paragraph + 1) : "";
    return "#" + chapter.id + (readerMode() === "continuous" ? "/continuous" : "") +
      "/section-" + (pos.section + 1) + paragraph;
  }

  function readingMinutes(prose) {
    return Math.max(1, Math.ceil((Array.isArray(prose) ? prose.join(" ") : String(prose || "")).trim().split(/\s+/).length / 200));
  }

  function chapterLabel(chapter) {
    return chapterInfo.get(chapter.id).number + " · " + chapter.title;
  }

  function renderVisual(visual, parent) {
    const figure = el("figure", "", parent);
    const table = el("table", "", figure);
    el("caption", visual.caption, table);
    const headers = el("tr", "", el("thead", "", table));
    for (const column of visual.columns) el("th", column, headers).scope = "col";
    const body = el("tbody", "", table);
    for (const row of visual.rows) {
      const tr = el("tr", "", body);
      row.forEach((cell, i) => {
        const node = el(i ? "td" : "th", cell, tr);
        if (!i) node.scope = "row";
      });
    }
    el("figcaption", visual.alternative, figure);
  }

  function sources(chapter, parent, level = "h2") {
    if (chapter.primaryReading) {
      const r = chapter.primaryReading;
      heading("Guided primary reading", parent, level);
      const p = el("p", r.citation + " ", parent);
      if (r.url) link("Read the text", r.url, p);
      paragraphs(chapter.readingAnalysis || r.prompt, parent);
    }
    heading("References", parent, level);
    const list = el("ul", "", parent);
    chapter.references.forEach(([title, href]) => link(title, href, el("li", "", list)));
    // Links to other chapters of this library are navigation, not scholarship: keep them out of the bibliography.
    // Companion-library links are optional parallel study, kept apart from this library's chapter routes.
    const onward = [...chapter.navigation || [], ...chapter.parallelStudy || []];
    if (onward.length) {
      heading("Continue reading", parent, level);
      const next = el("ul", "", parent);
      onward.forEach(([title, href]) => link(title, href, el("li", "", next)));
    }
  }

  function optionOrder(q) {
    // Display order can vary without changing the option indices in saved learner records.
    let seed = 2166136261;
    for (const character of q.id) seed = Math.imul(seed ^ character.codePointAt(0), 16777619);
    const indices = q.options.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      seed = Math.imul(seed, 1664525) + 1013904223;
      const j = (seed >>> 0) % (i + 1);
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }

  function explanatoryList(q, parent) {
    const list = el("ol", "", parent);
    list.type = "A";
    optionOrder(q).forEach(i => {
      const reason = q.feedback[i];
      const item = el("li", "", list);
      el("strong", (i === q.answer ? "Correct. " : "") + q.options[i] + " ", item);
      item.append(document.createTextNode(reason));
    });
  }

  function question(q, parent) {
    const wrapper = el("section", "", parent);
    wrapper.className = "assessment-item";
    wrapper.id = "question-" + q.id;
    const form = el("form", "", wrapper);
    const fields = el("fieldset", "", form);
    el("legend", q.question, fields);
    el("p", q.concept + " · " + q.difficulty, fields).className = "muted";
    const past = state.attempts[q.id] || [];
    const last = past.at(-1);
    const chosen = last?.choice ?? state.answers[q.id];
    const controls = [];
    optionOrder(q).forEach(i => {
      const option = q.options[i];
      const label = el("label", "", fields);
      const radio = el("input", "", label);
      radio.type = "radio";
      radio.name = q.id;
      radio.value = String(i);
      radio.required = true;
      radio.checked = chosen === i;
      controls.push(radio);
      el("span", option, label);
    });
    const confidence = select("Confidence before checking (optional)",
      [["0", "Unrated"], ["1", "Low"], ["2", "Moderate"], ["3", "High"]], fields);
    confidence.value = String(last?.confidence || 0);
    if (q.hint) el("p", q.hint, details("Hint", fields));
    const submit = el("button", "Check answer", fields);
    submit.type = "submit";
    const retry = button("Retry", fields, () => {
      for (const radio of controls) { radio.disabled = false; radio.checked = false; }
      submit.disabled = confidence.disabled = false;
      confidence.value = "0";
      retry.hidden = true;
      explanation.hidden = true;
      explanation.replaceChildren();
      status.textContent = "";
      controls[0].focus();
    });
    const mark = button("", fields, () => {
      state.questionBookmarks[q.id] = !state.questionBookmarks[q.id];
      save();
      paintBookmark();
    });
    function paintBookmark() {
      mark.textContent = state.questionBookmarks[q.id] ? "Remove question bookmark" : "Bookmark question";
      mark.setAttribute("aria-pressed", String(Boolean(state.questionBookmarks[q.id])));
    }
    paintBookmark();
    const p = el("p", "", fields);
    link("Review the teaching section", readingRoute(q.chapter, q.section), p);
    const status = el("p", "", fields);
    status.setAttribute("role", "status");
    const explanation = details("Explanations for every option", fields);
    const summary = explanation.firstChild;
    function evaluate(choice, announce) {
      for (const radio of controls) radio.disabled = true;
      confidence.disabled = submit.disabled = true;
      retry.hidden = explanation.hidden = false;
      explanation.replaceChildren(summary);
      explanation.open = announce;
      status.textContent = (choice === q.answer ? "Correct. " : "Incorrect. ") + q.feedback[choice] +
        (last || announce ? "" : " This answer was saved before assessment history was introduced.");
      explanatoryList(q, explanation);
    }
    retry.hidden = explanation.hidden = true;
    if (Number.isInteger(chosen) && chosen >= 0 && chosen < q.options.length) evaluate(chosen, false);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const checked = controls.find(radio => radio.checked);
      if (!checked || submit.disabled) return;
      const choice = Number(checked.value);
      state.answers[q.id] = choice;
      state.attempts[q.id] = [...(state.attempts[q.id] || []), { at: Date.now(), choice,
        correct: choice === q.answer, confidence: Number(confidence.value) }];
      save();
      evaluate(choice, true);
      const readingProgress = document.getElementById("reading-progress");
      if (readingProgress) showMetrics(q.chapter, readingProgress);
      retry.focus();
    });
  }

  function showMetrics(chapter, parent) {
    const metrics = study.evidence(chapter, state);
    parent.textContent = state.showScores === false ? metrics.answered + " questions attempted." :
      metrics.answered + "/" + chapter.checks.length + " attempted · " +
      metrics.firstCorrect + " correct on first attempts · " + metrics.retryCorrect + "/" +
      metrics.retried + " correct on latest retries · " + metrics.retained + " recalled after a scheduled delay";
  }

  const connections = {
    "adv-method-01": ["intro-04", "adv-language-01", "adv-research-02"],
    "adv-logic-01": ["intro-04", "adv-logic-02", "adv-logic-05"],
    "adv-logic-02": ["adv-logic-01", "adv-logic-03", "adv-logic-05"],
    "adv-epistemology-01": ["intro-09", "adv-socialep-01", "adv-research-01"],
    "adv-language-01": ["adv-method-01", "adv-kant-02", "adv-law-01"],
    "adv-metaphysics-01": ["intro-12", "adv-law-01", "adv-math-01"],
    "adv-law-01": ["adv-method-01", "adv-language-01", "adv-politics-01"],
    "adv-bioethics-01": ["adv-method-03", "adv-socialep-01"],
    "adv-science-01": ["adv-logic-01", "adv-math-01"],
    "adv-ai-01": ["adv-mind-01", "adv-language-01", "adv-socialep-01"],
    "adv-research-01": ["adv-method-01", "adv-epistemology-01", "adv-research-02"],
    "adv-research-02": ["adv-method-02", "adv-research-01"]
  };

  // Vocabulary belongs to the reading, not to an additional lesson. Highlight only the first occurrence.
  function textbookTerms(chapter) {
    return glossaryItems.filter(item => item[2] === chapter.id || (item[3] || []).includes(chapter.id));
  }

  // Local dictionary dialog. Native modal behavior supplies keyboard focus containment
  // and Escape dismissal, without changing the route, prose or progress records.
  let definitionDialog, definitionTrigger, definitionTitle, definitionBody, definitionClose;
  function dismissDefinition(restoreFocus = true) {
    if (!definitionDialog?.open) return;
    const trigger = definitionTrigger;
    definitionTrigger = null;
    if (typeof definitionDialog.close === "function") definitionDialog.close();
    else definitionDialog.removeAttribute("open");
    if (restoreFocus && trigger?.isConnected) trigger.focus({ preventScroll: true });
  }
  function showDefinition(term, trigger) {
    if (!definitionDialog) {
      definitionDialog = el("dialog", "", document.body);
      definitionDialog.className = "definition-dialog";
      definitionDialog.setAttribute("aria-labelledby", "definition-title");
      definitionDialog.setAttribute("aria-describedby", "definition-body");
      const inner = el("div", "", definitionDialog);
      inner.className = "definition-inner";
      const top = el("div", "", inner);
      top.className = "definition-top";
      el("p", "PHILOSOPHICAL DICTIONARY", top).className = "definition-eyebrow";
      definitionClose = button("Close", top, () => dismissDefinition());
      definitionClose.setAttribute("aria-label", "Close definition");
      definitionTitle = heading("", inner, "h2");
      definitionTitle.id = "definition-title";
      definitionBody = el("p", "", inner);
      definitionBody.id = "definition-body";
      el("p", "Return to the same place in your reading.", inner).className = "definition-footer";
      definitionDialog.addEventListener("cancel", event => { event.preventDefault(); dismissDefinition(); });
      definitionDialog.addEventListener("click", event => {
        if (event.target === definitionDialog) dismissDefinition();
      });
    }
    definitionTitle.textContent = term[0];
    definitionBody.textContent = term[1];
    definitionTrigger = trigger;
    if (!definitionDialog.open) {
      if (typeof definitionDialog.showModal === "function") definitionDialog.showModal();
      else definitionDialog.setAttribute("open", "");
    }
    definitionClose.focus({ preventScroll: true });
  }

  function textbookParagraphs(content, parent, chapter, seen) {
    // Standalone HTML / print exports retain normal text and original bold introductions.
    const live = parent.ownerDocument === document;
    const sectionSeen = new Set();
    for (const prose of Array.isArray(content) ? content : [content]) {
      const p = el("p", "", parent);
      let offset = 0;
      const vocabulary = window.PHILOSOPHY_TEXTBOOK;
      const anchors = vocabulary.introductions(chapter, prose, seen);
      const hits = live && vocabulary.lookupHits ? vocabulary.lookupHits(chapter, prose, sectionSeen, anchors) : anchors;
      for (const { index, text, term, anchored } of hits) {
        p.append(parent.ownerDocument.createTextNode(prose.slice(offset, index)));
        if (live && vocabulary.lookupHits) {
          const container = anchored ? el("strong", "", p) : p;
          const control = button(text, container, () => showDefinition(term, control));
          control.className = "textbook-term";
          control.setAttribute("aria-label", text + " — definition");
          control.setAttribute("aria-haspopup", "dialog");
          control.dataset.term = term[0];
        } else el("strong", text, p);
        offset = index + text.length;
      }
      p.append(parent.ownerDocument.createTextNode(prose.slice(offset)));
    }
  }

  // Teaching components (interactives.js) attached to a section by interactives-data.js. A specification that
  // fails validation is skipped and reported rather than half-rendered.
  const componentData = window.PHILOSOPHY_INTERACTIVES || {};
  function components(chapter, index, parent, mode) {
    const ix = window.PHILOSOPHY_IX;
    if (!ix) return;
    for (const spec of componentData[chapter.id] || []) {
      if (spec.section !== index) continue;
      const errors = ix.validate(spec, chapter.sections.length);
      if (errors.length) { console.error("Interactive skipped:", errors.join("; ")); continue; }
      ix.render(spec, parent, mode);
    }
  }

  // Static figures (figures.js) placed after a section's prose by figures-data.js, with the same skip-and-report rule.
  const figureData = window.PHILOSOPHY_FIGURES || {};
  function figures(chapter, index, parent, mode) {
    const kit = window.PHILOSOPHY_FIGURES_KIT;
    if (!kit) return;
    for (const spec of figureData[chapter.id] || []) {
      if (spec.section !== index) continue;
      const errors = kit.validate(spec, chapter.sections.length);
      if (errors.length) { console.error("Figure skipped:", errors.join("; ")); continue; }
      kit.render(spec, parent, mode);
    }
  }

  function textbookNotes(chapter, index, parent, level, interactive = true) {
    for (const note of chapter.textbookNotes || []) {
      if (note.section !== index) continue;
      const box = el("aside", "", parent);
      box.className = "textbook-note";
      if (interactive) {
        const disclosure = details(note.title, box);
        paragraphs(note.prose, disclosure);
      } else {
        heading(note.title, box, level);
        paragraphs(note.prose, box);
      }
    }
  }

  let printNotes = [];
  window.addEventListener("beforeprint", () => {
    dismissDefinition(false);
    if (printNotes.length) return;
    printNotes = [...document.querySelectorAll(".textbook-note details:not([open]), .ix-text:not([open]), .reader-extras:not([open]), .chapter-dictionary:not([open])")];
    printNotes.forEach(note => { note.open = true; });
  });
  window.addEventListener("afterprint", () => {
    printNotes.forEach(note => { note.open = false; });
    printNotes = [];
  });

  function chapterSummary(chapter, parent, level = "h2") {
    if (!chapter.summary) return;
    heading("Chapter summary", parent, level);
    paragraphs(chapter.summary, parent);
  }

  function chapterVocabulary(terms, seen, parent, level = "h2") {
    const relevant = terms.slice();
    if (!relevant.length) return;
    heading("Chapter definitions", parent, level);
    const live = parent.ownerDocument === document;
    const container = live ? details("Browse " + relevant.length + " key philosophical concepts", parent) : parent;
    if (live) container.className = "chapter-dictionary";
    const list = el("dl", "", container);
    for (const [term, meaning] of relevant.sort((a,b) => a[0].localeCompare(b[0]))) {
      el("dt", term, list); el("dd", meaning, list);
    }
  }

  let activeReadingChapter = null;
  let scrollTimer = 0;
  let restoringPosition = false;
  function rememberPosition() {
    if (!activeReadingChapter || restoringPosition || storageError || document.documentElement.classList.contains("contents-lock")) return;
    if (!["sections", "continuous"].includes(main.dataset.readerView)) return;
    const top = document.querySelector(".toolbar").getBoundingClientRect().bottom + 12;
    const panes = [...main.querySelectorAll(".reader-section:not(.reader-inactive)")];
    const pane = panes.find(node => node.getBoundingClientRect().bottom > top) || panes.at(-1);
    if (!pane) return;
    const paragraphs = [...pane.querySelectorAll(":scope > p[id]")];
    const p = paragraphs.findIndex(node => node.getBoundingClientRect().bottom > top);
    const pos = { section: Number(pane.dataset.sectionIndex), paragraph: p < 0 ? Math.max(0, paragraphs.length - 1) : p };
    const previous = state.readingPositions[activeReadingChapter.id];
    if (previous?.section === pos.section && previous?.paragraph === pos.paragraph) return;
    state.readingPositions[activeReadingChapter.id] = pos;
    save();
  }
  window.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(rememberPosition, 250);
  }, { passive: true });
  window.addEventListener("pagehide", rememberPosition);

  // Narration uses the actual chapter text, never assessment answers or interface labels.
  let stopNarration = () => {};
  function narrationPlayer(chapter, current, parent, wholeOnly = false, onMinimize = null, onMode = () => {}) {
    const panel = el("section", "", parent);
    panel.className = "listen-player";
    panel.setAttribute("aria-label", "Read aloud");
    const playerHeader = el("div", "", panel);
    playerHeader.className = "listen-heading";
    el("strong", "Read aloud", playerHeader);
    if (onMinimize) button("Minimize", playerHeader, onMinimize);
    const hint = el("p", "", panel);
    hint.hidden = true;
    hint.className = "listen-hint";
    const engine = window.speechSynthesis;
    if (!engine || typeof window.SpeechSynthesisUtterance !== "function") {
      hint.hidden = false;
      hint.textContent = "Read aloud is unavailable in this browser. Try your device’s built-in spoken content or screen reader.";
      return;
    }
    const choices = el("div", "", panel);
    choices.className = "listen-options";
    const scope = select("Listen to", wholeOnly ?
      [["chapter", "Entire chapter"]] :
      [["section", "This section"], ["chapter", "Entire chapter"]], choices);
    const speed = select("Speed", [["0.75", "0.75×"], ["1", "1×"], ["1.25", "1.25×"], ["1.5", "1.5×"], ["2", "2×"]], choices);
    speed.value = "1";
    const buttons = el("div", "", panel);
    buttons.className = "listen-buttons";
    const play = button("▶ Listen", buttons, () => {
      if (mode === "playing") {
        // Cancel and retain the current short phrase: native pause is unreliable on mobile.
        abort();
        mode = "paused";
        update("Paused. Resume repeats the current phrase.");
      } else {
        if (mode !== "paused") { queue = buildQueue(); position = 0; }
        mode = "playing";
        speak();
      }
    });
    const stop = button("Stop", buttons, () => reset("Stopped."));
    const progress = el("progress", "", panel);
    progress.setAttribute("aria-label", "Narration progress");
    const status = el("p", "", panel);
    status.setAttribute("role", "status");
    status.className = "listen-status";
    let queue = [], position = 0, mode = "idle", generation = 0, utterance = null;

    function splitText(value) {
      // Keep utterances small enough for speech engines that time out on long text.
      const words = String(value || "").trim().split(/\s+/).filter(Boolean);
      const chunks = [];
      let part = "";
      for (const word of words) {
        if (part && part.length + word.length + 1 > 180) {
          chunks.push(part); part = "";
        }
        part += (part ? " " : "") + word;
        if (part.length >= 65 && /[.!?;:]$/.test(word)) { chunks.push(part); part = ""; }
      }
      if (part) chunks.push(part);
      return chunks;
    }
    function buildQueue() {
      const entries = [];
      chapter.sections.forEach(([title, prose], index) => {
        if (scope.value === "section" && index !== current) return;
        const text = [title, ...(Array.isArray(prose) ? prose : [prose])];
        if (scope.value === "chapter" && index === 0) text.unshift(chapter.title);
        for (const paragraph of text) for (const chunk of splitText(paragraph))
          entries.push({ text: chunk, section: index });
      });
      return entries;
    }
    function abort() {
      generation++;
      // Keep cancellation callbacks from an earlier queue from resuming playback.
      if (utterance || mode === "playing") engine.cancel();
      utterance = null;
    }
    function update(message) {
      play.textContent = mode === "playing" ? "Pause" : mode === "paused" ? "Resume" : "▶ Listen";
      stop.disabled = mode === "idle";
      onMode(mode);
      progress.max = Math.max(1, queue.length);
      progress.value = position;
      if (message !== undefined && status.textContent !== message) status.textContent = message;
    }
    function reset(message) {
      abort(); mode = "idle"; queue = []; position = 0;
      update(message);
    }
    function speak() {
      if (position >= queue.length) {
        utterance = null; mode = "idle"; update("Reading complete."); return;
      }
      const item = queue[position], token = ++generation;
      const speech = new SpeechSynthesisUtterance(item.text);
      utterance = speech;
      speech.lang = document.documentElement.lang || "en";
      speech.rate = Number(speed.value);
      update("Reading section " + (item.section + 1) + " of " + chapter.sections.length + ".");
      speech.onend = () => {
        if (token !== generation || mode !== "playing") return;
        utterance = null; position++; speak();
      };
      speech.onerror = () => {
        if (token !== generation || mode !== "playing") return;
        utterance = null; mode = "paused";
        update("Speech was interrupted or unavailable. Try Resume, or use your device’s spoken content settings.");
      };
      try { engine.speak(speech); }
      catch { utterance = null; mode = "paused"; update("Speech could not start. Try Resume or your device’s spoken content settings."); }
    }
    scope.addEventListener("change", () => reset("Ready to listen."));
    speed.addEventListener("change", () => {
      if (mode === "playing") { abort(); speak(); }
    });
    stopNarration = () => reset("Stopped.");
    update("Ready to listen.");
  }

  window.addEventListener("pagehide", () => stopNarration());

  function renderChapter(chapter, parts) {
    const { book, part } = chapterInfo.get(chapter.id);
    const route = readerRoute(chapter, parts);
    const { mode, section: current, paragraph, explicit } = route;
    const focused = mode === "sections";
    const count = chapter.sections.length;
    const root = "#" + chapter.id;
    main.dataset.readerView = mode;
    activeReadingChapter = chapter;
    state.lastChapter = chapter.id;
    if (!storageError) save();

    const breadcrumb = el("nav", "", main);
    breadcrumb.className = "breadcrumbs reader-crumbs";
    breadcrumb.setAttribute("aria-label", "Book location");
    link("Library", "#library", breadcrumb);
    link("Volume " + book.numeral, "#book-" + book.id, breadcrumb);
    link("Chapter contents", root + "/contents", breadcrumb);
    const opening = el("header", "", main);
    opening.className = "reader-opening";
    el("p", "VOLUME " + book.numeral + " · PART " + roman[part.number - 1], opening).className = "eyebrow";
    heading(chapterLabel(chapter), opening).className = "chapter-title";
    const minutes = chapter.sections.reduce((sum, [, prose]) => sum + readingMinutes(prose), 0);
    el("p", count + " sections · about " + minutes + " min reading", opening).className = "reader-meta";

    audioToggle.hidden = false;
    narrationPlayer(chapter, current, audioHost, mode === "contents" || mode === "review",
      () => closeAudio(true), setAudioMode);

    const controls = el("div", "", main);
    controls.className = "reader-controls";
    const jump = details("Chapter contents", controls);
    jump.className = "reader-toc";
    const toc = el("nav", "", jump);
    toc.setAttribute("aria-label", "Chapter sections");
    chapter.sections.forEach(([title, prose], i) => {
      const a = link((i + 1) + ". " + title, readingRoute(chapter, i), toc);
      el("span", readingMinutes(prose) + " min", a).className = "reader-time";
      if (focused && i === current) a.setAttribute("aria-current", "page");
    });
    link("Summary, definitions and practice", root + "/review", toc);
    const toolGroup = details("Reading & study tools", controls);
    toolGroup.className = "reader-toolbox";
    if (mode === "continuous") toolGroup.open = true;
    const actions = el("div", "", toolGroup);
    actions.className = "book-actions";
    button(mode === "continuous" ? "Read one section at a time" : "Read full chapter", actions, () => {
      rememberPosition();
      state.readerMode = mode === "continuous" ? "sections" : "continuous";
      save();
      location.hash = resumeRoute(chapter);
      if (location.hash === root) location.hash = state.readerMode === "continuous" ? root + "/continuous" : readingRoute(chapter, current);
    });
    const pin = button("", actions, () => {
      state.bookmarks[chapter.id] = !state.bookmarks[chapter.id];
      save(); updatePin(); refresh();
    });
    function updatePin() {
      pin.textContent = state.bookmarks[chapter.id] ? "Remove bookmark" : "Bookmark chapter";
      pin.setAttribute("aria-pressed", String(Boolean(state.bookmarks[chapter.id])));
    }
    updatePin();
    button("Download HTML", actions, () => exportEdition(chapter.title, [chapter], chapter.id));
    button("Print / Save PDF", actions, () => window.print());
    link("Practice this chapter", "#practice/chapter/" + chapter.id, actions);
    const obj = el("ul", "", details("Topics in this chapter", toolGroup));
    obj.setAttribute("aria-label", "Learning objectives");
    chapter.objectives.forEach(o => el("li", o, obj));

    const overview = el("section", "", main);
    overview.className = "reader-overview reader-pane" + (mode === "contents" ? "" : " reader-inactive");
    const resume = link(state.readingPositions[chapter.id] ? "Resume reading" : "Begin reading", resumeRoute(chapter) === root ? readingRoute(chapter, 0) : resumeRoute(chapter), overview);
    resume.className = "primary-link";
    heading("In this chapter", overview, "h2");
    const list = el("ol", "", overview);
    list.className = "reader-section-list";
    chapter.sections.forEach(([title, prose], i) => {
      const a = link(title, readingRoute(chapter, i), el("li", "", list));
      el("span", readingMinutes(prose) + " min", a).className = "reader-time";
    });
    link("Read the entire chapter", root + "/continuous", overview);
    link("Summary, definitions and practice", root + "/review", el("p", "", overview));

    const terms = textbookTerms(chapter), seen = new Set();
    chapter.sections.forEach(([title, prose], i) => {
      const section = el("section", "", main);
      section.className = "reader-section reader-pane" +
        (mode === "continuous" || focused && i === current ? "" : " reader-inactive");
      section.dataset.sectionIndex = String(i);
      if (focused) el("p", "SECTION " + (i + 1) + " OF " + count + " · " + readingMinutes(prose) + " MIN", section).className = "reader-section-kicker";
      const h = heading((i + 1) + ". " + title, section, "h2");
      h.id = "section-" + (i + 1);
      h.tabIndex = -1;
      textbookParagraphs(prose, section, chapter, seen);
      [...section.querySelectorAll(":scope > p:not(.reader-section-kicker)")].forEach((p, index) => {
        p.id = "section-" + (i + 1) + "-p-" + (index + 1);
        p.tabIndex = -1;
      });
      figures(chapter, i, section, "live");
      const hasExtras = (componentData[chapter.id] || []).some(spec => spec.section === i) ||
        (chapter.textbookNotes || []).some(note => note.section === i);
      const extras = focused && hasExtras ? details("Explore further · optional notes and activities", section) : section;
      if (extras !== section) extras.className = "reader-extras";
      components(chapter, i, extras, "live");
      textbookNotes(chapter, i, extras, "h3");
      window.PHILOSOPHY_EXPERIMENTS.render(chapter.id, i, section, { el, select, details });
      for (const visual of chapter.visuals || []) if (visual.section === i) renderVisual(visual, section);
    });

    const reviewPage = el("section", "", main);
    reviewPage.className = "reader-review reader-pane" + (mode === "review" || mode === "continuous" ? "" : " reader-inactive");
    chapterSummary(chapter, reviewPage);
    chapterVocabulary(terms, seen, reviewPage);
    sources(chapter, reviewPage);
    const assessment = el("section", "", reviewPage);
    heading("Optional chapter assessment", assessment, "h2");
    el("p", "Continue reading whenever you like, or revisit the ideas in this chapter with untimed multiple-choice questions.", assessment);
    const questions = selected([chapter]);
    if (questions.length) {
      const review = details("Show " + questions.length + " questions and explanations", assessment);
      questions.forEach(q => question(q, review));
    }
    if (connections[chapter.id]) {
      const list = el("ul", "", details("Related chapters and optional refreshers", reviewPage));
      connections[chapter.id].forEach(id => link(byId.get(id).title, "#" + id, el("li", "", list)));
    }
    link("Practice this chapter", "#practice/chapter/" + chapter.id, reviewPage);
    const status = el("section", "", reviewPage);
    heading("Reading progress", status, "h2");
    const progress = el("p", "", status);
    progress.id = "reading-progress";
    showMetrics(chapter, progress);
    const read = button("", status, () => {
      state.done[chapter.id] = !state.done[chapter.id];
      save(); updateRead(); refresh();
    });
    function updateRead() {
      read.textContent = state.done[chapter.id] ? "Marked read · Undo" : "Mark chapter read";
      read.setAttribute("aria-pressed", String(Boolean(state.done[chapter.id])));
    }
    updateRead();
    const confidence = select("Chapter confidence (self-rating)", [
      ["", "Unrated"], ["1", "Need a refresher"], ["2", "Can follow a worked example"],
      ["3", "Can explain the main argument"], ["4", "Can apply independently"], ["5", "Can defend against objections"]], status);
    confidence.value = state.confidence[chapter.id] || "";
    confidence.addEventListener("change", () => { state.confidence[chapter.id] = confidence.value; save(); });
    const track = allChapters(book);
    const i = track.indexOf(chapter);
    const turn = el("nav", "", main);
    turn.className = "page-turn reader-chapter-turn" + (focused || mode === "contents" ? " reader-inactive" : "");
    turn.setAttribute("aria-label", "Chapter navigation");
    if (i > 0) link("← " + track[i - 1].title, readingRoute(track[i - 1]), turn);
    link("Volume contents", "#book-" + book.id, turn);
    if (i + 1 < track.length) link(track[i + 1].title + " →", readingRoute(track[i + 1]), turn);
    if (focused) {
      const dock = el("nav", "", main);
      dock.className = "reader-dock";
      dock.setAttribute("aria-label", "Section navigation");
      link(current > 0 ? "← Previous" : "← Contents", current > 0 ? readingRoute(chapter, current - 1) : root + "/contents", dock);
      const center = el("div", "", dock);
      link((current + 1) + " / " + count, root + "/contents", center).setAttribute("aria-label", "Section " + (current + 1) + " of " + count + "; chapter contents");
      const progressBar = el("progress", "", center);
      progressBar.max = count; progressBar.value = current + 1;
      progressBar.setAttribute("aria-label", "Section position in chapter, not mastery");
      link(current + 1 < count ? "Next →" : "Review →", current + 1 < count ? readingRoute(chapter, current + 1) : root + "/review", dock);
    } else if (mode === "review") {
      link("← Last reading section", readingRoute(chapter, count - 1), reviewPage);
    }

    if (focused || mode === "continuous") {
      if (paragraph !== null) return document.getElementById("section-" + (current + 1) + "-p-" + (paragraph + 1));
      if (explicit) return document.getElementById("section-" + (current + 1));
    }
    return null;
  }

  function volume(book) {
    el("p", "VOLUME " + book.numeral, main).className = "eyebrow";
    heading(book.title).className = "book-title";
    el("p", book.subtitle, main).className = "book-subtitle";
    if (book.development) el("p", "Initial development edition with optional practice: a core sequence, an applied logic workshop and four applied courses. Recommended after Foundations; deeper expansion and independent scholarly review are pending.", main).className = "muted";
    const chapters = allChapters(book);
    const resume = chapters.find(c => c.id === state.lastChapter) || chapters.find(c => !state.done[c.id]) || chapters[0];
    const actions = el("div", "", main);
    actions.className = "book-actions";
    link("Open " + resume.title, resumeRoute(resume), actions).className = "primary-link";
    link("Volume assessment", "#practice/volume/" + book.id, actions);
    button("Download volume HTML", actions, () => exportEdition(book.title, chapters, book.id));
    editionLinks(book, main);
    for (const part of book.parts) {
      const group = details("Part " + roman[part.number - 1] + " · " + part.title, main);
      group.open = true;
      const list = el("ul", "", group);
      list.className = "chapter-list";
      part.chapters.forEach(c => {
        const li = el("li", "", list);
        link(chapterLabel(c), readingRoute(c), li);
        if (state.done[c.id]) el("span", " · Read", li).className = "muted";
      });
      link("Part assessment", "#practice/part/" + book.id + "/" + part.number, group);
    }
  }

  function library() {
    heading("Philosophy Mastery").className = "book-title";
    el("p", "An open textbook library for independent philosophical study.", main).className = "book-subtitle";
    el("p", "Part of the Noumena Open Education Initiative. Knowledge should be freely accessible. Intellectual rigor should not be a luxury.", main);
    const actions = el("div", "", main);
    actions.className = "book-actions";
    const last = byId.get(state.lastChapter);
    if (last) link("Continue " + last.title, resumeRoute(last), actions).className = "primary-link";
    link("Study pathways", "#pathways", actions);
    link("Practice and review", "#practice", actions);
    link("Download volumes", "#editions", actions);
    const shelf = el("div", "", main);
    shelf.className = "book-shelf";
    for (const book of readingOrder) {
      const card = el("section", "", shelf);
      card.className = "volume-card";
      el("p", "VOLUME " + book.numeral, card).className = "eyebrow";
      link(book.title, "#book-" + book.id, heading("", card, "h2"));
      el("p", book.subtitle, card);
      el("p", allChapters(book).length + " chapters" + (book.development ? " · Initial development edition · Recommended after Foundations" : ""), card).className = "muted";
    }
  }

  function editions() {
    heading("Download volumes");
    el("p", "Development edition " + release, main).className = "muted";
    el("p", "Published PDF and EPUB 3 files contain readings, figures and practice with explanations. HTML downloads are generated from the current reader. Volumes still in development may have HTML only.", main);
    for (const book of books) {
      const section = el("section", "", main);
      heading(book.title, section, "h2");
      editionLinks(book, section);
      button("Download HTML", section, () => exportEdition(book.title, allChapters(book), book.id));
    }
  }

  function editionLinks(book, parent) {
    if (book.development) {
      el("p", "Current standalone HTML is available. Packaged PDF and EPUB editions are not yet published.", parent).className = "muted";
      return;
    }
    const group = el("div", "", parent);
    group.className = "book-actions";
    for (const [format, suffix] of [["PDF", "pdf"], ["EPUB 3", "epub"]]) {
      const anchor = link("Download " + format, "./downloads/" + book.id + "." + suffix, group);
      anchor.download = book.id + "." + suffix;
      anchor.setAttribute("aria-label", "Download " + format + " · " + book.title);
    }
  }

  const pathways = [
    ["comprehensive", "Comprehensive philosophical study", ["intro-03"], readingOrder.flatMap(allChapters).filter(c => !c.id.startsWith("intro-")).map(c => c.id)],
    ["critical-thinking", "Critical thinking and rational inquiry", ["intro-02", "intro-04"], allChapters(books.find(b => b.id === "critical-thinking")).map(c => c.id)],
    ["logic", "Formal logic and analytical reasoning", ["intro-04"], ["adv-logic-01", "adv-logic-02", "adv-logic-03", "adv-logic-04", "adv-logic-05", "adv-logic-06", "adv-logic-07"]],
    ["ethics", "Advanced ethics and metaethics", ["adv-method-03"], ["adv-metaethics-01", "adv-normative-02", "adv-normative-01", "adv-bioethics-01", "adv-bioethics-02", "adv-politics-01"]],
    ["language", "Language and interpretation", ["adv-method-01"], ["adv-language-02", "adv-language-01", "adv-kant-02", "adv-law-02"]],
    ["knowledge", "Epistemology and metaphysics", ["intro-09", "intro-12"], ["adv-epistemology-01", "adv-socialep-01", "adv-indian-01", "adv-logic-06", "adv-metaphysics-01", "adv-metaphysics-02"]],
    ["law", "Law and legal reasoning", ["adv-method-01"], ["adv-law-01", "adv-law-02", "adv-language-02", "adv-politics-01"]],
    ["governance", "AI ethics and governance", ["adv-socialep-01"], ["adv-ai-01", "adv-ai-02", "adv-bioethics-01", "adv-african-01"]],
    ["mind", "Mind and artificial intelligence", ["intro-07"], ["adv-mind-01", "adv-phenomenology-01", "adv-language-02", "adv-ai-01"]],
    ["history", "History of philosophy", ["intro-05"], ["adv-ancient-01", "adv-ancient-02", "adv-chinese-01", "adv-indian-01", "adv-medieval-01", "adv-earlymodern-01", "adv-kant-01", "adv-kant-02", "adv-phenomenology-01"]],
    ["comparative", "Comparative philosophical traditions", ["adv-method-01"], ["adv-chinese-01", "adv-indian-01", "adv-comparative-01", "adv-medieval-01", "adv-african-01"]],
    ["teaching", "College-level philosophy teaching", ["intro-06"], ["adv-education-01", "adv-method-02", "adv-socialep-01", "adv-aesthetics-01", "adv-research-02"]],
    ["scholarship", "Advanced philosophical scholarship", ["adv-method-02"], ["adv-method-03", "adv-research-01", "adv-research-02", "adv-socialep-01"]]
  ];

  function routes() {
    heading("Study pathways");
    el("p", "Open any chapter directly or follow a sequence. The first correct response schedules a one-day review. Correct responses at the scheduled times extend review to 3, 7, 14 and 30 days.", main);
    for (const [slug, name, prerequisites, ids] of pathways) {
      const group = details(name, main);
      const prep = el("p", "Optional preparation: ", group);
      prerequisites.forEach((id, index) => {
        if (index) prep.append(", ");
        link(byId.get(id).title, "#" + id, prep);
      });
      const list = el("ol", "", group);
      ids.forEach(id => link(byId.get(id).title, "#" + id, el("li", "", list)));
      link("Practice this pathway", "#practice/pathway/" + slug, group);
    }
  }

  function practice(parts) {
    heading("Practice and review");
    const attempts = q => state.attempts[q.id] || [];
    const sets = [
      ["diagnostic", "Optional diagnostic"], ["cross", "Cross-disciplinary practice"],
      ["unfamiliar", "Unseen cumulative questions"],
      ["due", "Due for spaced review"], ["incorrect", "Review missed questions"], ["bookmarked", "Bookmarked questions"]
    ];
    if (!parts[0]) {
      el("p", "Choose a practice set or open a chapter, part or volume assessment from its textbook.", main);
      const list = el("ul", "", main);
      for (const [id, title] of sets) link(title, "#practice/" + id, el("li", "", list));
      const attempted = bank.filter(q => attempts(q).length);
      const due = attempted.filter(q => study.schedule(attempts(q)).due <= Date.now());
      if (due.length) link("Continue with due review", "#practice/due", main);
      else link("Try unseen cumulative questions", "#practice/unfamiliar", main);
      if (state.showScores !== false) conceptEvidence(attempted, attempts);
      return;
    }
    const [mode, id, part] = parts;
    const book = books.find(b => b.id === id);
    const pathway = pathways.find(([slug]) => slug === id);
    const chapter = byId.get(id);
    const bookPart = book?.parts.find(p => String(p.number) === part);
    const mixed = () => bank.filter(q => q.cross);
    const set = {
      diagnostic: () => books.flatMap(b => {
        const chapters = allChapters(b);
        const questions = selected(chapters.filter(c => !c.id.startsWith("intro-")));
        return (questions.length ? questions : selected(chapters)).filter(q => q.cumulative).slice(0, 2);
      }),
      cross: mixed,
      unfamiliar: () => bank.filter(q => q.cumulative && !attempts(q).length && !Number.isInteger(state.answers[q.id])),
      pathway: () => pathway ? selected(pathway[3].map(id => byId.get(id))).filter(q => q.cumulative) : [],
      due: () => bank.filter(q => attempts(q).length && study.schedule(attempts(q)).due <= Date.now()),
      incorrect: () => bank.filter(q => attempts(q).at(-1)?.correct === false),
      bookmarked: () => bank.filter(q => state.questionBookmarks[q.id]),
      chapter: () => chapter ? selected([chapter]) : [],
      volume: () => book ? selected(allChapters(book)) : [],
      part: () => bookPart ? selected(bookPart.chapters) : []
    };
    link("All practice sets", "#practice", main);
    const name = sets.find(([slug]) => slug === mode)?.[1] || pathway?.[1] || chapter?.title || bookPart?.title || book?.title;
    heading(name || "Practice set", main, "h2");
    const questions = Object.hasOwn(set, mode) ? set[mode]() : [];
    if (!questions.length) {
      el("p", "There are no questions in this set.", main);
      return;
    }
    if (["due", "incorrect"].includes(mode)) {
      const review = [...new Set(questions.map(q => q.concept))];
      el("p", "Review concepts: " + review.slice(0, 8).join(", "), main);
    }
    const difficulty = select("Difficulty", [["all", "All levels"], ["foundational", "Foundational"],
      ["intermediate", "Intermediate"], ["advanced", "Advanced"]], main);
    const area = el("section", "", main);
    let start = 0;
    function show() {
      area.replaceChildren();
      const filtered = questions.filter(q => difficulty.value === "all" || q.difficulty === difficulty.value);
      el("p", filtered.length ? (start + 1) + "–" + Math.min(start + 10, filtered.length) +
        " of " + filtered.length + " questions" : "No items at this level.", area);
      filtered.slice(start, start + 10).forEach(q => question(q, area));
      const page = el("div", "", area);
      function move(delta) {
        start += delta;
        show();
        area.tabIndex = -1;
        area.focus();
      }
      if (start) button("Previous questions", page, () => move(-10));
      if (start + 10 < filtered.length) button("Next questions", page, () => move(10));
    }
    difficulty.addEventListener("change", () => { start = 0; show(); });
    show();
  }

  function conceptEvidence(attempted, attempts) {
    if (!attempted.length) return;
    const concepts = new Map();
    for (const q of attempted) {
      const group = concepts.get(q.concept) || [];
      group.push(q);
      concepts.set(q.concept, group);
    }
    const section = details("Evidence by concept", main);
    renderVisual({
      caption: "Attempted questions, grouped by concept",
      columns: ["Concept", "First attempt", "Latest retry", "Delayed recall"],
      rows: [...concepts].sort(([a], [b]) => a.localeCompare(b)).map(([name, group]) => {
        const histories = group.map(attempts);
        const retries = histories.filter(a => a.length > 1);
        return [name, histories.filter(a => a[0].correct).length + "/" + histories.length,
          retries.length ? retries.filter(a => a.at(-1).correct).length + "/" + retries.length : "—",
          String(histories.filter(a => study.schedule(a).retained).length)];
      }),
      alternative: "First attempts and the most recent retry are counted separately. Delayed recall requires a correct response after a scheduled wait."
    }, section);
  }

  function records() {
    heading("Progress and backups");
    const display = el("input", "", el("label", "Show assessment scores ", main));
    display.type = "checkbox";
    display.checked = state.showScores !== false;
    display.addEventListener("change", () => {
      state.showScores = display.checked;
      save();
    });
    el("p", "Records are stored in this browser. Restoring a backup combines records and uses the imported value when the same saved note or preference exists in both copies.", main);
    button("Download progress backup", main, () => download("philosophy-mastery-progress.json",
      JSON.stringify({ format: "philosophy-mastery", version: 1, state }, null, 2), "application/json"));
    const file = el("input", "", el("label", "Choose a backup to restore ", main));
    file.type = "file";
    file.accept = ".json,application/json";
    const status = el("p", "", main);
    status.setAttribute("role", "status");
    button("Restore selected backup", main, async () => {
      if (!file.files[0]) { status.textContent = "Choose a backup file first."; return; }
      try {
        Object.assign(state, study.restore(state, JSON.parse(await file.files[0].text())));
        const ok = save(true);
        applyPreferences();
        refresh();
        render();
        const latestStatus = document.getElementById("restore-feedback");
        latestStatus.textContent = ok ? "Backup restored." : "Backup loaded for this session.";
      } catch (error) {
        status.textContent = error instanceof SyntaxError ? "This file is not valid JSON." : error.message;
      }
    });
    status.id = "restore-feedback";
    heading("Chapter bookmarks", main, "h2");
    const bookmarks = el("ul", "", main);
    lessons.filter(c => state.bookmarks[c.id]).forEach(c => link(c.title, readingRoute(c), el("li", "", bookmarks)));
    if (!bookmarks.children.length) el("p", "No bookmarked chapters yet.", main);
    legacyNotes(details("Previously saved notes and maps", main));
    const archive = details("Earlier assessment records", main);
    el("p", "Questions replaced during editorial revision are retained here when they have saved answers or bookmarks. They are excluded from current practice and mastery totals. Your original records remain in backups.", archive);
    let archivedCount = 0;
    for (const chapter of lessons) for (const q of chapter.retiredChecks || []) {
      const attempts = state.attempts[q.id] || [];
      const previous = state.answers[q.id];
      if (!attempts.length && !Number.isInteger(previous) && !state.questionBookmarks[q.id]) continue;
      archivedCount++;
      const record = details(chapter.title + " · " + q.question, archive);
      record.dataset.archivedQuestion = q.id;
      if (state.questionBookmarks[q.id]) el("p", "Previously bookmarked question", record);
      const entries = attempts.length ? attempts : Number.isInteger(previous) ? [{ choice: previous }] : [];
      for (const [i, attempt] of entries.entries()) {
        const label = q.options[attempt.choice] ?? "Unavailable choice";
        el("p", "Recorded answer " + (i + 1) + ": " + label, record);
        if (state.showScores !== false && typeof attempt.correct === "boolean")
          el("p", "Originally recorded as " + (attempt.correct ? "correct" : "incorrect") + ".", record);
      }
      el("p", "Original explanation: " + q.feedback[q.answer], record);
    }
    if (!archivedCount) el("p", "No saved records for replaced questions.", archive);
  }

  function legacyNotes(parent) {
    let count = 0;
    for (const chapter of lessons) {
      const values = [state.notes[chapter.id], state.readingNotes[chapter.id]].filter(Boolean);
      if (!values.length) continue;
      count++;
      const group = details(chapter.title, parent);
      for (const value of values) el("p", String(value), group).className = "preserved-note";
    }
    const map = Object.entries(state.map);
    if (map.length) {
      const group = details("Saved argument map", parent);
      const labels = { p1: "First premise", p2: "Second premise", conclusion: "Conclusion",
        relation: "Premise relationship", objection: "Objection", reply: "Reply" };
      const list = el("dl", "", group);
      for (const [name, value] of map) {
        el("dt", Object.hasOwn(labels, name) ? labels[name] : name, list);
        el("dd", String(value), list).className = "preserved-note";
      }
    }
    if (!count && !map.length) el("p", "No saved notes or maps.", parent);
  }

  function exportEdition(title, chapters, slug, emit = true) {
    const page = document.implementation.createHTMLDocument(title);
    el("meta", "", page.head).setAttribute("charset", "utf-8");
    el("meta", "", page.head).setAttribute("name", "viewport");
    page.head.querySelector('[name="viewport"]').content = "width=device-width, initial-scale=1";
    page.documentElement.lang = "en";
    el("style", `body{margin:2rem auto;padding:0 1rem;max-width:48rem;font:18px/1.65 Georgia,serif}
      aside{border-left:2px solid #888;padding-left:1rem} h1,h2,h3{line-height:1.25} a{color:#245d60} table{border-collapse:collapse;width:100%}
      th,td{border:1px solid gray;text-align:left;padding:.3rem .5rem;overflow-wrap:anywhere}
      caption,figcaption{padding:.4rem} figure{margin:1.5rem 0}
      .fig{max-width:30rem;margin:1.5rem auto} .fig img{display:block;width:100%;height:auto} .fig figcaption{font-size:.9em} @media print{
      body{font-size:11pt} article{break-before:page} h2,h3{break-after:avoid}
      figure,li{break-inside:avoid}} @media screen and (prefers-color-scheme:dark){body{background:#171e22;color:#edf2f2}a{color:#9ad5cc}} `, page.head);
    heading(title, page.body);
    el("p", "Development edition " + release, page.body);
    el("p", "Benjamin Moss · Noumena Open Education Initiative", page.body);
    el("p", "Drafted and edited with AI assistance under the author’s direction; internally checked, with independent scholarly and learner review still pending.", page.body);
    const toc = el("nav", "", page.body);
    toc.setAttribute("aria-label", "Table of contents");
    heading("Contents", toc, "h2");
    const list = el("ol", "", toc);
    for (const chapter of chapters) link(chapterLabel(chapter), "#" + chapter.id, el("li", "", list));
    link("Answer explanations", "#answer-explanations", el("li", "", list));
    for (const chapter of chapters) {
      const article = el("article", "", page.body);
      heading(chapterLabel(chapter), article, "h2").id = chapter.id;
      const terms = textbookTerms(chapter), seen = new Set();
      chapter.sections.forEach(([name, prose], i) => {
        const h = heading((i + 1) + ". " + name, article, "h3");
        h.id = chapter.id + "-section-" + (i + 1);
        textbookParagraphs(prose, article, chapter, seen);
        figures(chapter, i, article, "static");
        components(chapter, i, article, "static");
        textbookNotes(chapter, i, article, "h4", false);
        for (const visual of chapter.visuals || []) if (visual.section === i) renderVisual(visual, article);
      });
      sources(chapter, article, "h3");
      chapterSummary(chapter, article, "h3");
      chapterVocabulary(terms, seen, article, "h3");
      heading("Practice questions", article, "h3");
      for (const q of selected([chapter])) {
        el("p", q.question, article);
        const options = el("ol", "", article);
        options.type = "A";
        optionOrder(q).forEach(i => el("li", q.options[i], options));
        link("Answer and explanations", "#answer-" + q.id, article);
      }
    }
    const answerHead = heading("Answer explanations", page.body, "h2");
    answerHead.id = "answer-explanations";
    for (const chapter of chapters) {
      heading(chapterLabel(chapter), page.body, "h3");
      for (const q of selected([chapter])) {
        const stem = heading(q.question, page.body, "h4");
        stem.id = "answer-" + q.id;
        explanatoryList(q, page.body);
        link("Review " + q.concept, "#" + chapter.id + "-section-" + (q.section + 1), page.body);
      }
    }
    const colophon = el("footer", "", page.body);
    el("p", "Textbook content © Benjamin Moss. Licensed under Creative Commons Attribution 4.0 International. Reader software is licensed under MIT. Linked external works retain their own terms.", colophon);
    link("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", colophon);
    link("Source, attribution and revision history", "https://github.com/Noumena000/Philosophy-Mastery", colophon);
    const html = "<!doctype html>\n" + page.documentElement.outerHTML;
    if (emit) download(slug + ".html", html, "text/html;charset=utf-8");
    return html;
  }

  window.PHILOSOPHY_EXPORT = id => {
    const book = books.find(b => b.id === id);
    const chapter = byId.get(id);
    if (book) return exportEdition(book.title, allChapters(book), id, false);
    if (chapter) return exportEdition(chapter.title, [chapter], id, false);
    throw new Error("Unknown volume or chapter ID.");
  };

  function search() {
    heading("Search textbooks");
    const input = el("input", "", el("label", "Search chapter titles and text", main));
    input.type = "search";
    const status = el("p", "", main);
    status.setAttribute("role", "status");
    const results = el("ul", "", main);
    input.addEventListener("input", () => {
      results.replaceChildren();
      const term = input.value.trim().toLocaleLowerCase();
      if (!term) { status.textContent = ""; return; }
      const matches = lessons.filter(c => [c.title, ...c.sections.flat(2), c.readingAnalysis, c.primaryReading?.citation,
        ...(componentData[c.id] || []).map(window.PHILOSOPHY_IX.searchText)]
        .join(" ").toLocaleLowerCase().includes(term));
      status.textContent = matches.length + " matching chapters";
      for (const c of matches) {
        const section = c.sections.findIndex(entry => entry.flat().join(" ").toLocaleLowerCase().includes(term));
        link(c.title, readingRoute(c, section < 0 ? null : section), el("li", "", results));
      }
    });
  }

  function bibliography() {
    heading("Readings and bibliography");
    const primary = el("ul", "", main);
    for (const c of lessons.filter(c => c.primaryReading)) {
      const item = el("li", c.primaryReading.citation + " ", primary);
      link("Chapter reading guide", readingRoute(c) + "/review", item);
    }
    heading("Reference works", main, "h2");
    const refs = new Map();
    for (const c of lessons) for (const [title, url] of c.references) {
      if (!refs.has(url)) refs.set(url, { title, chapters: [] });
      refs.get(url).chapters.push(c);
    }
    const list = el("ul", "", main);
    for (const [url, entry] of refs) {
      const item = el("li", "", list);
      link(entry.title, url, item);
      const group = details("Related chapters", item);
      entry.chapters.forEach(c => link(c.title, readingRoute(c), el("p", "", group)));
    }
  }

  const glossaryItems = window.PHILOSOPHY_TEXTBOOK.lookupTerms || window.PHILOSOPHY_TEXTBOOK.terms;

  function glossary() {
    heading("Philosophical glossary");
    const list = el("dl", "", main);
    const filter = el("input", "", main);
    filter.type = "search"; filter.placeholder = "Search philosophical terms"; filter.setAttribute("aria-label", "Search philosophical terms");
    main.insertBefore(filter, list);
    const status = el("p", "", main);
    status.setAttribute("role", "status");
    function paint() {
    list.replaceChildren();
    let count = 0;
    for (const [term, meaning, chapter] of glossaryItems.slice().sort((a,b) => a[0].localeCompare(b[0]))) {
      if (!(term + " " + meaning).toLowerCase().includes(filter.value.toLowerCase())) continue;
      count++;
      el("dt", term, list);
      const item = el("dd", meaning + " ", list);
      link("Read " + byId.get(chapter).title, "#" + chapter, item);
    }
    status.textContent = count ? count + " terms found" : "No matching terms. Try another word or part of a definition.";
    }
    filter.addEventListener("input", paint); paint();
    link("Open recall flashcards", "#flashcards", main);
  }

  function argumentLab(id) {
    heading(id === "map" ? "Argument map" : "Reasoning laboratory");
    const chapter = byId.get("adv-method-01");
    const visual = chapter.visuals?.[0];
    if (visual) renderVisual(visual, main);
    const check = selected([chapter]).find(q => q.difficulty === "advanced") || selected([chapter])[0];
    question(check, main);
    if (Object.keys(state.map).length) link("Previously saved argument map", "#records", main);
  }

  const toggle = document.getElementById("navtoggle");
  const sidebar = document.getElementById("sidebar");
  const toolbar = document.querySelector(".toolbar");
  const mobileContents = window.matchMedia("(max-width: 850px)");
  let lockedReadingY = null;
  function positionContents() {
    const viewport = window.visualViewport;
    const bottom = Math.ceil(Math.max(0, toolbar.getBoundingClientRect().bottom) + 8);
    const visibleBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    sidebar.style.setProperty("--contents-top", bottom + "px");
    sidebar.style.setProperty("--contents-height", Math.max(1, Math.floor(visibleBottom - bottom - 12)) + "px");
  }
  function lockContentsBackground() {
    if (!mobileContents.matches || lockedReadingY !== null) return;
    rememberPosition();
    clearTimeout(scrollTimer);
    lockedReadingY = window.scrollY;
    document.body.style.setProperty("--contents-scroll-top", -lockedReadingY + "px");
    document.body.style.setProperty("--contents-toolbar-height", toolbar.getBoundingClientRect().height + "px");
    document.documentElement.classList.add("contents-lock");
  }
  function unlockContentsBackground() {
    if (lockedReadingY === null) return;
    const y = lockedReadingY;
    lockedReadingY = null;
    document.documentElement.classList.remove("contents-lock");
    document.body.style.removeProperty("--contents-scroll-top");
    document.body.style.removeProperty("--contents-toolbar-height");
    window.scrollTo(0, y);
  }
  function closeContents(restoreFocus = false) {
    const wasOpen = sidebar.classList.contains("contents-open");
    sidebar.classList.remove("contents-open");
    toggle.setAttribute("aria-expanded", "false");
    unlockContentsBackground();
    if (wasOpen && restoreFocus && mobileContents.matches) toggle.focus({ preventScroll: true });
  }
  window.addEventListener("resize", positionContents, { passive: true });
  window.addEventListener("scroll", () => {
    if (sidebar.classList.contains("contents-open")) positionContents();
  }, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(positionContents).observe(toolbar);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", positionContents, { passive: true });
    window.visualViewport.addEventListener("scroll", positionContents, { passive: true });
  }
  mobileContents.addEventListener("change", () => closeContents());

  function refresh() {
    document.getElementById("progress").textContent = lessons.filter(c => state.done[c.id]).length +
      " / " + lessons.length + " chapters marked read";
    nav.replaceChildren();
    link("All volumes", "#library", nav);
    const [current] = location.hash.slice(1).split("/");
    const active = byId.get(current);
    for (const book of readingOrder) {
      const group = details("Vol. " + book.numeral + " · " + book.title, nav);
      group.open = current === "book-" + book.id || allChapters(book).includes(active);
      link("Volume contents", "#book-" + book.id, group);
      for (const part of book.parts) {
        const sub = details("Part " + roman[part.number - 1] + " · " + part.title, group);
        sub.open = part.chapters.includes(active);
        for (const c of part.chapters) {
          const a = link((state.done[c.id] ? "✓ " : "") + (state.bookmarks[c.id] ? "★ " : "") +
            chapterLabel(c), readingRoute(c), sub);
          if (c === active) a.setAttribute("aria-current", "page");
        }
      }
    }
  }

  function render() {
    stopNarration();
    stopNarration = () => {};
    closeAudio();
    audioToggle.hidden = true;
    audioHost.replaceChildren();
    setAudioMode("idle");
    dismissDefinition(false);
    const [id, ...parts] = location.hash.slice(1).split("/");
    const chapter = byId.get(id);
    const book = books.find(b => id === "book-" + b.id);
    clearTimeout(scrollTimer);
    activeReadingChapter = null;
    delete main.dataset.readerView;
    main.replaceChildren();
    main.classList.toggle("chapter-page", Boolean(chapter));
    if (chapter) return renderChapter(chapter, parts);
    if (book) return volume(book);
    if (["", "home", "library", "catalog", "advanced"].includes(id)) return library();
    if (id === "search") return search();
    if (id === "practice") return practice(parts);
    if (id === "pathways") return routes();
    if (id === "editions") return editions();
    if (id === "records") return records();
    if (id === "glossary") return glossary();
    if (id === "readings") return bibliography();
    if (id === "map" || id === "lab") return argumentLab(id);
    if (window.PHILOSOPHY_TOOLS({ el, link, button, main, state, save, render, id })) return;
    heading("Page unavailable");
    link("Open the textbook library", "#library", main);
  }

  const audioToggle = document.getElementById("audio-toggle");
  const audioHost = document.getElementById("reader-audio");
  function setAudioMode(mode) {
    audioToggle.dataset.playback = mode;
    audioToggle.setAttribute("aria-label", mode === "playing" ? "Audio — read aloud, playing" :
      mode === "paused" ? "Audio — read aloud, paused" : "Audio — read aloud");
  }
  function closeAudio(restoreFocus = false) {
    const wasOpen = !audioHost.hidden;
    audioHost.hidden = true;
    audioToggle.setAttribute("aria-expanded", "false");
    if (wasOpen && restoreFocus) audioToggle.focus({ preventScroll: true });
  }
  const settingsToggle = document.getElementById("reader-settings-toggle");
  const readerTools = document.querySelector(".reader-tools");
  audioToggle.addEventListener("click", () => {
    if (!audioHost.hidden) { closeAudio(true); return; }
    closeContents();
    readerTools.classList.remove("reader-tools-open");
    settingsToggle.setAttribute("aria-expanded", "false");
    audioHost.hidden = false;
    audioToggle.setAttribute("aria-expanded", "true");
  });
  settingsToggle.addEventListener("click", () => {
    closeAudio();
    closeContents();
    const open = readerTools.classList.toggle("reader-tools-open");
    settingsToggle.setAttribute("aria-expanded", String(open));
  });
  const size = () => Math.min(25, Math.max(15, Number(state.readingSize) || 18));
  function applyPreferences() {
    const sans = state.readingFont === "sans";
    document.documentElement.dataset.readingFont = sans ? "sans" : "serif";
    document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
    document.documentElement.style.setProperty("--reading-size", size() + "px");
    const font = document.getElementById("readingfont");
    font.textContent = sans ? "Serif" : "Sans";
    font.setAttribute("aria-label", sans ? "Serif · Switch to serif" : "Sans · Switch to sans-serif");
    document.getElementById("theme").setAttribute("aria-pressed", String(state.theme === "dark"));
  }
  function preference(id, change) {
    document.getElementById(id).addEventListener("click", () => { change(); applyPreferences(); save(); });
  }
  preference("smaller", () => { state.readingSize = Math.max(15, size() - 1); });
  preference("larger", () => { state.readingSize = Math.min(25, size() + 1); });
  preference("readingfont", () => { state.readingFont = state.readingFont === "sans" ? "serif" : "sans"; });
  preference("theme", () => { state.theme = state.theme === "dark" ? "light" : "dark"; });
  toggle.addEventListener("click", () => {
    closeAudio();
    if (sidebar.classList.contains("contents-open")) {
      closeContents(true);
      return;
    }
    readerTools.classList.remove("reader-tools-open");
    settingsToggle.setAttribute("aria-expanded", "false");
    lockContentsBackground();
    sidebar.classList.add("contents-open");
    positionContents();
    toggle.setAttribute("aria-expanded", "true");
    // Focus without moving the underlying page. The panel scrolls independently.
    const first = sidebar.querySelector("a[href], summary");
    if (first) first.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !audioHost.hidden) {
      event.preventDefault();
      closeAudio(true);
      return;
    }
    if (event.key === "Escape" && sidebar.classList.contains("contents-open")) {
      event.preventDefault();
      closeContents(true);
    }
  });
  document.addEventListener("pointerdown", event => {
    if (!audioHost.hidden && !audioHost.contains(event.target) && !audioToggle.contains(event.target)) closeAudio();
    if (sidebar.classList.contains("contents-open") &&
        !sidebar.contains(event.target) && !toggle.contains(event.target)) closeContents();
  });
  sidebar.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link && sidebar.classList.contains("contents-open")) {
      // Also close when selecting the already active route (no hashchange fires).
      closeContents(link.getAttribute("href") === location.hash);
    }
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView({ block: "start" });
  });
  function showReadingRoute(focus = false) {
    restoringPosition = true;
    const target = render();
    if (focus) (target || main).focus({ preventScroll: true });
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    requestAnimationFrame(() => { restoringPosition = false; rememberPosition(); });
  }
  window.addEventListener("hashchange", () => {
    rememberPosition();
    closeContents();
    readerTools.classList.remove("reader-tools-open");
    settingsToggle.setAttribute("aria-expanded", "false");
    refresh();
    showReadingRoute(true);
  });
  window.addEventListener("storage", event => {
    if (event.key !== key || !event.newValue) return;
    try {
      const remote = JSON.parse(event.newValue);
      Object.assign(state, study.merge(remote, study.changes(JSON.parse(persisted), state)));
      persisted = event.newValue;
    } catch { return; }
    applyPreferences();
    refresh();
  });
  applyPreferences();
  refresh();
  // On an actual reload, retain the last paragraph of the same reading section.
  // Fresh shared links still honor their explicit section/paragraph targets.
  const [initialId, ...initialParts] = location.hash.slice(1).split("/");
  const initialChapter = byId.get(initialId);
  if (initialChapter && window.performance?.getEntriesByType?.("navigation")?.[0]?.type === "reload") {
    const route = readerRoute(initialChapter, initialParts);
    const saved = state.readingPositions[initialId];
    const isReading = route.mode === "sections" || route.mode === "continuous";
    if (isReading && saved && (route.mode === "continuous" || saved.section === route.section)) {
      const restored = resumeRoute(initialChapter);
      if (restored !== readingRoute(initialChapter)) {
        const parts = restored.slice(1).split("/").slice(1);
        if (route.mode === "continuous" && parts[0] !== "continuous") parts.unshift("continuous");
        if (route.mode === "sections" && parts[0] === "continuous") parts.shift();
        history.replaceState(null, "", readingRoute(initialChapter) + "/" + parts.join("/"));
      }
    }
  }
  showReadingRoute();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./offline.js").catch(() => {});
  }
})();

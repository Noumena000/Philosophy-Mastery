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

  // A chapter URL always remains a valid entry point. Existing section URLs are unchanged.
  const compactReader = window.matchMedia("(max-width: 850px)");
  function readerMode() {
    return ["sections", "continuous"].includes(state.readerMode) ? state.readerMode :
      (compactReader.matches ? "sections" : "continuous");
  }
  function sectionMinutes(prose) {
    return Math.max(1, Math.ceil((Array.isArray(prose) ? prose.join(" ") : prose).trim().split(/\s+/).length / 190));
  }
  function resumeRoute(chapter) {
    return state.readingPositions?.[chapter.id] ? readingRoute(chapter) + "/resume" : readingRoute(chapter);
  }
  let activeReader = null, readingTimer;
  function rememberPosition(index, paragraph) {
    if (!activeReader || storageError) return;
    const id = activeReader.chapter.id;
    const old = state.readingPositions[id];
    if (old?.section === index && old?.paragraph === paragraph) return;
    state.readingPositions[id] = { section: index, paragraph };
    save();
  }
  function captureReadingPosition() {
    if (!activeReader) return;
    const marker = document.querySelector(".toolbar").getBoundingClientRect().bottom + 20;
    const index = activeReader.sections.findIndex(section => {
      if (section.classList.contains("is-inactive")) return false;
      const rect = section.getBoundingClientRect();
      return rect.top <= marker && rect.bottom > marker;
    });
    if (index < 0) return;
    const paragraphs = [...activeReader.sections[index].querySelectorAll(":scope > p")];
    let paragraph = -1;
    paragraphs.forEach((p, i) => { if (p.getBoundingClientRect().top <= marker) paragraph = i; });
    rememberPosition(index, paragraph);
  }
  window.addEventListener("scroll", () => {
    clearTimeout(readingTimer);
    readingTimer = setTimeout(captureReadingPosition, 180);
  }, { passive: true });
  window.addEventListener("pagehide", captureReadingPosition);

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
    if (chapter.navigation?.length) {
      heading("Continue reading", parent, level);
      const next = el("ul", "", parent);
      chapter.navigation.forEach(([title, href]) => link(title, href, el("li", "", next)));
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

  function textbookParagraphs(content, parent, chapter, seen) {
    for (const prose of Array.isArray(content) ? content : [content]) {
      const p = el("p", "", parent);
      let offset = 0;
      for (const { index, text, term } of window.PHILOSOPHY_TEXTBOOK.introductions(chapter, prose, seen)) {
        p.append(parent.ownerDocument.createTextNode(prose.slice(offset, index)));
        el("strong", text, p);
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
    if (printNotes.length) return;
    printNotes = [...document.querySelectorAll(".textbook-note details:not([open]), .ix-text:not([open])")];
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
    const list = el("dl", "", parent);
    for (const [term, meaning] of relevant.sort((a,b) => a[0].localeCompare(b[0]))) {
      el("dt", term, list); el("dd", meaning, list);
    }
  }

  function renderChapter(chapter, sectionTarget) {
    const { book, part } = chapterInfo.get(chapter.id);
    const track = allChapters(book);
    const chapterIndex = track.indexOf(chapter);
    const count = chapter.sections.length;
    const saved = state.readingPositions[chapter.id];
    const validSaved = Number.isInteger(saved?.section) && saved.section >= 0 && saved.section < count;
    const resume = sectionTarget === "resume" && validSaved;
    const match = /^section-(\d+)$/.exec(sectionTarget || "");
    const requested = match ? Number(match[1]) - 1 : -1;
    const explicit = requested >= 0 && requested < count;
    const index = resume ? saved.section : explicit ? requested : 0;
    const overview = sectionTarget === "contents";
    const endPage = sectionTarget === "endmatter";
    const paged = readerMode() === "sections" || overview;
    main.classList.toggle("section-reader", paged);
    main.classList.toggle("reader-overview", overview);
    state.lastChapter = chapter.id;
    if (!storageError) save();

    const breadcrumb = el("nav", "", main);
    breadcrumb.className = "breadcrumbs reader-breadcrumbs";
    breadcrumb.setAttribute("aria-label", "Book location");
    link("Library", "#library", breadcrumb);
    link(book.title, "#book-" + book.id, breadcrumb);
    const cover = el("header", "", main);
    cover.className = "chapter-opening";
    el("p", "VOLUME " + book.numeral + " · PART " + roman[part.number - 1], cover).className = "eyebrow";
    el("p", "Chapter " + (chapterIndex + 1), cover).className = "chapter-number";
    const title = heading("", cover);
    title.className = "chapter-title";
    el("span", chapterInfo.get(chapter.id).number + " · ", title).className = "reader-legacy-number";
    title.append(document.createTextNode(chapter.title));
    // Preserve existing part label for the full reading edition.
    el("p", part.title, cover).className = "chapter-part";
    const total = chapter.sections.reduce((sum, [, prose]) => sum + sectionMinutes(prose), 0);
    el("p", count + " sections · about " + total + " min", cover).className = "chapter-time";

    const controls = el("nav", "", main);
    controls.className = "section-controls";
    controls.setAttribute("aria-label", "Reader controls");
    link(overview ? "Start reading" : "Chapter contents", overview ? readingRoute(chapter, 0) : readingRoute(chapter) + "/contents", controls);
    if (overview && validSaved) link("Resume reading", resumeRoute(chapter), controls);
    const mode = button(readerMode() === "sections" ? "Read continuously" : "Read by section", controls, () => {
      captureReadingPosition();
      state.readerMode = readerMode() === "sections" ? "continuous" : "sections";
      save();
      const position = state.readingPositions[chapter.id];
      const route = overview ? readingRoute(chapter, 0) : endPage ? readingRoute(chapter) + "/endmatter" :
        position ? resumeRoute(chapter) : readingRoute(chapter, index);
      if (location.hash === route) {
        const target = render();
        finishReaderNavigation(target, true);
      } else location.hash = route;
    });
    mode.className = "reader-mode-toggle";
    const tools = details("Chapter tools", main);
    tools.className = "chapter-tools";
    const actions = el("div", "", tools);
    actions.className = "book-actions";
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
    const jump = details("Chapter contents", main);
    jump.className = "chapter-section-list";
    jump.tabIndex = -1;
    jump.open = overview;
    const toc = el("nav", "", jump);
    toc.setAttribute("aria-label", "Chapter sections");
    chapter.sections.forEach(([name, prose], i) => {
      const a = link("", readingRoute(chapter, i), toc);
      a.className = "chapter-section-link";
      el("span", (i + 1) + ".", a).className = "section-index";
      el("span", name, a);
      el("small", sectionMinutes(prose) + " min", a);
      if (!overview && !endPage && i === index) a.setAttribute("aria-current", "location");
    });
    link("Summary, definitions and references", readingRoute(chapter) + "/endmatter", toc);
    link("Chapter assessment", "#practice/chapter/" + chapter.id, toc);
    const objectives = details("Topics in this chapter", tools);
    const obj = el("ul", "", objectives);
    obj.setAttribute("aria-label", "Learning objectives");
    chapter.objectives.forEach(o => el("li", o, obj));

    const terms = textbookTerms(chapter), seen = new Set(), sections = [];
    chapter.sections.forEach(([name, prose], i) => {
      const section = el("section", "", main);
      sections.push(section);
      section.className = "reader-section";
      if (overview || (paged && (endPage || i !== index))) section.classList.add("is-inactive");
      const meta = el("div", "", section);
      meta.className = "section-meta";
      el("span", "Section " + (i + 1) + " of " + count, meta);
      el("span", "About " + sectionMinutes(prose) + " min", meta);
      const h = heading((i + 1) + ". " + name, section, "h2");
      h.id = "section-" + (i + 1);
      h.tabIndex = -1;
      textbookParagraphs(prose, section, chapter, seen);
      const extras = el("div", "", section);
      extras.className = "reader-extras";
      components(chapter, i, extras, "live");
      textbookNotes(chapter, i, extras, "h3");
      window.PHILOSOPHY_EXPERIMENTS.render(chapter.id, i, extras, { el, select, details });
      for (const visual of chapter.visuals || []) if (visual.section === i) renderVisual(visual, extras);
      // A section is a reading page, not a new assessment unit.
    });
    const endmatter = el("section", "", main);
    endmatter.id = "chapter-endmatter";
    endmatter.tabIndex = -1;
    endmatter.className = "reader-endmatter";
    if (overview || (paged && !endPage)) endmatter.classList.add("is-inactive");
    heading("Chapter review and further reading", endmatter, "h2").className = "endmatter-title";
    sources(chapter, endmatter);
    chapterSummary(chapter, endmatter);
    chapterVocabulary(terms, seen, endmatter);
    const assessment = el("section", "", endmatter);
    heading("Optional chapter assessment", assessment, "h2");
    el("p", "Continue reading whenever you like, or revisit the ideas in this chapter with untimed multiple-choice questions.", assessment);
    const questions = selected([chapter]);
    if (questions.length) {
      const review = details("Show " + questions.length + " questions and explanations", assessment);
      questions.forEach(q => question(q, review));
    }
    if (connections[chapter.id]) {
      const list = el("ul", "", details("Related chapters and optional refreshers", endmatter));
      connections[chapter.id].forEach(id => link(byId.get(id).title, "#" + id, el("li", "", list)));
    }
    link("Practice this chapter", "#practice/chapter/" + chapter.id, endmatter);
    const status = el("section", "", endmatter);
    heading("Reading progress", status, "h2");
    const progress = el("p", "", status);
    progress.id = "reading-progress";
    showMetrics(chapter, progress);
    const read = button("", status, () => {
      state.done[chapter.id] = !state.done[chapter.id];
      save();
      updateRead();
      refresh();
    });
    function updateRead() {
      read.textContent = state.done[chapter.id] ? "Marked read · Undo" : "Mark chapter read";
      read.setAttribute("aria-pressed", String(Boolean(state.done[chapter.id])));
    }
    updateRead();
    const confidence = select("Chapter confidence (self-rating)", [
      ["", "Unrated"], ["1", "Need a refresher"], ["2", "Can follow a worked example"],
      ["3", "Can explain the main argument"], ["4", "Can apply independently"],
      ["5", "Can defend against objections"]], status);
    confidence.value = state.confidence[chapter.id] || "";
    confidence.addEventListener("change", () => {
      state.confidence[chapter.id] = confidence.value;
      save();
    });

    const turn = el("nav", "", main);
    turn.className = "page-turn section-turn";
    turn.setAttribute("aria-label", "Reading navigation");
    if (overview) {
      link("Start section 1 →", readingRoute(chapter, 0), turn);
    } else if (paged && !endPage) {
      link(index > 0 ? "← Previous section" : "← Chapter contents",
        index > 0 ? readingRoute(chapter, index - 1) : readingRoute(chapter) + "/contents", turn);
      el("span", (index + 1) + " / " + count, turn).className = "section-count";
      link(index + 1 < count ? "Next section →" : "Chapter review →",
        index + 1 < count ? readingRoute(chapter, index + 1) : readingRoute(chapter) + "/endmatter", turn);
    } else {
      if (paged) link("← Last section", readingRoute(chapter, count - 1), turn);
      else if (chapterIndex > 0) link("← " + track[chapterIndex - 1].title, readingRoute(track[chapterIndex - 1]), turn);
      link("Volume contents", "#book-" + book.id, turn);
      if (chapterIndex + 1 < track.length) link(track[chapterIndex + 1].title + " →", readingRoute(track[chapterIndex + 1]), turn);
    }
    if (paged && !overview && !endPage) {
      const progress = el("progress", "", turn);
      progress.className = "section-progress";
      progress.max = count;
      progress.value = index + 1;
      progress.setAttribute("aria-label", "Section " + (index + 1) + " of " + count);
    }
    if (!overview && !endPage) {
      activeReader = { chapter, sections };
      if (paged && !resume) rememberPosition(index, -1);
    }
    if (overview) return jump;
    if (endPage) return endmatter;
    if (resume && Number.isInteger(saved.paragraph) && saved.paragraph >= 0) {
      const p = sections[index].querySelectorAll(":scope > p")[saved.paragraph];
      if (p) { p.tabIndex = -1; return p; }
    }
    return explicit || resume ? document.getElementById("section-" + (index + 1)) : null;
  }

  function volume(book) {
    el("p", "VOLUME " + book.numeral, main).className = "eyebrow";
    heading(book.title).className = "book-title";
    el("p", book.subtitle, main).className = "book-subtitle";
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
    for (const book of books) {
      const card = el("section", "", shelf);
      card.className = "volume-card";
      el("p", "VOLUME " + book.numeral, card).className = "eyebrow";
      link(book.title, "#book-" + book.id, heading("", card, "h2"));
      el("p", book.subtitle, card);
      el("p", allChapters(book).length + " chapters", card).className = "muted";
    }
  }

  function editions() {
    heading("Download volumes");
    el("p", "Development edition " + release, main).className = "muted";
    el("p", "The PDF and EPUB 3 files contain the readings, figures and practice with explanations. HTML downloads are generated from the current reader.", main);
    for (const book of books) {
      const section = el("section", "", main);
      heading(book.title, section, "h2");
      editionLinks(book, section);
      button("Download HTML", section, () => exportEdition(book.title, allChapters(book), book.id));
    }
  }

  function editionLinks(book, parent) {
    const group = el("div", "", parent);
    group.className = "book-actions";
    for (const [format, suffix] of [["PDF", "pdf"], ["EPUB 3", "epub"]]) {
      const anchor = link("Download " + format, "./downloads/" + book.id + "." + suffix, group);
      anchor.download = book.id + "." + suffix;
      anchor.setAttribute("aria-label", "Download " + format + " · " + book.title);
    }
  }

  const pathways = [
    ["comprehensive", "Comprehensive philosophical study", ["intro-03"], books.flatMap(allChapters).filter(c => !c.id.startsWith("intro-")).map(c => c.id)],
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
      caption,figcaption{padding:.4rem} figure{margin:1.5rem 0} @media print{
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
      link("Chapter reading guide", readingRoute(c) + "/endmatter", item);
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

  const glossaryItems = window.PHILOSOPHY_TEXTBOOK.terms;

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
  function closeContents() {
    sidebar.classList.remove("contents-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function refresh() {
    document.getElementById("progress").textContent = lessons.filter(c => state.done[c.id]).length +
      " / " + lessons.length + " chapters marked read";
    nav.replaceChildren();
    link("All volumes", "#library", nav);
    const [current] = location.hash.slice(1).split("/");
    const active = byId.get(current);
    for (const book of books) {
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
    const [id, ...parts] = location.hash.slice(1).split("/");
    const chapter = byId.get(id);
    const book = books.find(b => id === "book-" + b.id);
    clearTimeout(readingTimer);
    activeReader = null;
    main.replaceChildren();
    main.classList.remove("section-reader", "reader-overview");
    main.classList.toggle("chapter-page", Boolean(chapter));
    if (chapter) return renderChapter(chapter, parts[0]);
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
  const prefs = document.getElementById("readerprefs");
  const readerTools = document.getElementById("reader-tools");
  function closeReaderPreferences() {
    readerTools.classList.remove("preferences-open");
    prefs.setAttribute("aria-expanded", "false");
  }
  prefs.addEventListener("click", () => {
    const open = readerTools.classList.toggle("preferences-open");
    prefs.setAttribute("aria-expanded", String(open));
  });
  toggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("contents-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView({ block: "start" });
  });
  function finishReaderNavigation(target, focus) {
    if (focus) (target || main).focus({ preventScroll: true });
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", () => {
    captureReadingPosition();
    closeContents();
    closeReaderPreferences();
    refresh();
    finishReaderNavigation(render(), true);
  });
  compactReader.addEventListener("change", () => {
    if (state.readerMode || !byId.has(location.hash.slice(1).split("/")[0])) return;
    captureReadingPosition();
    const [id, route] = location.hash.slice(1).split("/");
    const chapter = byId.get(id);
    if (!route && state.readingPositions[chapter.id]) history.replaceState(null, "", resumeRoute(chapter));
    finishReaderNavigation(render(), false);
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
  // Refreshing a section should resume its paragraph, while an explicit shared link starts at its heading.
  const [initialId, initialRoute] = location.hash.slice(1).split("/");
  const initialChapter = byId.get(initialId);
  const initialPosition = state.readingPositions[initialId];
  if (initialChapter && window.performance?.getEntriesByType?.("navigation")?.[0]?.type === "reload" &&
      initialPosition && (!initialRoute || initialRoute === "section-" + (initialPosition.section + 1))) {
    history.replaceState(null, "", resumeRoute(initialChapter));
  }
  finishReaderNavigation(render(), false);
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./offline.js").catch(() => {});
  }
})();

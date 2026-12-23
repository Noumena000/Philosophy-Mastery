# Teaching components

Philosophy Mastery is a textbook, not a reference work. Some ideas are easier to grasp by doing something with them: stepping through an argument, sorting examples, varying a case, comparing theories. The components in `interactives.js` do that. They run entirely in the browser, call no service, store nothing and score nothing.

A component earns its place only if it teaches something the surrounding prose cannot do as well. Do not add one to a chapter to make it look interactive, and do not use the same component everywhere. A chapter with no good use for one gets none.

## Files

| File | Role |
|---|---|
| `interactives.js` | The engine and renderers. Exposes `window.PHILOSOPHY_IX`. |
| `interactives-data.js` | The specifications, keyed by chapter ID: `window.PHILOSOPHY_INTERACTIVES`. Edit this to add or change a component. |
| `app.js` | `components()` places each specification after the section's prose, in the reader and in exports. |
| `styles.css` | The `.ix*` block at the end. |
| `tests/interactives.test.cjs` | Validates every specification and every truth table. |
| `tests/interactives_browser.py` | Operates every component in Chromium (desktop and phone, light and dark), checks overflow, keyboard focus, and the static export. |

A specification has `id` (unique, starting with the chapter ID), `type`, `section` (zero-based), `title` and `lead`, plus fields for its type. `PHILOSOPHY_IX.validate` reports every missing or inconsistent field, and `app.js` skips (and logs) any specification that fails it.

## Types

| Type | Use it when | Fields |
|---|---|---|
| `layers` | A hard idea benefits from intuitive, standard and advanced versions. | `levels[{label, hint?, prose[]}]` (at least 2) |
| `argument` | A named argument should be seen as premises, an unstated premise, a conclusion and the places where replies push back. | `premises[{id, text, implicit?, challenge}]`, `conclusion{text}`, `replies[{name, text, target}]` (target is a premise id) |
| `matrix` | Competing theories should be compared case by case. | `cols[{id, label}]`, `rows[{label, scenario, cells{colId:{verdict, why, tone?}}}]` |
| `grid` | An abstract distinction is best learned by sorting examples. | `cols[]`, `rows[]` (one row may be `[""]`), `items[{text, where:[[r,c]…], why, hint, notes?}]` (at least 3) |
| `thought` | A thought experiment should be varied one feature at a time. | `stages[{text, question, choices[{label, reply}]}]` (at least 2), `debrief[]` |
| `timeline` | Events, texts and people need a time order and short profiles. | `items[{sort, when, label, kind: person/text/event, text, profile?{tradition, works?, ideas[]}}]` (a person needs a profile) |
| `levels` | Proportion or ordering matters (for example the Divided Line). | `items[{label, subtitle?, text, size?}]`, `stackLabel?`, `hint?`, `note?` |
| `dialectic` | A conversation's moves (proposal, objection, revision, concession, aporia) should be mapped. | `steps[{speaker, kind, text, note}]` (at least 3), `outcome?` |
| `truth` | A logical form should be tested against every valuation. | `mode: "argument"` (`premises[]`, `conclusion`, `expect{valid}`, `afterword[]`, `start?`) or `mode: "formulas"` (`formulas[]`, `expect{classes[], equivalent?}`). At most four variables. |

Formulas accept `¬ ~ !`, `∧ &`, `∨ |`, `→ ->`, `↔ <->`, parentheses and single capital letters. The engine builds the complete truth table itself; the `expect` fields exist so the test fails if the author's claim and the table disagree.

## Rules for every component

1. **Say only what the chapter says**, or what the cited literature says. Contested readings are marked as contested in the text of the component, in the same way the chapters do it. A reply is never presented as refuting a position unless the chapter says so.
2. **A static equivalent is mandatory and automatic.** Each component renders a text version (lists, tables, ordered steps, the full truth table) that appears in a "Text version of this exercise" disclosure in the reader, is opened for printing, and is the only form in the downloadable HTML, PDF and EPUB editions. It must be readable without colour, hover or scripts. Keep sentences out of narrow table cells: they wrap one word per line in print, so the static grid is a set of labelled lists.
3. **Accessible controls.** Real `button`, `input` and `select` elements; `aria-pressed` for toggles; visible focus; targets of at least 44 px; nothing depends on colour alone or on a pointer.
4. **Nothing is scored or saved.** Components do not touch `philosophy-mastery:v1` and are never part of mastery or assessment. Assessments stay untimed, single-answer multiple choice.
5. **Avoid markup the textbook tests count.** Do not use `p > strong`, `dl`/`dt`, `.textbook-note` or `.assessment-item` inside a component. The reconstruction tests count each of these.
6. **Class names:** the figure carries `ix-<type>` (for example `ix-levels`, `ix-timeline`). Never reuse a type name as an inner class: two earlier collisions silently applied layout rules to the whole figure.
7. **Offline cache:** if you add an asset, list it in `offline.js` and bump the cache name.

## Adding one

1. Read the section it will follow, then choose the type that matches the thinking the section asks for.
2. Add the specification to `interactives-data.js` under the chapter ID.
3. `node --test tests/*.cjs`, then `python3 tests/interactives_browser.py`, then the other browser suites.
4. Rebuild the editions (`python3 scripts/build_editions.py <dir>`), run `python3 tests/editions.py <dir>`, read the component in the PDF text, and install the files with a new `downloads/SHA256SUMS`.
5. Record the component, the checks actually run and the gaps in `EDITORIAL_REVIEW.md`.

## Static figures

Drawings that need no operation live in a separate kit, so that a diagram never has to pretend to be an exercise. Every chapter has at least two.

| File | Role |
|---|---|
| `figures.js` | The drawing kit: `window.PHILOSOPHY_FIGURES_KIT` (`svg`, `describe`, `render`, `validate`). All artwork is drawn here as SVG; no third-party images are used. |
| `figures-data.js` | The specifications, keyed by chapter ID. `fig(section, title, caption, drawing)`; ids are numbered in order. |
| `tests/figures.test.cjs`, `tests/figures_browser.py` | Coverage, validity, self-containment, text equivalents; then rendering, overflow and label collisions in Chromium. |

| Type | Shows | Fields |
|---|---|---|
| `flow` | Steps, with optional labelled arrows and a return path | `steps[]`, `links?[]`, `loop?` |
| `tree` | One idea divided into kinds | `root`, `kids[]`, `list?` |
| `timeline` | Dated order | `items[[when, label, note?, tone?]]` |
| `scale` | Positions between two poles | `ends[2]`, `items[[0-100, label, note?]]` |
| `quad` | Cases against questions | `cols[]`, `rows[]`, `cells[][]` |
| `nest`, `venn` | Inclusion and overlap | `rings[]`, `points?[[text, ring]]`; `a, b, onlyA, onlyB, both` |
| `lanes` | Parallel columns | `cols[[heading, items[]]]`, `list?` |
| `graph` | Support, dependence, models | `nodes{id: [x, y, text, tone, width, note]}`, `edges[[from, to, label?, "dash/both/plain/no"?]]` |
| `bars`, `dots` | Quantities from zero; countable cases | `rows[[label, value, shown?, tone?]]`, `max?`; `groups[[count, label, tone]]` |
| `art` | A drawn scene | `art` (a key in `figures.js`), `alt` |

A box is `"text"` or `["text", "note", tone]`. Tones are a main, b contrast, n neutral, k solid, x dashed (unstated, missing or rejected). The rules above on content, contested readings, markup and the offline cache apply. In addition: the caption must tell the reader what to look for and must not repeat the labels; meaning may not rest on colour alone; positions on a `scale` are a guide to emphasis, never a measurement; do not redraw a table or component the section already has. `describe` builds the text equivalent from the same data, so only `art` needs a hand-written one. Exports embed each drawing as an image with that text.

## Not yet covered

First-order model checking, modal frames, proof and tableau steppers, and a base-rate demonstration are planned (see `TEXTBOOK_AUDIT.md`) and need new engine work; the propositional engine does not do them.

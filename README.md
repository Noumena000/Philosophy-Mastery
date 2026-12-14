# Philosophy Mastery

[Open Philosophy Mastery](https://noumena000.github.io/Philosophy-Mastery/). [Critical Thinking and Rational Inquiry](https://noumena000.github.io/Philosophy-Mastery/#book-critical-thinking) is Volume II, directly after Foundations. Volume numbers follow the curriculum manifest; chapter and volume IDs remain stable. This development edition is an eight-volume textbook library for advanced independent study, with a recommended three-volume core curriculum and untimed multiple-choice practice.

- [Version 1.0 coverage and completion audit](COMPLETION.md)
- [Curriculum manifest](curriculum.js) defines the published chapter order and stable IDs.
- [Scholarly editorial register](EDITORIAL_REVIEW.md) distinguishes full reading, correction and pending review.
- [Instructional review](INSTRUCTIONAL_REVIEW.md) records the academic revision stage and remaining coverage.
- [Pedagogical standards](PEDAGOGICAL_STANDARDS.md) govern future chapters and assessments.
- [Verification record](TEST_REPORT.md) documents tests and their scope.
- [License](#license): textbook content under CC BY 4.0, code under MIT.

## Noumena Open Education Initiative

Knowledge should be freely accessible. Intellectual rigor should not be a luxury. Philosophy Mastery is being developed as an original open textbook series: connected philosophical prose, clearly introduced terminology, primary readings and substantive untimed practice. The current Chapter 1 benchmark bolds terms at their first substantive introduction and collects their definitions in a chapter section at the end, alongside a summary and optional philosopher/concept/debate notes. The searchable master glossary will grow during sequential chapter review; the full-library transformation is still in progress.

## Core Curriculum and further study

The [Core Curriculum](https://noumena000.github.io/Philosophy-Mastery/#core) consists of Volumes I–III: Foundations of Philosophical Inquiry (12 chapters), Critical Thinking and Rational Inquiry (15 chapters), and Philosophical Method and Formal Logic (10 chapters). The 37-chapter sequence develops philosophical literacy, critical reasoning and formal methods. Readers may begin at any level; further-study volumes IV–VIII remain freely accessible. Core reading progress records exposure, not mastery or an accredited credential. The core pathway also offers cumulative untimed practice.

Volume VI now includes an AI ethics and responsible technology part with four chapters on ethical foundations, algorithmic justice, autonomy and privacy, and responsibility and governance. Volume VII retains the existing philosophy of AI chapters. An AI ethics and governance study pathway connects both parts.

## Reading and practice

On phones, chapters open one reading section at a time, with previous/next navigation, estimated reading times, and a separate chapter review page. Use **Chapter contents** for the section list or **Reading & study tools** to switch to continuous reading. Desktop defaults to the full chapter. The library's Continue link resumes at the last recorded paragraph on this browser. Reading position and preferences are included in progress backups; they do not count as assessment or mastery.

The chapter, part, and volume views offer practice sets. Practice and review offers a short diagnostic, cross-disciplinary questions, difficulty filters, and queues for missed, bookmarked, and due questions. A correct answer after the scheduled interval counts as evidence of delayed recall. Marking a chapter read records exposure. Confidence is self-reported.

Progress, preferences, assessment attempts, bookmarks, and prior notes are stored in the browser. The practice page separates first attempts, retries and delayed recall by concept. The backup page lets you hide numerical scores. Use **Progress and backups** to export or restore them. A restore merges attempts and uses imported values for overlapping note and preference records. Earlier notes and maps can be read from that page. Replaced questions retain their saved answers and bookmarks in an earlier-assessment archive; they no longer count toward current mastery. Offline reading becomes available after the browser installs the service worker online.

## Teaching components

Chapters include small interactive components (argument maps, sorting tasks, theory comparisons, timelines, thought-experiment sequences, truth tables). They run in the browser, need no service, save nothing and are not part of assessment; every one has a text version that appears in printed and downloadable editions. See INTERACTIVES.md, and TEXTBOOK_AUDIT.md for the state of the whole library.

## Editions

The [edition page](https://noumena000.github.io/Philosophy-Mastery/#editions) serves PDF and EPUB 3 for the seven previously published volumes. Volume II, Critical Thinking and Rational Inquiry, is an initial online and standalone HTML development edition; packaged PDF and EPUB editions remain pending. Previously packaged volumes may retain their former numbering until rebuilt; current HTML follows the revised sequence. The current reader generates standalone HTML for every chapter and volume. A chapter can also be printed from the reader. To generate and verify files locally, install Python Playwright, Chromium and Pandoc 3, then run:

```sh
python -m playwright install chromium
python scripts/build_editions.py ./editions
python tests/editions.py ./editions
```

Append chapter or volume IDs to build a subset, for example `reasoning adv-logic-02`. For an existing Chromium installation, set `PHILOSOPHY_CHROMIUM` to its executable. Editions contain linked contents, practice with a separate answer section, instructional tables and scholarly references. External readings remain linked. Build into an untracked working directory. Publish the verified volume PDFs and EPUBs in downloads/ alongside the matching curriculum.

## Local development

```sh
python -m http.server 8000
node --test tests/*.cjs
python tests/browser.py
python tests/textbook_browser.py
```

## License

- **Textbook content** (chapter text, assessment questions, feedback, hints, glossary and flashcards, the review and planning documents, and the PDF and EPUB editions built from them) is licensed under [Creative Commons Attribution 4.0 International](LICENSE-CONTENT) (CC BY 4.0). You may share and adapt it for any purpose, including commercially, if you give credit, link to the license and indicate whether you made changes.
- **Code** (the reader application, service worker, stylesheet, and the build and test scripts) is licensed under the [MIT License](LICENSE).

Much of the textbook content is stored as data inside JavaScript files such as `lessons.js`, `advanced-lessons.js`, `revisions.js`, `rewrites.js`, `editorial.js` and `learning-tools.js`. The license follows the kind of material, not the file extension: instructional text is CC BY 4.0 and program logic is MIT. Both ask for attribution.

Suggested attribution: "Philosophy Mastery by Benjamin Moss, https://github.com/Noumena000/Philosophy-Mastery, licensed under CC BY 4.0."

Works that chapters link to, such as Stanford Encyclopedia of Philosophy entries and public-domain translations hosted elsewhere, are not included here and remain under their own terms.

Much of the drafting and editing in this repository was done with AI assistants, including Claude, under the author's direction. This is a development edition. [EDITORIAL_REVIEW.md](EDITORIAL_REVIEW.md) records what has and has not been checked, and no independent scholarly review has been performed.

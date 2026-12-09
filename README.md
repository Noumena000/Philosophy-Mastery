# Philosophy Mastery

[Open Philosophy Mastery](https://noumena000.github.io/Philosophy-Mastery/). This development edition is a seven-volume textbook library for advanced independent study, with optional foundational refreshers and untimed multiple-choice practice.

- [Curriculum manifest](curriculum.js) defines the published chapter order and stable IDs.
- [Instructional review](INSTRUCTIONAL_REVIEW.md) records the academic revision stage and remaining coverage.
- [Pedagogical standards](PEDAGOGICAL_STANDARDS.md) govern future chapters and assessments.
- [Verification record](TEST_REPORT.md) documents tests and their scope.

## Reading and practice

The chapter, part, and volume views offer practice sets. Practice and review offers a short diagnostic, cross-disciplinary questions, difficulty filters, and queues for missed, bookmarked, and due questions. A correct answer after the scheduled interval counts as evidence of delayed recall. Marking a chapter read records exposure. Confidence is self-reported.

Progress, preferences, assessment attempts, bookmarks, and prior notes are stored in the browser. Use **Progress and backups** to export or restore them. A restore merges attempts and uses imported values for overlapping note and preference records. Earlier notes and maps can be read from that page. Offline reading becomes available after the browser installs the service worker online.

## Editions

A chapter or volume can be downloaded directly as standalone HTML. A chapter can also be printed from the reader. To build standalone HTML, PDF and EPUB 3 for every volume, install Python Playwright, Chromium and Pandoc 3, then run:

```sh
python -m playwright install chromium
python scripts/build_editions.py ./editions
```

Append chapter or volume IDs to build a subset, for example `reasoning adv-logic-02`. For an existing Chromium installation, set `PHILOSOPHY_CHROMIUM` to its executable. Editions contain linked contents, practice with a separate answer section, instructional tables and scholarly references. External readings remain linked. Build outputs belong outside version control.

## Local development

```sh
python -m http.server 8000
node --test tests/*.cjs
python tests/browser.py
```

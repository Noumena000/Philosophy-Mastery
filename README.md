# Philosophy Mastery

[Open Philosophy Mastery](https://noumena000.github.io/Philosophy-Mastery/). This development edition is a seven-volume textbook library for advanced independent study, with optional foundational refreshers and untimed multiple-choice practice.

- [Version 1.0 coverage and completion audit](COMPLETION.md)
- [Curriculum manifest](curriculum.js) defines the published chapter order and stable IDs.
- [Scholarly editorial register](EDITORIAL_REVIEW.md) distinguishes full reading, correction and pending review.
- [Instructional review](INSTRUCTIONAL_REVIEW.md) records the academic revision stage and remaining coverage.
- [Pedagogical standards](PEDAGOGICAL_STANDARDS.md) govern future chapters and assessments.
- [Verification record](TEST_REPORT.md) documents tests and their scope.

## Reading and practice

The chapter, part, and volume views offer practice sets. Practice and review offers a short diagnostic, cross-disciplinary questions, difficulty filters, and queues for missed, bookmarked, and due questions. A correct answer after the scheduled interval counts as evidence of delayed recall. Marking a chapter read records exposure. Confidence is self-reported.

Progress, preferences, assessment attempts, bookmarks, and prior notes are stored in the browser. The practice page separates first attempts, retries and delayed recall by concept. The backup page lets you hide numerical scores. Use **Progress and backups** to export or restore them. A restore merges attempts and uses imported values for overlapping note and preference records. Earlier notes and maps can be read from that page. Replaced questions retain their saved answers and bookmarks in an earlier-assessment archive; they no longer count toward current mastery. Offline reading becomes available after the browser installs the service worker online.

## Editions

PDF/EPUB downloads currently represent **2026.12-editorial-1** and are labelled as earlier editions. The reader and generated HTML contain the newer **2026.12-audit-2** content. Browser and binary-release verification for this increment remain pending.

The [edition page](https://noumena000.github.io/Philosophy-Mastery/#editions) serves PDF and EPUB 3 for all seven volumes. The current reader generates standalone HTML for every chapter and volume. A chapter can also be printed from the reader. To generate and verify files locally, install Python Playwright, Chromium and Pandoc 3, then run:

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
```

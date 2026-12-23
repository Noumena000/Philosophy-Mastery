# Verification record · 2026.12-editorial-1

## December 23 · Static figures

`node --test tests/*.cjs`: 84 of 87 pass, with three failures in `tests/content.test.cjs` that also occur on unmodified main. `tests/figures_browser.py`: 225 figures in 72 chapters at 1280 and 390 px, light and dark. `browser.py`, `section_reader_browser.py` and `interactives_browser.py` stop on conditions already present on main (an edition count, a renamed link and a missing resource). Seven editions rebuilt and validated.

## December 11 · Inline philosophical dictionary

Added a shared local dictionary dialog for in-text terms in both section and continuous readers, with keyboard dismissal, focus return, responsive light/dark styling and a collapsible chapter glossary. Expanded the dictionary from 113 to 192 entries, including context-specific terms for previously uncovered chapters. Direct JavaScript execution using repository data checked 57 chapters, 291 sections and 1,116 paragraphs: 331 matches, 94 original bold anchors preserved, at least one match per chapter, no overlapping spans and exact prose reconstruction. Existing assessment data and storage schema were not changed. Added structural coverage and updated browser regression expectations; browser tests, physical iPhone, offline install and deployment have not been verified. Static HTML export continues to use plain prose and now includes expanded chapter definitions; existing prebuilt PDF/EPUB editions were not rebuilt. Offline cache bumped to edition 21. Coverage of every technical expression and semantic appropriateness of every match still require editorial review.

## December 11 · Section reader integration and follow-up

The section reader on main now also saves position before route transitions, resumes the previous paragraph on a reload of the same reading section, and links bibliography reading guides directly to chapter review. Verified JavaScript syntax and 16 direct route, reload, storage and integration checks on main. The parallel reader implementation on reader/section-navigation passed 15 simulated-DOM checks and first/last/review route rendering across 57 chapters (interactive components and browser layout not exercised); it was deliberately not merged after main acquired a competing implementation. Added reload coverage to the existing targeted Playwright test and bumped the offline cache to edition 20. The full browser test suite and live iPhone deployment remain unverified: the container could not retrieve the GitHub repository. No chapter data, assessment IDs or downloadable editions changed.

## December 11 · Section reader increment

Added responsive section navigation, chapter overview and review routes, a local per-chapter paragraph bookmark, and full-chapter reading as an option. JavaScript syntax, route calculations and storage/backup merge behavior checked directly. Added targeted browser regression coverage and adjusted existing whole-chapter checks to use explicit continuous routes. Full Chromium suites, native printing, device accessibility and live deployment remain unverified in this increment; no textbook content or release-labelled downloads changed.

## December 11 · Chapter 7 reconstruction

74/74 Node tests; whole-library, benchmark, reconstruction (intro-02 to intro-07) and component (18 in 12 chapters) browser suites passed; seven volume editions rebuilt, validated and installed byte-identical with regenerated checksums. Axe-core, screen readers and devices not checked.

## December 11 · Interactive components

70/70 Node tests (10 new in this increment; 62/62 before merging main). New tests/interactives_browser.py: 17 components in 12 chapters operated in Chromium at 1280 and 390 px, light and dark, without overflow or console errors; static text present in exports. tests/browser.py, tests/textbook_browser.py and tests/reconstruction_browser.py passed. Seven editions rebuilt, validated in a scratch directory and installed byte-identical; checksums regenerated. Axe-core, screen readers, devices and deployed checksums not checked.

## December 11 · Chapter 6 reconstruction

60/60 Node tests; whole-library, benchmark and reconstruction browser suites passed; seven volume editions rebuilt and validated. Axe-core and devices not checked.

## December 11 · Chapter 5 reconstruction

56/56 Node tests; whole-library, benchmark and reconstruction browser suites passed; seven volume editions rebuilt and validated. Axe-core and devices not checked.

## December 11 · Chapter 4 reconstruction

52/52 Node tests; whole-library, benchmark and reconstruction browser suites passed; seven volume editions rebuilt and validated; notation checked in PDF and EPUB text. Axe-core and devices not checked.

## December 11 · Chapter 3 reconstruction

48/48 Node tests; whole-library, benchmark and reconstruction browser suites passed; seven volume editions rebuilt and validated. Axe-core and devices not checked.

## December 11 · Chapter 2 reconstruction

41/41 Node tests; tests/browser.py, tests/textbook_browser.py and the new tests/intro02_browser.py passed in Chromium (desktop and 390 px, light and dark). All seven volume editions rebuilt and validated with tests/editions.py; downloads are byte-identical to the validated build. Axe-core, physical devices and deployed checksums not checked in this round.

## December 10 · 2026.12-textbook-1

Current increment: 38/38 Node tests; whole-library browser regression; benchmark keyboard, theme, viewport, glossary, export and visible-archive checks; eight axe-core WCAG A/AA combinations without violations; visually inspected desktop light and phone dark screenshots. All seven volume editions and individual Chapter 1 rebuilt and validated with tests/editions.py. Exact scope and independent-review gaps are in the leading entry of EDITORIAL_REVIEW.md. Earlier test evidence below is historical and does not describe new work.

## Current automated and internal checks

| Area | Result and scope |
|---|---|
| Structural and storage | Nine Node tests passed. They cover seven volumes, 57 chapter IDs, 299 active questions, keys, choices, section pointers, references, figures, backup merges, scheduling, concept evidence and logic/probability models. New tests preserve retired objects exactly, retain their stored records through restore, exclude retired results from active mastery, and independently enumerate the new countervaluation. |
| Chromium regression | Passed all 57 chapter routes and internal section links, search, original notes/maps, current answers, confidence, retries, bookmarks, backup restore, light/dark modes, 320/390-pixel viewports, offline reading, pathways and exports. Added a visible archive regression for the replaced intro-04-a question and its old answer/bookmark. |
| Automated accessibility | Axe-core 4.10.3 WCAG A/AA checks passed on intro-01, intro-02, intro-03, intro-04, adv-metaethics-01 and the expanded records archive, in light/dark themes at 390/1260 CSS pixels: 24 combinations. No page overflow in those checks. Desktop foundation and mobile dark metaethics screenshots were visually inspected. |
| Editions | Rebuilt HTML, tagged PDF and EPUB 3 for all seven volumes and ten affected individual chapters: intro-01/02/03/04/05/07/11, adv-metaethics-01, adv-method-02 and adv-mind-01. All 17 sets passed EPUB archive/package/spine/internal-link validation and PDF tagging checks. Volume PDF/EPUB downloads have SHA-256 checksums; individual HTML is generated by the current reader. |
| Internal academic scope | Full reading of twelve foundation chapters and metaethics. Four complete prose rewrites, an expanded Chapter 1 bank and precise corrections described in EDITORIAL_REVIEW.md. Remaining chapters have explicitly pending statuses. |

## Sources

REFERENCE_CHECKS.json records 29 distinct source destinations: 28 returned HTTP 200; the Gettier DOI resolved to the expected Oxford publisher route but returned HTTP 403 to automated access. The canonical citation remains valid; unrestricted full-text access is not claimed. Primary bibliographical and passage checks included the Apology, Crito, Euthyphro, Prior Analytics, Hume's Enquiry and Treatise, Moore's Principia Ethica and the Mackie book/section references. Mackie's official link describes a later edition and is labelled accordingly. Sources are linked, not republished. The register distinguishes source inspection from pending verification elsewhere.

HTTP success demonstrates availability only. The new chapters distinguish historical presentation, contemporary reconstruction and original examples. No independent scholarly reviewer participated. The multiple-choice keys received internal review; the tests verify structure and selected formal models, not the philosophical truth of every sentence.

## Limits and reproduction

Browser tests simulate viewports; they are not physical-device tests. Apple Books and manual screen-reader use were not tested. Automated accessibility checks are partial evidence and do not certify universal accessibility. The platform remains a development edition.

Run the commands in README.md. PHILOSOPHY_CHROMIUM may select an installed Chrome/Chromium executable. Build outputs are generated outside the repository; only the seven volume PDF/EPUB pairs and their checksums are published in downloads/. Online publication is verified separately against these assets after the deployment completes.

## Published verification

GitHub Pages deployed content commit e20ae662974159af050e32e35c9c685e2a8ee338 successfully (workflow 48307456858). Public HTTPS downloads matched local SHA-256 hashes for editorial.js, app.js, index.html, offline.js, the checksum manifest and all 14 volume PDF/EPUB files. See DEPLOYMENT_VERIFICATION.json. PDF text extraction and EPUB contents retained representative logical notation (K → T and Γ ⊨ φ) and the new philosophical sections.

The live Chromium run passed the new chapter/count assertions and the full navigation, interaction, backup, mobile, theme and export regression before its service-worker wait encountered the execution proxy's certificate handling. A separate live check using a fresh browser with the proxy certificate bypass confirmed service-worker control and reloaded the published metaethics chapter offline with all 20 questions. The bypass was confined to the test browser; the website was not changed. Curl checksum verification used normal certificate checks. No physical device or Apple Books testing is implied.


## December 17 · Read-aloud accessibility

Added native browser read-aloud for chapter prose on section, continuous, contents and review routes. Includes scope, adjustable rate, pause/resume, stop, progress/status, and an unsupported-browser fallback. Route changes cancel narration; no new saved records or academic content changes. The offline shell cache is incremented to edition 26; audio depends on the browser/device voice. Print and downloadable text editions remain text-only.

Verification: `node --check app.js`; 5/5 new deterministic speech-lifecycle tests passed; all structural tests 78/81, compared with 73/76 before implementation. Three unchanged baseline failures concern retired-question invariants, bibliography links and the historical twelve-chapter critical-thinking count. Added `tests/read_aloud_browser.py` for the real reader at 390px and 1280px with a deterministic speech engine. Both this and `tests/section_reader_browser.py` were attempted but local Chromium could not launch (missing executable binary). Browser layout, actual audible voice output and mobile background/lock-screen behavior remain unverified; no independent accessibility testing has occurred.


## December 18 · Compact audio toolbar

Moved narration into a minimized-by-default Audio control in the sticky toolbar, with a compact overlay, explicit Minimize button, Escape/outside-click dismissal, keyboard focus restoration and playback-state indication. Minimize/reopen does not cancel narration; route changes still cancel. No chapter content, study records or exports changed. Offline shell bumped to edition 27. Six deterministic narration tests pass; full structural suite 79/82, with the same three pre-existing failures. Updated mobile/desktop browser test coverage; local Chromium remains unavailable, so visual layout on physical devices remains to be verified.

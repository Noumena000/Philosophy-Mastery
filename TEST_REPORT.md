# Verification record · 2026.12-editorial-1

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
# Verification record · 2026-12-12 · Mobile Contents accessibility hardening

Updated the existing mobile Contents implementation without changing routes, chapter IDs, question IDs, the `philosophy-mastery:v1` storage key, or learner records. While the panel is open, the reading column and footer are now `inert`, keyboard focus is contained within the Contents panel, Escape restores the element that opened the panel, and the existing viewport/background scroll lock remains in place. The service-worker cache advanced from edition 25 to edition 26 so the new reader code is fetched atomically.

The repository audit found eight volumes and 15 Critical Thinking chapters; stale structural expectations were updated for that current state, including 172 active Critical Thinking questions and approved Law School parallel-study links. Node structural/content/interactive/editorial tests pass 76/76, and `git diff --check` passes. Python browser tests were updated to cover a 320/390-pixel scrolled-position menu open, inert background, focus containment, Escape close, position restoration and the eight-volume manifest, but they were not executable in this environment because the Playwright Chromium binary is not installed. No physical iOS Safari, screen-reader, deployed GitHub Pages, offline service-worker, export, or visual screenshot verification was performed in this increment.

The fallback validation is limited: direct repository data tests validate curriculum structure and assessment invariants; they do not establish psychometric validity, full WCAG conformance, or independent scholarly review. The existing published deployment and download verification records remain historical until a new deployment is made and checked.

## Assessment audit snapshot · 2026-12-12

The assembled bank contains 674 active questions across 72 chapters. Source-order answer positions are 168 / 195 / 177 / 134 / 0 for positions 0–4; the reader shuffles display order by question ID. Surface-cue diagnostics flag 305 questions whose correct option is uniquely longest, 178 whose correct option is at least 25% longer than every distractor, and 579 feedback lines under seven words. These are screening signals, not psychometric findings.

The ten benchmark chapters already covered by the assessment-quality test contain 195 questions after revision: zero correct options at least 25% longer than every distractor and zero feedback lines under seven words. For comparison, their preserved pre-revision snapshots contained 41 questions, 13 ≥25%-longer keys and 54 short feedback lines. The current Critical Thinking volume contains 172 questions: 35 uniquely-longest keys, 4 ≥25%-longer keys and 160 short feedback lines. The three applied-logic workshop chapters are particularly underdeveloped at 8 questions and roughly 700 words each; they remain a priority for a later editorial pass. No automated measure establishes question validity, absence of ambiguity, or learning effectiveness.
# Verification record · 2026-12-12 · Version 2.0 editorial apparatus and logic expansion

Added a backward-compatible editorial overlay to the assembled reader. Foundations Chapters 8–12 now have summaries and notes; Method Chapters 1–3 and Logic Chapters 1–7 have additional synthesis, transfer guidance and notes; Logic Chapter 3 has primary-reading metadata; and Critical Thinking Chapters 13–15 have expanded prose, worked examples, summaries and notes. No stable chapter IDs, question IDs, routes or storage keys were changed.

The assembled text now contains 72 chapters, approximately 113,223 instructional words, 37 summaries, 25 note-bearing chapters and primary-reading metadata for all 72 chapters. Critical Thinking Chapters 13–15 range from approximately 1,119–1,164 words; Logic Chapters 3–7 range from approximately 800–1,057 words. These are meaningful expansions but remain below the strongest chapter benchmark and require continued editorial work.

Verification: `node --check editorial.js`; `node --test tests/*.cjs` passed 76/76; assessment diagnostics regenerated from the assembled data. No browser suite, PDF/EPUB rebuild, live deployment verification, independent scholarly review or learner study was performed in this increment.

# Accessibility evaluation · 19 December 2026

Partial internal evaluation against WCAG 2.2 AA concerns. No WCAG, PDF/UA or EPUB accessibility conformance claim.

- Local Chromium regression suites exercised all chapter routes, mobile section navigation, theme, assessment, saved history, glossary, interactive controls, compact audio controls with stubbed speech, print behavior and offline reader access.
- Chromium, Firefox and WebKit at 375, 768 and 1366 CSS pixels loaded the cave chapter, the reality review, Critical Thinking 14 section 1, the portal and the Foundations HTML draft. No horizontal overflow or captured page errors in these 45 observations. Browser script logs are observational. Inspect results on every build.
- axe-core in Chromium at 375 px returned no tagged violations on those five pages for wcag2a, wcag2aa, wcag21aa and wcag22aa. This sample omits states and rules. Confirm forced colors, large text, target sizes, dialog focus, skip links, reduced motion, dark-mode contrast and error announcements manually.
- PDF files have tags and outlines. Verify language, reading order, table relations, bookmarks, page headers and math with an accessibility inspector and screen reader. EPUBCheck 5.2.1 passed all eight files. Run Ace and test navigation, alt text, tables, font enlargement and reflow in independent reading systems.
- Test VoiceOver with Safari on a physical iPhone, keyboard and NVDA on Windows, real speech interruption and background transitions. The browser voice covers main reading prose only. Compare diagram explanations to the visual, and provide equivalent instructions for every interactive model. No testing with disabled learners is recorded.

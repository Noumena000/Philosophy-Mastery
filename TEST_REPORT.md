# Verification record · 2026.12-r3

| Area | Result |
|---|---|
| Structural | Seven Node tests passed. They cover 57 stable chapter IDs, seven volumes, 240 questions, choices, answer keys, references, figures, import and scheduling, logic and probability models, and first-attempt versus retry evidence. |
| Chromium regression | All chapters, section links and stable legacy routes passed. The suite exercises search focus, saved notes and prior answers, feedback, retries, bookmarks, backup restore, themes, 320- and 390-pixel viewports, offline reading, pathway practice, score visibility, model updates and representative edition downloads. |
| Editions | Standalone HTML, tagged PDF and EPUB 3 were built and checked for 57 individual chapters and seven volumes. The EPUB check covers package version, manifest, spine, archive names and internal fragment targets. Volume binaries in downloads/ have SHA-256 checksums. |
| Accessibility limits | Axe-core WCAG A and AA scans passed on six representative routes in light and dark themes at 390 and 1260 CSS pixels after correcting download accessible names. Browser tests cover focused navigation and reading controls. Apple Books, physical devices and manual screen-reader use remain unverified. |
| Review scope | The 25 baseline prose rewrites and 12 new units received internal editing. Independent philosophical review remains outstanding. Depth, assessment coverage and remaining specialties are recorded per chapter and volume. |

## Reference verification

The initial sweep requested 101 distinct source URLs, including 89 destinations that returned HTTP 200. Eleven redirected to destinations whose final response was not confirmed during the sweep. A nonresolving DOI resolver URL for Rowe was replaced with its JSTOR stable URL, which returned HTTP 200. Further checks of the ancient ethics and healthcare ethics references returned HTTP 200. Availability does not certify an edition’s interpretation, full-text access or scholarly authority. Some publisher links lead to a bibliographical page rather than freely available full text. Reading guides identify when to use a scholarly edition or a specific passage.

## Validation commands

Run the Node suite, Chromium suite and edition validator described in [README.md](README.md). The production deployment is through GitHub Pages.

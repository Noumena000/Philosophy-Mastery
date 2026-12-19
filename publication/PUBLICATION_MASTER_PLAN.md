# Publishing Philosophy Mastery
## Decision of 19 December 2026

Keep all eight volumes under editorial development. Foundations can be used for a working editorial read. Hold external circulation and submission. The new exercises, source leads and instructor materials merit testing before a release candidate is assigned. Keep the legacy downloads separate.

|Stage|Responsible party|Evidence needed to advance|
|---|---|---|
|0.8 audit track|Managing editor|Reconcile chapter matrix with the reader, inspect duplicate and short prose, adjudicate missing coverage. Inventory generated. Qualitative review remains.|
|0.9 manuscript|Author and subject editors|Approve each revised argument and example, add balanced objection and reply where missing, finish annotations and indexes, compare assessment outcomes against the text.|
|0.95 candidate|Author, copy editor and access evaluator|Clear citations and rights. Sign author checklist, proof all formats and recruit reviewers. Send only the agreed scope.|
|1.0 release|Author|Resolve reviews and blocking access defects, approve exact build, create immutable tag, release notes, checksum manifest, DOI record and edition landing page. Submit approved records individually.|
|1.1 corrections|Maintainer|Preserve prior files, publish a correction log and a new version with impact on keys and locators.|
|2.0 redevelopment|Editorial group|Reopen major interpretive and structural decisions, document equivalences for instructors and repeat review.|

### Sequence

1. Begin with the twelve exit tickets in the companion. Confirm that each is answerable from its chapter. Read chapters 1, 8, 9 and 12 first for continuity of conditions, authority, knowledge and identity. Check the long skepticism chapter for opportunities to separate optional material.
2. Assign a second reader to every primary passage and an independent keying pass to the practice bank. Record adjudications outside generated ledgers. Clear image, translation and employment rights before circulation.
3. Proof the reader alongside the portable files. Test production from an empty cache before changing the published edition links. Run a faculty pilot after approval.
4. Maintain a separate queue for Critical Thinking 13–15, Logic 3–7, Method 1–3 and Logic 1–2. The new cases supplement short treatments. Compare Mohist and Confucian primary texts in context, commission specialist readings of Nyāya and African philosophy, then expand the science, applied ethics and AI chapters. Research needs a full worked paper from prospectus through revision. Do not make completion of these volumes a condition for releasing Foundations.

### Rebuild from repository root

Use Node 22+, Python 3.12, Playwright Chromium, Beautiful Soup, lxml, PyMuPDF, Pandoc 3.1+, Poppler and Java with EPUBCheck 5.2.1. The scripts use the existing ordered browser data. Edit the final relevant overlay, preserve section numbers and edit publication-text.js for this increment. Commit editorial adjudications separately in evidence.csv. Generated CSV files are overwritten.

```sh
python publication/audit.py
python publication/teach.py
node scripts/audit_assessments.cjs --md ASSESSMENT_AUDIT.md
node --test tests/*.cjs
for suite in tests/*browser.py; do python "$suite" || exit 1; done
python publication/build.py
python tests/editions.py editions
python publication/verify.py
for book in editions/*.epub; do java -jar "$EPUBCHECK" "$book" || exit 1; done
python publication/browser_check.py
(cd editions && sha256sum *.html *.pdf *.epub *-cover.png > SHA256SUMS)
```

Set PHILOSOPHY_CHROMIUM to a specific binary when needed, AXE to axe.min.js and EPUBCHECK to the jar. Cross-browser checks also need Firefox and WebKit installed by Playwright. Inspect overflow, errors and axe output manually. Use a fresh editions directory. Runtime dates, engine versions and auto-generated EPUB identifiers can change hashes. The editable source comprises the repository scripts and ordered data, with a frozen JSON snapshot in the working archive. Generated HTML is a derivative. Reserve permanent paths such as /editions/foundations/1.0/ until approval. No release tag or DOI is reserved.

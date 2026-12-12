"""Reconstructed chapters in Chromium: expected bold terms, notes, summary, definitions, no overflow, export."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server

CHAPTERS = ['intro-02', 'intro-03', 'intro-04', 'intro-05', 'intro-06', 'intro-07']

with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    page = browser.new_page(service_workers='block')
    # These regression tests exercise the legacy continuous reader, including off-screen components.
    page.add_init_script("localStorage.setItem('philosophy-mastery:v1', JSON.stringify({...JSON.parse(localStorage.getItem('philosophy-mastery:v1') || '{}'), readerMode:'continuous'}))")
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(base + '#library')
    for cid in CHAPTERS:
        owned, listed, notes = page.evaluate("""(id) => {
          const t = window.PHILOSOPHY_TEXTBOOK.terms;
          const c = window.PHILOSOPHY_REVISIONS[id];
          return [t.filter(x => x[2] === id).length,
                  t.filter(x => x[2] === id || (x[3] || []).includes(id)).length,
                  c.textbookNotes.length];
        }""", cid)
        for width in (1280, 390):
            for theme in ('light', 'dark'):
                page.set_viewport_size({'width': width, 'height': 900})
                page.goto(base + '#library')
                page.goto(base + '#' + cid)
                page.evaluate('(theme) => document.documentElement.dataset.theme = theme', theme)
                expect(page.locator('main p strong')).to_have_count(owned)
                expect(page.locator('main .textbook-note')).to_have_count(notes)
                expect(page.get_by_role('heading', name='Chapter summary', exact=True)).to_be_visible()
                expect(page.locator('main dl dt')).to_have_count(listed)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (cid, width, theme)
        html = page.evaluate("(id) => window.PHILOSOPHY_EXPORT(id)", cid)
        assert 'Chapter definitions' in html and 'Chapter summary' in html, cid
        assert html.count('<strong>') >= owned, cid
    # A term listed in another chapter appears in that chapter's definitions without being bolded there.
    page.goto(base + '#adv-method-03')
    expect(page.locator('main dl dt').get_by_text('Reflective equilibrium', exact=True)).to_have_count(1)
    assert not errors, errors
    browser.close()
print('Reconstruction browser checks passed for', ', '.join(CHAPTERS))

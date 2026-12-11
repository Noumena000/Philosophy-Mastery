"""Chapter 2 in Chromium: bold terms, notes, summary, definitions, table and export, desktop and mobile."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server

with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    page = browser.new_page(service_workers='block')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in (1280, 390):
        page.set_viewport_size({'width': width, 'height': 900})
        for theme in ('light', 'dark'):
            page.goto(base + '#library')
            page.goto(base + '#intro-02')
            page.evaluate('(theme) => document.documentElement.dataset.theme = theme', theme)
            expect(page.locator('main p strong')).to_have_count(10)
            expect(page.locator('main .textbook-note')).to_have_count(4)
            expect(page.get_by_role('heading', name='Chapter summary', exact=True)).to_be_visible()
            expect(page.get_by_role('heading', name='Chapter definitions', exact=True)).to_be_visible()
            expect(page.locator('main dl dt')).to_have_count(10)
            expect(page.locator('main table')).to_have_count(1)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, theme)
            for note in page.locator('main .textbook-note details').all():
                note.locator('summary').click()
                expect(note.locator('p').first).to_be_visible()
    html = page.evaluate("window.PHILOSOPHY_EXPORT('intro-02')")
    for needle in ('Chapter definitions', 'Socratic wisdom', 'Does staying amount to consent?', 'Chapter summary', '331c'):
        assert needle in html, needle
    assert html.count('<strong>') >= 10
    page.goto(base + '#glossary')
    page.get_by_role('searchbox', name='Search philosophical terms').fill('tacit')
    expect(page.locator('main').get_by_text('Tacit consent', exact=True).first).to_be_visible()
    assert not errors, errors
    browser.close()
print('intro-02 browser checks passed')

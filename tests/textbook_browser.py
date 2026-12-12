"""Exercise vocabulary, benchmark notes, exports and historical records in Chromium."""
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
        page.set_viewport_size({'width':width,'height':900})
        for theme in ('light','dark'):
            page.goto(base + '#intro-01/continuous')
            page.evaluate('(theme) => document.documentElement.dataset.theme = theme', theme)
            expect(page.locator('main strong')).to_have_count(22)
            expect(page.get_by_role('heading', name='Chapter summary', exact=True)).to_be_visible()
            expect(page.locator('main .textbook-note')).to_have_count(3)
            expect(page.locator('#section-1 + p strong')).to_have_count(0)
            expect(page.get_by_role('heading', name='Chapter definitions', exact=True)).to_be_visible()
            assert page.locator('main button.textbook-term').count() >= 22
            term = page.locator('main button.textbook-term:visible').first
            term.click()
            expect(page.get_by_role('dialog')).to_be_visible()
            expect(page.locator('#definition-body')).not_to_be_empty()
            page.keyboard.press('Escape')
            expect(page.get_by_role('dialog')).not_to_be_visible()
            expect(term).to_be_focused()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            for note in page.locator('main .textbook-note details').all():
                note.locator('summary').click()
                expect(note.locator('p').first).to_be_visible()
            page.goto(base + '#glossary')
            search = page.get_by_role('searchbox',name='Search philosophical terms')
            search.fill('Euthyphro')  # unique to the Piety entry; 'piety' also matches the Virtue definition
            expect(page.locator('main dl dt').get_by_text('Piety', exact=True)).to_have_count(1)  # definitions that mention piety may also match
            expect(page.get_by_role('status').filter(has_text='1 terms found')).to_be_visible()
            search.fill('zzzx-no-term')
            expect(page.get_by_text('No matching terms.',exact=False)).to_be_visible()
    page.goto(base + '#intro-01/continuous')
    # Native printing includes closed supporting notes, then restores the reading state.
    expect(page.locator('.textbook-note details[open]')).to_have_count(0)
    page.evaluate("window.dispatchEvent(new Event('beforeprint'))")
    page.emulate_media(media='print')
    expect(page.locator('.textbook-note p').first).to_be_visible()
    expect(page.locator('.textbook-note details[open]')).to_have_count(3)
    page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    page.emulate_media(media='screen')
    expect(page.locator('.textbook-note details[open]')).to_have_count(0)
    html = page.evaluate("window.PHILOSOPHY_EXPORT('intro-01')")
    exported = browser.new_page()
    exported.set_content(html)
    expect(exported.locator('article strong')).to_have_count(22)
    expect(exported.locator('article aside')).to_have_count(3)
    expect(exported.get_by_role('heading',name='Chapter summary',exact=True)).to_be_visible()
    expect(exported.get_by_role('heading',name='Chapter definitions',exact=True)).to_be_visible()
    expect(exported.locator('article dl dt')).to_have_count(22)
    expect(exported.locator('button, script')).to_have_count(0)
    # A superseded benchmark answer remains visible and survives a backup round trip.
    page.evaluate("localStorage.setItem('philosophy-mastery:v1', JSON.stringify({answers:{'intro-01-ed2-question':1},questionBookmarks:{'intro-01-ed2-question':true}}))")
    page.reload()
    page.goto(base + '#records')
    page.get_by_text('Earlier assessment records',exact=True).click()
    old = page.locator('[data-archived-question="intro-01-ed2-question"]')
    old.locator('summary').click()
    expect(old).to_contain_text('What makes a promise binding?')
    assert not errors, errors
    browser.close()
print('Benchmark browser checks passed: end-of-chapter definitions, themes, phone layout, glossary, static export and visible archive.')

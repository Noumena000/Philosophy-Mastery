"""Mobile section reading, chapter contents, review, continuous mode and resume."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server

with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    page = browser.new_page(viewport={'width':390,'height':844}, service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(base + '#intro-09')
    expect(page.locator('main')).to_have_attribute('data-reader-view', 'sections')
    expect(page.locator('.reader-section:visible')).to_have_count(1)
    expect(page.locator('#section-1')).to_be_visible()
    expect(page.locator('.reader-review')).not_to_be_visible()
    page.get_by_role('navigation', name='Section navigation').get_by_role('link', name='Next →').click()
    expect(page.locator('#section-2')).to_be_visible()
    expect(page.locator('.reader-section:visible')).to_have_count(1)
    page.locator('#section-2-p-2').evaluate("(p) => p.scrollIntoView({block:'start'})")
    page.wait_for_function("JSON.parse(localStorage.getItem('philosophy-mastery:v1')).readingPositions['intro-09']?.section === 1")
    page.reload()
    expect(page.locator('#section-2')).to_be_visible()
    assert '/section-2/p-' in page.url
    page.goto(base + '#library')
    page.get_by_role('link', name='Continue Knowledge and Justification').click()
    expect(page.locator('#section-2')).to_be_visible()
    page.get_by_role('navigation', name='Section navigation').get_by_role('link', name='Section 2 of 7; chapter contents').click()
    expect(page.locator('main')).to_have_attribute('data-reader-view', 'contents')
    expect(page.locator('.reader-section-list li')).to_have_count(7)
    page.locator('.reader-section-list li').last.get_by_role('link').click()
    expect(page.locator('#section-7')).to_be_visible()
    page.get_by_role('navigation', name='Section navigation').get_by_role('link', name='Review →').click()
    expect(page.locator('.reader-review')).to_be_visible()
    expect(page.locator('.reader-section:visible')).to_have_count(0)
    page.goto(base + '#intro-09/continuous')
    expect(page.locator('.reader-section:visible')).to_have_count(7)
    expect(page.locator('.reader-review')).to_be_visible()
    page.get_by_role('button', name='Reading settings').click()
    page.get_by_role('button', name='Theme').click()
    expect(page.locator('html')).to_have_attribute('data-theme','dark')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    manifest = page.evaluate('window.PHILOSOPHY_VOLUMES')
    for volume in manifest:
        for part in volume['parts']:
            for cid in part['chapters']:
                page.goto(base + '#' + cid + '/section-1')
                expect(page.locator('.reader-section:visible')).to_have_count(1)
                expect(page.locator('#section-1')).to_be_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), cid
    assert not errors, errors
    browser.close()
print('Section reader regression checks passed.')

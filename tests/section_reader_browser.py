"""Section-by-section reader: mobile default, deep links, review, resume, and print."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server

KEY = 'philosophy-mastery:v1'
with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    phone = browser.new_page(viewport={'width': 390, 'height': 844}, service_workers='block')
    errors = []
    phone.on('pageerror', lambda error: errors.append(str(error)))
    phone.goto(base + '#library')
    manifest = phone.evaluate('window.PHILOSOPHY_VOLUMES')
    ids = [cid for volume in manifest for part in volume['parts'] for cid in part['chapters']]
    for cid in ids:
        phone.goto(base + '#' + cid)
        sections = phone.locator('main .reader-section')
        expect(sections.first).to_be_visible()
        expect(phone.locator('main .reader-section:visible')).to_have_count(1)
        expect(phone.locator('#chapter-endmatter')).to_be_hidden()
        assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth'), cid
        count = sections.count()
        phone.goto(base + '#' + cid + '/section-' + str(count))
        expect(phone.locator('#section-' + str(count))).to_be_visible()
        expect(phone.locator('main .reader-section:visible')).to_have_count(1)
        phone.goto(base + '#' + cid + '/endmatter')
        expect(phone.locator('#chapter-endmatter')).to_be_visible()
        expect(phone.locator('main .reader-section:visible')).to_have_count(0)
    phone.goto(base + '#intro-09')
    phone.get_by_role('link', name='Next section →', exact=True).click()
    expect(phone.locator('#section-2')).to_be_focused()
    phone.get_by_role('link', name='Previous section', exact=False).click()
    expect(phone.locator('#section-1')).to_be_visible()
    phone.get_by_role('link', name='Chapter contents', exact=True).first.click()
    expect(phone.locator('.chapter-section-list')).to_be_visible()
    expect(phone.locator('main .reader-section:visible')).to_have_count(0)
    phone.locator('.chapter-section-link').nth(2).click()
    expect(phone.locator('#section-3')).to_be_visible()
    phone.get_by_role('button', name='Read continuously').click()
    expect(phone.locator('main .reader-section:visible')).to_have_count(phone.locator('main .reader-section').count())
    phone.get_by_role('button', name='Read by section').click()
    expect(phone.locator('main .reader-section:visible')).to_have_count(1)
    phone.goto(base + '#intro-09/section-3')
    phone.evaluate("""() => {
      const p = document.querySelectorAll('#section-3 ~ p')[2];
      p.scrollIntoView({block:'start'});
      window.scrollBy(0, 40);
    }""")
    phone.wait_for_function("""key => {
      const p = JSON.parse(localStorage.getItem(key)).readingPositions['intro-09'];
      return p.section === 2 && p.paragraph >= 2;
    }""", arg=KEY)
    phone.reload()
    expect(phone.locator('#section-3')).to_be_visible()
    assert '/resume' in phone.url
    phone.goto(base + '#library')
    phone.get_by_role('link', name='Continue Knowledge and Justification').click()
    expect(phone.locator('#section-3')).to_be_visible()
    phone.get_by_role('button', name='Reading appearance').click()
    expect(phone.get_by_role('button', name='Theme')).to_be_visible()
    phone.get_by_role('button', name='Theme').click()
    expect(phone.locator('html')).to_have_attribute('data-theme', 'dark')
    phone.set_viewport_size({'width': 320, 'height': 720})
    assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
    phone.emulate_media(media='print')
    expect(phone.locator('main .reader-section:visible')).to_have_count(phone.locator('main .reader-section').count())
    phone.emulate_media(media='screen')
    assert 'Answer explanations' in phone.evaluate("window.PHILOSOPHY_EXPORT('intro-09')")
    assert not errors, errors
    desktop = browser.new_page(viewport={'width': 1280, 'height': 900}, service_workers='block')
    desktop.goto(base + '#intro-09')
    expect(desktop.locator('main .reader-section:visible')).to_have_count(desktop.locator('main .reader-section').count())
    browser.close()
print('Section-reader browser regression passed.')

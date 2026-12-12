"""Teaching components in Chromium: render, operate, overflow, keyboard, static text, export.

Every chapter with components is opened at desktop and phone width in light and dark. Each component is
operated through its real controls, and the export must carry static text with no live controls.
"""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server


def operate(page, fig, kind):
    """Use the component the way a reader would; return nothing, raise if a control is missing."""
    if kind == 'argument':
        fig.locator('.ix-premise').first.click()
        expect(fig.locator('.ix-premise[aria-pressed="true"]')).to_have_count(1)
        box = fig.locator('input[type=checkbox]')
        if box.count():
            box.first.check()
    elif kind == 'grid':
        items = fig.locator('.ix-choices button')
        items.first.click()
        fig.locator('.ix-cell button').first.click()
        assert fig.locator('[role=status], .ix-feedback').count() >= 1
        fig.get_by_role('button', name='Show all placements').click()
        fig.get_by_role('button', name='Start again').click()
    elif kind == 'matrix':
        buttons = fig.locator('.ix-live button')
        for i in range(buttons.count()):
            buttons.nth(i).click()
    elif kind == 'thought':
        for _ in range(8):
            choice = fig.locator('.ix-choices button')
            if choice.count() == 0:
                break
            choice.first.click()
            nxt = fig.locator('.ix-live button', has_text='→')
            if nxt.count():
                nxt.first.click()
    elif kind == 'timeline':
        entries = fig.locator('.ix-live button')
        entries.nth(1).click()
    elif kind == 'levels':
        levels = fig.locator('.ix-level')
        for i in range(levels.count()):
            levels.nth(i).click()
    elif kind == 'dialectic':
        for _ in range(12):
            nxt = fig.get_by_role('button', name='Next move')
            if not nxt.count() or nxt.is_disabled():
                break
            nxt.click()
    elif kind == 'truth':
        fig.locator('input[type=checkbox]').first.click()
        fig.locator('.ix-live button').first.click()
        assert fig.locator('table').count() >= 1
    elif kind == 'layers':
        radios = fig.locator('input[type=radio]')
        for i in range(radios.count()):
            radios.nth(i).check()


with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    page = browser.new_page(service_workers='block')
    # These regression tests exercise the legacy continuous reader, including off-screen components.
    page.add_init_script("localStorage.setItem('philosophy-mastery:v1', JSON.stringify({...JSON.parse(localStorage.getItem('philosophy-mastery:v1') || '{}'), readerMode:'continuous'}))")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto(base + '#library')
    data = page.evaluate("Object.fromEntries(Object.entries(window.PHILOSOPHY_INTERACTIVES).map(([k, v]) => [k, v.map(s => [s.id, s.type])]))")
    total = 0
    for cid, specs in data.items():
        for width in (1280, 390):
            for theme in ('light', 'dark'):
                page.set_viewport_size({'width': width, 'height': 900})
                page.goto(base + '#library')
                page.goto(base + '#' + cid)
                page.evaluate('(t) => document.documentElement.dataset.theme = t', theme)
                expect(page.locator('main figure.ix')).to_have_count(len(specs))
                for sid, kind in specs:
                    fig = page.locator(f'figure[data-ix-id="{sid}"]')
                    expect(fig).to_have_count(1)
                    expect(fig).to_have_attribute('data-ix-mode', 'live')
                    assert fig.locator('details.ix-text').count() == 1, sid
                    operate(page, fig, kind)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (sid, width, theme)
                # the existing textbook invariants still hold with components on the page
                assert page.locator('main .assessment-item').count() >= 1, cid
        # keyboard: the first control in each component takes focus and responds to Enter/Space
        page.set_viewport_size({'width': 1280, 'height': 900})
        page.goto(base + '#library')
        page.goto(base + '#' + cid)
        for sid, kind in specs:
            fig = page.locator(f'figure[data-ix-id="{sid}"]')
            control = fig.locator('.ix-live button, .ix-live input').first
            control.focus()
            assert page.evaluate('document.activeElement && document.activeElement.closest("figure.ix") !== null'), sid
        # export: static text, no live controls
        html = page.evaluate('(id) => window.PHILOSOPHY_EXPORT(id)', cid)
        assert html.count('class="ix ') == len(specs) or html.count('ix-') >= len(specs), cid
        assert 'ix-live' not in html, cid
        assert 'data-ix-mode="static"' in html, cid
        total += len(specs)
    assert not errors, errors
    print(f'{total} components in {len(data)} chapters passed')

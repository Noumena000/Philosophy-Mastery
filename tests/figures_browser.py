"""Static figures in Chromium: every chapter, desktop and phone width, light and dark.

Checks that each figure is shown once in its section, fits the page, has a text equivalent, keeps its labels
inside its boxes and off one another, and that exports carry every figure as an image with alternative text.
"""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_editions import browser_executable, server

COLLISIONS = """() => [...document.querySelectorAll('figure.fig svg')].flatMap(svg => {
  const id = svg.closest('figure').dataset.figure, frame = svg.getBoundingClientRect(), out = [];
  const k = frame.width / 400, texts = [...svg.querySelectorAll('text')].map(t => [t.getBoundingClientRect(), t.textContent]);
  const boxes = [...svg.querySelectorAll('rect')].map(r => r.getBoundingClientRect());
  texts.forEach(([a, words], i) => {
    if (a.left < frame.left - 1 || a.right > frame.right + 1 || a.bottom > frame.bottom + 1) out.push(id + ' leaves frame: ' + words);
    for (const [b, other] of texts.slice(i + 1))
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 5 * k && b.top < a.bottom - 5 * k) out.push(id + ' overlap: ' + words + ' | ' + other);
    for (const r of boxes) {
      const meets = a.left < r.right - 1 && r.left < a.right - 1 && a.top + 4 * k < r.bottom && r.top < a.bottom - 4 * k;
      const inside = a.left >= r.left - 2 && a.right <= r.right + 2 && a.top + 3 * k >= r.top && a.bottom - 3 * k <= r.bottom;
      if (meets && !inside) out.push(id + ' crosses a box edge: ' + words);
    }
  });
  return out;
})"""

with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    page = browser.new_page(service_workers='block')
    errors = []
    # The site ships no favicon; answer the browser's own request so that any other missing file is still an error.
    page.route('**/favicon.ico', lambda route: route.fulfill(status=204))
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto(base + '#library')
    data = page.evaluate("Object.fromEntries(Object.entries(window.PHILOSOPHY_FIGURES).map(([k, v]) => [k, v.map(f => [f.id, f.section])]))")
    saved = page.evaluate("localStorage.getItem('philosophy-mastery:v1')")
    total = 0
    for cid, figures in data.items():
        for width in (1280, 390):
            page.set_viewport_size({'width': width, 'height': 900})
            page.goto(base + '#library')
            page.goto(base + '#' + cid + '/continuous')
            expect(page.locator('main figure.fig')).to_have_count(len(figures))
            for fid, section in figures:
                fig = page.locator(f'[data-section-index="{section}"] > figure[data-figure="{fid}"]')
                expect(fig).to_have_count(1)
                assert len(fig.locator('svg[role=img]').get_attribute('aria-label')) > 60, fid
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (cid, width)
            assert page.evaluate("[...document.querySelectorAll('main figure.fig')].every(f => f.scrollWidth <= f.clientWidth + 1)"), (cid, width)
            problems = page.evaluate(COLLISIONS)
            assert not problems, (width, problems)
            fills = []
            for theme in ('light', 'dark'):
                page.evaluate('(t) => document.documentElement.dataset.theme = t', theme)
                fills.append(page.evaluate("[...document.querySelectorAll('figure.fig text')].map(t => getComputedStyle(t).fill)"))
            assert all(a != b for a, b in zip(*fills)), (cid, 'theme colours')
        total += len(figures)
    # A focused section shows its own figures outside the optional-extras disclosure.
    page.goto(base + '#intro-08/section-4')
    expect(page.locator('main figure.fig:visible')).to_have_count(1)
    html = page.evaluate("id => window.PHILOSOPHY_EXPORT(id)", 'intro-08')
    count = len(data['intro-08'])
    assert html.count('data:image/svg+xml;base64,') == count and html.count('data-figure=') == count
    assert 'var(--fig' not in html
    assert not errors, errors
    browser.close()
    print(f'figures: {total} figures in {len(data)} chapters pass at two widths and in two themes')

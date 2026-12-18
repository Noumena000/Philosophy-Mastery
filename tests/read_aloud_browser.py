"""Read-aloud UI and speech lifecycle; deterministic browser stub, not an audio quality test."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from build_editions import browser_executable, server

STUB = """
window.spoken = [];
window.cancelled = 0;
window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; }};
Object.defineProperty(window, 'speechSynthesis', {value: {
  speak(u) { window.lastSpeech = u; window.spoken.push({text:u.text, rate:u.rate}); },
  cancel() { window.cancelled++; if (window.lastSpeech?.onerror) window.lastSpeech.onerror(); }
}});
"""
with server() as base, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_executable())
    for width in (390, 1280):
        page = browser.new_page(viewport={"width": width, "height": 844}, service_workers="block")
        page.add_init_script(STUB)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(base + "#intro-02/section-2")
        toggle = page.locator("#audio-toggle")
        panel = page.get_by_role("region", name="Read aloud", include_hidden=True)
        expect(toggle).to_be_visible()
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(panel).not_to_be_visible()
        assert page.locator("main .listen-player").count() == 0
        toggle.click()
        expect(panel).to_be_visible()
        expect(toggle).to_have_attribute("aria-expanded", "true")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        panel.get_by_role("button", name="Listen").click()
        title = page.locator("#section-2").inner_text().split(". ", 1)[1]
        assert page.evaluate("spoken[0].text") == title
        expect(panel.get_by_role("button", name="Pause")).to_be_visible()
        panel.get_by_role("button", name="Minimize").click()
        expect(panel).not_to_be_visible()
        expect(toggle).to_have_attribute("aria-label", "Audio — read aloud, playing")
        expect(toggle).to_be_focused()
        toggle.click()
        expect(panel.get_by_role("button", name="Pause")).to_be_visible()
        page.evaluate("lastSpeech.onend()")
        first = page.evaluate("spoken.at(-1).text")
        assert page.locator("#section-2-p-1").inner_text().startswith(first)
        panel.get_by_role("button", name="Pause").click()
        expect(panel.get_by_role("button", name="Resume")).to_be_visible()
        before = page.evaluate("spoken.length")
        page.evaluate("lastSpeech.onend()")
        assert page.evaluate("spoken.length") == before
        panel.get_by_label("Speed").select_option("1.25")
        panel.get_by_role("button", name="Resume").click()
        assert page.evaluate("spoken.at(-1)") == {"text": first, "rate": 1.25}
        panel.get_by_role("button", name="Stop").click()
        expect(panel.get_by_role("button", name="Stop")).to_be_disabled()
        panel.get_by_label("Listen to").select_option("chapter")
        panel.get_by_role("button", name="Listen").click()
        assert page.evaluate("spoken.at(-1).text") == page.locator(".chapter-title").inner_text().split(" · ",1)[1]
        page.evaluate("let guard=0; while(lastSpeech && document.querySelector('.listen-buttons button').textContent === 'Pause' && guard++ < 10000) lastSpeech.onend()")
        expect(panel.get_by_role("status")).to_have_text("Reading complete.")
        panel.get_by_role("button", name="Listen").click()
        page.evaluate("lastSpeech.onerror()")
        expect(panel.get_by_role("status")).to_contain_text("interrupted")
        panel.get_by_role("button", name="Resume").click()
        page.goto(base + "#critical-01/section-1")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        toggle.click()
        expect(panel.get_by_role("button", name="Listen")).to_be_visible()
        assert page.evaluate("cancelled") >= 3
        before = page.evaluate("spoken.length")
        page.evaluate("lastSpeech.onend()")
        assert page.evaluate("spoken.length") == before
        page.goto(base + "#intro-02/continuous")
        expect(panel).to_have_count(1)
        expect(panel).not_to_be_visible()
        page.goto(base + "#intro-02/contents")
        expect(panel).not_to_be_visible()
        toggle.click()
        expect(panel).to_be_visible()
        page.goto(base + "#intro-02/review")
        expect(panel).not_to_be_visible()
        toggle.click()
        expect(panel).to_be_visible()
        page.keyboard.press("Escape")
        expect(panel).not_to_be_visible()
        expect(toggle).to_be_focused()
        page.goto(base + "#library")
        expect(toggle).not_to_be_visible()
        assert not errors, errors
        page.close()
    page = browser.new_page(service_workers="block")
    page.add_init_script("Object.defineProperty(window, 'speechSynthesis', {value:undefined})")
    page.goto(base + "#intro-02")
    page.locator("#audio-toggle").click()
    expect(page.get_by_role("region", name="Read aloud")).to_contain_text("unavailable in this browser")
    browser.close()
print("Read aloud control and lifecycle checks passed at mobile and desktop widths.")

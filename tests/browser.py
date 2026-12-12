"""Exercise actual chapter and legacy routes on desktop and mobile Chromium."""
from pathlib import Path
import json
import sys
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from build_editions import browser_executable, server


KEY = "philosophy-mastery:v1"
LEGACY = {
    "notes": {"intro-04": "Private legacy reflection"},
    "readingNotes": {"adv-ancient-01": "Private reading note"},
    "map": {"p1": "Private map premise"},
    "done": {"intro-04": True},
    "bookmarks": {"intro-04": True},
    "answers": {"intro-04-a": 1},
    "questionBookmarks": {"intro-04-a": True},
    "theme": "dark",
    "readingFont": "sans",
    "lastChapter": "intro-04",
}


def go(page, base, route, title):
    page.goto(base + "#" + route)
    expect(page.locator("main h1")).to_contain_text(title)


def run(base, browser):
    context = browser.new_context()
    seed = context.new_page()
    seed.goto(base)
    seed.evaluate("(data) => localStorage.setItem(data[0], JSON.stringify(data[1]))", [KEY, LEGACY])
    seed.close()
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    go(page, base, "library", "Philosophy Mastery")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    expect(page.get_by_role("link", name="Continue Arguments, Reasons and Justification")).to_be_visible()
    manifest = page.evaluate("window.PHILOSOPHY_VOLUMES")
    assert len(manifest) == 8
    routes = set()
    for volume in manifest:
        go(page, base, "book-" + volume["id"], volume["title"])
        for part in volume["parts"]:
            for chapter in part["chapters"]:
                go(page, base, chapter, "·")
                expect(page.locator("main textarea")).to_have_count(0)
                # Assessments sit in a collapsed "Optional chapter assessment" group so reading comes first.
                expect(page.locator("main .assessment-item").first).to_be_attached()
                for href in page.locator("main a[href^='#']").evaluate_all("(nodes) => nodes.map(n => n.hash.slice(1))"):
                    routes.add(href)
    for route in sorted(routes):
        page.goto(base + "#" + route)
        expect(page.locator("main h1")).not_to_contain_text("Page unavailable")
        if "/section-" in route:
            section = next(p for p in route.split("/") if p.startswith("section-"))
            expect(page.locator("#" + section)).to_be_visible()

    go(page, base, "intro-04", "Arguments")
    expect(page.locator("#question-intro-04-a")).to_have_count(0)
    go(page, base, "records", "Progress and backups")
    page.get_by_text("Earlier assessment records", exact=True).click()
    old_question = page.locator('[data-archived-question="intro-04-a"]')
    old_question.locator("summary").click()
    expect(old_question.get_by_text("Recorded answer 1: We should visit.", exact=True)).to_be_visible()
    expect(old_question.get_by_text("Previously bookmarked question", exact=True)).to_be_visible()
    go(page, base, "adv-logic-02/section-2", "Natural deduction")
    expect(page.locator("#section-2")).to_be_visible()
    go(page, base, "adv-logic-02/review", "Natural deduction")
    page.locator("main summary", has_text="questions and explanations").first.click()
    q = page.locator("#question-adv-logic-02-scope")
    expect(q.get_by_role("radio")).to_have_count(4)
    q.get_by_text("Hint", exact=True).click()
    expect(q.get_by_text("Check whether the cited line", exact=False)).to_be_visible()
    q.get_by_role("combobox").select_option("3")
    q.get_by_role("radio", name="R is grammatically incomplete.").check()
    q.get_by_role("button", name="Check answer").click()
    expect(q.get_by_role("status")).to_contain_text("Incorrect")
    expect(q.locator("details[open] ol li")).to_have_count(4)
    q.get_by_role("button", name="Bookmark question").click()
    go(page, base, "practice/incorrect", "Practice and review")
    expect(page.locator("#question-adv-logic-02-scope")).to_be_visible()
    q.get_by_role("button", name="Retry").click()
    q.get_by_role("radio", name="Line 5 is inside the discharged subproof.").check()
    q.get_by_role("button", name="Check answer").click()
    expect(q.get_by_role("status")).to_contain_text("Correct")
    go(page, base, "practice/bookmarked", "Practice and review")
    expect(q).to_be_visible()
    go(page, base, "practice/cross", "Practice and review")
    expect(page.get_by_role("heading", name="Cross-disciplinary practice")).to_be_visible()
    assert page.locator(".assessment-item").count() > 2

    go(page, base, "records", "Progress and backups")
    page.get_by_text("Previously saved notes and maps").click()
    page.get_by_role("main").get_by_text("Arguments, Reasons and Justification", exact=True).last.click()
    expect(page.get_by_text(LEGACY["notes"]["intro-04"])).to_be_visible()
    with page.expect_download() as event:
        page.get_by_role("button", name="Download progress backup").click()
    backup = json.loads(Path(event.value.path()).read_text())
    assert backup["state"]["map"] == LEGACY["map"]
    assert backup["state"]["answers"]["intro-04-a"] == 1
    assert backup["state"]["questionBookmarks"]["intro-04-a"] is True
    assert backup["state"]["readingNotes"] == LEGACY["readingNotes"]
    assert backup["state"]["attempts"]["adv-logic-02-scope"][0]["confidence"] == 3
    backup["state"]["notes"]["adv-law-01"] = "Restored note"
    page.get_by_label("Choose a backup").set_input_files({
        "name": "backup.json", "mimeType": "application/json", "buffer": json.dumps(backup).encode()
    })
    page.get_by_role("button", name="Restore selected backup").click()
    expect(page.locator("#restore-feedback")).to_have_text("Backup restored.")
    assert page.evaluate("key => JSON.parse(localStorage.getItem(key)).notes['adv-law-01']", KEY) == "Restored note"

    go(page, base, "search", "Search textbooks")
    page.get_by_role("searchbox").fill("subproof")
    expect(page.get_by_role("main").get_by_role("link", name="Natural deduction", exact=False)).to_be_visible()
    page.get_by_role("main").get_by_role("link", name="Natural deduction", exact=False).click()
    assert "/section-" in urlsplit(page.url).fragment
    expect(page.locator("#" + urlsplit(page.url).fragment.split("/")[-1])).to_be_focused()
    page.get_by_role("button", name="Theme").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    page.get_by_role("button", name="Theme").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    for viewport in [{"width": 320, "height": 720}, {"width": 390, "height": 844}]:
        page.set_viewport_size(viewport)
        go(page, base, "adv-logic-05/continuous", "Nonclassical consequence")
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        before_menu = page.evaluate("window.scrollY")
        page.get_by_role("button", name="Contents").click()
        expect(page.get_by_role("navigation", name="Book chapters")).to_be_visible()
        assert page.evaluate("document.documentElement.classList.contains('contents-lock')")
        assert page.evaluate("document.querySelector('.reading-column').inert")
        assert page.evaluate("window.scrollY") == before_menu
        page.keyboard.press("Tab")
        assert page.evaluate("document.querySelector('#sidebar').contains(document.activeElement)")
        page.keyboard.press("Escape")
        assert page.evaluate("!document.documentElement.classList.contains('contents-lock')")
        assert page.evaluate("(y) => Math.abs(window.scrollY - y) < 2", before_menu)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        go(page, base, "adv-logic-05/continuous", "Nonclassical consequence")
        expect(page.get_by_role("table", name="Countervaluation to explosion in LP")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url

    with page.expect_download() as event:
        page.get_by_role("button", name="Download HTML").click()
    with TemporaryDirectory() as directory:
        html_file = Path(directory) / event.value.suggested_filename
        event.value.save_as(html_file)
        export = context.new_page()
        export.goto(html_file.resolve().as_uri())
        expect(export.get_by_text("P, ¬P ⊨ Q", exact=False).first).to_be_visible()
        assert export.evaluate("""Array.from(document.querySelectorAll('a[href^="#"]'))
          .every(a => document.getElementById(a.hash.slice(1)))""")
        expect(export.get_by_role("heading", name="Answer explanations")).to_be_visible()
        export.close()
    go(page, base, "adv-logic-06/continuous", "Probability")
    experiment = page.locator("details.experiment")
    experiment.locator("summary").click()
    expect(experiment.get_by_role("status")).to_contain_text("9.17%")
    experiment.get_by_label("Flag rate for an error").select_option("0")
    experiment.get_by_label("Flag rate for a correct record").select_option("0")
    expect(experiment.get_by_role("status")).to_contain_text("undefined")
    go(page, base, "practice/pathway/language", "Practice and review")
    expect(page.get_by_role("heading", name="Language and interpretation")).to_be_visible()
    go(page, base, "records", "Progress and backups")
    page.get_by_label("Show assessment scores").uncheck()
    go(page, base, "practice", "Practice and review")
    expect(page.get_by_text("Evidence by concept")).to_have_count(0)
    go(page, base, "records", "Progress and backups")
    page.get_by_label("Show assessment scores").check()
    go(page, base, "practice", "Practice and review")
    expect(page.get_by_text("Evidence by concept")).to_be_visible()
    go(page, base, "editions", "Download volumes")
    assert page.locator('main a[download]').count() == 14
    for name in ("reasoning.pdf", "reasoning.epub"):
        response = context.request.get(base + "downloads/" + name)
        assert response.ok, name
        assert response.body().startswith(b"%PDF-" if name.endswith(".pdf") else b"PK"), name
    assert not errors, errors

    page.wait_for_function("navigator.serviceWorker.controller !== null")
    context.set_offline(True)
    page.goto(base + "#adv-law-01")
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("main").get_by_role("heading", name="3.1 · Legal validity, obligation and interpretation")).to_be_visible()
    context.close()


if __name__ == "__main__":
    with server() as base, sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=browser_executable())
        run(base, browser)
        browser.close()
    print("Browser checks passed for all chapters, links, assessments, storage, mobile, theme and offline reading.")

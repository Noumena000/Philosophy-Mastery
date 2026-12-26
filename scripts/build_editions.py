#!/usr/bin/env python3
# SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
"""Build standalone HTML, tagged PDF and EPUB 3 chapter or volume editions."""
import argparse
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import subprocess
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def server():
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=ROOT)) as http:
        thread = Thread(target=http.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{http.server_port}/"
        finally:
            http.shutdown()
            thread.join()


def browser_executable():
    return os.environ.get("PHILOSOPHY_CHROMIUM")


def name_svg_files(path):
    """Pandoc names embedded SVG figures .svgz although they are not compressed, which some readers reject."""
    revised = path.with_suffix(".tmp")
    with ZipFile(path) as source, ZipFile(revised, "w") as target:
        for entry in source.infolist():
            data = source.read(entry)
            if entry.filename.endswith((".opf", ".xhtml")):
                data = data.replace(b".svgz", b".svg")
            entry.filename = entry.filename.replace(".svgz", ".svg")
            target.writestr(entry, data)
    revised.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output_dir", type=Path)
    parser.add_argument("ids", nargs="*", help="Volume/chapter IDs. Defaults to all volumes in the curriculum.")
    args = parser.parse_args()
    pandoc = shutil.which("pandoc")
    if not pandoc:
        parser.error("Pandoc is required to build EPUB 3.")
    args.output_dir.mkdir(parents=True, exist_ok=True)
    with server() as base, sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=browser_executable())
        app = browser.new_page(service_workers="block")
        app.goto(base)
        app.wait_for_function("typeof window.PHILOSOPHY_EXPORT === 'function'")
        ids = args.ids or app.evaluate("window.PHILOSOPHY_VOLUMES.map(book => book.id)")
        edition = browser.new_page()
        for identifier in ids:
            if not identifier.replace("-", "").isalnum():
                parser.error(f"Invalid identifier: {identifier}")
            html = app.evaluate("id => window.PHILOSOPHY_EXPORT(id)", identifier)
            path = args.output_dir / f"{identifier}.html"
            path.write_text(html, encoding="utf-8")
            edition.goto(path.resolve().as_uri())
            edition.pdf(path=path.with_suffix(".pdf"), format="A4", tagged=True, outline=True,
                        margin={"top": "15mm", "bottom": "15mm", "left": "15mm", "right": "15mm"})
            subprocess.run([pandoc, str(path), "--from=html", "--to=epub3", "--toc",
                            "--split-level=2", "--toc-depth=2", "--metadata=lang:en",
                            "--metadata", f"title={edition.title()}",
                            "--output", str(path.with_suffix(".epub"))], check=True)
            name_svg_files(path.with_suffix(".epub"))
            print(f"Built HTML, PDF and EPUB 3 for {identifier}")
        browser.close()


if __name__ == "__main__":
    main()

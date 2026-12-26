# SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
"""Check that every published PDF and EPUB carries the copyright and license notice (needs pdftotext)."""
from pathlib import Path
import shutil
import subprocess
import sys
from zipfile import ZipFile

NOTICE = ("Benjamin Moss", "Creative Commons Attribution 4.0")
downloads = Path(__file__).resolve().parents[1] / "downloads"
if not shutil.which("pdftotext"):
    sys.exit("pdftotext is required")
files = sorted(downloads.glob("*.pdf")) + sorted(downloads.glob("*.epub"))
failed = []
for path in files:
    if path.suffix == ".pdf":
        text = subprocess.run(["pdftotext", str(path), "-"], capture_output=True, text=True, check=True).stdout
    else:
        with ZipFile(path) as book:
            text = " ".join(book.read(n).decode("utf-8", "ignore") for n in book.namelist() if n.endswith((".xhtml", ".opf")))
    text = " ".join(text.split())
    if not all(part in text for part in NOTICE):
        failed.append(path.name)
if not files or failed:
    sys.exit(f"Missing notice: {failed or 'no editions found'}")
print(f"{len(files)} editions carry the notice")

"""Validate built EPUB link targets and tagged PDFs in an editions directory."""
import argparse
from pathlib import Path
import posixpath
import shutil
import subprocess
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZIP_STORED


def check_epub(path):
    with ZipFile(path) as archive:
        first = archive.infolist()[0]
        assert first.filename == "mimetype" and first.compress_type == ZIP_STORED, path
        assert archive.read("mimetype") == b"application/epub+zip", path
        assert archive.testzip() is None, path
        container = ET.fromstring(archive.read("META-INF/container.xml"))
        package_path = container.find(".//{*}rootfile").get("full-path")
        package = ET.fromstring(archive.read(package_path))
        assert package.get("version") == "3.0", path
        directory = posixpath.dirname(package_path)
        manifest = {item.get("id"): posixpath.join(directory, item.get("href"))
                    for item in package.findall(".//{*}manifest/{*}item")}
        assert set(manifest.values()) <= set(archive.namelist()), path
        assert all(item.get("idref") in manifest for item in package.findall(".//{*}spine/{*}itemref")), path
        pages = {name: ET.fromstring(archive.read(name))
                 for name in manifest.values() if name.endswith(".xhtml")}
        anchors = {name: {element.get("id") for element in root.iter() if element.get("id")}
                   for name, root in pages.items()}
        for name, root in pages.items():
            for image in root.findall(".//{*}img"):
                src = urlsplit(image.get("src", ""))
                target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(src.path)))
                assert target in manifest.values(), (name, target)
                if target.endswith(".svg"):
                    assert image.get("alt", "").strip(), (name, target)
                    assert ET.fromstring(archive.read(target)).tag == "{http://www.w3.org/2000/svg}svg"
            for anchor in root.findall(".//{*}a"):
                url = urlsplit(anchor.get("href", ""))
                if url.scheme or url.netloc:
                    continue
                target = name
                if url.path:
                    target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(url.path)))
                assert target in pages, (path, name, anchor.attrib, target)
                if url.fragment:
                    assert unquote(url.fragment) in anchors[target], (path, name, anchor.attrib, target)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    epubs = sorted(args.directory.glob("*.epub"))
    if not epubs:
        parser.error("The directory must contain built EPUB editions.")
    pdfinfo = shutil.which("pdfinfo")
    for epub in epubs:
        check_epub(epub)
        assert epub.with_suffix(".html").exists(), epub
        pdf = epub.with_suffix(".pdf")
        assert pdf.exists(), epub
        if pdfinfo:
            metadata = subprocess.check_output([pdfinfo, str(pdf)], text=True)
            tagging = next(line for line in metadata.splitlines() if line.startswith("Tagged:"))
            assert tagging.split()[-1] == "yes", pdf
        print(f"Validated {epub.stem}: EPUB package and links; matching HTML and PDF.")


if __name__ == "__main__":
    main()

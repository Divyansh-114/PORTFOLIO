"""Check the public résumé's page size, selectable text order, and PDF links."""

import json
from pathlib import Path

from pypdf import PdfReader
from reportlab.lib.pagesizes import A4

HERE = Path(__file__).resolve().parent
PDF = HERE.parents[1] / "public" / "resume" / "Divyansh_Saini_Resume.pdf"
SECTIONS = (
    "Professional Summary",
    "Education",
    "Technical Skills",
    "Experience",
    "Selected Projects",
    "Achievements",
)


def verify():
    content = json.loads((HERE / "content.json").read_text(encoding="utf-8"))
    document = PdfReader(PDF)
    if len(document.pages) != 1:
        raise ValueError("Expected exactly one résumé page.")
    page = document.pages[0]
    size = (float(page.mediabox.width), float(page.mediabox.height))
    if any(abs(actual - expected) > .5 for actual, expected in zip(size, A4)):
        raise ValueError("Expected an A4 résumé page.")

    text = page.extract_text()
    lines = {line.strip(): index for index, line in enumerate(text.splitlines())}
    order = [lines.get(title, -1) for title in SECTIONS]
    if not text.lstrip().startswith(content["name"]) or -1 in order or order != sorted(order):
        raise ValueError("The text layer is missing content or has an unexpected order.")
    if any(project["title"] not in text for project in content["projects"]):
        raise ValueError("A project heading is missing from the text layer.")

    expected_links = {"mailto:" + content["email"]}
    expected_links.update(item["url"] for item in content["profiles"])
    expected_links.update(item["url"] for project in content["projects"] for item in project["links"])
    if content["portfolioUrl"]:
        expected_links.add(content["portfolioUrl"])
    actual_links = set()
    for entry in page.get("/Annots", []):
        annotation = entry.get_object()
        action = annotation.get("/A")
        if annotation.get("/Subtype") != "/Link" or not action or not action.get("/URI"):
            continue
        actual_links.add(str(action["/URI"]))
        left, bottom, right, top = map(float, annotation["/Rect"])
        if not 0 <= left < right <= size[0] or not 0 <= bottom < top <= size[1]:
            raise ValueError("A hyperlink's clickable area extends outside the page.")
    if actual_links != expected_links:
        raise ValueError("PDF links differ from the editable résumé source.")
    print(f"Verified one A4 page, selectable text in section order, and {len(actual_links)} URL targets.")


if __name__ == "__main__":
    verify()

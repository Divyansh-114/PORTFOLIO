"""Render the public one-page A4 résumé from content.json."""

import json
from html import escape
from io import BytesIO
from pathlib import Path
from urllib.parse import urlsplit

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

HERE = Path(__file__).resolve().parent
OUTPUT = HERE.parents[1] / "public" / "resume" / "Divyansh_Saini_Resume.pdf"
PAGE_WIDTH, PAGE_HEIGHT = A4
LEFT = RIGHT = 40
TOP = 40
BOTTOM = 38
WIDTH = PAGE_WIDTH - LEFT - RIGHT
INK = "#111d30"
BLUE = "#164c91"
MUTED = "#394962"
RULE = HexColor("#d5dfeb")

BODY = ParagraphStyle(
    "body", fontName="Helvetica", fontSize=10.5, leading=13.1,
    textColor=HexColor(INK), alignment=TA_LEFT, splitLongWords=False,
)
SMALL = ParagraphStyle(
    "small", parent=BODY, fontSize=10.25, leading=12.5, textColor=HexColor(MUTED),
)
ITEM = ParagraphStyle("item", parent=BODY, leftIndent=10, bulletIndent=0, bulletFontSize=8)
NAME = ParagraphStyle(
    "name", parent=BODY, fontName="Helvetica-Bold", fontSize=24, leading=27,
)
HEADLINE = ParagraphStyle("headline", parent=BODY, fontName="Helvetica-Bold", fontSize=10.5)
HEADING = ParagraphStyle(
    "heading", parent=BODY, fontName="Helvetica-Bold", fontSize=11.2, leading=13.5,
    textColor=HexColor(BLUE),
)


def link(label, url):
    """Draw a short label and embed the target as a PDF link annotation."""
    target = urlsplit(url)
    if target.scheme not in {"https", "mailto"} or (target.scheme == "https" and not target.hostname):
        raise ValueError(f"Unsupported public link: {label}")
    return f'<link href="{escape(url, quote=True)}" color="{BLUE}"><u>{escape(label)}</u></link>'


class ResumePage:
    def __init__(self, canvas):
        self.canvas = canvas
        self.y = PAGE_HEIGHT - TOP

    def text(self, markup, style=BODY, *, gap=1.4, bullet=None):
        row = Paragraph(markup, style, bulletText=bullet)
        _, height = row.wrap(WIDTH, PAGE_HEIGHT)
        if self.y - height < BOTTOM:
            raise ValueError("The résumé exceeds the one-page layout. Shorten the content.")
        row.drawOn(self.canvas, LEFT, self.y - height)
        self.y -= height + gap

    def section(self, title):
        self.y -= 8
        self.text(escape(title), HEADING, gap=3)
        self.canvas.setStrokeColor(RULE)
        self.canvas.setLineWidth(.65)
        self.canvas.line(LEFT, self.y + 1, PAGE_WIDTH - RIGHT, self.y + 1)
        self.y -= 3

    def bullets(self, items):
        for item in items:
            self.text(escape(item), ITEM, bullet="•", gap=1.1)


def render(content):
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    # Render in memory so an overflow leaves the existing download intact.
    stream = BytesIO()
    canvas = Canvas(stream, pagesize=A4, pageCompression=1, invariant=1)
    canvas.setTitle(f"{content['name']} | Resume")
    canvas.setAuthor(content["name"])
    canvas.setSubject("Machine learning, computer vision, and data science resume")
    page = ResumePage(canvas)
    page.text(escape(content["name"]), NAME, gap=1.5)
    page.text(escape(content["headline"]), HEADLINE, gap=3)
    contacts = [link(content["email"], "mailto:" + content["email"]), escape(content["location"])]
    page.text(" &nbsp;|&nbsp; ".join(contacts), SMALL, gap=1.5)
    profiles = [link(item["label"], item["url"]) for item in content["profiles"]]
    if content["portfolioUrl"]:
        profiles.append(link("Portfolio", content["portfolioUrl"]))
    page.text(" &nbsp;|&nbsp; ".join(profiles), SMALL, gap=3)

    page.section("Professional Summary")
    page.text(escape(content["summary"]))

    page.section("Education")
    degree, *remaining = content["education"]
    page.text(f"<b>{escape(degree)}</b>")
    for entry in remaining:
        page.text(escape(entry))

    page.section("Technical Skills")
    for skill in content["skills"]:
        page.text(f"<b>{escape(skill['label'])}</b> &nbsp;|&nbsp; {escape(skill['items'])}")

    page.section("Experience")
    experience = content["experience"]
    page.text(f"<b>{escape(experience['title'])}</b> &nbsp;|&nbsp; {escape(experience['dates'])}")
    page.bullets(experience["bullets"])

    page.section("Selected Projects")
    for index, project in enumerate(content["projects"]):
        if index:
            page.y -= 3.5
        heading = f"<b>{escape(project['title'])}</b>"
        for item in project["links"]:
            heading += " &nbsp;|&nbsp; " + link(item["label"], item["url"])
        page.text(heading)
        page.bullets(project["bullets"])

    page.section("Achievements")
    page.bullets(content["achievements"])

    canvas.showPage()
    canvas.save()
    OUTPUT.write_bytes(stream.getvalue())
    print(f"Generated {OUTPUT} ({page.y - BOTTOM:.1f} pt of remaining body space)")


if __name__ == "__main__":
    render(json.loads((HERE / "content.json").read_text(encoding="utf-8")))

"""Build the single-page public CV from the portfolio data."""
import json
import sys
from io import BytesIO
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

data = json.loads(sys.stdin.buffer.read().decode("utf8"))
profile = data["profile"]
buffer = BytesIO()
width, height = A4
pdf = Canvas(buffer, pagesize=A4, invariant=True, lang="ru")
pdf.setTitle(profile["name"] + " — " + profile["title"])
pdf.setAuthor(profile["name"])
font = "Manrope"
pdfmetrics.registerFont(TTFont(font, str(Path(__file__).with_name("Manrope-SemiBold.ttf"))))
ink, body, blue = "#102A40", "#304B60", "#00648B"
left, right = 38, width - 38
site = "https://" + profile["site"] + "/"


def text(x, top, value, size=10, color=body, link=None):
    extent = pdfmetrics.stringWidth(value, font, size)
    if extent + x > right + 1:
        raise ValueError(f"Строка не помещается: {value}")
    pdf.setFont(font, size)
    pdf.setFillColor(HexColor(color))
    pdf.drawString(x, height - top, value)
    if link:
        pdf.linkURL(link, (x, height - top - 3, x + extent, height - top + size), relative=0)
    return x + extent


def lines(x, y, value, size=10, leading=14):
    for line in simpleSplit(value, font, size, right - x):
        text(x, y, line, size)
        y += leading
    return y


def heading(y, value):
    end = text(left, y, value, 14, blue)
    pdf.setStrokeColor(HexColor("#BDD7E2"))
    pdf.line(end + 12, height - y + 4, right, height - y + 4)
    return y + 21


pdf.setFillColor(HexColor(ink))
pdf.rect(0, height - 122, width, 122, fill=1, stroke=0)
text(left, 47, profile["name"], 26, "#FFFFFF")
text(left, 72, profile["title"], 15, "#9AE5FF")
text(left, 100, profile["email"], 10, "#FFFFFF", "mailto:" + profile["email"])
text(207, 100, profile["site"], 10, "#FFFFFF", site)
for x, name in [(304, "GitHub"), (387, "Telegram")]:
    url = next(s["href"] for s in data["contacts"] if s["name"] == name)
    text(x, 100, name, 10, "#FFFFFF", url)
text(385, 44, profile["location"], 10, "#FFFFFF")
text(385, 65, "Английский " + profile["english"], 10, "#C3DCEB")

text(left, 151, profile["employer"], 14, ink)
text(310, 151, "Опыт в разработке  ·  " + profile["experienceYears"] + " года", 11, body)
y = lines(left, 171, "Разрабатываю образовательные платформы, сайты и приложения для Windows. Проектирую API и интерфейсы, настраиваю сборку и развёртывание сервисов на Linux")
y = heading(y + 15, "Опыт в проектах")
for project in data["work"]:
    f = project.get("featured")
    text(left, y, f["title"] if f else project["title"], 11, blue, site + "#project/" + project["slug"])
    text(310, y, "  ·  ".join(project["stack"][:3]), 9, body)
    y = lines(left, y + 15, f["summary"] if f else project["tasks"]) + 14

y = heading(y + 4, "Технологии")
y = lines(left, y, "   ·   ".join(data["skills"]))
y = heading(y + 14, "Open Source")
library = data["library"]
text(left, y, library["title"], 11, blue, library["github"])
y = lines(left, y + 15, library["tasks"])
y = heading(y + 14, "Научная публикация и преподавание")
text(left, y, "Соавтор статьи в Journal of Chemical Education, 2024", 11, blue, data["article"]["url"])
y = lines(left, y + 15, data["title"], 9.5, 13)
y = lines(left, y + 5, "Веду авторский курс «" + profile["course"] + "»")
y = heading(y + 14, "Образование")
for item in profile["edu"]:
    text(left, y, item["year"] + "     " + item["degree"] + "   /   " + item["field"])
    y += 16
if y > height - 36:
    raise ValueError("Сократите текст, чтобы резюме поместилось на одной странице")
text(left, height - 26, "Все проекты и примеры работ    /    " + profile["site"], 9, blue, site + "#work")
pdf.showPage()
pdf.save()
Path("public/resume.pdf").write_bytes(buffer.getvalue())

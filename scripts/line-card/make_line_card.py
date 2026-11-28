"""Build public/urban-reach-line-card.pdf.

Run from the repo root:  python3 scripts/line-card/make_line_card.py
Edit BRANDS / CATEGORIES below when the line changes, then re-run and commit the PDF.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
OUT = ROOT / "public" / "urban-reach-line-card.pdf"

CHARCOAL = HexColor("#0e0e0e")
RAISED = HexColor("#161412")
RULE = HexColor("#2b2620")
AMBER = HexColor("#c9922f")
BONE = HexColor("#f2ede6")
BONE_DIM = HexColor("#b8b0a6")

pdfmetrics.registerFont(TTFont("Playfair", str(HERE / "fonts" / "Playfair.ttf")))
pdfmetrics.registerFont(TTFont("Inter", str(HERE / "fonts" / "Inter.ttf")))

BRANDS = [
    ("Samsung", "samsung"),
    ("Summit", "summit"),
    ("GE Appliances, a Haier company", "ge-haier"),
    ("Fisher & Paykel", "fisher-paykel"),
    ("Champion", "champion"),
    ("BUNN", "bunn"),
]

CATEGORIES = [
    ("Refrigeration", "Unit kitchens, breakrooms, and shared amenity spaces"),
    ("Dishwashers", "Under-counter and commercial dishwashing"),
    ("Beverage equipment", "Coffee brewers and beverage coolers"),
    ("Cooking appliances", "Ranges, cooktops, wall ovens, microwaves, ventilation"),
    ("Specialty & made-to-spec", "Sourced beyond our partner lines when a schedule calls for it"),
]

W, H = letter
M = 48  # page margin


def caps(c, text, x, y, size=7.5, color=AMBER, spacing=1.6, right=False):
    c.saveState()
    c.setFillColor(color)
    if right:
        x -= pdfmetrics.stringWidth(text.upper(), "Inter", size) + spacing * len(text)
    t = c.beginText(x, y)
    t.setFont("Inter", size)
    t.setCharSpace(spacing)
    t.textLine(text.upper())
    c.drawText(t)
    c.restoreState()


def main():
    c = canvas.Canvas(str(OUT), pagesize=letter)
    c.setTitle("Urban Reach® Line Card")
    c.setAuthor("Urban Reach LLC")
    c.setSubject("Authorized appliance brands and categories")

    c.setFillColor(CHARCOAL)
    c.rect(0, 0, W, H, stroke=0, fill=1)

    # Header
    lockup = ImageReader(str(ROOT / "public" / "brand" / "urban-reach-lockup.png"))
    lw = 118
    c.drawImage(lockup, M, H - M - lw * 798 / 1200, width=lw, height=lw * 798 / 1200, mask="auto")

    caps(c, "Line card · 2026", W - M, H - M - 10, right=True)
    c.setFillColor(BONE)
    c.setFont("Playfair", 30)
    c.drawRightString(W - M, H - M - 44, "Authorized dealer")
    c.setFont("Inter", 9.5)
    c.setFillColor(BONE_DIM)
    c.drawRightString(W - M, H - M - 62, "Commercial appliance procurement & installation · Central Texas")

    y = H - M - 112
    c.setStrokeColor(RULE)
    c.setLineWidth(0.8)
    c.line(M, y, W - M, y)

    # Brand grid: 3 columns x 2 rows
    caps(c, "Manufacturer partners", M, y - 26)
    cols, rows = 3, 2
    gap = 10
    cw = (W - 2 * M - gap * (cols - 1)) / cols
    ch = 84
    top = y - 40
    for i, (name, slug) in enumerate(BRANDS):
        col, row = i % cols, i // cols
        x = M + col * (cw + gap)
        cy = top - (row + 1) * ch - row * gap
        c.setFillColor(RAISED)
        c.setStrokeColor(RULE)
        c.roundRect(x, cy, cw, ch, 6, stroke=1, fill=1)
        img = ImageReader(str(ROOT / "public" / "brand" / "vendors" / f"{slug}-reversed.png"))
        iw, ih = img.getSize()
        max_w, max_h = cw - 44, 34
        scale = min(max_w / iw, max_h / ih)
        dw, dh = iw * scale, ih * scale
        c.drawImage(img, x + (cw - dw) / 2, cy + 32 + (max_h - dh) / 2, width=dw, height=dh, mask="auto")
        c.setFont("Inter", 8)
        c.setFillColor(BONE_DIM)
        c.drawCentredString(x + cw / 2, cy + 14, name)

    y = top - rows * ch - (rows - 1) * gap - 30
    c.setFont("Inter", 9)
    c.setFillColor(BONE_DIM)
    c.drawString(M, y, "Our partner lines are the starting point, not the limit. We source other manufacturers whenever a specification requires it.")

    # Categories
    y -= 34
    c.line(M, y + 14, W - M, y + 14)
    caps(c, "What we supply", M, y - 10)
    y -= 34
    for title, body in CATEGORIES:
        c.setFont("Playfair", 13.5)
        c.setFillColor(BONE)
        c.drawString(M, y, title)
        c.setFont("Inter", 9)
        c.setFillColor(BONE_DIM)
        c.drawString(M + 190, y + 1, body)
        y -= 22

    # What's included
    y -= 8
    c.line(M, y + 14, W - M, y + 14)
    caps(c, "One scope, start to finish", M, y - 10)
    y -= 32
    steps = [
        ("01", "Review", "We check each unit against the spec, the opening, and the date it is needed."),
        ("02", "Source & price", "Itemized pricing from manufacturer partners you can present to the client."),
        ("03", "Deliver & install", "Delivery and installation sequenced to your construction schedule."),
    ]
    for num, title, body in steps:
        c.setFont("Playfair", 13.5)
        c.setFillColor(AMBER)
        c.drawString(M, y, num)
        c.setFillColor(BONE)
        c.drawString(M + 30, y, title)
        c.setFont("Inter", 9)
        c.setFillColor(BONE_DIM)
        c.drawString(M + 190, y + 1, body)
        y -= 22

    # Footer band
    fh = 92
    c.setFillColor(HexColor("#211a15"))
    c.rect(0, 0, W, fh, stroke=0, fill=1)
    caps(c, "Request a bid", M, fh - 28)
    c.setFont("Playfair", 17)
    c.setFillColor(BONE)
    c.drawString(M, fh - 52, "(737) 381-6621   ·   info@urbanreachtx.com")
    c.setFont("Inter", 9)
    c.setFillColor(BONE_DIM)
    c.drawString(M, fh - 66, "urbanreachtx.com  ·  Send your equipment schedule and we respond within 48 hours.")
    caps(c, "Austin, Texas", W - M, fh - 28, color=BONE_DIM, right=True)
    c.setFont("Inter", 7)
    c.drawString(M, 11, "Urban Reach® is a registered trademark of Urban Reach LLC. Brand names and logos belong to their owners.")

    c.showPage()
    c.save()
    print(f"wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

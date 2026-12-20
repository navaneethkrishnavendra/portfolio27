"""Fix tiny top slivers on cropped hero renders and build optimized public PDF."""
import io
from pathlib import Path
from pypdf import PdfReader
from PIL import Image
from fpdf import FPDF

PDF_PATH = r"C:\Users\ravi4\.gemini\antigravity\brain\01832449-fe55-4da9-84f3-012c1ec00704\.user_uploaded\media_1797758224465_d512f503.pdf"
PUB = Path(r"c:\Users\ravi4\Desktop\personal website\public")

reader = PdfReader(PDF_PATH)

def get_emb(pnum, idx):
    return Image.open(io.BytesIO(reader.pages[pnum - 1].images[idx].data)).convert("RGB")

def crop_norm(img, l, t, r, b):
    w, h = img.size
    return img.crop((int(w * l), int(h * t), int(w * r), int(h * b)))

# Re-crop cleanly with zero outer border slivers
crops = [
    (6,  0, 0.265, 0.205, 0.777, 0.782, "projects/facade/facade-hero.webp"),
    (8,  0, 0.075, 0.222, 0.491, 0.674, "projects/interior/living-hero.webp"),
    (9,  0, 0.068, 0.244, 0.483, 0.690, "projects/kitchen/kitchen-hero.webp"),
    (10, 0, 0.326, 0.260, 0.750, 0.720, "projects/raaya-nilayam/raaya-hero.webp"),
]
for pnum, idx, l, t, r, b, rel in crops:
    im = crop_norm(get_emb(pnum, idx), l, t, r, b)
    im.save(PUB / rel, "WEBP", quality=92, method=5)
    print(f"cleaned {rel} -> {im.size}")

# Build optimized public PDF (pure ASCII for Helvetica)
pdf_out = PUB / "portfolio" / "vnk-selected-portfolio.pdf"
tmp_dir = Path(r"C:\Users\ravi4\.gemini\antigravity\brain\01832449-fe55-4da9-84f3-012c1ec00704\scratch\pdf_jpgs")
tmp_dir.mkdir(parents=True, exist_ok=True)

doc = FPDF(orientation="L", unit="mm", format="A4")
doc.set_auto_page_break(auto=False)

# Cover page
doc.add_page()
doc.set_fill_color(245, 240, 232)
doc.rect(0, 0, 297, 210, "F")
doc.set_fill_color(255, 89, 0)
doc.rect(0, 70, 297, 46, "F")
doc.set_text_color(250, 248, 244)
doc.set_font("Helvetica", "B", 66)
doc.set_xy(14, 76)
doc.cell(269, 34, "VNK - PORTFOLIO", align="L")
doc.set_text_color(21, 21, 21)
doc.set_font("Helvetica", "B", 15)
doc.set_xy(16, 128)
doc.cell(265, 8, "VENDRA NAVANEETH KRISHNA  |  BEYOND THE VISIBLE")
doc.set_font("Helvetica", "", 10.5)
doc.set_text_color(104, 104, 104)
doc.set_xy(16, 138)
doc.cell(265, 6, "Selected Academic & Design Works  |  B.Arch, Piloo Mody College of Architecture (2024 - Present)")
doc.set_xy(16, 147)
doc.cell(265, 6, "Email: vnavaneethkrishna33@gmail.com  |  Note: Office client drawings, phone & DOB omitted pending approval.")

def add_slide(title, subtitle, rel, note=""):
    src = PUB / rel
    if not src.exists():
        return
    jpg = tmp_dir / (src.parent.name + "_" + src.stem + ".jpg")
    with Image.open(src) as im:
        im = im.convert("RGB")
        im.thumbnail((1700, 1150), Image.Resampling.LANCZOS)
        im.save(jpg, "JPEG", quality=82)
        iw, ih = im.size
    doc.add_page()
    doc.set_fill_color(245, 240, 232)
    doc.rect(0, 0, 297, 210, "F")
    doc.set_fill_color(255, 89, 0)
    doc.rect(14, 12, 22, 1.5, "F")
    doc.set_text_color(21, 21, 21)
    doc.set_font("Helvetica", "B", 12.5)
    doc.set_xy(14, 15)
    doc.cell(240, 6, title)
    doc.set_font("Helvetica", "", 8.5)
    doc.set_text_color(104, 104, 104)
    doc.set_xy(14, 21)
    doc.cell(260, 5, subtitle)

    box_w, box_h = 269, 162
    ratio = min(box_w / iw, box_h / ih)
    dw, dh = iw * ratio, ih * ratio
    x = 14 + (box_w - dw) / 2
    y = 30 + (box_h - dh) / 2
    doc.image(str(jpg), x=x, y=y, w=dw, h=dh)

    if note:
        doc.set_font("Helvetica", "I", 7.5)
        doc.set_text_color(104, 104, 104)
        doc.set_xy(14, 196)
        doc.cell(230, 5, note, align="L")
    doc.set_font("Helvetica", "", 7.5)
    doc.set_text_color(104, 104, 104)
    doc.set_xy(245, 196)
    doc.cell(38, 5, f"VNK  |  {doc.page_no():02d}", align="R")

slides = [
    ("01  /  FACADE DESIGNING", "Adaptive louvers & decorative panels - Privacy, ventilation, and terrace greenery", "projects/facade/facade-hero.webp", "Source PDF page 6"),
    ("01  /  FACADE DESIGNING - ANGULAR LOUVERS", "Alternative A: Rhythmic angular vertical louvers enclosed in central white frame", "projects/facade/facade-angular-louvers.webp", "Source PDF page 7"),
    ("01  /  FACADE DESIGNING - SLATTED LOUVERS", "Alternative B: Uniform wooden slatted louvers for warmth and symmetry", "projects/facade/facade-slatted-louvers.webp", "Source PDF page 7"),
    ("02  /  INTERIOR DESIGNING", "Contemporary open-plan living area with sculptural feature wall & cove lighting", "projects/interior/living-hero.webp", "Source PDF page 8"),
    ("02  /  INTERIOR DESIGNING - DINING & TV", "Dining area with chandelier, dark wood accents & illuminated display unit", "projects/interior/dining-area.webp", "Source PDF page 8"),
    ("03  /  KITCHEN DESIGNING", "Minimalist L-shaped kitchen with glossy taupe cabinetry & white quartz countertops", "projects/kitchen/kitchen-hero.webp", "Source PDF page 9"),
    ("03  /  KITCHEN DESIGNING - MATERIAL DETAIL", "Marble-veined backsplash, integrated cooktop, flush sink & under-cabinet LED", "projects/kitchen/kitchen-backsplash.webp", "Source PDF page 9"),
    ("04  /  RAAYA NILAYAM", "Contemporary two-storey residence blending clean geometry with biophilic design", "projects/raaya-nilayam/raaya-hero.webp", "Source PDF page 10"),
    ("04  /  RAAYA NILAYAM - PLANS & MASSING", "Isometric site massing study (see website for full GF/FF plans)", "projects/raaya-nilayam/isometric-view.webp", "Source PDF page 11"),
    ("05  /  DECODING SECTIONS WORKSHOP", "Opus Hotel (Zaha Hadid Architects precedent) - Collaborative Academic Research, 12/2025", "projects/decoding-sections/opus-hotel-section.webp", "Team: Vendra Navaneeth Krishna, Swastik Nayak, Swetalini Dash, Atmajit Jena, Ushashi Samadder | Faculty: Ar. Rohit Garabadu"),
    ("05  /  DECODING SECTIONS - WALL SECTION", "Admin Block Sectional View & construction junction details", "projects/decoding-sections/wall-section-admin.webp", "Source PDF page 15 (rotated upright)"),
    ("05  /  DECODING SECTIONS - CAR MUSEUM", "1:200 longitudinal steel-truss section and ramped exhibition gallery study", "projects/decoding-sections/car-museum-section.webp", "Source PDF page 16 (rotated upright)"),
    ("06  /  SWASRAYA (AD-I, SEM 03)", "Where Care Meets Creativity - Hand-rendered Elevations (Front, Left, Back, Right)", "projects/swasraya/elevations.webp", "Piloo Mody College of Architecture | Source PDF page 49"),
    ("07  /  ECOTERRA ACADEMY (AD-II, SEM 04)", "Rooted in Earth, Designed for the Future - Trisulia, Odisha", "projects/ecoterra-academy/ecoterra-hero.webp", "Source PDF page 51"),
    ("07  /  ECOTERRA ACADEMY - MASTER SITE PLAN", "Plot Area: 20,234.3 sqm | Lily Pond, OAT, Academic & Admin Blocks", "projects/ecoterra-academy/site-plan.webp", "Source PDF page 54"),
    ("08  /  STUDENTS ACTIVITY CENTRE (MINOR DESIGN)", "The Living Bubble Cluster - Biomimetic Voronoi study (Collaborative Academic Project)", "projects/students-activity-centre/concept-voronoi.webp", "Team: Pragyan Paramita Das, Navneet Krishna Vendra, Sudha Kumari Sharma | Source PDF page 57"),
    ("09  /  AERONEX CO-WORKING SPACE (AD-III, SEM 05)", "Strata in Motion - Exterior & Twilight Architectural Views (Info Valley, Jatni)", "projects/aeronex/views-sheet.webp", "Source PDF page 71"),
    ("09  /  AERONEX - MATERIALS & PARAMETRIC LOUVERS", "Terracotta brick & CNC wooden parametric louver exploded axonometric", "projects/aeronex/materials-louvers.webp", "Source PDF page 63"),
    ("09  /  AERONEX - ELEVATIONS & SECTION", "Front elevation, right elevation & longitudinal section (+0 to +13500 mm)", "projects/aeronex/elevations-section-01.webp", "Source PDF page 69"),
]
for s in slides:
    add_slide(*s)

doc.output(str(pdf_out))
print(f"SUCCESS: {pdf_out} ({round(pdf_out.stat().st_size / (1024*1024), 2)} MB, {doc.page_no()} pages)")

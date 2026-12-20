"""
VNK Architectural Portfolio — Asset Extraction & Optimization Pipeline
Extracts, orients, crops, optimizes, and manifests assets from the 71-page PDF.
Preserves original architectural geometry, proportions, and attribution.
"""
import os
import io
import json
from pathlib import Path
from pypdf import PdfReader
import pypdfium2 as pdfium
from PIL import Image, ImageOps
from fpdf import FPDF

PDF_PATH = r"C:\Users\ravi4\.gemini\antigravity\brain\01832449-fe55-4da9-84f3-012c1ec00704\.user_uploaded\media_1797758224465_d512f503.pdf"
WORKSPACE = Path(r"c:\Users\ravi4\Desktop\personal website")
PUB = WORKSPACE / "public"

DIRS = [
    PUB / "images",
    PUB / "projects" / "facade",
    PUB / "projects" / "interior",
    PUB / "projects" / "kitchen",
    PUB / "projects" / "raaya-nilayam",
    PUB / "projects" / "decoding-sections",
    PUB / "projects" / "swasraya",
    PUB / "projects" / "ecoterra-academy",
    PUB / "projects" / "students-activity-centre",
    PUB / "projects" / "aeronex",
    PUB / "drawings",
    PUB / "portfolio",
]
for d in DIRS:
    d.mkdir(parents=True, exist_ok=True)

reader = PdfReader(PDF_PATH)
pdf = pdfium.PdfDocument(PDF_PATH)

manifest = []

def save_webp(img: Image.Image, rel_path: str, quality: int = 88, lossless: bool = False, max_width: int | None = None, meta: dict | None = None):
    out_path = PUB / rel_path
    out_path.parent.mkdir(parents=True, exist_ok=True)
    work = img.convert("RGB") if img.mode not in ("RGB", "RGBA") else img
    if max_width and work.width > max_width:
        ratio = max_width / work.width
        work = work.resize((max_width, int(work.height * ratio)), Image.Resampling.LANCZOS)
    if lossless:
        work.save(out_path, "WEBP", lossless=True, method=4)
    else:
        work.save(out_path, "WEBP", quality=quality, method=5)
    kb = round(out_path.stat().st_size / 1024, 1)
    entry = {
        "path": "/" + rel_path.replace("\\", "/"),
        "width": work.width,
        "height": work.height,
        "sizeKB": kb,
    }
    if meta:
        entry.update(meta)
    manifest.append(entry)
    print(f"  saved {entry['path']} ({work.width}x{work.height}, {kb}KB)")
    return entry

def render_page(page_num: int, scale: float = 2.0, rotate_ccw: int = 0) -> Image.Image:
    page = pdf[page_num - 1]
    bitmap = page.render(scale=scale)
    img = bitmap.to_pil()
    if rotate_ccw == 90:
        img = img.transpose(Image.Transpose.ROTATE_90)
    elif rotate_ccw == 270:
        img = img.transpose(Image.Transpose.ROTATE_270)
    elif rotate_ccw == 180:
        img = img.transpose(Image.Transpose.ROTATE_180)
    return img

def trim_white_border(img: Image.Image, threshold: int = 246, pad: int = 18) -> Image.Image:
    rgb = img.convert("RGB")
    gray = rgb.convert("L")
    # mask pixels darker than threshold
    mask = gray.point(lambda p: 255 if p < threshold else 0)
    bbox = mask.getbbox()
    if not bbox:
        return img
    x0 = max(0, bbox[0] - pad)
    y0 = max(0, bbox[1] - pad)
    x1 = min(img.width, bbox[2] + pad)
    y1 = min(img.height, bbox[3] + pad)
    return img.crop((x0, y0, x1, y1))

def get_embedded(page_num: int, img_idx: int) -> Image.Image:
    page = reader.pages[page_num - 1]
    data = page.images[img_idx].data
    return Image.open(io.BytesIO(data)).convert("RGB")

def crop_norm(img: Image.Image, l: float, t: float, r: float, b: float) -> Image.Image:
    w, h = img.size
    return img.crop((int(w * l), int(h * t), int(w * r), int(h * b)))

print("1. Extracting portrait & cover assets...")
# Portrait from page 4 (X9.png = index 2)
portrait = get_embedded(4, 2)
save_webp(portrait, "images/portrait-navaneeth.webp", quality=92, meta={"page": 4, "project": "About", "category": "Portrait", "caption": "Vendra Navaneeth Krishna — Portrait"})

# Cover sheet preview (page 1)
p1 = render_page(1, scale=1.0)
save_webp(p1, "images/cover-original.webp", quality=84, max_width=1600, meta={"page": 1, "project": "Portfolio Cover", "category": "Editorial", "caption": "Original portfolio cover sheet"})

# Page 3 content diagram (optional visual reference)
p3 = render_page(3, scale=1.0)
save_webp(p3, "images/contents-sketch.webp", quality=82, max_width=1600, meta={"page": 3, "project": "Contents", "category": "Editorial", "caption": "Original portfolio contents spread"})

print("2. Extracting 01 — Facade Designing (p06-p07)...")
p6_raw = get_embedded(6, 0) # 1920x972 (excludes top/bottom white bars)
# Crop pure facade render from p06
facade_hero = crop_norm(p6_raw, 0.263, 0.201, 0.779, 0.785)
save_webp(facade_hero, "projects/facade/facade-hero.webp", quality=92, meta={"page": 6, "project": "Facade Designing", "category": "Facade", "caption": "Adaptive facade — Decorative red jaali louvers and open terrace garden"})
save_webp(p6_raw, "projects/facade/facade-sheet-01.webp", quality=82, max_width=1600, meta={"page": 6, "project": "Facade Designing", "category": "Editorial", "caption": "Facade Designing presentation sheet 01"})

# Facade alternatives from page 7 (raw embedded!)
facade_alt_angular = get_embedded(7, 1) # 661x445
facade_alt_slatted = get_embedded(7, 2) # 662x420
# Crop tiny outer border if present
save_webp(facade_alt_angular, "projects/facade/facade-angular-louvers.webp", quality=92, meta={"page": 7, "project": "Facade Designing", "category": "Facade", "caption": "Alternative A — Angular vertical kinetic louvers"})
save_webp(facade_alt_slatted, "projects/facade/facade-slatted-louvers.webp", quality=92, meta={"page": 7, "project": "Facade Designing", "category": "Facade", "caption": "Alternative B — Uniform slatted timber louvers"})

print("3. Extracting 02 — Interior Designing (p08)...")
p8_raw = get_embedded(8, 0)
interior_living = crop_norm(p8_raw, 0.075, 0.200, 0.491, 0.676)
save_webp(interior_living, "projects/interior/living-hero.webp", quality=92, meta={"page": 8, "project": "Interior Designing", "category": "Interiors", "caption": "Open-plan living room with sculptural wave wall installation and cove lighting"})

interior_names = [
    ("wardrobe-elevation.webp", "Minimalist taupe wardrobe cabinetry with under-cabinet lighting"),
    ("foyer-cabinetry.webp", "Entry foyer storage cabinetry with integrated niche"),
    ("living-alternate.webp", "Alternate perspective of living area and dark wood doors"),
    ("tv-unit-glass-partition.webp", "Floating TV console with fluted backdrop and black-framed glass partition"),
    ("dining-area.webp", "Contemporary dining space with chandelier and illuminated glass crockery unit"),
]
for i, (fname, cap) in enumerate(interior_names, start=1):
    im = get_embedded(8, i)
    save_webp(im, f"projects/interior/{fname}", quality=92, meta={"page": 8, "project": "Interior Designing", "category": "Interiors", "caption": cap})

print("4. Extracting 03 — Kitchen Designing (p09)...")
p9_raw = get_embedded(9, 0)
kitchen_hero = crop_norm(p9_raw, 0.068, 0.220, 0.484, 0.692)
save_webp(kitchen_hero, "projects/kitchen/kitchen-hero.webp", quality=92, meta={"page": 9, "project": "Kitchen Designing", "category": "Interiors", "caption": "L-shaped minimalist kitchen with taupe glossy cabinetry and white quartz countertop"})
kitchen_backsplash = get_embedded(9, 1)
kitchen_crockery = get_embedded(9, 2)
save_webp(kitchen_backsplash, "projects/kitchen/kitchen-backsplash.webp", quality=92, meta={"page": 9, "project": "Kitchen Designing", "category": "Interiors", "caption": "Marble-veined backsplash with flush sink, gas cooktop, and under-cabinet LED"})
save_webp(kitchen_crockery, "projects/kitchen/kitchen-crockery-display.webp", quality=92, meta={"page": 9, "project": "Kitchen Designing", "category": "Interiors", "caption": "Floor-to-ceiling illuminated glass-front crockery unit and stainless steel refrigerator"})

print("5. Extracting 04 — Raaya Nilayam (p10-p11)...")
p10_raw = get_embedded(10, 0)
raaya_hero = crop_norm(p10_raw, 0.326, 0.236, 0.752, 0.722)
save_webp(raaya_hero, "projects/raaya-nilayam/raaya-hero.webp", quality=92, meta={"page": 10, "project": "Raaya Nilayam", "category": "Architecture", "caption": "Twilight exterior perspective of Raaya Nilayam two-storey contemporary residence"})

p11_raw = get_embedded(11, 0)
raaya_gf_plan = crop_norm(p11_raw, 0.045, 0.140, 0.275, 0.855)
raaya_ff_plan = crop_norm(p11_raw, 0.295, 0.215, 0.515, 0.790)
save_webp(raaya_gf_plan, "projects/raaya-nilayam/ground-floor-plan.webp", quality=90, meta={"page": 11, "project": "Raaya Nilayam", "category": "Technical Drawings", "caption": "Raaya Nilayam — Ground Floor Plan"})
save_webp(raaya_ff_plan, "projects/raaya-nilayam/first-floor-plan.webp", quality=90, meta={"page": 11, "project": "Raaya Nilayam", "category": "Technical Drawings", "caption": "Raaya Nilayam — First Floor Plan"})
save_webp(get_embedded(11, 1), "projects/raaya-nilayam/elevation-model.webp", quality=92, meta={"page": 11, "project": "Raaya Nilayam", "category": "Architecture", "caption": "Front elevation architectural model study"})
save_webp(get_embedded(11, 2), "projects/raaya-nilayam/isometric-view.webp", quality=92, meta={"page": 11, "project": "Raaya Nilayam", "category": "Architecture", "caption": "Isometric massing and site context study"})

print("6. Extracting 05 — Decoding Sections Workshop (p13-p17, rotated 90° CCW)...")
ds_pages = [
    (13, "cover.webp", "Decoding Sections Workshop cover sheet — Car Museum section study"),
    (14, "opus-hotel-section.webp", "Opus Hotel (Zaha Hadid Architects precedent) — Central void, stack ventilation & sectional study"),
    (15, "wall-section-admin.webp", "Admin Block Wall Section — Blow-up section, staircase, wall-floor junction & structural details"),
    (16, "car-museum-section.webp", "Car Museum (Page 04) — 1:200 longitudinal steel-truss section & gallery studies"),
    (17, "car-museum-plan.webp", "Car Museum (Page 03) — 1:250 continuous ramped gallery plan & stack ventilation diagram"),
]
for pnum, fname, cap in ds_pages:
    im = render_page(pnum, scale=2.4, rotate_ccw=90)
    save_webp(im, f"projects/decoding-sections/{fname}", quality=88, max_width=2000, meta={"page": pnum, "project": "Decoding Sections Workshop", "category": "Workshops", "caption": cap})

print("7. Extracting 06 — Professional & Technical CAD Drawings (p18-p42, vector render at 2.1x)...")
cad_pages = [
    (18, "samhita-college-ceiling-plan.webp", "Samhita College", "Ceiling Lighting Layout", "Antlon Architects", "1:250", "10-01-26"),
    (19, "samhita-college-floor-plan.webp", "Samhita College", "Floor Plan", "Antlon Architects", "1:250", "10-01-26"),
    (20, "villa-47-gf-electrical.webp", "Villa 47", "Ground Floor Electrical Drawing", "VAID", "NTS", "—"),
    (21, "villa-47-ff-electrical.webp", "Villa 47", "First Floor Electrical Drawing", "VAID", "NTS", "—"),
    (22, "villa-47-plumbing.webp", "Villa 47", "Plumbing Drawing (Sewage, Water Supply & Sink Details)", "VAID", "NTS", "—"),
    (23, "kadiyam-residence-3f-4f-plan.webp", "Kadiyam Residence", "Third & Fourth Floor Plans", "Antlon Architects", "1:250", "20-06-26"),
    (24, "kadiyam-residence-stilt-1f-2f-plan.webp", "Kadiyam Residence", "Stilt, First & Second Floor Plans", "Antlon Architects", "1:250", "20-06-26"),
    (25, "kadiyam-residence-plumbing-01.webp", "Kadiyam Residence", "Plumbing Drawing — First & Second Floor (Sheet A)", "Antlon Architects", "1:250", "20-06-26"),
    (26, "kadiyam-residence-plumbing-02.webp", "Kadiyam Residence", "Plumbing Drawing — First & Second Floor (Sheet B)", "Antlon Architects", "1:250", "20-06-26"),
    (27, "hyderabad-residence-2f-terrace-plan.webp", "Hyderabad Residence", "Second Floor & Terrace Floor Plans", "Antlon Architects", "1:250", "12-06-26"),
    (28, "hyderabad-residence-gf-1f-plan.webp", "Hyderabad Residence", "Ground Floor & First Floor Plans", "Antlon Architects", "1:250", "12-06-26"),
    (29, "kalyan-residence-ff-electrical.webp", "Hyderabad / Kalyan Residence", "First Floor Electrical Drawing", "VAID", "NTS", "—"),
    (30, "kalyan-residence-plumbing.webp", "Hyderabad / Kalyan Residence", "Plumbing Drawing & Key Plans", "VAID", "NTS", "—"),
    (31, "kalyan-residence-2f-electrical.webp", "Hyderabad / Kalyan Residence", "Second Floor Electrical Drawing", "VAID", "NTS", "—"),
    (32, "kalyan-residence-gf-electrical.webp", "Hyderabad / Kalyan Residence", "Ground Floor Electrical Drawing", "VAID", "NTS", "—"),
    (33, "kalyan-residence-terrace-electrical.webp", "Hyderabad / Kalyan Residence", "Terrace Floor Electrical Drawing", "VAID", "NTS", "—"),
    (34, "manish-kumar-residence-floor-plan.webp", "Residence (Venkata Manish Kumar)", "Ground & First Floor Plan", "Antlon Architects", "1:250", "10-01-26"),
    (35, "manish-kumar-residence-plumbing.webp", "Residence (Venkata Manish Kumar)", "Plumbing Plan", "Antlon Architects", "1:250", "10-01-26"),
    (36, "bhimavaram-residence-1f-terrace-plan.webp", "Bhimavaram Residence", "First & Terrace Floor Plans", "Antlon Architects", "1:250", "11-06-26"),
    (37, "bhimavaram-residence-stilt-gf-plan.webp", "Bhimavaram Residence", "Stilt & Ground Floor Plans", "Antlon Architects", "1:250", "11-06-26"),
    (38, "ayyappa-temple-1f-plan.webp", "Ayyappa Swami Temple", "First Floor Plan — Convention Hall & Rooms", "Antlon Architects", "1:250", "09-01-26"),
    (39, "ayyappa-temple-2f-plan.webp", "Ayyappa Swami Temple", "Second Floor Plan — Guest Rooms", "Antlon Architects", "1:250", "09-01-26"),
    (40, "ayyappa-temple-gf-plan.webp", "Ayyappa Swami Temple", "Ground Floor Plan — Dining Hall", "Antlon Architects", "1:250", "09-01-26"),
    (41, "syam-babu-roof-beam-centering.webp", "Syam Babu Residence", "Roof Beam & Slab Centering Details", "Square Associates", "NTS", "23-06-26"),
    (42, "syam-babu-typical-floor-plan.webp", "Syam Babu Residence", "Typical Floor Plan-2", "Square Associates", "NTS", "23-06-26"),
]
for pnum, fname, proj, title, firm, scale, date in cad_pages:
    im = render_page(pnum, scale=2.0)
    im = trim_white_border(im, threshold=245, pad=22)
    save_webp(im, f"drawings/{fname}", quality=86, max_width=2200, meta={
        "page": pnum, "project": proj, "category": "Technical Drawings",
        "caption": f"{proj} — {title} ({firm}, {scale})",
        "firm": firm, "scale": scale, "date": date, "requiresApproval": True
    })

print("8. Extracting 07 — AD-I Swasraya (p43-p50)...")
swasraya_pages = [
    (44, "site-analysis.webp", "Research", "Swasraya — Hand-drawn Site Analysis (Bhubaneswar, climate, topography & SWOT)"),
    (45, "site-plan.webp", "Architecture", "Swasraya — Hand-rendered Site Plan (Residence, Clinic & Landscape)"),
    (46, "ground-floor-plan.webp", "Technical Drawings", "Swasraya — Hand-drafted Ground Floor Plan"),
    (47, "first-floor-plan.webp", "Technical Drawings", "Swasraya — Hand-drafted First Floor Plan"),
    (48, "sections-and-view.webp", "Technical Drawings", "Swasraya — Sections XX', YY' and Perspective Elevation Sketch"),
    (49, "elevations.webp", "Architecture", "Swasraya — Hand-rendered Elevations (Front, Left, Back with kinetic louvers, Right)"),
    (50, "concept-sheet.webp", "Research", "Swasraya — Concept Sheet: Dual Harmony (Where Care Meets Creativity)"),
]
for pnum, fname, cat, cap in swasraya_pages:
    im = render_page(pnum, scale=2.2)
    save_webp(im, f"projects/swasraya/{fname}", quality=86, max_width=1500, meta={"page": pnum, "project": "Swasraya (AD-I)", "category": cat, "caption": cap})

print("9. Extracting 08 — AD-II Ecoterra Academy (p51-p55)...")
ecoterra_hero = get_embedded(51, 0) # 1337x745 pure hero render!
save_webp(ecoterra_hero, "projects/ecoterra-academy/ecoterra-hero.webp", quality=92, meta={"page": 51, "project": "Ecoterra Academy", "category": "Visualization", "caption": "Ecoterra Academy — Curved bamboo-louver academic block and green-roof mound"})
ecoterra_pages = [
    (52, "concept-materials.webp", "Research", "Ecoterra Academy — Concept Statement, Design Story & Material Palette"),
    (53, "site-analysis.webp", "Research", "Ecoterra Academy — Site Analysis, Climate Graph, Flora & SWOT (Trisulia, Odisha)"),
    (54, "site-plan.webp", "Architecture", "Ecoterra Academy — Master Site Plan (20,234.3 sqm, Lily Pond & OAT)"),
    (55, "floor-plans-render.webp", "Technical Drawings", "Ecoterra Academy — Stacked Curved Floor Plans & Exterior Perspective"),
]
for pnum, fname, cat, cap in ecoterra_pages:
    im = render_page(pnum, scale=1.0)
    save_webp(im, f"projects/ecoterra-academy/{fname}", quality=86, max_width=1600, meta={"page": pnum, "project": "Ecoterra Academy", "category": cat, "caption": cap})

print("10. Extracting 09 — Minor Design: Students Activity Centre (p56-p60)...")
sac_pages = [
    (57, "concept-voronoi.webp", "Research", "Students Activity Centre — Concept & Form Development (Molecular Clouds & Voronoi Skeleton)"),
    (58, "site-analysis.webp", "Research", "Students Activity Centre — Site Analysis, Sun Path & SWOT (Cuttack)"),
    (59, "plans-and-sections.webp", "Technical Drawings", "Students Activity Centre — Basement & Ground Floor Plans and Sections XX', YY'"),
    (60, "elevations-renders.webp", "Architecture", "Students Activity Centre — Voronoi Elevations and Atmospheric Renders"),
]
for pnum, fname, cat, cap in sac_pages:
    im = render_page(pnum, scale=2.2)
    save_webp(im, f"projects/students-activity-centre/{fname}", quality=86, max_width=1500, meta={"page": pnum, "project": "Students Activity Centre", "category": cat, "caption": cap})

print("11. Extracting 10 — AD-III Aeronex Co-Working Space (p61-p71)...")
aeronex_pages = [
    (61, "cover-pavilion.webp", "Visualization", "Aeronex (AD-III) — Cover pavilion study"),
    (62, "concept-strata.webp", "Research", "Aeronex — Concept: Strata in Motion (Geological Layers & Architectural Skin)"),
    (63, "materials-louvers.webp", "Research", "Aeronex — Terracotta Brick & CNC Wooden Parametric Louvers Exploded Axonometric"),
    (64, "site-plan.webp", "Technical Drawings", "Aeronex — Site Plan (Sheet 01, 10,117 sqm, Info Valley, Jatni)"),
    (65, "siting-plan.webp", "Technical Drawings", "Aeronex — Siting Plan (Sheet 02)"),
    (66, "ground-floor-plan.webp", "Technical Drawings", "Aeronex — Ground Floor Plan (Sheet 03, Central Water Court & Convention Hall)"),
    (67, "first-floor-plan.webp", "Technical Drawings", "Aeronex — First Floor Plan (Sheet 04, Modular Co-Working Offices)"),
    (68, "second-floor-plan.webp", "Technical Drawings", "Aeronex — Second Floor Plan (Sheet 05, Breakout Lobby, Gym, Library & Terraces)"),
    (69, "elevations-section-01.webp", "Technical Drawings", "Aeronex — Front Elevation, Right Elevation & Longitudinal Section (Sheet 06)"),
    (70, "elevations-section-02.webp", "Technical Drawings", "Aeronex — Right Elevation, Back Elevation & Transverse Courtyard Section (Sheet 07)"),
    (71, "views-sheet.webp", "Visualization", "Aeronex — Exterior & Twilight Architectural Views (Sheet 08)"),
]
for pnum, fname, cat, cap in aeronex_pages:
    im = render_page(pnum, scale=2.2)
    save_webp(im, f"projects/aeronex/{fname}", quality=88, max_width=1600, meta={"page": pnum, "project": "Aeronex Co-Working Space", "category": cat, "caption": cap})

# Also crop key individual views from Aeronex sheet 71 (rendered from high-scale page to preserve softness nicely)
p71_img = render_page(71, scale=2.5)
# 4 rows x 2 cols grid inside sheet 71 (approximate coordinates from sheet screenshot)
aeronex_crops = [
    ("view-01-front-day.webp", 0.032, 0.088, 0.487, 0.273, "Aeronex — Front parametric facade (day view)"),
    ("view-02-side-day.webp", 0.514, 0.088, 0.960, 0.273, "Aeronex — Side elevation perspective"),
    ("view-03-entrance-day.webp", 0.032, 0.296, 0.487, 0.478, "Aeronex — Main entrance facade with warm terracotta base"),
    ("view-04-rear-day.webp", 0.514, 0.296, 0.960, 0.478, "Aeronex — Rear facade and parking arrival"),
    ("view-05-twilight.webp", 0.032, 0.499, 0.487, 0.683, "Aeronex — Illuminated twilight facade perspective"),
    ("view-06-corner-dusk.webp", 0.514, 0.499, 0.960, 0.683, "Aeronex — Three-quarter campus approach at dusk"),
]
for fname, l, t, r, b, cap in aeronex_crops:
    c = crop_norm(p71_img, l, t, r, b)
    save_webp(c, f"projects/aeronex/{fname}", quality=90, meta={"page": 71, "project": "Aeronex Co-Working Space", "category": "Visualization", "caption": cap})

# Write extracted JSON manifest
manifest_path = WORKSPACE / "scripts" / "extracted_manifest.json"
manifest_path.parent.mkdir(parents=True, exist_ok=True)
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)
print(f"\nTotal assets extracted: {len(manifest)}")

print("\n12. Building optimized recruiter-friendly public PDF (excluding office drawings, phone & DOB)...")
pdf_out = PUB / "portfolio" / "vnk-selected-portfolio.pdf"
doc = FPDF(orientation="L", unit="mm", format="A4")
doc.set_auto_page_break(auto=False)

# Cover page
doc.add_page()
doc.set_fill_color(245, 240, 232) # warm paper #F5F0E8
doc.rect(0, 0, 297, 210, "F")
doc.set_fill_color(255, 89, 0) # accent #FF5900
doc.rect(0, 72, 297, 46, "F")
doc.set_text_color(250, 248, 244)
doc.set_font("Helvetica", "B", 68)
doc.set_xy(14, 78)
doc.cell(269, 34, "VNK — PORTFOLIO", align="L")
doc.set_text_color(21, 21, 21)
doc.set_font("Helvetica", "B", 16)
doc.set_xy(16, 130)
doc.cell(265, 8, "VENDRA NAVANEETH KRISHNA  |  BEYOND THE VISIBLE")
doc.set_font("Helvetica", "", 11)
doc.set_text_color(104, 104, 104)
doc.set_xy(16, 140)
doc.cell(265, 6, "Selected Academic & Design Works  |  Bachelor of Architecture, Piloo Mody College of Architecture (2024-Present)")
doc.set_xy(16, 149)
doc.cell(265, 6, "Contact: vnavaneethkrishna33@gmail.com  |  Note: Confidential office drawings & personal contact phone omitted pending approval.")

# Selected slides for public recruiter PDF (convert WebP -> temp JPG in scratch for fpdf)
tmp_dir = Path(r"C:\Users\ravi4\.gemini\antigravity\brain\01832449-fe55-4da9-84f3-012c1ec00704\scratch\pdf_jpgs")
tmp_dir.mkdir(parents=True, exist_ok=True)

def add_image_slide(title: str, subtitle: str, webp_rel: str, note: str = ""):
    src = PUB / webp_rel
    if not src.exists():
        return
    jpg = tmp_dir / (src.stem + ".jpg")
    with Image.open(src) as im:
        im = im.convert("RGB")
        im.thumbnail((1800, 1200), Image.Resampling.LANCZOS)
        im.save(jpg, "JPEG", quality=84)
        iw, ih = im.size
    doc.add_page()
    doc.set_fill_color(245, 240, 232)
    doc.rect(0, 0, 297, 210, "F")
    # top accent hairline
    doc.set_fill_color(255, 89, 0)
    doc.rect(14, 12, 22, 1.5, "F")
    doc.set_text_color(21, 21, 21)
    doc.set_font("Helvetica", "B", 13)
    doc.set_xy(14, 15)
    doc.cell(200, 6, title)
    doc.set_font("Helvetica", "", 8.5)
    doc.set_text_color(104, 104, 104)
    doc.set_xy(14, 21)
    doc.cell(260, 5, subtitle)

    # Fit image in 269 x 162 box starting at (14, 30)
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
        doc.cell(269, 5, note, align="L")
    doc.set_font("Helvetica", "", 7.5)
    doc.set_text_color(104, 104, 104)
    doc.set_xy(245, 196)
    doc.cell(38, 5, f"VNK  |  {doc.page_no():02d}", align="R")

slides = [
    ("01  /  FACADE DESIGNING", "Adaptive louvers & decorative panels — Privacy, ventilation, and terrace greenery", "projects/facade/facade-hero.webp", "Source PDF page 6"),
    ("01  /  FACADE DESIGNING — ANGULAR LOUVERS", "Alternative A: Rhythmic angular vertical louvers enclosed in central white frame", "projects/facade/facade-angular-louvers.webp", "Source PDF page 7"),
    ("01  /  FACADE DESIGNING — SLATTED LOUVERS", "Alternative B: Uniform wooden slatted louvers for warmth and symmetry", "projects/facade/facade-slatted-louvers.webp", "Source PDF page 7"),
    ("02  /  INTERIOR DESIGNING", "Contemporary open-plan living area with sculptural feature wall & cove lighting", "projects/interior/living-hero.webp", "Source PDF page 8"),
    ("02  /  INTERIOR DESIGNING — DINING", "Dining area with chandelier, dark wood accents & illuminated display unit", "projects/interior/dining-area.webp", "Source PDF page 8"),
    ("03  /  KITCHEN DESIGNING", "Minimalist L-shaped kitchen with glossy taupe cabinetry & white quartz countertops", "projects/kitchen/kitchen-hero.webp", "Source PDF page 9"),
    ("03  /  KITCHEN DESIGNING — MATERIAL DETAIL", "Marble-veined backsplash, integrated cooktop, flush sink & under-cabinet LED", "projects/kitchen/kitchen-backsplash.webp", "Source PDF page 9"),
    ("04  /  RAAYA NILAYAM", "Contemporary two-storey residence blending clean geometry with biophilic design", "projects/raaya-nilayam/raaya-hero.webp", "Source PDF page 10"),
    ("04  /  RAAYA NILAYAM — GROUND FLOOR PLAN", "Spatial planning & circulation layout", "projects/raaya-nilayam/ground-floor-plan.webp", "Source PDF page 11"),
    ("05  /  DECODING SECTIONS WORKSHOP", "Opus Hotel (Zaha Hadid Architects precedent) — Collaborative Academic Research, 12/2025", "projects/decoding-sections/opus-hotel-section.webp", "Team: Vendra Navaneeth Krishna, Swastik Nayak, Swetalini Dash, Atmajit Jena, Ushashi Samadder | Faculty: Ar. Rohit Garabadu"),
    ("05  /  DECODING SECTIONS — WALL SECTION", "Admin Block Sectional View & construction junction details", "projects/decoding-sections/wall-section-admin.webp", "Source PDF page 15 (rotated upright)"),
    ("05  /  DECODING SECTIONS — CAR MUSEUM", "1:200 longitudinal steel-truss section and ramped exhibition gallery study", "projects/decoding-sections/car-museum-section.webp", "Source PDF page 16 (rotated upright)"),
    ("06  /  SWASRAYA (AD-I, SEM 03)", "Where Care Meets Creativity — Hand-rendered Site Plan & Elevations", "projects/swasraya/elevations.webp", "Piloo Mody College of Architecture | Source PDF page 49"),
    ("07  /  ECOTERRA ACADEMY (AD-II, SEM 04)", "Rooted in Earth, Designed for the Future — Trisulia, Odisha", "projects/ecoterra-academy/ecoterra-hero.webp", "Source PDF page 51"),
    ("07  /  ECOTERRA ACADEMY — MASTER SITE PLAN", "Plot Area: 20,234.3 sqm | Lily Pond, OAT, Academic & Admin Blocks", "projects/ecoterra-academy/site-plan.webp", "Source PDF page 54"),
    ("08  /  STUDENTS ACTIVITY CENTRE (MINOR DESIGN)", "The Living Bubble Cluster — Biomimetic Voronoi study (Collaborative Academic Project)", "projects/students-activity-centre/concept-voronoi.webp", "Team: Pragyan Paramita Das, Navneet Krishna Vendra, Sudha Kumari Sharma | Source PDF page 57"),
    ("09  /  AERONEX CO-WORKING SPACE (AD-III, SEM 05)", "Strata in Motion — Exterior & Twilight Views (Info Valley, Jatni)", "projects/aeronex/views-sheet.webp", "Source PDF page 71"),
    ("09  /  AERONEX — MATERIALS & PARAMETRIC LOUVERS", "Terracotta brick & CNC wooden parametric louver exploded axonometric", "projects/aeronex/materials-louvers.webp", "Source PDF page 63"),
    ("09  /  AERONEX — ELEVATIONS & SECTION", "Front elevation, right elevation & longitudinal section (+0 to +13500 mm)", "projects/aeronex/elevations-section-01.webp", "Source PDF page 69"),
]
for args in slides:
    add_image_slide(*args)

doc.output(str(pdf_out))
print(f"Optimized public PDF written: {pdf_out} ({round(pdf_out.stat().st_size / (1024*1024), 2)} MB, {doc.page_no()} pages)")

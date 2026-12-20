export type ProjectCategory =
  | "Facade"
  | "Interiors"
  | "Architecture"
  | "Workshops"
  | "Technical Drawings"
  | "Research";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  sourcePage: number;
  aspect?: "landscape" | "portrait" | "wide" | "square";
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  year?: string;
  location?: string;
  typology: string;
  attribution: "Individual Work" | "Collaborative Academic Work" | "Collaborative Workshop & Research" | "Professional Office Documentation";
  team?: string[];
  faculty?: string[];
  precedentCredit?: string;
  firmCredit?: string;
  heroImage: string;
  heroAlt: string;
  sourcePages: number[];
  intention: string;
  contribution: string;
  description: string;
  highlights: string[];
  materials?: { name: string; swatch: string; note: string }[];
  specs: ProjectSpec[];
  images: ProjectImage[];
  hasComparisonSlider?: boolean;
  comparison?: {
    beforeSrc: string;
    beforeLabel: string;
    afterSrc: string;
    afterLabel: string;
    caption: string;
  };
  featured?: boolean;
}

export const SITE_META = {
  brand: "VNK",
  title: "VNK — BEYOND THE VISIBLE",
  fullName: "Vendra Navaneeth Krishna",
  shortName: "Navaneeth",
  role: "Architecture Student",
  subtitle: "Architecture Student / Architectural Design / Computational Design / Visualization",
  primaryTagline: "Designing spaces. Shaping experiences.",
  secondaryTagline: "From the first line to the final experience.",
  processSteps: ["LINE", "FORM", "SPACE", "EXPERIENCE"] as const,
  institution: "Piloo Mody College of Architecture",
  degree: "Bachelor of Architecture (B.Arch)",
  period: "2024 – Present",
  email: "vnavaneethkrishna33@gmail.com",
  portfolioPdfUrl: "/portfolio/vnk-selected-portfolio.pdf",
  portraitSrc: "/images/portrait-navaneeth.webp",
  heroSrc: "/projects/ecoterra-academy/ecoterra-hero.webp",
  heroCredit: "Ecoterra Academy — AD-II Studio Render (Source PDF Page 51)",
};

export const ABOUT_STATEMENT =
  "I am an undergraduate architecture student interested in how architecture shapes human experiences, emotions, and everyday interactions. I observe the subtle relationships between people and the spaces they inhabit — the pauses, movements, gatherings, and quiet moments that often go unnoticed. My approach focuses on creating spaces that feel meaningful, engaging, and responsive to human experience while balancing functionality, atmosphere, and context.";

export const EDUCATION = [
  {
    institution: "Piloo Mody College of Architecture",
    program: "Bachelor of Architecture (B.Arch)",
    period: "2024 – Present",
    detail: "Undergraduate studio focusing on architectural design, sectional research, computational thinking, and visualization.",
  },
  {
    institution: "Tirumala Junior College",
    program: "Higher Secondary Education",
    period: "2022 – 2024",
    detail: "Pre-university foundation prior to entering architectural school.",
  },
  {
    institution: "Surya Deep English Medium School",
    program: "Primary & Secondary Education",
    period: "2008 – 2022",
    detail: "Foundational schooling.",
  },
];

export const WORKSHOPS = [
  {
    title: "Decoding Sections Workshop",
    mentor: "Ar. Rohit Garabadu",
    date: "12 / 2025",
    institution: "Piloo Mody College of Architecture",
    description:
      "Collaborative academic workshop analyzing sectional hierarchy, stack ventilation, circulation, and wall-section detailing through Opus Hotel, Admin Block, and Car Museum studies.",
  },
  {
    title: "Vertical Studio",
    mentor: "Ar. Rohit Garabadu",
    date: "Academic Studio",
    institution: "Piloo Mody College of Architecture",
    description:
      "Cross-year collaborative studio exploring spatial design thinking and architectural representation.",
  },
];

export const CASE_STUDY_VISITS = [
  { location: "Bhubaneswar, Odisha", note: "Institutional, civic, and contemporary regional architecture study." },
  { location: "Kerala & Tamil Nadu", note: "Vernacular, climatic, and spatial precedent visits." },
];

export const TALKS_ATTENDED = [
  "Ar. SwayamPrakash Mohanty",
  "Ar. Dibya Singh Jena",
  "Ar. Ankita Mishra",
  "Ar. Rohit Garabadu",
  "Ar. Shankar Giri",
  "Ar. Suvoj Mohanty",
  "Ar. Amit Bhatacharya",
  "Ar. RajShekhar Chowdary",
  "Ar. Rohit Kumar",
  "Ar. Sadhana Devi",
  "Ar. Somwya Sri",
];

export const LANGUAGES = ["English", "Telugu", "Hindi"];

export const INTERESTS = [
  "Biomimicry Study",
  "Sketching",
  "Model Making",
  "Computational & Digital Design",
  "Gaming",
  "Architectural Visualization",
];

export interface SoftwareGroup {
  category: string;
  code: string;
  tools: { name: string; abbr: string; role: string }[];
}

export const SOFTWARE_GROUPS: SoftwareGroup[] = [
  {
    category: "Architectural Drafting & BIM",
    code: "01",
    tools: [
      { name: "AutoCAD", abbr: "CAD", role: "2D working drawings & technical documentation" },
      { name: "Revit", abbr: "RVT", role: "BIM modeling, plans, sections & schedules" },
      { name: "SketchUp", abbr: "SKP", role: "Rapid massing & volumetric exploration" },
    ],
  },
  {
    category: "Computational & Parametric Design",
    code: "02",
    tools: [
      { name: "Rhino", abbr: "RHN", role: "Complex surface & curved form modeling" },
      { name: "Grasshopper", abbr: "GH", role: "Algorithmic louvers & parametric workflows" },
    ],
  },
  {
    category: "Rendering & Real-Time Visualization",
    code: "03",
    tools: [
      { name: "V-Ray", abbr: "VR", role: "Photorealistic lighting & material rendering" },
      { name: "Unreal Engine", abbr: "UE", role: "Real-time architectural walkthroughs" },
      { name: "Enscape", abbr: "ENS", role: "Iterative daylight & interior visualization" },
      { name: "Lumion", abbr: "LUM", role: "Atmospheric exterior & landscape scenes" },
      { name: "Twinmotion", abbr: "TM", role: "Fast cinematic presentation renders" },
    ],
  },
  {
    category: "Graphic Design & Presentation",
    code: "04",
    tools: [
      { name: "Photoshop", abbr: "PS", role: "Post-production, collages & sheet rendering" },
      { name: "Illustrator", abbr: "AI", role: "Vector diagrams, mapping & axonometrics" },
      { name: "InDesign", abbr: "ID", role: "Editorial portfolio & report layout" },
      { name: "Canva", abbr: "CNV", role: "Quick presentation graphics" },
    ],
  },
  {
    category: "Documentation",
    code: "05",
    tools: [
      { name: "Microsoft Word", abbr: "DOC", role: "Project briefs & technical reports" },
      { name: "PowerPoint", abbr: "PPT", role: "Studio jury & critique decks" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "facade-designing",
    number: "01",
    title: "Facade Designing",
    shortTitle: "Facade Designing",
    subtitle: "Adaptive louver systems balancing privacy, ventilation, and architectural identity.",
    category: "Facade",
    tags: ["Facade", "Louvers", "Visualization", "Residential"],
    typology: "Residential Envelope Study",
    attribution: "Individual Work",
    heroImage: "/projects/facade/facade-hero.webp",
    heroAlt: "Adaptive facade with decorative red jaali louvers and open terrace garden",
    sourcePages: [6, 7],
    featured: true,
    intention:
      "Explore how a single residential frame can transform its light quality, privacy, and street presence through interchangeable louver and screen geometries.",
    contribution:
      "Facade design concepts, louver variations, material exploration, and architectural visualization.",
    description:
      "The adaptive facade utilizes movable louvers and decorative panels inside a bold white framing element over textured stone piers, culminating in a planted open terrace. Three distinct configurations investigate rhythmic angular geometry, uniform timber slats, and perforated decorative screening.",
    highlights: [
      "Architectural identity through framed massing",
      "Controlled privacy and cross ventilation",
      "Vertical kinetic and uniform slatted louver options",
      "Textured stone piers paired with terrace greenery",
    ],
    materials: [
      { name: "Decorative Terracotta/Red Panels", swatch: "#7E2B1E", note: "Filtered daylight & privacy screen" },
      { name: "Angular / Slatted Timber Louvers", swatch: "#6E4730", note: "Warm rhythmic envelope variations" },
      { name: "Exposed Split-Face Stone", swatch: "#BFB6AA", note: "Grounded structural piers" },
      { name: "White Stucco Frame", swatch: "#F0ECE4", note: "Crisp horizontal datum uniting upper levels" },
    ],
    specs: [
      { label: "Category", value: "Facade & Envelope Study" },
      { label: "Options Studied", value: "03 Louver Configurations" },
      { label: "Source Pages", value: "PDF pp. 06–07" },
      { label: "Attribution", value: "Individual Work" },
    ],
    hasComparisonSlider: true,
    comparison: {
      beforeSrc: "/projects/facade/facade-angular-louvers.webp",
      beforeLabel: "Alt A — Angular Vertical Louvers",
      afterSrc: "/projects/facade/facade-slatted-louvers.webp",
      afterLabel: "Alt B — Uniform Slatted Louvers",
      caption: "Drag to compare the kinetic angular vertical louvers against the uniform warm timber slatted scheme.",
    },
    images: [
      {
        src: "/projects/facade/facade-hero.webp",
        alt: "Primary adaptive facade with decorative red perforated screens",
        caption: "Primary Scheme — Decorative movable panels framed in white stucco above exposed stone piers and open terrace garden.",
        sourcePage: 6,
        aspect: "landscape",
      },
      {
        src: "/projects/facade/facade-angular-louvers.webp",
        alt: "Facade alternative with angular vertical kinetic louvers",
        caption: "Alternative A — Angular vertical louvers enclosed within the central frame create kinetic, sculptural depth as viewing angles shift.",
        sourcePage: 7,
        aspect: "landscape",
      },
      {
        src: "/projects/facade/facade-slatted-louvers.webp",
        alt: "Facade alternative with uniform wooden slatted louvers",
        caption: "Alternative B — Clean uniform timber slatted louvers establish order, symmetry, and grounded warmth.",
        sourcePage: 7,
        aspect: "landscape",
      },
      {
        src: "/projects/facade/facade-sheet-01.webp",
        alt: "Original portfolio presentation sheet for Facade Designing",
        caption: "Original presentation sheet layout (PDF page 06).",
        sourcePage: 6,
        aspect: "wide",
      },
    ],
  },
  {
    slug: "interior-designing",
    number: "02",
    title: "Interior Designing",
    shortTitle: "Interior Designing",
    subtitle: "Warm neutral residential interiors shaped by custom joinery, cove lighting, and calm circulation.",
    category: "Interiors",
    tags: ["Interiors", "Living", "Dining", "Visualization"],
    typology: "Contemporary Residential Interior",
    attribution: "Individual Work",
    heroImage: "/projects/interior/living-hero.webp",
    heroAlt: "Open-plan contemporary living room with sculptural wave wall art and warm cove lighting",
    sourcePages: [8],
    featured: true,
    intention:
      "Craft a cohesive, tactile open-plan living and dining environment anchored in warm neutral tones, natural wood textures, and layered ambient illumination.",
    contribution:
      "Interior spatial planning, custom cabinetry detailing, lighting mood, and visualization renders.",
    description:
      "Defined by a calm taupe-and-timber palette, the residence connects living, dining, and foyer zones seamlessly. Sculptural vertical wood wall art forms the focal anchor behind the seating, balanced by dark veneer doors, minimalist floating consoles, black-framed glass partitions, and warm cove lighting.",
    highlights: [
      "Open-plan living, dining, and circulation continuity",
      "Warm neutral palette with dark wood contrast",
      "Bespoke wardrobe, foyer, and floating TV joinery",
      "Integrated cove lighting and backlit display units",
    ],
    materials: [
      { name: "Warm Taupe Lacquer", swatch: "#B8AAA0", note: "High-gloss minimalist cabinetry" },
      { name: "Dark Walnut Veneer", swatch: "#2C201B", note: "Flush doors & architectural accents" },
      { name: "Beige Marble Tile", swatch: "#DDD4C8", note: "Continuous reflective floor datum" },
      { name: "Warm Brass / 2700K Cove", swatch: "#D69E56", note: "Layered ambient glow" },
    ],
    specs: [
      { label: "Category", value: "Residential Interiors" },
      { label: "Key Zones", value: "Living, Dining, Foyer, Wardrobes" },
      { label: "Source Page", value: "PDF p. 08" },
      { label: "Attribution", value: "Individual Work" },
    ],
    images: [
      {
        src: "/projects/interior/living-hero.webp",
        alt: "Living room hero perspective with sculptural wood wall piece",
        caption: "Main living area featuring custom sculptural wood wall relief, warm cove ceiling lighting, and dark veneer doors.",
        sourcePage: 8,
        aspect: "landscape",
      },
      {
        src: "/projects/interior/dining-area.webp",
        alt: "Dining area with chandelier and backlit display cabinetry",
        caption: "Dining room pairing upholstered seating, sculptural chandelier, and illuminated dark crockery cabinetry.",
        sourcePage: 8,
        aspect: "landscape",
      },
      {
        src: "/projects/interior/tv-unit-glass-partition.webp",
        alt: "Floating TV console and black-framed glass partition",
        caption: "Media wall with fluted vertical backdrop, floating timber console, and glazed sliding partition.",
        sourcePage: 8,
        aspect: "landscape",
      },
      {
        src: "/projects/interior/wardrobe-elevation.webp",
        alt: "Minimalist taupe wardrobe elevation",
        caption: "Built-in wardrobe elevation balancing matte taupe shutters and backlit base drawers.",
        sourcePage: 8,
        aspect: "landscape",
      },
      {
        src: "/projects/interior/foyer-cabinetry.webp",
        alt: "Foyer storage cabinetry with open niche",
        caption: "Entryway cabinetry incorporating an illuminated warm-timber display niche.",
        sourcePage: 8,
        aspect: "landscape",
      },
      {
        src: "/projects/interior/living-alternate.webp",
        alt: "Alternate angle of living space toward hallway",
        caption: "Alternate perspective showing spatial depth from seating area toward glazed partition and corridor.",
        sourcePage: 8,
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "kitchen-designing",
    number: "03",
    title: "Kitchen Designing",
    shortTitle: "Kitchen Designing",
    subtitle: "Minimalist L-shaped culinary workspace pairing quartz ergonomics with backlit display storage.",
    category: "Interiors",
    tags: ["Kitchen", "Interiors", "Materials", "Visualization"],
    typology: "Contemporary Minimalist Kitchen",
    attribution: "Individual Work",
    heroImage: "/projects/kitchen/kitchen-hero.webp",
    heroAlt: "Minimalist L-shaped kitchen with glossy taupe cabinetry and white quartz countertop",
    sourcePages: [9],
    featured: false,
    intention:
      "Balance high-efficiency L-shaped kitchen ergonomics with a clutter-free, warm luxury aesthetic built around continuous surfaces and crisp task lighting.",
    contribution:
      "Kitchen layout, joinery elevation, material selection, lighting composition, and rendering.",
    description:
      "An optimized L-shaped workspace pairs continuous white quartz countertops with glossy taupe handleless cabinetry and a dramatic marble-veined backsplash. Layered LED cove and under-cabinet strips illuminate food-prep surfaces, while floor-to-ceiling tinted glass display cabinets and stainless-steel appliances anchor the vertical storage wall.",
    highlights: [
      "Optimized L-shaped ergonomic work triangle",
      "Continuous white quartz countertops with flush sink",
      "Dramatic marble-veined backsplash & integrated cooktop",
      "Floor-to-ceiling backlit glass-front crockery wall",
    ],
    materials: [
      { name: "Glossy Taupe Laminate", swatch: "#9A897E", note: "Handleless base & overhead units" },
      { name: "White Quartz Counter", swatch: "#F3F1ED", note: "Continuous seamless prep surface" },
      { name: "Marble-Veined Slab", swatch: "#DED6CC", note: "Feature backsplash with warm veining" },
      { name: "Smoked Glass & Steel", swatch: "#4B4E52", note: "Display cabinet fronts & appliances" },
    ],
    specs: [
      { label: "Layout", value: "L-Shaped Workspace" },
      { label: "Countertop", value: "Continuous White Quartz" },
      { label: "Source Page", value: "PDF p. 09" },
      { label: "Attribution", value: "Individual Work" },
    ],
    images: [
      {
        src: "/projects/kitchen/kitchen-hero.webp",
        alt: "Wide perspective of minimalist L-shaped kitchen",
        caption: "Full L-shaped kitchen perspective showing overhead taupe cabinetry, stainless refrigerator, and daylight window.",
        sourcePage: 9,
        aspect: "landscape",
      },
      {
        src: "/projects/kitchen/kitchen-backsplash.webp",
        alt: "Detail view of marble backsplash and quartz counter",
        caption: "Material detail — marble-veined backsplash, under-cabinet LED task strip, flush sink, and integrated gas cooktop.",
        sourcePage: 9,
        aspect: "landscape",
      },
      {
        src: "/projects/kitchen/kitchen-crockery-display.webp",
        alt: "Floor-to-ceiling illuminated glass crockery display cabinet",
        caption: "Vertical storage wall with warm-lit smoked glass crockery units adjacent to the stainless steel refrigerator.",
        sourcePage: 9,
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "raaya-nilayam",
    number: "04",
    title: "Raaya Nilayam",
    shortTitle: "Raaya Nilayam",
    subtitle: "A contemporary two-storey residence weaving crisp geometry with biophilic warmth.",
    category: "Architecture",
    tags: ["Architecture", "Residential", "Plans", "Biophilic"],
    typology: "Two-Storey Residential Villa",
    attribution: "Individual Work",
    heroImage: "/projects/raaya-nilayam/raaya-hero.webp",
    heroAlt: "Twilight exterior render of Raaya Nilayam two-storey residence with cascading greenery",
    sourcePages: [10, 11],
    featured: true,
    intention:
      "Design a serene two-storey family home that softens rectilinear volumes with rounded parapet curves, rugged stone, warm timber, and cascading landscape edges.",
    contribution:
      "Residential architectural design, floor planning, 3D massing model, exterior elevation, and twilight visualization.",
    description:
      "Raaya Nilayam pairs smooth white stucco and a softly curved upper roof edge with timber soffits, rough-hewn stone cladding, and expansive glazing. Planter ledges along the balcony and boundary wall anchor the house in lush greenery, creating an inviting indoor-outdoor threshold.",
    highlights: [
      "Clean geometric volumes softened by curved roof edge",
      "Indoor-outdoor continuity via full-height glazing",
      "Integrated planter ledges and cascading facade greenery",
      "Complete ground/first floor planning and massing studies",
    ],
    materials: [
      { name: "Smooth White Stucco", swatch: "#EDE8E0", note: "Primary sculptural facade planes" },
      { name: "Rugged Stone Cladding", swatch: "#7A746E", note: "Vertical accent pier grounding the entry" },
      { name: "Warm Timber Accents", swatch: "#6B4226", note: "Gate slats & recessed balcony soffit" },
      { name: "Tropical Foliage", swatch: "#364A2E", note: "Cascading terrace & boundary planters" },
    ],
    specs: [
      { label: "Typology", value: "Two-Storey Residence (G+1)" },
      { label: "Drawings", value: "GF Plan, FF Plan, Elevation, Iso" },
      { label: "Source Pages", value: "PDF pp. 10–11" },
      { label: "Attribution", value: "Individual Work" },
    ],
    images: [
      {
        src: "/projects/raaya-nilayam/raaya-hero.webp",
        alt: "Raaya Nilayam twilight exterior perspective",
        caption: "Twilight exterior view showcasing warm interior glow, cascading greenery, and timber-and-steel entry gate.",
        sourcePage: 10,
        aspect: "landscape",
      },
      {
        src: "/projects/raaya-nilayam/isometric-view.webp",
        alt: "Isometric architectural massing model of Raaya Nilayam",
        caption: "Isometric 3D massing view illustrating upper terrace deck, roof slab, and street frontage.",
        sourcePage: 11,
        aspect: "landscape",
      },
      {
        src: "/projects/raaya-nilayam/elevation-model.webp",
        alt: "Front elevation study of Raaya Nilayam",
        caption: "Front elevation model view balancing glazed openings, stone mass, and perforated railing.",
        sourcePage: 11,
        aspect: "landscape",
      },
      {
        src: "/projects/raaya-nilayam/ground-floor-plan.webp",
        alt: "Raaya Nilayam ground floor plan",
        caption: "Ground floor plan organizing covered parking, living area, dining zone, kitchen, and ground bedroom.",
        sourcePage: 11,
        aspect: "portrait",
      },
      {
        src: "/projects/raaya-nilayam/first-floor-plan.webp",
        alt: "Raaya Nilayam first floor plan",
        caption: "First floor plan featuring upper bedrooms, staircase core, and expansive front terrace.",
        sourcePage: 11,
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "decoding-sections",
    number: "05",
    title: "Decoding Sections Workshop",
    shortTitle: "Decoding Sections",
    subtitle: "Collaborative sectional analysis of iconic precedents, wall sections, and museum circulation.",
    category: "Workshops",
    tags: ["Workshops", "Research", "Sections", "Collaborative"],
    year: "12 / 2025",
    location: "Piloo Mody College of Architecture",
    typology: "Academic Workshop & Sectional Research",
    attribution: "Collaborative Workshop & Research",
    team: [
      "Vendra Navaneeth Krishna",
      "Swastik Nayak",
      "Swetalini Dash",
      "Atmajit Jena",
      "Ushashi Samadder",
    ],
    faculty: ["Ar. Rohit Garabadu"],
    precedentCredit: "Opus Hotel, Dubai — originally designed by Zaha Hadid Architects (analyzed purely as an academic precedent).",
    heroImage: "/projects/decoding-sections/opus-hotel-section.webp",
    heroAlt: "Decoding Sections sheet analyzing Opus Hotel central void and stack ventilation",
    sourcePages: [13, 14, 15, 16, 17],
    featured: true,
    intention:
      "Read buildings through the cut line: understand how voids, vertical cores, structural frames, ramps, and wall junctions govern daylight, air movement, and spatial experience.",
    contribution:
      "Team member contributing to sectional drawings, spatial/environmental analysis, and sheet composition across all workshop plates.",
    description:
      "Conducted under Ar. Rohit Garabadu at Piloo Mody College of Architecture (December 2025), this collaborative workshop decoded architecture through three progressive investigations: the sculpted central void of the Opus Hotel precedent (Dubai), a measured wall section and junction study of an Admin Block, and a conceptual Car Museum driven by continuous ramped circulation.",
    highlights: [
      "Opus Hotel precedent: stack ventilation & organic void analysis",
      "Admin Block wall section: slab-column-foundation & stair details",
      "Car Museum: 1:200 steel-truss section & double-helix ramp logic",
      "All rotated source sheets restored upright for legibility",
    ],
    materials: [
      { name: "Glass Curtain Facade", swatch: "#546D82", note: "Opus Hotel & Car Museum daylighting" },
      { name: "GFRC / Aluminium Panels", swatch: "#C8C6C2", note: "Sculpted organic atrium surface" },
      { name: "Structural Steel Truss", swatch: "#2B3238", note: "Long-span museum gallery enclosure" },
      { name: "RCC Frame", swatch: "#7E7E7E", note: "Core & wall-section load transfer" },
    ],
    specs: [
      { label: "Workshop Date", value: "December 2025" },
      { label: "Faculty", value: "Ar. Rohit Garabadu" },
      { label: "Team Size", value: "05 Students" },
      { label: "Source Pages", value: "PDF pp. 13–17 (rotated upright)" },
    ],
    images: [
      {
        src: "/projects/decoding-sections/opus-hotel-section.webp",
        alt: "Opus Hotel Dubai sectional analysis sheet",
        caption: "Page 01 — Opus Hotel (Zaha Hadid Architects precedent): Central void acting as daylight atrium and stack-ventilation thermal core.",
        sourcePage: 14,
        aspect: "landscape",
      },
      {
        src: "/projects/decoding-sections/wall-section-admin.webp",
        alt: "Admin Block wall section and staircase junction details",
        caption: "Page 02 — Admin Block Wall Section (Scale 1:500): Blow-up section, staircase riser-tread study, wall-floor junction & site floor photos.",
        sourcePage: 15,
        aspect: "landscape",
      },
      {
        src: "/projects/decoding-sections/car-museum-section.webp",
        alt: "Car Museum 1:200 longitudinal steel truss section",
        caption: "Page 04 — Car Museum (Scale 1:200): Longitudinal steel-truss section revealing vertical layering, ramps, and glazed daylight roof.",
        sourcePage: 16,
        aspect: "landscape",
      },
      {
        src: "/projects/decoding-sections/car-museum-plan.webp",
        alt: "Car Museum 1:250 ramped gallery plan and section",
        caption: "Page 03 — Car Museum (Scale 1:250): Continuous looped exhibition ramp, open-span display hall, and passive stack-ventilation study.",
        sourcePage: 17,
        aspect: "landscape",
      },
      {
        src: "/projects/decoding-sections/cover.webp",
        alt: "Decoding Sections Workshop cover sheet",
        caption: "Workshop cover sheet submitted to Ar. Rohit Garabadu (Piloo Mody College of Architecture).",
        sourcePage: 13,
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "professional-drawings",
    number: "06",
    title: "Professional & Technical Drawings",
    shortTitle: "Technical Drawings",
    subtitle: "25 vector CAD working drawings across Antlon Architects, VAID, and Square Associates.",
    category: "Technical Drawings",
    tags: ["Technical Drawings", "CAD", "Electrical", "Plumbing", "Working Drawings"],
    typology: "Office Drafting & Technical Documentation",
    attribution: "Professional Office Documentation",
    firmCredit:
      "Attributed to Antlon Architects (checked by Siva Sai / Reddy), VAID — Vasantha Architects & Interior Designers (checked by Aishwarya, approved by Suresh Kumar), and Square Associates (Er. Ravi Kumar Y.). All drawings identify Navaneeth Krishna as drafter.",
    heroImage: "/drawings/villa-47-gf-electrical.webp",
    heroAlt: "High-resolution CAD electrical drawing of Villa 47 ground floor",
    sourcePages: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42],
    featured: false,
    intention:
      "Demonstrate real-world architectural drafting precision across floor plans, ceiling lighting layouts, electrical conduit drawings, plumbing/sewage layouts, and structural beam-and-slab centering sheets.",
    contribution:
      "CAD drafting contribution explicitly marked 'DRAWN BY: NAVANEETH KRISHNA' on each office sheet. These are professional office projects and are not represented as independently designed works.",
    description:
      "Twenty-five high-resolution vector CAD sheets span eight real-world commissions drafted during professional exposure with Antlon Architects, VAID, and Square Associates. Every drawing is viewable at full zoom inside the interactive Drawing Lab — preserving original dimensions, legends, north arrows, and title blocks.",
    highlights: [
      "Antlon Architects: Samhita College, Kadiyam, Hyderabad, Manish Kumar & Bhimavaram Residences, Ayyappa Swami Temple",
      "VAID: Villa 47 & Kalyan Residence electrical and plumbing layouts",
      "Square Associates: Syam Babu Residence roof beam & slab centering",
      "All sheets clearly attributed and flagged for client/contact publication review",
    ],
    specs: [
      { label: "Total Sheets", value: "25 Vector CAD Drawings" },
      { label: "Firms Credited", value: "Antlon, VAID, Square Associates" },
      { label: "Categories", value: "Plans, RCP, Electrical, Plumbing, Centering" },
      { label: "Source Pages", value: "PDF pp. 18–42 (Pending Sign-off)" },
    ],
    images: [
      {
        src: "/drawings/villa-47-gf-electrical.webp",
        alt: "Villa 47 Ground Floor Electrical Drawing",
        caption: "Villa 47 — Ground Floor Electrical Drawing (VAID | Drawn by Navaneeth Krishna).",
        sourcePage: 20,
        aspect: "landscape",
      },
      {
        src: "/drawings/kadiyam-residence-stilt-1f-2f-plan.webp",
        alt: "Kadiyam Residence Stilt First and Second Floor Plans",
        caption: "Kadiyam Residence — Stilt, First & Second Floor Plans (Antlon Architects | 1:250).",
        sourcePage: 24,
        aspect: "landscape",
      },
      {
        src: "/drawings/samhita-college-ceiling-plan.webp",
        alt: "Samhita College Ceiling Lighting Layout",
        caption: "Samhita College — Ceiling Lighting Layout (Antlon Architects | 1:250).",
        sourcePage: 18,
        aspect: "landscape",
      },
      {
        src: "/drawings/syam-babu-roof-beam-centering.webp",
        alt: "Syam Babu Roof Beam and Slab Centering Details",
        caption: "Syam Babu Residence — Roof Beam & Slab Centering Details (Square Associates | NTS).",
        sourcePage: 41,
        aspect: "landscape",
      },
      {
        src: "/drawings/kalyan-residence-plumbing.webp",
        alt: "Hyderabad / Kalyan Residence Plumbing Drawing",
        caption: "Hyderabad / Kalyan Residence — Plumbing Drawing & Key Plans (VAID | NTS).",
        sourcePage: 30,
        aspect: "landscape",
      },
      {
        src: "/drawings/bhimavaram-residence-stilt-gf-plan.webp",
        alt: "Bhimavaram Residence Stilt and Ground Floor Plans",
        caption: "Bhimavaram Residence — Stilt & Ground Floor Plans (Antlon Architects | 1:250).",
        sourcePage: 37,
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "swasraya",
    number: "07",
    title: "Swasraya (AD-I)",
    shortTitle: "Swasraya",
    subtitle: "Where care meets creativity — hand-drafted doctor's clinic and architect's residence.",
    category: "Architecture",
    tags: ["Architecture", "Research", "Hand-Drafted", "Residential"],
    year: "Sem 03",
    location: "Bhubaneswar, Odisha",
    typology: "Mixed-Use Residence & Clinic (AD-I)",
    attribution: "Individual Work",
    faculty: ["Ar. Sunita Maganlal", "Ar. Debashreeta Debabarni", "Ar. Sadhana Devi"],
    heroImage: "/projects/swasraya/elevations.webp",
    heroAlt: "Hand-rendered elevations of Swasraya residence and clinic with kinetic louvers",
    sourcePages: [43, 44, 45, 46, 47, 48, 49, 50],
    featured: false,
    intention:
      "Unite healing and creative energies under one roof — balancing a doctor's calm clinical practice with an architect's studio and family home through courtyards and natural light.",
    contribution:
      "Complete individual studio project drafted and rendered entirely by hand: site analysis, concept development, plans, sections, elevations, and perspective.",
    description:
      "Designed in Semester 03 at Piloo Mody College of Architecture, Swasraya explores 'Dual Harmony' — separating public clinical access from private family living via a central courtyard spine, verandah buffers, and kinetic louvers responding to Bhubaneswar's hot-humid climate.",
    highlights: [
      "100% hand-drafted and hand-rendered architectural sheets",
      "Dual-access site zoning separating clinic and residence",
      "Climate-responsive kinetic louvers & central courtyard",
      "Comprehensive Bhubaneswar site, wind, & SWOT analysis",
    ],
    specs: [
      { label: "Studio", value: "Architectural Design – I (Sem 03)" },
      { label: "Medium", value: "Hand Drafting & Marker Rendering" },
      { label: "Location", value: "Bhubaneswar, Odisha" },
      { label: "Source Pages", value: "PDF pp. 43–50" },
    ],
    images: [
      {
        src: "/projects/swasraya/elevations.webp",
        alt: "Swasraya hand-rendered elevations",
        caption: "Front, Left, Back (with kinetic louvers), and Right hand-rendered elevations.",
        sourcePage: 49,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/site-plan.webp",
        alt: "Swasraya hand-rendered site plan",
        caption: "Hand-rendered site plan integrating residence, detached clinic/office, pool, and stepped pathways.",
        sourcePage: 45,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/site-analysis.webp",
        alt: "Swasraya Bhubaneswar site analysis sheet",
        caption: "Site analysis documenting topography, Bhubaneswar macro/micro climate, road traffic, and SWOT.",
        sourcePage: 44,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/ground-floor-plan.webp",
        alt: "Swasraya hand-drafted ground floor plan",
        caption: "Ground floor plan delineating angled residential wings and separate office/clinic entry.",
        sourcePage: 46,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/first-floor-plan.webp",
        alt: "Swasraya hand-drafted first floor plan",
        caption: "First floor plan with upper bedrooms, staircase core, and terrace overhangs.",
        sourcePage: 47,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/sections-and-view.webp",
        alt: "Swasraya sections XX YY and perspective view",
        caption: "Sections XX', YY', and hand-drafted exterior perspective view.",
        sourcePage: 48,
        aspect: "portrait",
      },
      {
        src: "/projects/swasraya/concept-sheet.webp",
        alt: "Swasraya Dual Harmony concept sheet",
        caption: "Concept sheet — 'Where Care Meets Creativity' (Dual Harmony philosophy & zoning).",
        sourcePage: 50,
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "ecoterra-academy",
    number: "08",
    title: "Ecoterra Academy (AD-II)",
    shortTitle: "Ecoterra Academy",
    subtitle: "Rooted in Earth, designed for the future — an ecological learning campus shaped around land and water.",
    category: "Architecture",
    tags: ["Architecture", "Visualization", "Sustainable", "Campus", "Research"],
    year: "Sem 04",
    location: "Trisulia, Odisha",
    typology: "Educational Campus (AD-II)",
    attribution: "Individual Work",
    heroImage: "/projects/ecoterra-academy/ecoterra-hero.webp",
    heroAlt: "Ecoterra Academy curved bamboo-louver academic block and green-roof mound at golden hour",
    sourcePages: [51, 52, 53, 54, 55],
    featured: true,
    intention:
      "Conceive a campus not as isolated boxes on land, but as an extension of a living ecosystem where an open-air theatre, lily pond, and curved academic block merge into one fluid landscape.",
    contribution:
      "Master planning, site and climate analysis, ecological zoning, organic floor planning, material specification, and exterior visualization.",
    description:
      "Set on a 5-acre (20,234.3 sqm) corridor site in Trisulia between Bhubaneswar and Cuttack, Ecoterra Academy wraps a curved bamboo-louvered academic block around a social Open Air Theatre (OAT) and cooling lily pond. Terracotta brick, rammed earth, bamboo composite louvers, and planted earth-mound roofs ground the campus in low-energy passive design.",
    highlights: [
      "5-acre (20,234.3 sqm) master plan with FAR 1.5",
      "Curved academic wing embracing social OAT & cooling lily pond",
      "Terracotta brick, bamboo composite louvers & rammed earth",
      "Green roof mounds extending outdoor learning into terrain",
    ],
    materials: [
      { name: "Bamboo Composite Louvers", swatch: "#B88954", note: "Fast-growing eco shading facade" },
      { name: "Terracotta Bricks", swatch: "#9E4D36", note: "High thermal mass enclosure" },
      { name: "Rammed Earth", swatch: "#C8A98E", note: "Stratified passive cooling mass" },
      { name: "Planted Earth Roof", swatch: "#5A6B47", note: "Thermal insulation & habitat continuity" },
    ],
    specs: [
      { label: "Studio", value: "Architectural Design – II (Sem 04)" },
      { label: "Location", value: "Trisulia, Odisha (20°25'59.39\"N)" },
      { label: "Plot Area", value: "20,234.3 sqm (5 Acres)" },
      { label: "Source Pages", value: "PDF pp. 51–55" },
    ],
    images: [
      {
        src: "/projects/ecoterra-academy/ecoterra-hero.webp",
        alt: "Ecoterra Academy hero exterior render",
        caption: "Golden-hour view of the curved bamboo-louver academic block meeting the planted green-roof brick mound.",
        sourcePage: 51,
        aspect: "landscape",
      },
      {
        src: "/projects/ecoterra-academy/site-plan.webp",
        alt: "Ecoterra Academy master site plan",
        caption: "Master site plan showing Academic Block, Admin Block, OAT, Lily Pond, Basketball Court, Playground & circulation.",
        sourcePage: 54,
        aspect: "portrait",
      },
      {
        src: "/projects/ecoterra-academy/concept-materials.webp",
        alt: "Ecoterra Academy concept story and material sheet",
        caption: "Concept evolution (Land → Flow → Water → Community Core → Organic Form → Landscape Merge) and material palette.",
        sourcePage: 52,
        aspect: "portrait",
      },
      {
        src: "/projects/ecoterra-academy/site-analysis.webp",
        alt: "Ecoterra Academy site and climate analysis",
        caption: "Site analysis documenting Trisulia highway connectivity, climate graph, native flora, site photos, and SWOT.",
        sourcePage: 53,
        aspect: "portrait",
      },
      {
        src: "/projects/ecoterra-academy/floor-plans-render.webp",
        alt: "Ecoterra Academy stacked curved floor plans",
        caption: "Stacked curved academic floor plans orbiting the central open-air theatre court.",
        sourcePage: 55,
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "students-activity-centre",
    number: "09",
    title: "Students Activity Centre",
    shortTitle: "Activity Centre",
    subtitle: "The Living Bubble Cluster — biomimetic Voronoi geometry shaping playful student gathering spaces.",
    category: "Research",
    tags: ["Biomimicry", "Parametric", "Research", "Collaborative", "Architecture"],
    location: "Cuttack, Odisha",
    typology: "Minor Design Studio (Collaborative)",
    attribution: "Collaborative Academic Work",
    team: [
      "Pragyan Paramita Das",
      "Navneet Krishna Vendra",
      "Sudha Kumari Sharma",
    ],
    faculty: ["Ar. Dilip Kumar Kar", "Ar. Raj Sekhar Choudhary", "Ar. Anannya Dash"],
    heroImage: "/projects/students-activity-centre/elevations-renders.webp",
    heroAlt: "Voronoi elevations and renders of the Students Activity Centre",
    sourcePages: [56, 57, 58, 59, 60],
    featured: false,
    intention:
      "Replace boxy institutional halls with a biomimetic cluster of interconnected spherical shells inspired by molecular clouds, microscopic shells, and Voronoi skeletons.",
    contribution:
      "Collaborative minor design team member contributing to biomimetic form study, Voronoi facade concept, plans/sections, and elevations.",
    description:
      "Designed in Cuttack's hot tropical monsoon climate (G+1, 6m setback, 30% ground coverage), the Students Activity Centre filters harsh daylight through a Voronoi-inspired exoskeleton while organizing canteen, lobby, atrium, music/dance rooms, and indoor recreation beneath fluid domed shells.",
    highlights: [
      "Biomimetic concept: Molecular Clouds → Voronoi Skeleton → Voids",
      "Clustered spherical plan replacing rigid corridors",
      "Sun-path analysis & tropical monsoon microclimate strategy",
      "Full 4-sided Voronoi elevations, basement & ground plans",
    ],
    specs: [
      { label: "Studio", value: "Minor Design (Collaborative)" },
      { label: "Location", value: "Cuttack, Odisha" },
      { label: "Parameters", value: "G+1 | 6m Setback | 30% Coverage" },
      { label: "Source Pages", value: "PDF pp. 56–60" },
    ],
    images: [
      {
        src: "/projects/students-activity-centre/concept-voronoi.webp",
        alt: "Concept and Voronoi form development sheet",
        caption: "Concept & Form Development — 'The Living Bubble Cluster' evolving from spheres through Voronoi skeletons.",
        sourcePage: 57,
        aspect: "portrait",
      },
      {
        src: "/projects/students-activity-centre/elevations-renders.webp",
        alt: "Voronoi elevations and atmospheric renders",
        caption: "Front, Right, Rear, and Left elevations alongside exterior and interior mood renders.",
        sourcePage: 60,
        aspect: "portrait",
      },
      {
        src: "/projects/students-activity-centre/plans-and-sections.webp",
        alt: "Basement and ground floor plans and sections",
        caption: "Basement floor plan, spherical clustered ground floor plan, and Sections XX' / YY'.",
        sourcePage: 59,
        aspect: "portrait",
      },
      {
        src: "/projects/students-activity-centre/site-analysis.webp",
        alt: "Cuttack site analysis and sun path diagram",
        caption: "Site analysis documenting Cuttack tropical monsoon sun paths, campus context, and SWOT.",
        sourcePage: 58,
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "aeronex-coworking",
    number: "10",
    title: "Aeronex Co-Working Space",
    shortTitle: "Aeronex",
    subtitle: "Strata in Motion — parametric wooden louvers wrapping a terracotta co-working hub in Info Valley.",
    category: "Architecture",
    tags: ["Architecture", "Parametric", "Facade", "Visualization", "Research"],
    year: "Sem 05",
    location: "Info Valley, Jatni, Odisha",
    typology: "Co-Working Hub (AD-III)",
    attribution: "Individual Work",
    heroImage: "/projects/aeronex/views-sheet.webp",
    heroAlt: "Aeronex Co-Working Space undulating parametric facade views",
    sourcePages: [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71],
    featured: true,
    intention:
      "Translate the stratified curves of sedimentary rock and geological erosion into a dynamic, shaded co-working skin organized around a central water court.",
    contribution:
      "Complete Semester 05 studio design including concept, Rhino/Grasshopper parametric louver study, exploded fabrication axonometric, full plans, elevations, sections, and 8 renders.",
    description:
      "Situated on a 10,117 sqm corner plot at Info Valley, Jatni (FAR 2, G+2, 13.5m height), Aeronex wraps modular co-working offices, convention hall, café, library, gym, and green terraces around a serene central water courtyard. Its signature skin combines perforated terracotta brick masonry with CNC-fabricated wooden parametric louvers modeled in Rhino & Grasshopper.",
    highlights: [
      "Concept 'Strata in Motion' inspired by sedimentary geology",
      "Exploded axonometric & CNC fabrication sequence for louvers",
      "10,117 sqm site | 3,038 sqm built-up | G+2 with central water court",
      "8 daylight & twilight renders demonstrating shifting skin depth",
    ],
    materials: [
      { name: "Terracotta Brick Masonry", swatch: "#9A432D", note: "240mm modular units & thermal mass" },
      { name: "CNC Wooden Parametric Louvers", swatch: "#B98A56", note: "Treated hardwood, Rhino/Grasshopper milled" },
      { name: "Galvanised Steel Brackets", swatch: "#5D646B", note: "Adjustable rail & chemical-anchor substructure" },
      { name: "Central Cooling Water Court", swatch: "#6FA7C4", note: "Microclimatic daylight & reflection atrium" },
    ],
    specs: [
      { label: "Studio", value: "Architectural Design – III (Sem 05)" },
      { label: "Location", value: "Info Valley, Jatni, Odisha" },
      { label: "Plot / Built-up", value: "10,117 sqm / 3,038 sqm (G+2)" },
      { label: "Source Pages", value: "PDF pp. 61–71" },
    ],
    images: [
      {
        src: "/projects/aeronex/views-sheet.webp",
        alt: "Aeronex 8 exterior and twilight architectural views",
        caption: "Sheet 08 — Eight exterior perspectives across daylight, dusk, and twilight showing the undulating louver ribbon.",
        sourcePage: 71,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/materials-louvers.webp",
        alt: "Aeronex terracotta brick and parametric louver exploded axonometric",
        caption: "Sheet 10 — Terracotta masonry study, CNC parametric louver fabrication workflow, exploded axonometric, base & parapet details.",
        sourcePage: 63,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/elevations-section-01.webp",
        alt: "Aeronex front elevation, right elevation and longitudinal section",
        caption: "Sheet 06 — Front elevation, right elevation, and longitudinal section (+0 to +13500 mm).",
        sourcePage: 69,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/elevations-section-02.webp",
        alt: "Aeronex right elevation, back elevation and courtyard section",
        caption: "Sheet 07 — Right elevation, back elevation, and transverse section cutting through the central water court.",
        sourcePage: 70,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/ground-floor-plan.webp",
        alt: "Aeronex ground floor plan",
        caption: "Sheet 03 — Ground floor plan: reception, café, convention hall, pre-convention space, collaboration zone & water court.",
        sourcePage: 66,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/first-floor-plan.webp",
        alt: "Aeronex first floor plan",
        caption: "Sheet 04 — First floor plan: modular small/medium offices and meeting rooms framing the central void.",
        sourcePage: 67,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/second-floor-plan.webp",
        alt: "Aeronex second floor plan",
        caption: "Sheet 05 — Second floor plan: breakout lobbies, green terraces, gym, game zone, library & large offices.",
        sourcePage: 68,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/concept-strata.webp",
        alt: "Aeronex Strata in Motion concept sheet",
        caption: "Sheet 09 — Geological strata inspiration translating layered rock bands into flowing architectural ribbons.",
        sourcePage: 62,
        aspect: "portrait",
      },
      {
        src: "/projects/aeronex/site-plan.webp",
        alt: "Aeronex site plan",
        caption: "Sheet 01 — Site plan with 45m / 25m / 8m road frontage, parking, entry/exit & area calculations.",
        sourcePage: 64,
        aspect: "portrait",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PROJECTS[idx - 1] : PROJECTS[PROJECTS.length - 1],
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : PROJECTS[0],
  };
}

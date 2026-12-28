export type ProductCategory =
  | "All"
  | "Adhesive Stickers"
  | "Product Labels"
  | "Hang Tags"
  | "Roll Labels"
  | "Specialty Stickers"
  | "Barcode & Logistics"
  | "Smart & Security";

export interface ProductOption {
  id: string;
  name: string;
  group: "Material" | "Finish" | "Cut & Format";
  spec: string;
  palette: "dark" | "cream" | "gold" | "slate" | "leather" | "sage";
  image?: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "All">;
  tags: string[];
  description: string;
  headline: string;
  subtitle: string;
  palette: "dark" | "cream" | "gold" | "slate" | "leather" | "sage";
  image?: string;
  accentLabel: string;
  specs: { label: string; value: string }[];
  quickStats: { label: string; value: string }[];
  moq: string;
}

export const SITE = {
  name: "Aurelia Label Studio",
  legalName: "Aurelia Label Studio Pvt. Ltd.",
  est: "EST. 2004 · BENGALURU, INDIA",
  tagline: "Precision Tags, Labels & Stickers.",
  phoneDisplay: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappNumber: "919000000000",
  email: "hello@aurelialabelstudio.example",
  domain: "aurelialabelstudio.example",
  instagram: "https://instagram.com",
  address:
    "Unit 14, Sample Print Park, Indiranagar Stage 2, Bengaluru, Karnataka 560038",
};

export const CATEGORIES: ProductCategory[] = [
  "All",
  "Adhesive Stickers",
  "Product Labels",
  "Hang Tags",
  "Roll Labels",
  "Specialty Stickers",
  "Barcode & Logistics",
  "Smart & Security",
];

export const PRODUCTS: Product[] = [
  {
    slug: "die-cut-vinyl-stickers",
    name: "Die-Cut Vinyl Stickers",
    shortName: "Die-Cut Stickers",
    category: "Adhesive Stickers",
    tags: ["WATERPROOF", "UV-SAFE", "CUSTOM-SHAPE"],
    description:
      "Dummy copy: weatherproof matte and gloss vinyl stickers precision-cut to any custom contour for jars, laptops, boxes, and retail packs.",
    headline: "Custom-Shaped Vinyl Stickers Built to Last",
    subtitle:
      "Thick, scratch-resistant adhesive vinyl printed with crisp colour fidelity and clean kiss-cut or individual die-cut backing.",
    palette: "dark",
    accentLabel: "VINYL · WEATHERPROOF",
    quickStats: [
      { label: "THICKNESS", value: "100 Micron" },
      { label: "DURABILITY", value: "Outdoor Safe" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Premium PVC / BOPP Vinyl" },
      { label: "Finish", value: "Matte / Gloss / Soft-Touch" },
      { label: "Adhesive", value: "Permanent High-Tack" },
      { label: "Resistance", value: "Water, Oil & UV Resistant" },
      { label: "Cut Type", value: "Die-Cut / Kiss-Cut Sheets" },
      { label: "Print Mode", value: "CMYK + White Ink + Spot" },
      { label: "Sizes", value: "20mm – 300mm Custom" },
      { label: "Sample MOQ", value: "500 Pieces per Design" },
    ],
  },
  {
    slug: "roll-product-labels",
    name: "Roll Product Labels",
    shortName: "Roll Labels",
    category: "Roll Labels",
    tags: ["AUTO-APPLY", "CORE-76MM", "HIGH-SPEED"],
    description:
      "Placeholder copy: continuous wound roll labels engineered for both hand peeling and automated bottle or carton labelling machines.",
    headline: "Seamless Roll Labels for Fast Fulfilment",
    subtitle:
      "Consistent unwind direction, tight die-cut tolerances, and sharp typography ideal for food jars, cosmetics, and beverage runs.",
    palette: "cream",
    image: "/images/linen-texture.jpg",
    accentLabel: "MACHINE & HAND ROLL",
    quickStats: [
      { label: "CORE SIZE", value: "25 / 76 mm" },
      { label: "WINDING", value: "Any Direction" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "Chromo / BOPP / Matte Paper" },
      { label: "Finish", value: "Varnish / Laminated / Foil" },
      { label: "Adhesive", value: "Acrylic Permanent / Freezer" },
      { label: "Core Diameter", value: "1-inch or 3-inch Cores" },
      { label: "Gap Spacing", value: "2mm – 3mm Standard" },
      { label: "Print Mode", value: "Flexo / Digital Indigo" },
      { label: "Sizes", value: "Custom Width & Pitch" },
      { label: "Sample MOQ", value: "1,000 Labels" },
    ],
  },
  {
    slug: "foil-stamped-hang-tags",
    name: "Foil-Stamped Hang Tags",
    shortName: "Foil Hang Tags",
    category: "Hang Tags",
    tags: ["GOLD-FOIL", "350-700GSM", "EYELET"],
    description:
      "Placeholder copy: thick matte cotton and duplex board hang tags accented with antique gold foil stamping, blind debossing, and cord string.",
    headline: "Signature Paper Tags with Metallic Depth",
    subtitle:
      "Elevate boxes, gifts, bottles, and retail displays with crisp die-cut card stock and shimmering hot-foil accents.",
    palette: "gold",
    accentLabel: "HOT FOIL & DEBOSS",
    quickStats: [
      { label: "PAPER WEIGHT", value: "350–700 GSM" },
      { label: "FINISH", value: "Gold / Rose Foil" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Uncoated Cotton / Art Card" },
      { label: "Finish", value: "Hot Foil / Blind Deboss" },
      { label: "Hardware", value: "Brass Eyelets & String" },
      { label: "Hole Punch", value: "3mm / 4mm / 5mm" },
      { label: "Shapes", value: "Rect, Arch, Round, Custom" },
      { label: "Print Mode", value: "Both-Side Offset" },
      { label: "Sizes", value: "Custom Dimensions" },
      { label: "Sample MOQ", value: "500 Tags" },
    ],
  },
  {
    slug: "transparent-clear-labels",
    name: "Transparent Clear Labels",
    shortName: "Clear Labels",
    category: "Product Labels",
    tags: ["NO-LABEL-LOOK", "WHITE-INK", "CLEAR-BOPP"],
    description:
      "Dummy copy: optically clear adhesive labels with opaque white under-printing so your logo floats directly on glass or acrylic jars.",
    headline: "Invisible Edges, Crisp Floating Print",
    subtitle:
      "Perfect for skincare serums, candles, gourmet sauces, and modern minimalist packaging.",
    palette: "slate",
    accentLabel: "CLEAR NO-LABEL LOOK",
    quickStats: [
      { label: "CLARITY", value: "Crystal BOPP" },
      { label: "INK LAYER", value: "Opaque White" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "Clear BOPP / Frosted Film" },
      { label: "Finish", value: "Gloss or Matte Seal" },
      { label: "Adhesive", value: "Crystal Clear Permanent" },
      { label: "Resistance", value: "Water & Oil Proof" },
      { label: "Format", value: "Rolls or Sheets" },
      { label: "Print Mode", value: "CMYK + Double White" },
      { label: "Sizes", value: "Custom Contours" },
      { label: "Sample MOQ", value: "1,000 Labels" },
    ],
  },
  {
    slug: "waterproof-bottle-labels",
    name: "Waterproof Bottle Labels",
    shortName: "Bottle Labels",
    category: "Product Labels",
    tags: ["ICE-BUCKET", "OIL-PROOF", "BOPP"],
    description:
      "Placeholder copy: condensation-proof wrap labels engineered for cold-pressed juices, essential oils, candles, and bath products.",
    headline: "Built to Stay Crisp in Moisture & Chill",
    subtitle:
      "Resists peeling, bubbling, and smudging inside refrigerators, humid spaces, and oily product environments.",
    palette: "sage",
    accentLabel: "CHILL & OIL RESISTANT",
    quickStats: [
      { label: "TEMP RANGE", value: "-10°C to 80°C" },
      { label: "FINISH", value: "Anti-Scuff" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "Polypropylene (BOPP)" },
      { label: "Finish", value: "Matte / Gloss Lamination" },
      { label: "Adhesive", value: "Cold-Temp High Tack" },
      { label: "Resistance", value: "Submersion & Oil Safe" },
      { label: "Format", value: "Machine / Hand Rolls" },
      { label: "Print Mode", value: "Fade-Resistant UV Ink" },
      { label: "Sizes", value: "Full Wrap or Front/Back" },
      { label: "Sample MOQ", value: "1,000 Labels" },
    ],
  },
  {
    slug: "kraft-paper-stickers",
    name: "Kraft Paper Stickers",
    shortName: "Kraft Stickers",
    category: "Adhesive Stickers",
    tags: ["ECO-FRIENDLY", "RECYCLED", "NATURAL"],
    description:
      "Placeholder copy: warm uncoated recycled kraft stickers tailored for artisanal food jars, bakery boxes, envelopes, and eco parcels.",
    headline: "Earthy Warmth on Recycled Paper Stock",
    subtitle:
      "Subtle organic fibre texture that pairs seamlessly with black serif inks, crisp white highlights, and minimalist seals.",
    palette: "leather",
    accentLabel: "UNCOATED ECO KRAFT",
    quickStats: [
      { label: "STOCK", value: "Recycled Kraft" },
      { label: "LOOK", value: "Raw Matte" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "100% Recycled Kraft Paper" },
      { label: "Finish", value: "Writable Uncoated Matte" },
      { label: "Adhesive", value: "Strong Paper-Bond" },
      { label: "Shapes", value: "Circle, Oval, Seal Strip" },
      { label: "Format", value: "Rolls or Kiss-Cut Sheets" },
      { label: "Print Mode", value: "Black, White or CMYK" },
      { label: "Sizes", value: "25mm – 180mm" },
      { label: "Sample MOQ", value: "500 Stickers" },
    ],
  },
  {
    slug: "thermal-barcode-labels",
    name: "Thermal Barcode Labels",
    shortName: "Barcode Labels",
    category: "Barcode & Logistics",
    tags: ["DIRECT-THERMAL", "SKU", "EAN-UPC"],
    description:
      "Dummy copy: crisp thermal barcode, MRP, SKU, and batch stickers engineered for reliable POS scanning and warehouse dispatch.",
    headline: "Zero-Error Scanning at Every Touchpoint",
    subtitle:
      "Variable-data barcode rolls compatible with Zebra, TSC, and standard desktop thermal printers.",
    palette: "cream",
    accentLabel: "THERMAL & VARIABLE DATA",
    quickStats: [
      { label: "SCAN GRADE", value: "ANSI A" },
      { label: "PRINTERS", value: "Universal" },
    ],
    moq: "5,000 pcs",
    specs: [
      { label: "Material", value: "Direct Thermal / Chromo" },
      { label: "Core", value: "1-inch or 3-inch" },
      { label: "Adhesive", value: "Permanent or Peelable" },
      { label: "Symbology", value: "EAN-13, UPC, Code 128" },
      { label: "Format", value: "Perforated Rolls" },
      { label: "Resistance", value: "Smudge-Free Ribbon" },
      { label: "Sizes", value: "50×25, 100×150mm & Custom" },
      { label: "Sample MOQ", value: "5,000 Labels" },
    ],
  },
  {
    slug: "tamper-evident-seals",
    name: "Tamper-Evident Security Seals",
    shortName: "Security Seals",
    category: "Smart & Security",
    tags: ["VOID-PATTERN", "WARRANTY", "ANTI-PEEL"],
    description:
      "Placeholder copy: destructive void-residue and brittle security stickers engineered to protect electronics, boxes, and sealed packs.",
    headline: "Immediate Visual Protection Against Tampering",
    subtitle:
      "Reveals a crisp VOID pattern or cleanly fractures if lifted—ideal for warranty seals, cosmetics, and sealed deliveries.",
    palette: "dark",
    accentLabel: "VOID & TAMPER PROOF",
    quickStats: [
      { label: "INDICATION", value: "Instant VOID" },
      { label: "SERIALS", value: "Numbered" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "VOID Film / Destructible Vinyl" },
      { label: "Finish", value: "Silver, White or Custom" },
      { label: "Adhesive", value: "Instant High-Bond" },
      { label: "Security", value: "Sequential Number / QR" },
      { label: "Format", value: "Rolls or Sheets" },
      { label: "Print Mode", value: "Micro-Text + Barcodes" },
      { label: "Sizes", value: "15×40mm & Custom" },
      { label: "Sample MOQ", value: "1,000 Seals" },
    ],
  },
  {
    slug: "holographic-foil-stickers",
    name: "Holographic Foil Stickers",
    shortName: "Holographic",
    category: "Specialty Stickers",
    tags: ["PRISMATIC", "AUTHENTICITY", "DIE-CUT"],
    description:
      "Placeholder copy: iridescent rainbow-foil stickers combining visual shelf impact with optional brand-authentication overlays.",
    headline: "Light-Catching Shimmer That Stands Out",
    subtitle:
      "Dynamic prismatic sheen printed with opaque white ink layering so logos stay bold against rainbow reflections.",
    palette: "gold",
    accentLabel: "IRIDESCENT PRISM FOIL",
    quickStats: [
      { label: "EFFECT", value: "3D Prism" },
      { label: "FINISH", value: "Gloss Shield" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Metallized Holographic PET" },
      { label: "Finish", value: "Gloss / Matte Selective" },
      { label: "Adhesive", value: "Strong Acrylic" },
      { label: "Resistance", value: "Water & Scratch Safe" },
      { label: "Cut Type", value: "Custom Die-Cut" },
      { label: "Print Mode", value: "CMYK + White Mask" },
      { label: "Sizes", value: "20mm – 150mm" },
      { label: "Sample MOQ", value: "500 Stickers" },
    ],
  },
  {
    slug: "matte-soft-touch-tags",
    name: "Matte Soft-Touch Tags",
    shortName: "Soft-Touch Tags",
    category: "Hang Tags",
    tags: ["VELVET-LAM", "SPOT-UV", "LUXURY"],
    description:
      "Dummy copy: velvety soft-touch laminated hang tags with raised Spot UV typography for premium retail, gift, and boutique goods.",
    headline: "Velvety Matte Stock with Gloss Contrast",
    subtitle:
      "Rich tactile hand feel paired with rounded corners, drilled eyelets, and clean double-sided layout options.",
    palette: "slate",
    accentLabel: "VELVET & SPOT UV",
    quickStats: [
      { label: "THICKNESS", value: "400–600 GSM" },
      { label: "ACCENT", value: "Raised UV" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Heavy Art Card" },
      { label: "Finish", value: "Soft-Touch + Spot UV" },
      { label: "Corners", value: "Square or Rounded" },
      { label: "Stringing", value: "Optional Cord / Pin" },
      { label: "Shapes", value: "Custom Die-Cut" },
      { label: "Print Mode", value: "Full Colour Both Sides" },
      { label: "Sizes", value: "Custom Dimensions" },
      { label: "Sample MOQ", value: "500 Tags" },
    ],
  },
  {
    slug: "embossed-seal-stickers",
    name: "Embossed Seal Stickers",
    shortName: "Embossed Seals",
    category: "Specialty Stickers",
    tags: ["SCALLOPED", "GOLD-SEAL", "GIFTING"],
    description:
      "Placeholder copy: raised gold and copper embossed envelope, certificate, and box-closure seals crafted for refined presentation.",
    headline: "Sculpted Metallic Seals for Every Unboxing",
    subtitle:
      "Classic serrated or circular seal stickers stamped with sharp blind or foil embossing for unmistakable craftsmanship.",
    palette: "gold",
    accentLabel: "RAISED FOIL SEALS",
    quickStats: [
      { label: "RELIEF", value: "Multi-Level" },
      { label: "SHAPES", value: "Round / Scallop" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Foil Paper / Textured Matte" },
      { label: "Finish", value: "Deep Emboss Stamp" },
      { label: "Adhesive", value: "Smooth Envelope Tack" },
      { label: "Format", value: "Sheet or Roll" },
      { label: "Shades", value: "Gold, Rose, Silver, Copper" },
      { label: "Edges", value: "Serrated / Clean Circle" },
      { label: "Sizes", value: "30mm – 65mm" },
      { label: "Sample MOQ", value: "500 Seals" },
    ],
  },
  {
    slug: "shipping-carton-labels",
    name: "Shipping & Carton Labels",
    shortName: "Shipping Labels",
    category: "Barcode & Logistics",
    tags: ["4X6-INCH", "COURIER", "PERFORATED"],
    description:
      "Dummy copy: smudge-proof 4×6 courier labels, fragile warnings, and master-carton identifiers ready for rapid dispatch.",
    headline: "Reliable Dispatch Labels for Busy Warehouses",
    subtitle:
      "Strong corrugated-box adhesion engineered to stay firmly attached through humidity and transit handling.",
    palette: "cream",
    accentLabel: "4×6 LOGISTICS READY",
    quickStats: [
      { label: "STANDARD", value: "4 × 6 in" },
      { label: "ADHESIVE", value: "Carton Grade" },
    ],
    moq: "2,000 pcs",
    specs: [
      { label: "Material", value: "Top-Coated Thermal Paper" },
      { label: "Format", value: "Fanfold or Roll" },
      { label: "Adhesive", value: "Aggressive Corrugate Glue" },
      { label: "Resistance", value: "Oil & Scuff Resistant" },
      { label: "Perforation", value: "Easy Tear-Off" },
      { label: "Print Mode", value: "Thermal / Pre-Printed" },
      { label: "Sizes", value: "100×150mm & Custom" },
      { label: "Sample MOQ", value: "2,000 Labels" },
    ],
  },
  {
    slug: "qr-serialized-labels",
    name: "QR & Serialized Labels",
    shortName: "QR Labels",
    category: "Smart & Security",
    tags: ["VARIABLE-QR", "TRACKING", "BATCH-ID"],
    description:
      "Placeholder copy: individually encoded QR, batch, and serial-number stickers connecting physical packages to digital experiences.",
    headline: "Every Unit Uniquely Connected",
    subtitle:
      "Print unique links, warranty lookups, or lot numbers cleanly across product boxes, manuals, and equipment.",
    palette: "dark",
    accentLabel: "VARIABLE QR & SERIAL",
    quickStats: [
      { label: "SCAN RATE", value: "100% Tested" },
      { label: "DATA", value: "Unique / Unit" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "Matte PET / BOPP / Paper" },
      { label: "Encoding", value: "Unique URL / Alphanumeric" },
      { label: "Adhesive", value: "Permanent Industrial" },
      { label: "Resistance", value: "Abrasion & Chemical Safe" },
      { label: "Format", value: "Rolls or Sheets" },
      { label: "Data Input", value: "CSV / Excel Mapping" },
      { label: "Sizes", value: "15mm – 100mm" },
      { label: "Sample MOQ", value: "1,000 Labels" },
    ],
  },
  {
    slug: "dome-epoxy-3d-stickers",
    name: "Dome Epoxy 3D Stickers",
    shortName: "3D Dome Stickers",
    category: "Specialty Stickers",
    tags: ["CRYSTAL-DOME", "RAISED-PU", "DURABLE"],
    description:
      "Placeholder copy: crystal-clear polyurethane resin-domed stickers with glossy 3D depth for hardware, appliances, and packaging.",
    headline: "Crystal-Clear Resin Depth That Protects",
    subtitle:
      "Non-yellowing UV-cured dome coating amplifies logo brilliance while resisting scratches, water, and fading.",
    palette: "slate",
    image: "/images/sportswear-patches.jpg",
    accentLabel: "3D RESIN COATED",
    quickStats: [
      { label: "DOME HEIGHT", value: "1.5–2.2mm" },
      { label: "UV RATING", value: "Non-Yellowing" },
    ],
    moq: "500 pcs",
    specs: [
      { label: "Material", value: "Vinyl + PU Epoxy Resin" },
      { label: "Finish", value: "High-Gloss 3D Lens" },
      { label: "Adhesive", value: "Industrial High-Bond" },
      { label: "Resistance", value: "Weather, UV & Chemical" },
      { label: "Shapes", value: "Circle, Pill, Shield, Custom" },
      { label: "Print Mode", value: "Vibrant CMYK / Metallic" },
      { label: "Sizes", value: "12mm – 150mm" },
      { label: "Sample MOQ", value: "500 Stickers" },
    ],
  },
  {
    slug: "removable-matte-labels",
    name: "Removable Matte Labels",
    shortName: "Removable Labels",
    category: "Roll Labels",
    tags: ["ZERO-RESIDUE", "CLEAN-PEEL", "GLASS-SAFE"],
    description:
      "Dummy copy: clean-peel matte adhesive labels that stay securely in place during transit yet remove smoothly without sticky residue.",
    headline: "Holds Firmly, Peels Off Without a Trace",
    subtitle:
      "Ideal for glass jars, reusable containers, gift boxes, notebooks, and temporary retail promotions.",
    palette: "sage",
    accentLabel: "CLEAN-PEEL ADHESIVE",
    quickStats: [
      { label: "RESIDUE", value: "Zero Trace" },
      { label: "SURFACES", value: "Glass / Paper" },
    ],
    moq: "1,000 pcs",
    specs: [
      { label: "Material", value: "Uncoated Matte / PP" },
      { label: "Adhesive", value: "Low-Tack Removable" },
      { label: "Finish", value: "Writable Smooth Matte" },
      { label: "Format", value: "Rolls or Sheets" },
      { label: "Shapes", value: "Custom Die-Cut" },
      { label: "Print Mode", value: "Offset / Digital" },
      { label: "Sizes", value: "Custom Dimensions" },
      { label: "Sample MOQ", value: "1,000 Labels" },
    ],
  },
];

export const STICKER_OPTIONS: ProductOption[] = [
  { id: "matte-vinyl", name: "Matte Vinyl", group: "Material", spec: "Zero glare · waterproof & tear-resistant", palette: "dark" },
  { id: "clear-bopp", name: "Transparent Clear BOPP", group: "Material", spec: "Floating no-label look on glass & jars", palette: "slate" },
  { id: "eco-kraft", name: "Recycled Kraft Paper", group: "Material", spec: "Warm textured organic fibre finish", palette: "leather" },
  { id: "holographic-pet", name: "Holographic Prism PET", group: "Material", spec: "Iridescent rainbow metallic shimmer", palette: "gold" },
  { id: "soft-touch", name: "Soft-Touch Velvet", group: "Finish", spec: "Smooth tactile matte lamination", palette: "slate" },
  { id: "gold-foil", name: "Antique Gold Foil", group: "Finish", spec: "Hot-stamped reflective metallic accent", palette: "gold" },
  { id: "spot-uv", name: "Raised Spot UV", group: "Finish", spec: "Glossy embossed logo over matte stock", palette: "dark" },
  { id: "embossed-seal", name: "Blind / Foil Emboss", group: "Finish", spec: "Sculpted raised impression for seals", palette: "cream" },
  { id: "die-cut", name: "Individual Die-Cut", group: "Cut & Format", spec: "Precision cut around exact artwork shape", palette: "sage" },
  { id: "roll-format", name: "Continuous Rolls", group: "Cut & Format", spec: "1-inch or 3-inch core for dispensers", palette: "cream" },
  { id: "kiss-cut-sheet", name: "Kiss-Cut Sheets", group: "Cut & Format", spec: "Multiple stickers on easy-peel sheets", palette: "dark" },
];

export const CAPABILITY_MARQUEE = [
  "Die-Cut Stickers",
  "Roll Labels",
  "Foil Hang Tags",
  "Clear Labels",
  "Kraft Stickers",
  "Barcode Rolls",
  "Security Seals",
  "Holographic Foil",
  "3D Dome Stickers",
  "QR Labels",
  "Waterproof BOPP",
];

export const TRUST_INDICATORS = [
  { label: "400+ Brands Served", sub: "Demo Metric" },
  { label: "Fast Pan-India Shipping", sub: "Sample Region" },
  { label: "48-Hr Digital Proofs", sub: "Rapid Artwork" },
  { label: "Waterproof & UV Safe", sub: "Durable Inks" },
  { label: "Low MOQ from 500 pcs", sub: "Flexible Runs" },
];

export const CRAFT_SHOWCASE = [
  {
    name: "Atelier Seal",
    label: "EMBOSSED FOIL STICKER",
    description: "Sample card pairing matte ivory paper stock with antique champagne foil stamping.",
    palette: "cream" as const,
  },
  {
    name: "Noir Foil Tag",
    label: "FOIL-STAMPED HANG TAG",
    description: "Heavyweight charcoal uncoated board accented with crisp brass eyelet and gold detail.",
    palette: "dark" as const,
  },
  {
    name: "Crystal Label",
    label: "TRANSPARENT BOTTLE LABEL",
    description: "Waterproof clear film engineered with opaque white under-printing for clean shelf appeal.",
    palette: "slate" as const,
  },
];

export const INDUSTRIES = [
  {
    title: "Food & Beverage Jars",
    description: "Condensation-proof bottle labels, kraft lid seals, and nutritional roll stickers.",
    palette: "sage" as const,
  },
  {
    title: "Cosmetics & Skincare",
    description: "Oil-resistant clear labels, metallic foil seals, and dropper bottle wraps.",
    palette: "cream" as const,
  },
  {
    title: "Retail & E-Commerce",
    description: "Custom die-cut logo stickers, box closure seals, and matte hang tags.",
    palette: "dark" as const,
  },
  {
    title: "Artisanal & Gift Packaging",
    description: "Embossed gold seals, recycled kraft stickers, and foil-stamped gift tags.",
    palette: "gold" as const,
  },
  {
    title: "Logistics & Warehousing",
    description: "4×6 thermal shipping labels, carton stickers, and variable barcode rolls.",
    palette: "leather" as const,
  },
  {
    title: "Electronics & Hardware",
    description: "3D dome epoxy badges, tamper-evident VOID seals, and serialized QR labels.",
    palette: "slate" as const,
    image: "/images/sportswear-patches.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    step: "1",
    title: "Share Artwork",
    description: "Select shape, size, material, and upload your vector or high-res logo.",
    palette: "cream" as const,
  },
  {
    step: "2",
    title: "Digital Proof",
    description: "Review exact die-lines, bleed margins, and foil placement within 48 hours.",
    palette: "gold" as const,
  },
  {
    step: "3",
    title: "Precision Print",
    description: "Vibrant CMYK, white ink, lamination, and hot-foil stamping in one workflow.",
    palette: "dark" as const,
  },
  {
    step: "4",
    title: "Die-Cut & QC",
    description: "Exact contour cutting, adhesive inspection, and roll or sheet finishing.",
    palette: "slate" as const,
  },
  {
    step: "5",
    title: "Protected Dispatch",
    description: "Flat-packed sheets or sealed rolls delivered safely to your doorstep.",
    palette: "sage" as const,
  },
];

export const LOOKBOOK_ITEMS = [
  { title: "Matte Vinyl Die-Cut", tag: "Sticker", palette: "dark" as const },
  { title: "Antique Gold Seal", tag: "Embossed", palette: "gold" as const },
  { title: "Frosted Bottle Wrap", tag: "Clear Label", palette: "slate" as const },
  { title: "Eco Kraft Jar Seal", tag: "Kraft Paper", palette: "leather" as const },
  { title: "3D Epoxy Dome", tag: "3D Sticker", palette: "slate" as const, image: "/images/sportswear-patches.jpg" },
  { title: "Cream Foil Hang Tag", tag: "Hang Tag", palette: "cream" as const },
  { title: "Thermal Barcode Roll", tag: "Logistics", palette: "cream" as const },
  { title: "Tamper VOID Seal", tag: "Security", palette: "dark" as const },
  { title: "Holographic Crest", tag: "Foil Sticker", palette: "gold" as const },
  { title: "Clean-Peel Matte", tag: "Roll Label", palette: "sage" as const },
];

export const CLIENT_BRANDS = [
  "Northbean Roasters",
  "Solis Botanics",
  "Alder Pantry",
  "Kora Goods",
  "Marrow Candle Co.",
  "Atelier Nove",
  "Pine & Press",
  "Verbena Care",
  "Velvet Seal",
  "Harbour Tea",
  "Tidal Craft",
  "Ochre Honey",
  "Fenn Apothecary",
  "Marlowe Gifts",
  "Rove Packaging",
  "Sable Coffee",
  "Cinder Studio",
  "Bramwell Organics",
];

export const LEADERSHIP = [
  {
    initials: "AM",
    name: "Arjun Malhotra",
    role: "FOUNDER & DIRECTOR",
    bio: "Placeholder biography for the studio founder dedicated to precision print quality, adhesive engineering, and dependable short-run turnaround.",
  },
  {
    initials: "MK",
    name: "Maya Kapoor",
    role: "HEAD OF DESIGN",
    bio: "Placeholder biography for the design lead overseeing die-line craftsmanship, metallic foil finishes, eco paper sourcing, and custom sticker configurators.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Placeholder testimonial: our waterproof jar labels stay crystal clear even inside chilled retail coolers. Zero peeling and sharp gold ink.",
    author: "Aarav Sen",
    company: "Founder, Northbean Roasters (Demo)",
    category: "FOOD & BEV",
  },
  {
    quote:
      "Placeholder testimonial: the transparent serum bottle labels gave our skincare range an effortless printed-on-glass finish.",
    author: "Neha Kapoor",
    company: "Co-founder, Solis Botanics (Demo)",
    category: "COSMETICS",
  },
  {
    quote:
      "Placeholder testimonial: ordering die-cut vinyl stickers, embossed seals, and shipping labels together simplified our unboxing prep.",
    author: "Devika Rao",
    company: "Operations Lead, Alder Pantry (Demo)",
    category: "E-COMMERCE",
  },
  {
    quote:
      "Placeholder testimonial: tamper-evident VOID seals with serialized QR codes gave our hardware packaging instant authenticity.",
    author: "Vikram Joshi",
    company: "Product Manager, Rove Packaging (Demo)",
    category: "SECURITY",
  },
  {
    quote:
      "Placeholder testimonial: the recycled kraft lid stickers and foil-stamped gift tags elevated our seasonal hamper collection instantly.",
    author: "Sana Mirza",
    company: "Creative Lead, Marrow Candle Co. (Demo)",
    category: "GIFTING",
  },
  {
    quote:
      "Placeholder testimonial: crisp thermal barcode rolls that scan reliably across every courier handoff and warehouse shelf.",
    author: "Karan Gill",
    company: "Fulfilment Head, Marlowe Gifts (Demo)",
    category: "LOGISTICS",
  },
];

export const HOMEPAGE_FAQS = [
  {
    q: "What is your minimum order quantity (MOQ) for custom stickers and labels?",
    a: "Placeholder answer: standard runs start at 500 pieces for die-cut stickers, embossed seals, and hang tags, and 1,000 pieces for roll product labels.",
  },
  {
    q: "Are your vinyl and bottle labels genuinely waterproof and oil-resistant?",
    a: "Placeholder answer: yes, BOPP and vinyl stocks finished with matte or gloss lamination resist water, condensation, oils, and everyday scuffing.",
  },
  {
    q: "Should I order roll labels or kiss-cut sticker sheets?",
    a: "Rolls are ideal for high-volume packaging and automated dispensers. Kiss-cut sheets and individual die-cuts are great for hand application and retail packs.",
  },
  {
    q: "What artwork file formats work best for die-cut printing?",
    a: "Vector files (AI, PDF, SVG, EPS) produce the cleanest cut lines and crisp small text. High-resolution 300 DPI PNG files with transparent backgrounds are also supported.",
  },
  {
    q: "Do you offer transparent clear labels with white ink?",
    a: "Yes. Opaque white under-printing ensures light or coloured logos remain vivid on dark glass jars, amber bottles, and clear containers.",
  },
  {
    q: "Can I add custom gold foil or raised Spot UV finishes?",
    a: "Placeholder answer: antique gold, rose gold, silver, and copper hot-foil stamping as well as raised Spot UV are available on hang tags, seals, and premium labels.",
  },
  {
    q: "How fast is digital proof approval and production?",
    a: "Placeholder answer: digital proofs are typically ready within 48 hours, with standard production dispatching in 5–7 business days after approval.",
  },
  {
    q: "Do your thermal barcode labels work with standard printers?",
    a: "Yes. Standard 1-inch and 3-inch core rolls fit desktop and industrial direct-thermal or thermal-transfer barcode printers.",
  },
  {
    q: "What makes tamper-evident VOID seals effective?",
    a: "Once applied, lifting the sticker leaves behind a visible VOID pattern on the surface, immediately alerting customers to package opening.",
  },
  {
    q: "Can I order serialized QR codes or sequential numbers?",
    a: "Placeholder answer: simply share a CSV spreadsheet and each label or security seal can be printed with a unique QR code or serial ID.",
  },
  {
    q: "Do removable matte labels leave glue on glass or paper?",
    a: "No. Clean-peel removable adhesives hold firmly during storage yet release cleanly without sticky residue.",
  },
  {
    q: "Can I preview a sticker or tag before placing an order?",
    a: "Yes. Open any product page and click 'Customize Label / Tag' to launch the interactive 7-step configurator modal.",
  },
];

export const PRODUCT_FAQS = [
  {
    q: "Can I choose custom shapes beyond circles and rectangles?",
    a: "Yes. Precision digital and rotary die-cutting handles arches, shields, scallops, and exact artwork contours.",
  },
  {
    q: "What lamination options protect printed stickers?",
    a: "Choose matte, gloss, velvety soft-touch, or textured uncoated finishes depending on whether you want subtle elegance or high shine.",
  },
  {
    q: "Can I split one order across multiple label designs?",
    a: "Placeholder answer: matching-size design splits are supported across digital sheet and short-run roll batches.",
  },
  {
    q: "Are freezer-grade adhesives available for cold storage?",
    a: "Yes. Low-temperature acrylic adhesives are available for chilled jars, ice-bucket bottles, and frozen food packs.",
  },
  {
    q: "What core diameter should I select for roll labels?",
    a: "Most compact desktop applicators take 1-inch (25mm) cores, while high-speed commercial labellers typically use 3-inch (76mm) cores.",
  },
  {
    q: "Can I test adhesion before running a large batch?",
    a: "Placeholder answer: sample swatch kits let you apply matte, gloss, clear, kraft, and removable stocks directly onto your container surface.",
  },
];

export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

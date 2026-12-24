// Site-wide settings: links between pages, asset paths, contact details and the service catalogue.
//
// Two build modes:
//  - normal (`npm run build`): clean URLs like /identification-on-new-business-opportunity/, root-absolute assets.
//  - flat   (`npm run package:static`, NEXT_PUBLIC_FLAT=1): every page is a sibling .html file with relative
//    paths, so the whole site works from any folder (used for the claude.ai preview).

export const FLAT = process.env.NEXT_PUBLIC_FLAT === "1";

/** Path to a file in /public, e.g. asset("img/x.jpg"). */
export const asset = (p: string) => (FLAT ? p : `/${p}`);

const flatSlug = (slug: string) => (slug || "index").replaceAll("/", "--");

/** Link to a page by slug ("" = homepage), optionally with a #hash. */
export const pageHref = (slug: string, hash = "") =>
  FLAT ? `${flatSlug(slug)}.html${hash}` : `/${slug ? slug + "/" : ""}${hash}`;

export const SITE_URL = "https://c2exconsulting.com"; // [Confirm] canonical domain (www or not)

export const contact = {
  phone: "+91 87480 71103",
  phoneHref: "tel:+918748071103",
  whatsapp: "https://wa.me/918748071103",
  email: "info@c2exconsulting.com",
  address: ["C2Ex Consulting", "No. 39/3, 1st Floor, Richmond Town", "Richmond Road, Bengaluru – 560025"],
};

// ---------------------------------------------------------------------------
// Service catalogue. `path` is the page slug; set `live: true` once that page exists.
// Until then, cards and inline mentions offer to discuss the service instead of linking to a missing page.
// [Confirm] the slugs of pages that are not built yet.
// ---------------------------------------------------------------------------
export type MotifName =
  | "wheat" | "leaf" | "fruit" | "chili" | "cup" | "bottle" | "carton" | "jar"
  | "drop" | "flask" | "bean" | "bowl" | "factory" | "crate" | "gear" | "citrus";

type Service = { name: string; path: string; live: boolean; icon: MotifName };

export const services = {
  opportunity: { name: "Business Opportunity Identification", path: "identification-on-new-business-opportunity", live: true, icon: "bean" },
  research: { name: "Market Research & Market Survey", path: "market-research-consulting-india", live: true, icon: "bowl" },
  feasibility: { name: "Market Feasibility Study", path: "market-feasibility-study", live: true, icon: "crate" },
  tev: { name: "Techno-Economic Feasibility Study", path: "techno-economic-feasibility", live: true, icon: "gear" },
  dpr: { name: "Bankable Detailed Project Report", path: "bankable-detailed-project-report-consulting-india", live: true, icon: "carton" },
  schemes: { name: "Government Schemes & Subsidy Consulting", path: "schemes-subsidies", live: true, icon: "leaf" },
  npd: { name: "Food Product Development", path: "food-product-development", live: true, icon: "flask" },
  reverse: { name: "Reverse Formulation Development", path: "reverse-formulation", live: true, icon: "flask" },
  reformulation: { name: "Product Reformulation & Improvement", path: "product-reformulation", live: true, icon: "jar" },
  shelfLife: { name: "Shelf-life Improvement", path: "shelf-life-improvement", live: true, icon: "jar" },
  process: { name: "Process Development & Improvement", path: "process-development", live: true, icon: "gear" },
  machine: { name: "Machine Customization & Design", path: "machine-design", live: true, icon: "gear" },
  lab: { name: "Lab Testing Assistance", path: "lab-testing-assistance", live: true, icon: "flask" },
  certification: { name: "Certifications & Licensing Assistance", path: "certifications-licensing-assistance-for-food-beverage-nutraceutical-brands", live: true, icon: "carton" },
  plant: { name: "Food Processing Plant Setup", path: "food-processing-plant-setup", live: true, icon: "factory" },
  primary: { name: "Primary Processing Plant Setup", path: "primary-processing-plant", live: true, icon: "wheat" },
  rtd: { name: "RTD Beverage Plant Setup", path: "rtd-beverages-manufacturing-units-setup-consulting-services", live: true, icon: "bottle" },
  rte: { name: "RTE & RTC Manufacturing Plant Setup", path: "rte-rtc-products-manufacturing-units-setup-consulting-services", live: true, icon: "bowl" },
  essentialOil: { name: "Essential Oil Extraction Plant Setup", path: "essential-oils-extraction-processing-consulting", live: true, icon: "drop" },
  dairy: { name: "Dairy Plant Setup", path: "dairy-plant", live: true, icon: "carton" },
  turnkey: { name: "Turnkey Project Execution", path: "food-project-execution", live: true, icon: "factory" },
  expansion: { name: "Plant Expansion & Capacity Enhancement", path: "plant-expansion", live: true, icon: "crate" },
  optimisation: { name: "Manufacturing Process Improvement & Optimisation", path: "manufacturing-optimisation", live: true, icon: "gear" },
  agri: { name: "Agricultural & Raw-material Value Addition Consulting", path: "agricultural-value-addition", live: true, icon: "wheat" },
} satisfies Record<string, Service>;

export type ServiceKey = keyof typeof services;

export const serviceGroups: { label: string; items: ServiceKey[] }[] = [
  { label: "Opportunity & Market Research", items: ["opportunity", "research"] },
  { label: "Feasibility & Investment Planning", items: ["feasibility", "tev", "dpr", "schemes"] },
  { label: "Product Development & Formulation", items: ["npd", "reverse", "reformulation", "shelfLife"] },
  { label: "Process & Technology Development", items: ["process", "machine", "lab", "certification"] },
  { label: "Plant & Project Development", items: ["plant", "primary", "rtd", "rte", "essentialOil", "dairy", "turnkey"] },
  { label: "Growth, Expansion & Optimization", items: ["expansion", "optimisation", "agri"] },
];

// ---------------------------------------------------------------------------
// Consultant pages (Layer 1 hub + industry segments). Same `live` rule as services.
// [Confirm] the slugs of the six segment pages before they are built.
// ---------------------------------------------------------------------------
type Consultant = { name: string; path: string; live: boolean; icon: MotifName };

export const consultants = {
  food: { name: "Food Consulting", path: "food-consulting", live: true, icon: "bowl" },
  processing: { name: "Food Processing Consulting", path: "food-consulting/food-processing", live: true, icon: "factory" },
  beverage: { name: "Beverage Consulting", path: "food-consulting/beverage", live: true, icon: "bottle" },
  dairy: { name: "Dairy Consulting", path: "food-consulting/dairy", live: true, icon: "carton" },
  nutraceutical: { name: "Nutraceutical Consulting", path: "food-consulting/nutraceutical", live: true, icon: "flask" },
  essentialOil: { name: "Essential Oil & Extract Consulting", path: "food-consulting/essential-oils-extracts", live: true, icon: "drop" },
  agro: { name: "Agro-processing Consulting", path: "food-consulting/agro-processing", live: true, icon: "wheat" },
  beverageNpd: { name: "Beverage Product Development Consulting", path: "food-consulting/beverage/product-development", live: true, icon: "flask" },
  beverageFormulation: { name: "Beverage Formulation Consulting", path: "food-consulting/beverage/formulation", live: true, icon: "jar" },
  beveragePlant: { name: "Beverage Plant Setup Consulting", path: "food-consulting/beverage/plant-setup", live: true, icon: "factory" },
} satisfies Record<string, Consultant>;

export type ConsultantKey = keyof typeof consultants;
export type SegmentConsultantKey = "processing" | "beverage" | "dairy" | "nutraceutical" | "essentialOil" | "agro";

export const consultantGroups: { label: string; items: ConsultantKey[] }[] = [
  { label: "Multi-Sector & Agri-Food", items: ["food", "processing", "agro"] },
  { label: "Dairy, Nutrition & Extracts", items: ["dairy", "nutraceutical", "essentialOil"] },
  {
    label: "Beverage Consulting",
    items: ["beverage", "beverageNpd", "beverageFormulation", "beveragePlant"],
  },
];

/** Text with inline links: plain strings, internal service/consultant/page links, or explicit href links. */
export type Rich = (
  | string
  | { text: string; to: ServiceKey }
  | { text: string; consultant: ConsultantKey }
  | { text: string; path: string }
  | { text: string; href: string }
)[];

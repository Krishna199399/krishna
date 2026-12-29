import { INDIA_STATES } from "../locations/indiaDirectory";
import { plantCategories } from "../plantDirectory";
import { asset, pageHref, services, type MotifName, type ServiceKey } from "../site";
import type {
  InvestmentBandDef,
  InvestmentBandKey,
  OpportunityCategoryDef,
  RawMaterialTaxonomyDef,
} from "./types";

export const OPPORTUNITY_PRIVACY_URL = "https://c2exconsulting.com/privacy-policy-2/";

export const INVESTMENT_BANDS: InvestmentBandDef[] = [
  {
    slug: "25-lakh-50-lakh",
    badgeLabel: "25L–50L",
    shortLabel: "₹25L–₹50L",
    heading: "₹25 Lakh to ₹50 Lakh",
    description:
      "Micro and small-scale food processing and primary value-addition manufacturing opportunities.",
    minInr: 2_500_000,
    maxInr: 5_000_000,
  },
  {
    slug: "50-lakh-1-crore",
    badgeLabel: "50L–1Cr",
    shortLabel: "₹50L–₹1Cr",
    heading: "₹50 Lakh to ₹1 Crore",
    description:
      "MSME and FPO food manufacturing lines spanning snacks, dairy, spices, dehydration, and ready-to-cook products.",
    minInr: 5_000_000,
    maxInr: 10_000_000,
  },
  {
    slug: "1-crore-5-crore",
    badgeLabel: "1Cr–5Cr",
    shortLabel: "₹1Cr–₹5Cr",
    heading: "₹1 Crore to ₹5 Crore",
    description:
      "Medium-scale automated food processing, aseptic pulp, cold-chain, and multi-line commercial facilities.",
    minInr: 10_000_000,
    maxInr: 50_000_000,
  },
  {
    slug: "5-crore-plus",
    badgeLabel: "5Cr+",
    shortLabel: "₹5Cr+",
    heading: "Above ₹5 Crore",
    description:
      "Large-scale commercial, QSR supply-chain, feed pelleting, and export-oriented manufacturing plants.",
    minInr: 50_000_000,
    maxInr: Infinity,
  },
];

export const INVESTMENT_BAND_BY_SLUG = Object.fromEntries(
  INVESTMENT_BANDS.map((b) => [b.slug, b])
) as Record<InvestmentBandKey, InvestmentBandDef>;

/** Strict overlap formula from Developer Notes §4: record.max > band.min AND record.min < band.max. */
export function computeInvestmentBands(minInr: number, maxInr: number): InvestmentBandKey[] {
  return INVESTMENT_BANDS.filter((b) => maxInr > b.minInr && minInr < b.maxInr).map((b) => b.slug);
}

export function matchesInvestmentBand(minInr: number, maxInr: number, bandSlug: string): boolean {
  const band = INVESTMENT_BAND_BY_SLUG[bandSlug as InvestmentBandKey];
  if (!band) return true;
  return maxInr > band.minInr && minInr < band.maxInr;
}

export const OPPORTUNITY_CATEGORIES: OpportunityCategoryDef[] = [
  {
    slug: "fruits-and-vegetables",
    name: "Fruits & vegetables",
    description: "Aseptic fruit pulp, paste, puree, and dehydrated vegetable ingredient opportunities.",
    icon: "fruit",
    curated: true,
  },
  {
    slug: "frozen-foods",
    name: "Frozen foods",
    description: "IQF frozen vegetables, frozen snacks, parathas, and quick-service food-service lines.",
    icon: "crate",
    curated: true,
  },
  {
    slug: "grains-cereals-and-pulses",
    name: "Grains, cereals & pulses",
    description: "Millet milling, cereal flakes, multigrain flours, and pulse dal processing units.",
    icon: "wheat",
    curated: true,
  },
  {
    slug: "rte-rtc",
    name: "RTE / RTC",
    description: "Instant traditional mixes and shelf-stable retort-processed ready-to-eat meals.",
    icon: "bowl",
    curated: true,
  },
  {
    slug: "spices-and-seasonings",
    name: "Spices & seasonings",
    description: "Spice grinding, blended masalas, turmeric curing, and steam-sterilised B2B spice ingredients.",
    icon: "chili",
    curated: true,
  },
  {
    slug: "snacks-and-savoury",
    name: "Snacks & savoury",
    description: "Extruded corn puffs, roasted makhana snacks, banana chips, and savoury packaged snacks.",
    icon: "bean",
    curated: true,
  },
  {
    slug: "dairy",
    name: "Dairy",
    description: "Paneer, fresh cultured dairy, clarified ghee, butter, and frozen dessert units.",
    icon: "carton",
    curated: true,
  },
  {
    slug: "bakery-and-confectionery",
    name: "Bakery & confectionery",
    description: "Cookies, biscuits, baked snacks, and commercial flour-confectionery production.",
    icon: "wheat",
    curated: true,
  },
  {
    slug: "nutraceuticals-and-functional-foods",
    name: "Nutraceuticals & functional foods",
    description: "Functional gummies, fortified formats, and plant protein extraction opportunities.",
    icon: "flask",
    curated: true,
  },
  {
    slug: "beverages",
    name: "Beverages",
    description: "Natural hydration, packaged tender coconut water, and ready-to-drink beverage lines.",
    icon: "bottle",
    curated: true,
  },
  {
    slug: "edible-oils-and-fats",
    name: "Edible oils & fats",
    description: "Cold-pressed oils, wood-pressed oilseed extraction, and virgin coconut oil facilities.",
    icon: "drop",
    curated: true,
  },
  {
    slug: "ingredients-and-specialty-products",
    name: "Ingredients & specialty products",
    description: "Spray-dried fruit/vegetable powders, filtered natural honey, and functional food ingredients.",
    icon: "jar",
    curated: true,
  },
  {
    slug: "meat-poultry-and-seafood",
    name: "Meat, poultry & seafood",
    description: "Export-grade IQF farmed shrimp, coated seafood, and value-added frozen protein products.",
    icon: "factory",
    curated: true,
  },
  {
    slug: "pet-food-and-animal-nutrition",
    name: "Pet food & animal nutrition",
    description: "Compound cattle feed pellet mills and floating aqua feed extrusion plants.",
    icon: "crate",
    curated: true,
  },
  {
    slug: "botanical-extracts-and-essential-oils",
    name: "Botanical extracts & essential oils",
    description: "Steam-distilled aromatic oils from mint, lemongrass, and commercial herb crops.",
    icon: "leaf",
    curated: true,
  },
];

export const CATEGORY_BY_NAME = Object.fromEntries(
  OPPORTUNITY_CATEGORIES.map((c) => [c.name, c])
) as Record<string, OpportunityCategoryDef>;

export const CATEGORY_BY_SLUG = Object.fromEntries(
  OPPORTUNITY_CATEGORIES.map((c) => [c.slug, c])
) as Record<string, OpportunityCategoryDef>;

export const RAW_MATERIAL_TAXONOMY: RawMaterialTaxonomyDef[] = [
  { slug: "mango", name: "Mango", synonyms: ["alphonso", "totapuri", "kesar", "mango pulp"], matchesRaw: ["Mango (Alphonso, Totapuri, Kesar)"], curated: true },
  { slug: "guava-papaya", name: "Guava & Papaya", synonyms: ["guava", "papaya", "tropical pulp"], matchesRaw: ["Guava, papaya (off-season)"], curated: true },
  { slug: "tomato", name: "Tomato", synonyms: ["tomato paste", "tomato puree"], matchesRaw: ["Tomato"], curated: true },
  { slug: "onion", name: "Onion", synonyms: ["dehydrated onion", "onion flakes"], matchesRaw: ["Onion"], curated: true },
  { slug: "garlic", name: "Garlic", synonyms: ["dehydrated garlic", "garlic powder"], matchesRaw: ["Garlic"], curated: true },
  { slug: "potato", name: "Potato", synonyms: ["processing potato", "french fries potato"], matchesRaw: ["Processing-grade potato"], curated: true },
  { slug: "green-peas", name: "Green Peas", synonyms: ["iqf peas", "frozen peas"], matchesRaw: ["Green peas"], curated: true },
  { slug: "sweet-corn", name: "Sweet Corn", synonyms: ["frozen corn", "maize kernels"], matchesRaw: ["Sweet corn"], curated: true },
  { slug: "vegetables", name: "Vegetables & Mixed Vegetables", synonyms: ["veg", "vegetable juice", "iqf vegetables"], matchesRaw: ["Mixed vegetables", "Vegetables", "Vegetable juice"], curated: true },
  { slug: "fruit", name: "Fruit & Fruit Pulp", synonyms: ["dried fruit", "fruit juice", "pulp"], matchesRaw: ["Fruit", "Fruit pulp/juice", "Dried fruit"], curated: true },
  { slug: "millets", name: "Millets (Ragi, Jowar, Bajra)", synonyms: ["ragi", "jowar", "bajra", "foxglove", "shri anna", "finger millet", "pearl millet", "sorghum"], matchesRaw: ["Ragi", "Jowar", "Bajra", "Other millets", "Millets"], curated: true },
  { slug: "wheat", name: "Wheat & Wheat Flour", synonyms: ["atta", "maida", "semolina", "sooji", "rava", "flatbread"], matchesRaw: ["Wheat flour (maida/atta)", "Wheat (for blends)", "Wheat flour", "Wheat", "Semolina"], curated: true },
  { slug: "rice", name: "Rice", synonyms: ["paddy", "rice flour", "idli rice"], matchesRaw: ["Rice"], curated: true },
  { slug: "oats", name: "Oats", synonyms: ["rolled oats", "breakfast cereal"], matchesRaw: ["Oats"], curated: true },
  { slug: "maize", name: "Maize & Corn Grits", synonyms: ["corn", "corn grits", "extruded corn"], matchesRaw: ["Maize grits", "Maize"], curated: true },
  { slug: "pulses", name: "Pulses & Dal", synonyms: ["toor", "arhar", "chana", "moong", "urad", "yellow peas", "lentils", "pulse protein"], matchesRaw: ["Pulses", "Urad dal", "Tur/arhar", "Chana", "Moong", "Urad", "Yellow peas"], curated: true },
  { slug: "soybean-meal", name: "Soybean Meal", synonyms: ["soya", "soy meal", "aqua feed"], matchesRaw: ["Soybean meal"], curated: true },
  { slug: "spices", name: "Spices & Blends", synonyms: ["masala", "coriander", "cumin", "black pepper", "seasoning"], matchesRaw: ["Spices", "Black pepper", "Coriander", "Cumin", "Other whole spices", "Seasonings"], curated: true },
  { slug: "chilli", name: "Chilli", synonyms: ["red chilli", "mirchi", "chilli powder"], matchesRaw: ["Chilli"], curated: true },
  { slug: "turmeric", name: "Turmeric", synonyms: ["haldi", "curcumin", "turmeric fingers"], matchesRaw: ["Turmeric", "Fresh turmeric rhizome"], curated: true },
  { slug: "makhana", name: "Makhana (Fox Nut)", synonyms: ["fox nut", "lotus seeds", "phool makhana"], matchesRaw: ["Popped makhana"], curated: true },
  { slug: "banana", name: "Raw Banana", synonyms: ["nendran", "banana chips", "plantain"], matchesRaw: ["Raw banana (nendran and others)"], curated: true },
  { slug: "milk-dairy", name: "Milk & Dairy Fat", synonyms: ["cow milk", "buffalo milk", "cream", "milk solids", "paneer", "ghee", "butter"], matchesRaw: ["Dairy", "Cow/buffalo milk", "Cream / milk fat", "Milk / milk solids", "Starter cultures"], curated: true },
  { slug: "tender-coconut", name: "Tender Coconut", synonyms: ["coconut water", "green coconut"], matchesRaw: ["Tender coconut"], curated: true },
  { slug: "coconut", name: "Coconut & Copra", synonyms: ["virgin coconut oil", "vco", "coconut kernel"], matchesRaw: ["Fresh coconut kernel", "Coconut", "Coconut oil"], curated: true },
  { slug: "groundnut", name: "Groundnut", synonyms: ["peanut", "groundnut oil"], matchesRaw: ["Groundnut"], curated: true },
  { slug: "sesame", name: "Sesame", synonyms: ["til", "gingelly", "sesame oil"], matchesRaw: ["Sesame"], curated: true },
  { slug: "mustard", name: "Mustard", synonyms: ["sarson", "kachi ghani", "mustard oil"], matchesRaw: ["Mustard"], curated: true },
  { slug: "edible-oils", name: "Edible Oils & Oilseeds", synonyms: ["cooking oil", "wood pressed oil", "oil cake"], matchesRaw: ["Edible oil", "Edible fat", "Edible oil/ghee", "Fat", "Oils", "Oil cakes"], curated: true },
  { slug: "honey", name: "Raw Honey", synonyms: ["apiculture", "natural honey", "bee honey"], matchesRaw: ["Raw honey"], curated: true },
  { slug: "shrimp-seafood", name: "Shrimp & Seafood", synonyms: ["vannamei", "black tiger", "fish", "squid", "aquaculture", "prawn"], matchesRaw: ["Farmed shrimp (vannamei, black tiger)", "Shrimp", "Fish fillets", "Squid", "Fish meal"], curated: true },
  { slug: "aromatic-herbs", name: "Mint, Lemongrass & Aromatic Herbs", synonyms: ["mentha", "peppermint", "essential oil", "distillation"], matchesRaw: ["Mint", "Lemongrass", "Other aromatic herbs", "Botanical extracts"], curated: true },
  { slug: "nutraceutical-ingredients", name: "Vitamins & Functional Actives", synonyms: ["pectin", "gelatin", "maltodextrin", "gummies", "nutraceutical"], matchesRaw: ["Vitamins", "Pectin/gelatin", "Carriers (maltodextrin)", "Stabilisers"], curated: true },
  { slug: "sweeteners-and-syrups", name: "Sugar, Jaggery & Syrups", synonyms: ["jaggery", "molasses", "syrup"], matchesRaw: ["Sugar", "Sugar/jaggery", "Sugar/syrups", "Molasses"], curated: false },
  { slug: "pantry-binders-and-additives", name: "Salt, Bran, Minerals & Coatings", synonyms: ["salt", "bran", "minerals", "batter", "breading"], matchesRaw: ["Salt", "Bran", "Minerals", "Batter and breading"], curated: false },
];

export const RAW_MATERIAL_BY_SLUG = Object.fromEntries(
  RAW_MATERIAL_TAXONOMY.map((r) => [r.slug, r])
) as Record<string, RawMaterialTaxonomyDef>;

const RAW_MATERIAL_REVERSE = new Map<string, RawMaterialTaxonomyDef>();
for (const def of RAW_MATERIAL_TAXONOMY) {
  for (const raw of def.matchesRaw) {
    RAW_MATERIAL_REVERSE.set(raw, def);
  }
}

export function resolveRawMaterial(rawLabel: string): RawMaterialTaxonomyDef | undefined {
  return RAW_MATERIAL_REVERSE.get(rawLabel);
}

/** Map all 12 legacy service URLs in opportunities_batch1.json to live site.ts ServiceKey routes. */
const LEGACY_SERVICE_URL_TO_KEY: Record<string, ServiceKey> = {
  "/market-research-consultants-india/": "research",
  "/techno-economical-feasibility-study/": "tev",
  "/bankable-detailed-project-report-consultants-india/": "dpr",
  "/primary-food-processing-units-setup-consulting-services/": "primary",
  "/all-kinds-of-food-processing-units/": "plant",
  "/new-product-development-services-food-industry-india/": "npd",
  "/product-shelf-life-improvement-solutions/": "shelfLife",
  "/rte-rtc-products-manufacturing-units-setup-consulting-services/": "rte",
  "/certifications-licensing-assistance-for-food-beverage-nutraceutical-brands/": "certification",
  "/dairy-industry-consulting-services-setup-processing-export-expertise/": "dairy",
  "/rtd-beverages-manufacturing-units-setup-consulting-services/": "rtd",
  "/essential-oils-extraction-processing-consulting/": "essentialOil",
};

export function resolveServiceUrl(legacyUrl: string): { serviceKey: ServiceKey; livePath: string; officialName: string } {
  const key = LEGACY_SERVICE_URL_TO_KEY[legacyUrl];
  if (!key) {
    throw new Error(`Unmapped legacy service URL in opportunities dataset: ${legacyUrl}`);
  }
  const s = services[key];
  return {
    serviceKey: key,
    livePath: pageHref(s.path),
    officialName: s.name,
  };
}

const STATE_NAME_ALIASES: Record<string, string> = {
  "Jammu & Kashmir": "Jammu and Kashmir",
  "Dadra & Nagar Haveli and Daman & Diu": "Dadra and Nagar Haveli and Daman and Diu",
};

const STATE_BY_NAME = new Map(INDIA_STATES.map((s) => [s.name, s]));

export function resolveStateName(rawStateName: string) {
  const canonicalName = STATE_NAME_ALIASES[rawStateName] ?? rawStateName;
  const entry = STATE_BY_NAME.get(canonicalName);
  if (!entry) {
    throw new Error(`Unmapped state name in opportunities dataset: "${rawStateName}" (normalized: "${canonicalName}")`);
  }
  return {
    rawStateName,
    slug: entry.slug,
    canonicalName: entry.name,
  };
}

const PLANT_BY_SLUG = new Map(plantCategories.map((p) => [p.slug, p]));

const OPPORTUNITY_PHOTO_ID: Record<string, string> = {
  "OP-B1-001": "1610348725531-843dff563e2c",
  "OP-B1-002": "1604908176997-125f25cc6f3d",
  "OP-B1-003": "1596040033229-a9821ebd058d",
  "OP-B1-004": "1568901346375-23c9450c58cd",
  "OP-B1-005": "1610348725531-843dff563e2c",
  "OP-B1-006": "1509440159596-0249088772ff",
  "OP-B1-007": "1574323347407-f5e1ad6d020b",
  "OP-B1-008": "1509440159596-0249088772ff",
  "OP-B1-009": "1512621776951-a57141f2eefd",
  "OP-B1-010": "1604908176997-125f25cc6f3d",
  "OP-B1-011": "1574323347407-f5e1ad6d020b",
  "OP-B1-012": "1596040033229-a9821ebd058d",
  "OP-B1-013": "1596040033229-a9821ebd058d",
  "OP-B1-014": "1596040033229-a9821ebd058d",
  "OP-B1-015": "1565608087341-404b25492fee",
  "OP-B1-016": "1512621776951-a57141f2eefd",
  "OP-B1-017": "1610348725531-843dff563e2c",
  "OP-B1-018": "1550583724-b2692b85b150",
  "OP-B1-019": "1550583724-b2692b85b150",
  "OP-B1-020": "1556911220-e15b29be8c8f",
  "OP-B1-021": "1509440159596-0249088772ff",
  "OP-B1-022": "1579722821273-0f6c7d44362f",
  "OP-B1-023": "1622597467836-f3285f2131b8",
  "OP-B1-024": "1608571423902-eed4a5ad8108",
  "OP-B1-025": "1608571423902-eed4a5ad8108",
  "OP-B1-026": "1622597467836-f3285f2131b8",
  "OP-B1-027": "1547592180-85f173990554",
  "OP-B1-028": "1547592180-85f173990554",
  "OP-B1-029": "1532187863486-abf9dbad1b69",
  "OP-B1-030": "1500382017468-9049fed747ef",
  "OP-B1-031": "1547592180-85f173990554",
  "OP-B1-032": "1579722821273-0f6c7d44362f",
  "OP-B1-033": "1608571423902-eed4a5ad8108",
};

export function resolveOpportunityImage(opportunityId: string, plantSlug: string): string {
  const id = OPPORTUNITY_PHOTO_ID[opportunityId];
  if (id) return asset(`img/${id}.jpg`);
  const plant = PLANT_BY_SLUG.get(plantSlug);
  return plant?.img ?? asset("img/1547592180-85f173990554.jpg");
}

export function resolvePlantUrl(plantUrl: string) {
  const slug = plantUrl.replace(/^\/?turnkey-food-plant-setup\//, "").replace(/\/+$/, "");
  const entry = PLANT_BY_SLUG.get(slug);
  if (!entry) {
    throw new Error(`Unmapped plant setup URL in opportunities dataset: "${plantUrl}" (slug: "${slug}")`);
  }
  return {
    slug,
    live: Boolean(entry.live),
    directoryTitle: entry.name,
  };
}

export function resolveCategoryDef(categoryName: string): { slug: string; icon: MotifName } {
  const def = CATEGORY_BY_NAME[categoryName];
  if (!def) {
    throw new Error(`Unmapped primary_category in opportunities dataset: "${categoryName}"`);
  }
  return { slug: def.slug, icon: def.icon };
}

export function resolveStateEntry(slug: string) {
  return INDIA_STATES.find((s) => s.slug === slug);
}

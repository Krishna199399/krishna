import { asset, type MotifName } from "./site";

export type PlantCategoryKey = "all" | "snacks" | "fruits" | "beverages" | "dairy" | "ingredients" | "other";

export type PlantCategoryItem = {
  key: Exclude<PlantCategoryKey, "all">;
  name: string;
  desc: string;
  img: string;
  slug: string;
  icon: MotifName;
  live?: boolean;
};

export type PlanningModule = {
  title: string;
  desc: string;
  action: string;
  slug: string;
  icon?: MotifName;
  symbol?: string;
};

const img = (id: string) => asset(`img/${id}.jpg`);

export const plantPageMeta = {
  slug: "turnkey-food-plant-setup",
  title: "Turnkey Food Manufacturing Plant Setup | C2Ex Consulting",
  description:
    "Explore turnkey food manufacturing plant setup solutions across 24 product categories. From business planning and machinery selection to factory development and commercial production.",
  breadcrumb: ["Home", "Turnkey Food Plant Setup"],
};

export const plantHero = {
  eyebrow: "END-TO-END FOOD MANUFACTURING SOLUTIONS",
  h1Top: "Build your food business with the right",
  h1Accent: "manufacturing plant.",
  copy: "Explore turnkey food manufacturing plant setup solutions across 24 product categories. From business planning and machinery selection to factory development and commercial production, discover the right setup for your manufacturing ambitions.",
  img: img("1581092160607-ee22621dd758"),
  imgAlt: "Modern food manufacturing facility",
  statValue: "24 Plant Categories",
  statLabel: "Explore manufacturing possibilities",
};

export const plantIntro = {
  eyebrow: "EXPLORE MANUFACTURING SOLUTIONS",
  heading: "Find the right plant for your product.",
  copy: "Every food product requires a different manufacturing process, machinery configuration, production capacity and infrastructure. Explore plant setup opportunities by product category and understand the requirements before starting your project.",
  searchPlaceholder: "Search plant setup, product or industry...",
  emptyText: "No matching plant setup categories found. Try another search.",
  cardAction: "Explore Plant Setup",
};

export const plantFilters: { key: PlantCategoryKey; label: string; icon: MotifName }[] = [
  { key: "all", label: "All Plants", icon: "factory" },
  { key: "snacks", label: "Snacks & Bakery", icon: "bowl" },
  { key: "fruits", label: "Fruits & Vegetables", icon: "fruit" },
  { key: "beverages", label: "Beverages", icon: "bottle" },
  { key: "dairy", label: "Dairy & Frozen", icon: "carton" },
  { key: "ingredients", label: "Ingredients", icon: "wheat" },
  { key: "other", label: "Other Industries", icon: "leaf" },
];

export const plantCategories: PlantCategoryItem[] = [
  {
    name: "Extruded Snacks Plant",
    key: "snacks",
    desc: "Direct-expanded corn puffs, fried snacks, third-generation pellets and cereal lines.",
    img: img("1565608087341-404b25492fee"),
    slug: "extruded-snacks-plant-setup",
    icon: "bowl",
    live: true,
  },
  {
    name: "Millet Processing Plant",
    key: "ingredients",
    desc: "Processing and value addition of millet grains, flour and millet-based products.",
    img: img("1574323347407-f5e1ad6d020b"),
    slug: "millet-processing-plant-setup",
    icon: "wheat",
    live: true,
  },
  {
    name: "RTE Food Plant",
    key: "snacks",
    desc: "Ready-to-eat roasted snacks, energy bars, chocolates and traditional sweets.",
    img: img("1547592180-85f173990554"),
    slug: "rte-food-plant-setup",
    icon: "crate",
    live: true,
  },
  {
    name: "RTC Food Plant",
    key: "snacks",
    desc: "Dry premixes, retort pouch meals, canned foods and freeze-dried lines.",
    img: img("1547592180-85f173990554"),
    slug: "rtc-food-plant-setup",
    icon: "bowl",
    live: true,
  },
  {
    name: "Fruit & Vegetable Processing Plant",
    key: "fruits",
    desc: "Fruit and vegetable processing, pulping, preservation and value-added products.",
    img: img("1610348725531-843dff563e2c"),
    slug: "fruit-vegetable-processing-plant-setup",
    icon: "fruit",
    live: true,
  },
  {
    name: "Frozen Food Plant",
    key: "dairy",
    desc: "Frozen snacks, IQF vegetables, French fries, frozen parathas and ready meals with cold chain.",
    img: img("1586528116311-ad8dd3c8310d"),
    slug: "frozen-food-plant-setup",
    icon: "carton",
    live: true,
  },
  {
    name: "Bakery & Confectionery Plant",
    key: "snacks",
    desc: "Biscuits, cookies, rusk, bread, buns, cakes and flour-confectionery manufacturing lines.",
    img: img("1509440159596-0249088772ff"),
    slug: "bakery-confectionery-plant-setup",
    icon: "wheat",
    live: true,
  },
  {
    name: "Nutraceutical Gummies, Candies & Chocolates Plant",
    key: "snacks",
    desc: "Vitamin gummies, functional candies, sugar confectionery, chocolates and compound products.",
    img: img("1509440159596-0249088772ff"),
    slug: "nutraceutical-gummies-candies-chocolates-plant-setup",
    icon: "bean",
    live: true,
  },
  {
    name: "Spice & Premix Plant",
    key: "ingredients",
    desc: "Straight spice powders, blended masalas, seasonings, food premixes and ingredient lines.",
    img: img("1596040033229-a9821ebd058d"),
    slug: "spice-processing-plant-setup",
    icon: "chili",
    live: true,
  },
  {
    name: "Edible Oil Processing Plant",
    key: "ingredients",
    desc: "Oil extraction, refining, filtration and edible oil packaging solutions.",
    img: img("1608571423902-eed4a5ad8108"),
    slug: "edible-oil-plant-setup",
    icon: "drop",
    live: true,
  },
  {
    name: "Juice & Pulp Extraction Plant",
    key: "beverages",
    desc: "Fruit pulp, concentrate, fruit juices, nectars, NFC and vegetable juice lines.",
    img: img("1622597467836-f3285f2131b8"),
    slug: "juice-pulp-extraction-plant-setup",
    icon: "citrus",
    live: true,
  },
  {
    name: "RTD Beverage Plant",
    key: "beverages",
    desc: "Carbonated, non-carbonated, functional, protein, dairy and plant-based RTD beverage lines.",
    img: img("1544145945-f90425340c7e"),
    slug: "rtd-beverage-plant-setup",
    icon: "bottle",
    live: true,
  },
  {
    name: "Spray Drying Plant",
    key: "ingredients",
    desc: "Instant coffee, tea, fruit, vegetable, nutraceutical, dairy and flavour powders.",
    img: img("1603909223429-69bb7101f420"),
    slug: "spray-drying-plant-setup",
    icon: "flask",
    live: true,
  },
  {
    name: "Sauce / Paste / Gravy Plant",
    key: "fruits",
    desc: "Sauce, puree, paste, condiment and ready-gravy manufacturing solutions.",
    img: img("1604908176997-125f25cc6f3d"),
    slug: "sauce-paste-gravy-plant-setup",
    icon: "jar",
    live: true,
  },
  {
    name: "Ice Cream Plant",
    key: "dairy",
    desc: "Ice cream mix preparation, freezing, hardening and cold-chain infrastructure.",
    img: img("1556911220-e15b29be8c8f"),
    slug: "ice-cream-plant-setup",
    icon: "cup",
    live: true,
  },
  {
    name: "Protein Extraction Plant",
    key: "ingredients",
    desc: "Plant protein concentrates, textured vegetable protein (TVP) and protein powders.",
    img: img("1579722821273-0f6c7d44362f"),
    slug: "protein-extraction-plant-setup",
    icon: "flask",
    live: true,
  },
  {
    name: "Herbal Extract & Essential Oil Plant",
    key: "other",
    desc: "Herbal extracts, standardised botanical powders, essential oils, spice oils and oleoresins.",
    img: img("1608571423902-eed4a5ad8108"),
    slug: "herbal-extract-essential-oil-plant-setup",
    icon: "drop",
    live: true,
  },
  {
    name: "Pulses, Grains & Dal Mill Plant",
    key: "ingredients",
    desc: "Split dal, cleaned whole pulses, besan and grain cleaning, grading and milling plants.",
    img: img("1574323347407-f5e1ad6d020b"),
    slug: "pulses-grains-dal-mill-plant-setup",
    icon: "wheat",
    live: true,
  },
  {
    name: "Meat / Poultry Processing Plant",
    key: "other",
    desc: "Meat and poultry processing, hygienic handling and cold-chain solutions.",
    img: img("1565608087341-404b25492fee"),
    slug: "meat-poultry-processing-plant-setup",
    icon: "factory",
    live: true,
  },
  {
    name: "Seafood Processing Plant",
    key: "other",
    desc: "Seafood cleaning, grading, processing, freezing and packaging facilities.",
    img: img("1586528116311-ad8dd3c8310d"),
    slug: "seafood-processing-plant-setup",
    icon: "crate",
    live: true,
  },
  {
    name: "Dehydration / Drying Plant",
    key: "fruits",
    desc: "Industrial drying and dehydration of fruits, vegetables and food ingredients.",
    img: img("1500382017468-9049fed747ef"),
    slug: "food-dehydration-plant-setup",
    icon: "leaf",
    live: true,
  },
  {
    name: "Animal Feed Plant",
    key: "other",
    desc: "Pet food kibble, poultry feed, floating fish & shrimp feed and cattle feed pellet plants.",
    img: img("1574323347407-f5e1ad6d020b"),
    slug: "animal-feed-plant-setup",
    icon: "crate",
    live: true,
  },
  {
    name: "Honey / Natural Products Processing Plant",
    key: "other",
    desc: "Honey filtration, processing, bottling and natural product packaging.",
    img: img("1532187863486-abf9dbad1b69"),
    slug: "honey-processing-plant-setup",
    icon: "jar",
    live: true,
  },
  {
    name: "Dairy Processing Plant",
    key: "dairy",
    desc: "Milk processing, chilling, pasteurisation and dairy product manufacturing.",
    img: img("1550583724-b2692b85b150"),
    slug: "dairy-processing-plant-setup",
    icon: "carton",
    live: true,
  },
];

export const projectHub = {
  eyebrow: "FROM IDEA TO COMMERCIAL PRODUCTION",
  heading: "Every plant needs the right project plan.",
  copy: "Explore the key stages involved in setting up a food manufacturing facility. Understand project costs, machinery requirements, production planning and factory infrastructure through four connected project-planning modules.",
  modules: [
    {
      title: "Project Stage Planning",
      desc: "Understand each stage from concept and feasibility to commissioning.",
      action: "Explore stages",
      slug: "project-stages",
      icon: "crate",
    },
    {
      title: "Cost & Investment Planning",
      desc: "Understand capital costs, working capital and project budgets.",
      action: "Explore investment",
      slug: "cost-investment",
      symbol: "₹",
    },
    {
      title: "Machinery & Capacity",
      desc: "Explore production processes, machinery and capacity planning.",
      action: "Explore machinery",
      slug: "machinery-process-capacity",
      icon: "gear",
    },
    {
      title: "Factory Layout & Commissioning",
      desc: "Plan plant layout, utilities, installation and production readiness.",
      action: "Explore factory setup",
      slug: "factory-layout-commissioning",
      icon: "factory",
    },
  ] as PlanningModule[],
};

export const plantCta = {
  heading: "Planning a new food manufacturing plant?",
  copy: "Discuss your product, investment budget and production requirements with a project consulting team.",
  button: "Discuss Your Project",
};

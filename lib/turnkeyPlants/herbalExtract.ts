import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const herbalExtractData: TurnkeyPlantData = {
  page: {
    slug: "herbal-extract-plant-setup",
    plantCode: "PLANT 19",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Herbal Extract Plant",
    metaTitle: "Herbal Extract Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a herbal or botanical extract plant? See indicative setup cost, extraction, concentration and drying machinery, capacity, licences and steps.",
    keywords: [
      "herbal extract plant setup",
      "botanical extract manufacturing plant",
      "herbal extraction unit",
      "herbal extraction plant cost",
      "herbal extract business investment",
      "herbal extraction machine",
      "spray dryer for herbal extract",
      "turnkey herbal extraction plant",
    ],
    serviceType: "turnkey herbal extraction plant",
    claudeSearch:
      "Planning a herbal or botanical extract plant? See indicative setup cost, extraction, concentration and drying machinery, capacity, licences and steps.",
    img: asset("img/1603909223429-69bb7101f420.jpg"),
    imgAlt: "Herbal & Botanical Extract Plant Setup",
    icon: "leaf",
  },
  hero: {
    h1Top: "Herbal & Botanical Extract Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Ashwagandha, turmeric, moringa, tulsi, giloy: Indian herbs are in demand from nutraceutical, food and wellness brands worldwide. Buyers do not just want powder; they want standardised extracts with tested active content. This page explains extraction options, machinery and indicative investment. C2Ex helps entrepreneurs, FPOs and ingredient companies plan herbal extract plants.",
    ctaLabel: "Discuss Your Herbal Extract Plant Project",
  },
  productFamilies: {
    heading: "What Can a Herbal Extract Plant Make?",
    split: 3,
    items: [
      {
        name: "Herbal powders",
        desc: "cleaned, dried and milled herbs.",
      },
      {
        name: "Water extracts",
        desc: "dried aqueous extracts of herbs and spices.",
      },
      {
        name: "Hydro-alcoholic extracts",
        desc: "for actives that need solvent extraction.",
      },
      {
        name: "Standardised extracts",
        desc: "guaranteed percentage of an active compound.",
      },
      {
        name: "Liquid extracts and concentrates",
        desc: "for beverages and food use.",
      },
    ],
    closingNote:
      "Herb powders need a simple plant. Extracts need extraction, concentration and drying. Standardised extracts also need serious analytical capability.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–300 kg raw herb/batch",
        basis: "Water extraction, tray or vacuum drying",
        bestFor: "FPOs, new ingredient firms",
      },
      {
        tier: "Medium-scale",
        capacity: "1–3 tonnes raw herb/day",
        basis: "Multiple extractors, evaporator, spray dryer",
        bestFor: "Regional ingredient suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "10 tonnes raw herb/day and above",
        basis: "Solvent extraction and recovery, automation",
        bestFor: "Export suppliers",
      },
    ],
    footnote:
      "Capacity is on raw herb. Extract yield is often only 5–20% of raw herb weight, depending on herb and method.",
  },
  investment: {
    heading: "Herbal Extract Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹4–10 crore" },
      { tier: "Large-scale", amount: "₹25–60 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Herb store, extraction hall, drying and packing rooms" },
      { component: "Machinery", covers: "Cleaning, size reduction, extraction, concentration, drying" },
      { component: "Utilities", covers: "Boiler, cooling tower, solvent safety systems" },
      { component: "Quality lab", covers: "Moisture, active-content testing" },
      { component: "Pre-operative", covers: "Licences, DPR, method trials" },
      { component: "Working capital", covers: "Seasonal herb stocks, solvents, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Solvent extraction plants sit at the top of the range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Herbal Extract Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Herbal Extraction",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Cleaner and dryer", role: "Cleans and dries raw herbs", selection: "Moisture of incoming herb" },
      { name: "Pulveriser", role: "Reduces size for extraction", selection: "Herb part (root, leaf)" },
      { name: "Extractor", role: "Extracts actives with water or solvent", selection: "Solvent, batch size" },
      { name: "Filter", role: "Separates extract from spent herb", selection: "Clarity required" },
      { name: "Evaporator", role: "Concentrates extract", selection: "Heat sensitivity" },
      { name: "Spray or vacuum dryer", role: "Converts to powder", selection: "Product form" },
      { name: "Solvent recovery", role: "Recovers solvent safely", selection: "Solvent systems only" },
    ],
    summaryNote:
      "Essential: cleaning, size reduction, extraction, filtration, concentration and drying. Solvent recovery is mandatory if you use solvents.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Herbal Extraction Process",
    split: 2,
    steps: [
      "Raw herb receiving and testing",
      "cleaning",
      "drying",
      "size reduction",
      "extraction",
      "filtration",
      "concentration",
      "drying",
      "blending to standard",
      "sieving",
      "packing.",
    ],
    marginNote:
      "What matters most: correct herb identity, controlled extraction temperature, and testing actives before and after. Heat-sensitive actives need vacuum evaporation.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 50–100 kW connected load." },
      { label: "Steam", value: "boiler for extraction and evaporation." },
      { label: "Safety", value: "flameproof areas for solvent handling." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Raw herbs are seasonal and quality varies widely, so supply contracts matter. Steam, power and solvents are other big costs. A small unit typically needs 8–12 people per shift, including a chemist.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence for food and nutraceutical use.",
      "AYUSH manufacturing licence where products are Ayurvedic medicines.",
      "Factory licence, boiler registration and pollution control consent.",
      "Solvent storage and fire safety approvals.",
    ],
    note: "We verify the current list for your products and state.",
  },
  projectMoves: {
    heading: "How a Herbal Extract Project Moves",
    split: 4,
    steps: [
      "Herb and buyer study",
      "method trials",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "validation batches and production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Which herbs and which buyer specifications?",
      "Water, hydro-alcoholic or solvent extraction?",
      "Can you test active content reliably?",
      "Do you have assured herb supply?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Herbal Extract Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "agricultural value addition", to: "agri" },
      ],
      [
        { text: "Process development", to: "process" },
        " and ",
        { text: "lab testing assistance", to: "lab" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "machine design", to: "machine" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        ", with our ",
        { text: "essential oil and extract consultants", consultant: "essentialOil" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Herbal Extract Plant Setup",
    headingSplit: ["FAQs About Herbal", "Extract Plant Setup"],
    items: [
      {
        q: "How much does a small herbal extraction plant cost?",
        a: "A small water-extraction and drying unit typically needs ₹50 lakh to ₹1.5 crore excluding land. Spray dryers and solvent recovery raise the figure. A DPR confirms the right number for your herbs.",
      },
      {
        q: "What extract yield should I expect?",
        a: "Often 5–20% of raw herb weight, depending on the herb, plant part and solvent. Trial extractions on your actual herbs give the real figure. Yield, active content and buyer price together decide viability.",
      },
      {
        q: "What is a standardised extract?",
        a: "An extract adjusted to contain a fixed percentage of a key active compound, such as withanolides in ashwagandha. Buyers pay more for it, but it needs reliable testing. Plan your testing setup before you promise standardised products.",
      },
      {
        q: "Do I need an AYUSH licence?",
        a: "Only if you make Ayurvedic medicines. Extracts sold as food or nutraceutical ingredients usually fall under FSSAI. We help identify the right route. The right route affects labelling, claims and buyers.",
      },
      {
        q: "Can FPOs start herbal extraction?",
        a: "FPOs often start with cleaning, drying and powdering herbs, then move to extracts. This builds supply and buyer relationships before bigger investment. Collective buying of herbs also improves bargaining power.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Herbal Extract Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Herbal Extract Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Herbal Extract Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Herbal Extract Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Essential oil and oleoresin plant",
        slug: "essential-oil-oleoresin-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
      {
        label: "Nutraceutical powder plant",
        slug: "nutraceutical-powder-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Food dehydration plant",
        slug: "food-dehydration-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "leaf",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const seafoodProcessingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/seafood-processing-plant-setup",
    plantCode: "PLANT 20",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Seafood Processing Plant",
    metaTitle: "Seafood Processing Plant Setup: Cost & IQF Guide - C2Ex",
    metaDescription:
      "Planning a seafood or shrimp processing plant? See indicative setup cost, IQF freezing, cold storage, hygiene, export approvals and project steps.",
    keywords: [
      "seafood processing plant setup",
      "shrimp processing plant",
      "fish processing unit",
      "seafood processing plant cost",
      "fish processing business investment",
      "seafood processing machinery",
      "IQF freezer for shrimp",
      "turnkey seafood processing plant",
    ],
    serviceType: "turnkey seafood processing plant",
    claudeSearch:
      "Planning a seafood or shrimp processing plant? See indicative setup cost, IQF freezing, cold storage, hygiene, export approvals and project steps.",
    img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
    imgAlt: "Seafood Processing Plant Setup",
    icon: "crate",
  },
  hero: {
    h1Top: "Seafood Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Indian seafood, especially shrimp, sells across the world, and domestic demand for clean, frozen fish is rising too. Seafood spoils faster than almost any other food, so speed, ice and cold chain decide quality. This page explains processing options, machinery and indicative investment. C2Ex helps entrepreneurs and exporters plan seafood plants.",
    ctaLabel: "Discuss Your Seafood Plant Project",
  },
  productFamilies: {
    heading: "What Can a Seafood Processing Plant Make?",
    split: 3,
    items: [
      {
        name: "Frozen shrimp",
        desc: "headless, peeled and deveined (PD, PUD), cooked shrimp.",
      },
      {
        name: "Frozen fish",
        desc: "whole, gutted, steaks, fillets.",
      },
      {
        name: "Value-added products",
        desc: "breaded, marinated, ready-to-cook items.",
      },
      {
        name: "Dried and cured fish",
        desc: "a separate, simpler process.",
      },
      {
        name: "Domestic fresh packs",
        desc: "chilled, cleaned fish for city retail.",
      },
    ],
    closingNote:
      "Export plants follow buyer and importing-country rules, which shape the layout and approvals. Domestic plants are simpler but need equally strict cold chain.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500 kg–2 tonnes/day",
        basis: "1 shift, plate or blast freezer",
        bestFor: "Domestic suppliers, pre-processing",
      },
      {
        tier: "Medium-scale",
        capacity: "3–5 tonnes/day",
        basis: "2 shifts, IQF, cold store",
        bestFor: "Regional exporters",
      },
      {
        tier: "Large-scale",
        capacity: "15–20 tonnes/day and above",
        basis: "Multiple IQF lines, value addition",
        bestFor: "Large exporters",
      },
    ],
    footnote:
      "Yield depends on product: for example, peeled shrimp is often 50–65% of raw head-on weight.",
  },
  investment: {
    heading: "Seafood Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹2–4 crore" },
      { tier: "Large-scale", amount: "₹15–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Receiving, processing hall, packing, cold store" },
      { component: "Machinery", covers: "Washing, grading, processing tables, freezing, packing" },
      { component: "Refrigeration", covers: "Flake ice, IQF or plate freezers, cold storage" },
      { component: "Utilities", covers: "Potable water, ETP, power backup" },
      { component: "Installation", covers: "Erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Raw material, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, ETP, installation and initial working capital; excludes land, boats or farms and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Seafood Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Seafood Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Flake ice machine", role: "Keeps raw material cold", selection: "Tonnes per day" },
      { name: "Washer and grader", role: "Cleans and grades by size", selection: "Species" },
      { name: "Processing tables (stainless)", role: "Peeling, deveining, filleting", selection: "Workforce size" },
      { name: "Cooker (optional)", role: "Cooks shrimp", selection: "Cooked products" },
      { name: "IQF, plate or blast freezer", role: "Freezes product quickly", selection: "Product type, volume" },
      { name: "Glazing and packing", role: "Protects and packs frozen product", selection: "Export specs" },
      { name: "Cold storage at –20 °C or below", role: "Holds stock", selection: "Stock days" },
    ],
    summaryNote:
      "Essential: ice, washing, processing tables, fast freezer and cold storage. IQF is standard for export shrimp; plate freezers suit blocks.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Seafood Processing Process",
    split: 2,
    steps: [
      "Receiving on ice",
      "quality check",
      "washing",
      "grading",
      "processing (heading, peeling, filleting)",
      "washing",
      "cooking (if needed)",
      "freezing",
      "glazing",
      "packing",
      "cold storage",
      "dispatch.",
    ],
    marginNote:
      "What matters most: keeping product near 0 °C until freezing, potable water, strict hygiene and fast freezing. Residue testing is essential for export.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 5,000–10,000 sq. ft. for a small plant." },
      { label: "Power", value: "roughly 150–300 kW connected load, with backup." },
      { label: "Water", value: "large volumes of potable water; plan treatment and testing." },
      { label: "Effluent", value: "ETP required for wash water and waste." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Raw shrimp or fish is the biggest cost and varies with catch and farm harvests. Power, ice, packaging and labour follow. Processing is labour-intensive; a small plant may need 30–60 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Seafood Processing Plant in India",
    split: 5,
    body: [
      "Seafood plants must sit near landing centres, aquaculture clusters or ports. States worth comparing include ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      ", ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Kerala", path: "locations/india/kerala" },
      ", ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
      ", ",
      { text: "West Bengal", path: "locations/india/west-bengal" },
      " and ",
      { text: "Odisha", path: "locations/india/odisha" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "MPEDA registration and Export Inspection Council (EIC) plant approval for export.",
      "Pollution control consent and factory licence.",
      "Buyer certifications such as HACCP-based systems.",
    ],
    note: "We verify the current list for your products and markets.",
  },
  projectMoves: {
    heading: "How a Seafood Project Moves",
    split: 3,
    steps: [
      "Raw material and buyer study",
      "feasibility",
      "DPR",
      "layout to export norms",
      "procurement",
      "installation",
      "trials, approvals and production.",
    ],
    timelineNote: "Export plants typically take 9–15 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Domestic or export, and which markets?",
      "Is raw material supply steady through the year?",
      "Can you get enough skilled processing workers?",
      "Is the layout designed for export approvals?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Seafood Plant",
    split: 6,
    items: [
      [
        { text: "Market feasibility", to: "feasibility" },
        " and ",
        { text: "techno-economic feasibility", to: "tev" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        { text: "Certification and licensing assistance", to: "certification" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " with refrigeration partners",
      ],
    ],
    note: "Vendors and specialist contractors supply freezing and refrigeration; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Seafood Plant Setup",
    headingSplit: ["FAQs About Seafood", "Plant Setup"],
    items: [
      {
        q: "How much does a small seafood processing plant cost?",
        a: "A small plant handling 500 kg to 2 tonnes of raw material per day typically needs ₹40 lakh to ₹1.5 crore excluding land. Freezer type and cold storage drive the range. A DPR confirms your exact figure.",
      },
      {
        q: "What approvals are needed to export seafood?",
        a: "Usually MPEDA registration and Export Inspection Council approval of the plant, plus FSSAI and buyer certifications. Some markets add their own listing requirements. Plant layout must meet these norms before inspection.",
      },
      {
        q: "IQF or plate freezer?",
        a: "IQF freezes pieces individually, which most export shrimp buyers want. Plate freezers make frozen blocks, which suit some fish products and lower budgets. Your buyers' specifications should guide the choice.",
      },
      {
        q: "What yield does shrimp processing give?",
        a: "It depends on the product. Peeled shrimp is often 50–65% of raw head-on weight. Your product mix decides the real figure. Raw material quality and peeling skill also affect it.",
      },
      {
        q: "Is seafood processing labour-intensive?",
        a: "Yes. Peeling and filleting are mostly manual, so labour availability and training are key planning factors. Housing, training and hygiene practices for workers need planning, especially near coastal processing clusters.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Seafood Plant?",
    split: 3,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Seafood Processing Opportunities" },
      { lead: "Want numbers first?", action: "Get a Seafood Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Seafood Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Meat and poultry processing plant",
        slug: "meat-poultry-processing-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "factory",
        live: true,
      },
      {
        label: "Frozen food plant",
        slug: "frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
        live: true,
      },
      {
        label: "Animal feed plant",
        slug: "turnkey-food-plant-setup/animal-feed-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

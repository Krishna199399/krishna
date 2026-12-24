import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const meatPoultryData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/meat-poultry-processing-plant-setup",
    plantCode: "PLANT 19",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Meat & Poultry Processing Plant",
    metaTitle: "Meat & Poultry Processing Plant Setup: Cost - C2Ex",
    metaDescription:
      "Planning a meat or poultry processing plant? See indicative setup cost, processing and chilling machinery, hygiene, effluent treatment and approvals.",
    keywords: [
      "poultry processing plant setup",
      "meat processing plant",
      "chicken processing unit",
      "poultry processing plant cost",
      "meat processing business investment",
      "poultry processing machinery",
      "birds per hour capacity",
      "turnkey poultry processing plant",
    ],
    serviceType: "turnkey poultry processing plant",
    claudeSearch:
      "Planning a meat or poultry processing plant? See indicative setup cost, processing and chilling machinery, hygiene, effluent treatment and approvals.",
    img: asset("img/1565608087341-404b25492fee.jpg"),
    imgAlt: "Meat & Poultry Processing Plant Setup",
    icon: "factory",
  },
  hero: {
    h1Top: "Meat & Poultry Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Indian consumers are moving from wet markets to packed, chilled and frozen chicken and meat, and quick-service restaurants need consistent supply. A processing plant meets that demand, but it is one of the most hygiene- and approval-heavy food projects. This page explains plant options, machinery and indicative investment. C2Ex helps entrepreneurs and integrators plan these plants.",
    ctaLabel: "Discuss Your Meat Processing Plant Project",
  },
  productFamilies: {
    heading: "What Can a Meat & Poultry Plant Make?",
    split: 3,
    items: [
      {
        name: "Fresh chilled chicken",
        desc: "whole birds and cut parts.",
      },
      {
        name: "Frozen products",
        desc: "cuts and portions for retail and HoReCa.",
      },
      {
        name: "Further-processed products",
        desc: "marinated cuts, sausages, nuggets, kebabs.",
      },
      {
        name: "Meat processing",
        desc: "cuts and value-added products from mutton or buffalo meat, where permitted.",
      },
    ],
    closingNote:
      "Primary processing (slaughter and dressing) and further processing (marinated and ready-to-cook products) are often separate units. Some businesses start with further processing using chilled meat from licensed suppliers.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–250 birds/hour (or 100–200 kg/hour)",
        basis: "1 shift, semi-automatic line",
        bestFor: "Regional retail brands",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 birds or kg/hour",
        basis: "2 shifts, automatic evisceration, air chilling",
        bestFor: "Integrators, QSR suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "2,000 birds/hour and above",
        basis: "Fully automated, further-processing lines",
        bestFor: "Large integrators, exporters",
      },
    ],
    footnote:
      "Dressed yield for broilers is roughly 70–75% of live weight.",
  },
  investment: {
    heading: "Poultry Processing Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹1–2 crore" },
      { tier: "Medium-scale", amount: "₹3–10 crore" },
      { tier: "Large-scale", amount: "₹15–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Clean and dirty zones, chillers, cold stores" },
      { component: "Machinery", covers: "Processing line, chilling, cutting, packing" },
      { component: "Refrigeration", covers: "Chillers, blast freezer, cold storage" },
      { component: "Effluent treatment", covers: "ETP and rendering or by-product handling" },
      { component: "Installation", covers: "Erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Birds or meat, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, ETP, installation and initial working capital; excludes land, farms and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Meat Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Poultry Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Overhead shackle conveyor", role: "Moves birds through the line", selection: "Line speed" },
      { name: "Scalder and plucker", role: "Removes feathers", selection: "Capacity" },
      { name: "Evisceration equipment", role: "Removes internal organs", selection: "Manual vs. automatic" },
      { name: "Chiller (air or water)", role: "Brings meat temperature down fast", selection: "Hygiene, yield" },
      { name: "Cut-up and deboning tables", role: "Prepares portions", selection: "Product range" },
      { name: "Blast freezer and cold store", role: "Freezes and stores", selection: "Frozen volume" },
      { name: "Packing and labelling", role: "Trays, vacuum packs", selection: "Retail vs. bulk" },
    ],
    summaryNote:
      "Essential: line conveyor, scalding, plucking, evisceration, chilling and packing. Marination, forming and cooking lines are added for further processing.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Poultry Processing Process",
    split: 2,
    steps: [
      "Receiving and inspection",
      "stunning and slaughter (as per regulations)",
      "bleeding",
      "scalding",
      "plucking",
      "evisceration",
      "washing",
      "chilling",
      "cutting and portioning",
      "packing",
      "chilled or frozen storage",
      "dispatch.",
    ],
    marginNote:
      "What matters most: separation of clean and dirty zones, fast chilling, temperature control and veterinary inspection. Effluent and by-product handling are as important as the line itself.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 5,000–10,000 sq. ft. for a small plant." },
      { label: "Power", value: "roughly 150–300 kW connected load, with backup." },
      { label: "Water", value: "high consumption; potable quality required." },
      { label: "ETP", value: "effluent treatment is mandatory and must be planned early." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Live birds or carcasses are the largest cost, followed by power, refrigeration, packaging and labour. By-products like feathers and offal can be rendered into meal. A small plant typically needs 25–40 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Meat & Poultry Processing Plant in India",
    split: 5,
    body: [
      "Plants should sit close to poultry and livestock clusters and city markets. States worth comparing include ",
      { text: "Telangana", path: "locations/india/telangana" },
      ", ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Haryana", path: "locations/india/haryana" },
      " and ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence with meat-specific requirements.",
      "Local body and veterinary approvals.",
      "Pollution control consent (typically a high-scrutiny category).",
      "Factory licence and fire NOC.",
      "APEDA registration and plant approvals for export.",
    ],
    note: "Approvals here are detailed and site-specific. We map them before you commit to a site.",
  },
  projectMoves: {
    heading: "How a Meat Plant Project Moves",
    split: 4,
    steps: [
      "Market and supply study",
      "site and approval check",
      "feasibility",
      "DPR",
      "layout and ETP design",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small plants usually take 9–15 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Is the site approved, or likely to be approved, for meat processing?",
      "Do you have steady bird or meat supply?",
      "Fresh chilled, frozen or further-processed products?",
      "Is your cold chain to customers ready?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Meat Processing Plant",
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
        { text: "certification and licensing assistance", to: "certification" },
      ],
      [
        "Further-processing ",
        { text: "product development", to: "npd" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " with specialist partners",
      ],
    ],
    note: "Vendors and specialist contractors supply lines and ETP; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Poultry Processing Plant Setup",
    headingSplit: ["FAQs About Poultry Processing", "Plant Setup"],
    items: [
      {
        q: "How much does a small poultry processing plant cost?",
        a: "A small semi-automatic plant processing 100–250 birds per hour typically needs ₹1–2 crore excluding land. Refrigeration, ETP and automation drive the range. A DPR confirms the figure for your site.",
      },
      {
        q: "What approvals does a meat plant need?",
        a: "FSSAI licence, local body and veterinary approvals, pollution control consent, factory licence and fire NOC are typical. Export needs APEDA registration. Exact requirements depend on your state and products. Start approvals early, as they take time.",
      },
      {
        q: "What is the dressing yield for broilers?",
        a: "Roughly 70–75% of live weight, depending on bird size and processing. Feathers, blood and offal make up the rest and need proper handling. Rendering by-products into meal can add income.",
      },
      {
        q: "Can I start with further processing only?",
        a: "Yes. Many brands buy chilled meat from licensed processors and make marinated cuts, nuggets or kebabs. This needs less investment and fewer approvals. It is a common route for new brands.",
      },
      {
        q: "Why is effluent treatment so important?",
        a: "Meat plants produce high-strength wastewater. Without a proper ETP, you cannot get pollution consent to operate, so it must be designed from the start. Its design depends on capacity and local discharge norms.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Meat Processing Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Meat Processing Opportunities" },
      { lead: "Want numbers first?", action: "Get a Meat Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Meat Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Seafood processing plant",
        slug: "seafood-processing-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "crate",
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

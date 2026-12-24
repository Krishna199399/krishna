import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const sprayDryingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
    plantCode: "PLANT 13",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Spray Drying Plant",
    metaTitle: "Spray Drying Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a spray drying plant for instant tea, coffee, fruit, vegetable or nutraceutical powders? See indicative cost, machinery, capacity and steps.",
    keywords: [
      "spray drying plant setup",
      "spray dryer plant for food powder",
      "instant coffee plant",
      "fruit powder plant",
      "spray drying plant cost",
      "food powder business investment",
      "food spray dryer machine",
      "spray dryer capacity",
      "turnkey spray drying plant",
    ],
    serviceType: "turnkey spray drying plant",
    claudeSearch:
      "Planning a spray drying plant for instant tea, coffee, fruit, vegetable or nutraceutical powders? See indicative cost, machinery, capacity and steps.",
    img: asset("img/1603909223429-69bb7101f420.jpg"),
    imgAlt: "Spray Drying Plant Setup",
    icon: "flask",
  },
  hero: {
    h1Top: "Spray Drying Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Instant coffee, tea powder, tomato and fruit powders, coconut milk powder and nutraceutical powders all depend on one process: turning a liquid into a fine, free-flowing powder in seconds without destroying flavour, colour or actives. That is what a spray dryer does. This page explains the products, machinery, locations and indicative investment for a spray drying plant. C2Ex helps ingredient makers, brands and exporters plan these plants.",
    ctaLabel: "Discuss Your Spray Drying Plant Project",
  },
  productFamilies: {
    heading: "What Can a Spray Drying Plant Make?",
    split: 3,
    items: [
      {
        name: "Tea and coffee",
        desc: "instant coffee, instant tea and premix powders.",
      },
      {
        name: "Fruit and vegetable powders",
        desc: "mango, banana, tomato, beetroot, coconut milk powder.",
      },
      {
        name: "Nutraceutical powders",
        desc: "herbal extract powders, probiotic and vitamin carriers, protein and health-drink bases.",
      },
      {
        name: "Dairy and flavour powders",
        desc: "milk, curd and cheese powders, encapsulated flavours.",
      },
      {
        name: "Contract drying",
        desc: "drying customers' liquids into powder as a service.",
      },
    ],
    closingNote:
      "Most products need a liquid feed prepared first: extraction for tea and coffee, pulping and concentration for fruit, and extraction or blending for nutraceuticals. The dryer is only one part of the plant.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "10–25 kg/hour water evaporation",
        basis: "1–2 shifts, pilot or small spray dryer",
        bestFor: "Startups, nutraceutical and specialty powders",
      },
      {
        tier: "Medium-scale",
        capacity: "100–250 kg/hour water evaporation",
        basis: "Continuous operation, evaporator, automatic powder handling",
        bestFor: "Regional ingredient suppliers, contract drying",
      },
      {
        tier: "Large-scale",
        capacity: "500–1,000 kg/hour water evaporation",
        basis: "Integrated extraction, concentration and drying",
        bestFor: "Instant coffee, dairy and export plants",
      },
    ],
    footnote:
      "Spray dryers are rated by how much water they evaporate per hour. Powder output depends on the solids content of your feed, so concentrating the feed first raises output.",
  },
  investment: {
    heading: "Spray Drying Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–75 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–5 crore" },
      { tier: "Large-scale", amount: "₹6–15 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Feed preparation, dryer tower area, powder handling and packing" },
      {
        component: "Machinery",
        covers: "Extraction or feed prep, evaporator, spray dryer, cyclones, blending, packing",
      },
      { component: "Utilities", covers: "Boiler or heater, power, compressed air, dust collection" },
      { component: "Installation", covers: "Erection, insulation, commissioning trials" },
      { component: "Pre-operative", covers: "Licences, DPR, product trials" },
      { component: "Working capital", covers: "Raw material, carriers such as maltodextrin, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Extraction lines for instant coffee and freeze-drying sit outside these ranges. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Spray Drying Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Spray Drying",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Feed preparation tanks and homogeniser",
        role: "Mixes liquid with carriers",
        selection: "Solids, viscosity",
      },
      { name: "Extractor (tea, coffee, herbs)", role: "Makes the liquid extract", selection: "Product type" },
      { name: "Evaporator", role: "Concentrates feed before drying", selection: "Energy saving, output" },
      {
        name: "Spray dryer with atomiser",
        role: "Dries liquid into powder",
        selection: "Evaporation rate, rotary vs. nozzle",
      },
      { name: "Cyclone and bag filter", role: "Collects powder, cleans exhaust", selection: "Fine powders" },
      { name: "Fluid bed or agglomerator", role: "Makes instant, free-flowing powder", selection: "Instant products" },
      { name: "Sifter, blender and packing", role: "Finishes and packs powder", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: feed preparation, spray dryer, powder collection and packing. Evaporators, extractors and agglomeration are added by product and scale.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Spray Drying Process",
    split: 2,
    steps: [
      "Raw material receiving",
      "extraction or pulping",
      "filtration",
      "blending with carriers",
      "(evaporation)",
      "homogenisation",
      "spray drying",
      "powder collection",
      "cooling",
      "(agglomeration)",
      "sifting",
      "packing in moisture-proof packs.",
    ],
    marginNote:
      "What matters most: feed solids, inlet and outlet air temperature, powder moisture and avoiding stickiness in sugary feeds like fruit. Heat-sensitive actives need careful temperature control.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–5,000 sq. ft. for a small unit, with height for the dryer." },
      { label: "Power", value: "roughly 40–150 kW connected load." },
      { label: "Heat", value: "steam, thermic fluid, gas or electric air heaters." },
      { label: "Climate", value: "low-humidity packing room; powders absorb moisture fast." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include tea, coffee, fruit, vegetables, herbal extracts, milk, carriers such as maltodextrin and moisture-proof packaging. Energy is the biggest operating cost after raw material, so concentrating the feed before drying saves money. A small unit typically needs 6–10 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Spray Drying Plant in India",
    split: 5,
    body: [
      "Plants should sit close to their raw material or their buyers. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " and ",
      { text: "Kerala", path: "locations/india/kerala" },
      " for coffee and coconut, ",
      { text: "Assam", path: "locations/india/assam" },
      " and ",
      { text: "West Bengal", path: "locations/india/west-bengal" },
      " for tea, ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " and ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      " for fruit, and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      " for nutraceutical and ingredient buyers. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence for the product category; nutraceutical powders follow the Health Supplements and Nutraceuticals regulations.",
      "Factory licence and boiler registration.",
      "Pollution control consent.",
      "Legal Metrology registration.",
      "Tea Board or Coffee Board registration where applicable, and export registrations.",
    ],
    note: "We verify the current list for your state and products.",
  },
  projectMoves: {
    heading: "How a Spray Drying Project Moves",
    split: 4,
    steps: [
      "Product and buyer study",
      "lab and pilot drying trials",
      "feasibility",
      "DPR",
      "dryer sizing and layout",
      "procurement",
      "installation",
      "commissioning trials and production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Which products, and what feed solids can you achieve?",
      "Own brand, B2B ingredients or contract drying?",
      "Have you run pilot trials to confirm powder quality?",
      "Can you manage energy cost and powder moisture?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Spray Drying Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "process development", to: "process" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Dryer sizing and layout through ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through commissioning",
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Spray Drying Plant Setup",
    headingSplit: ["FAQs About Spray", "Drying Plant Setup"],
    items: [
      {
        q: "How much does a small spray drying plant cost?",
        a: "A small unit typically needs ₹25–75 lakh excluding land. Dryer size, evaporator and extraction lines drive the range. A DPR confirms your figure.",
      },
      {
        q: "How is spray dryer capacity measured?",
        a: "By water evaporated per hour. Actual powder output depends on how much solid your feed contains, so concentration before drying matters.",
      },
      {
        q: "Can one dryer handle coffee, fruit and nutraceutical powders?",
        a: "Yes, with cleaning between products, but each needs its own settings and often its own carrier. Sticky fruit powders may need special chamber design.",
      },
      {
        q: "Spray drying or freeze drying?",
        a: "Spray drying is faster and cheaper per kilogram. Freeze drying keeps more flavour and structure but costs much more, so it suits premium products.",
      },
      {
        q: "Do I need pilot trials?",
        a: "Yes. Pilot trials confirm powder quality, yield and carrier levels before you size the plant, which avoids costly mistakes.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Spray Drying Plant?",
    split: 5,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Food Powder Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Spray Drying Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Spray Drying Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Food dehydration plant",
        slug: "turnkey-food-plant-setup/food-dehydration-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "leaf",
        live: true,
      },
      {
        label: "Herbal extract and essential oil plant",
        slug: "turnkey-food-plant-setup/herbal-extract-essential-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
      {
        label: "Nutraceutical gummies, candies and chocolates plant",
        slug: "turnkey-food-plant-setup/nutraceutical-gummies-candies-chocolates-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "bean",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

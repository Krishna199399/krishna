import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const spiceProcessingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/spice-processing-plant-setup",
    plantCode: "PLANT 09",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Spice & Premix Plant",
    metaTitle: "Spice & Premix Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a spice, masala, seasoning or food premix plant? See indicative cost, grinding and blending machinery, capacity, licences, locations and steps.",
    keywords: [
      "spice processing plant setup",
      "masala manufacturing plant",
      "food premix manufacturing plant setup",
      "seasoning plant",
      "spice processing plant cost",
      "premix business investment",
      "spice grinding machine",
      "ribbon blender for premix",
      "turnkey spice and premix plant",
    ],
    serviceType: "turnkey spice and premix plant",
    claudeSearch:
      "Planning a spice, masala, seasoning or food premix plant? See indicative cost, grinding and blending machinery, capacity, licences, locations and steps.",
    img: asset("img/1596040033229-a9821ebd058d.jpg"),
    imgAlt: "Spice Processing & Food Premix Plant Setup",
    icon: "chili",
  },
  hero: {
    h1Top: "Spice Processing & Food Premix Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "India is the world's spice kitchen, and branded masalas keep growing as families trust packed spices over loose ones. Behind them sits a fast-growing B2B market for seasonings, bakery and beverage premixes and food ingredients. Both depend on clean raw material, controlled grinding and accurate blending. This page covers spice and premix lines, machinery, locations and indicative investment. C2Ex helps entrepreneurs, traders and FPOs plan and set up these plants.",
    ctaLabel: "Discuss Your Spice & Premix Plant Project",
  },
  productFamilies: {
    heading: "What Can a Spice & Premix Plant Make?",
    split: 4,
    items: [
      {
        name: "Straight powders",
        desc: "chilli, turmeric, coriander, cumin, pepper.",
      },
      {
        name: "Blended masalas",
        desc: "garam masala, sambar, chole, biryani, meat masala.",
      },
      {
        name: "Whole and cleaned spices",
        desc: "graded and sorted for retail or export.",
      },
      {
        name: "Seasonings",
        desc: "snack, noodle and HoReCa seasonings.",
      },
      {
        name: "Food premixes and ingredients",
        desc: "bakery, ice cream, beverage, gravy and fortification premixes for food manufacturers.",
      },
    ],
    closingNote:
      "Straight powders compete on price. Masalas, seasonings and premixes earn more but depend on recipe, consistency and buyer approval. Many plants run several on the same grinding and blending lines with careful cleaning between batches.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–300 kg/hour (or 200–500 kg/day premix)",
        basis: "1 shift, pulveriser, ribbon blender, semi-auto packing",
        bestFor: "Local brands, FPOs, HoReCa suppliers",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 kg/hour",
        basis: "2 shifts, cleaning line, multiple blenders, auto packing (cryogenic grinding optional)",
        bestFor: "Regional brands, B2B ingredient suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Integrated cleaning, sterilisation, automated dosing (cryogenic grinding optional)",
        bestFor: "National brands, exporters, large ingredient firms",
      },
    ],
    footnote:
      "Output differs by spice: oily spices like cumin grind slower than dry chilli or coriander.",
  },
  investment: {
    heading: "Spice & Premix Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–60 lakh" },
      { tier: "Medium-scale", amount: "₹2–5 crore" },
      { tier: "Large-scale", amount: "₹10–25 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw spice store, grinding room, blending and packing hall" },
      { component: "Machinery", covers: "Cleaning, drying, grinding, sieving, blending, packing" },
      { component: "Utilities", covers: "Power, dust collection, chilling for grinders" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      {
        component: "Working capital",
        covers: "Seasonal spice stocks, ingredients, packaging, wages",
      },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Steam sterilisation and cryo-grinding sit at the top of the range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Spice & Premix Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Spice & Premix Processing",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Destoner and cleaner", role: "Removes stones, dust, foreign matter", selection: "Spice type" },
      {
        name: "Roaster or dryer",
        role: "Dries or roasts where needed",
        selection: "Masala vs. straight powder",
      },
      { name: "Pulveriser or grinder", role: "Grinds spices", selection: "Heat build-up, fineness" },
      { name: "Sifter", role: "Ensures uniform particle size", selection: "Mesh size" },
      {
        name: "Ribbon or paddle blender",
        role: "Mixes masalas and premixes",
        selection: "Batch size, minor ingredients",
      },
      { name: "Micro-dosing station", role: "Weighs small ingredients accurately", selection: "Premix recipes" },
      { name: "Packing machine", role: "Fills pouches, jars or bulk bags", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: cleaning, grinding, sieving, blending and packing. Sterilisers for export, chilled or cryogenic grinding for premium aroma and micro-dosing for premixes are add-ons.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Spice & Premix Process",
    split: 2,
    flows: [
      {
        label: "Spices:",
        steps: [
          "receiving",
          "cleaning and destoning",
          "drying or roasting",
          "grinding",
          "sieving",
          "blending",
          "optional sterilisation",
          "packing.",
        ],
      },
      {
        label: "Premixes:",
        steps: [
          "ingredient testing",
          "weighing and micro-dosing",
          "sifting",
          "blending",
          "quality check",
          "packing.",
        ],
      },
    ],
    marginNote:
      "What matters most: removing foreign matter, controlling grinding heat (it drives off aroma), blend uniformity and avoiding cross-contamination and allergens between batches.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 25–50 kW connected load." },
      { label: "Dust control", value: "cyclones and bag filters; spice dust is an irritant." },
      { label: "Storage", value: "dry, pest-proof storage for whole spices and ingredients." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Whole spices are the biggest cost in spice lines, and prices change sharply each season. Premixes depend on flours, sugar, milk powders, starches, flavours and fortificants. Packaging, power and labour come next. A small unit typically needs 6–10 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Spice & Premix Plant in India",
    split: 5,
    body: [
      "Spice plants work best near growing belts and trading mandis; premix plants near their food-industry buyers. States worth comparing include ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      " and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      " for seed spices, ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      " and ",
      { text: "Telangana", path: "locations/india/telangana" },
      " for chilli and turmeric, ",
      { text: "Kerala", path: "locations/india/kerala" },
      " for pepper and cardamom, and ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      " for garlic and coriander. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and spice and ingredient standards.",
      "Factory licence and local permissions.",
      "Pollution control consent, where applicable.",
      "Legal Metrology registration.",
      "Spices Board registration for export, plus buyer certifications.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Spice & Premix Project Moves",
    split: 4,
    steps: [
      "Market and recipe study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Straight powders, masalas, seasonings or B2B premixes?",
      "Domestic retail, bulk supply or export?",
      "How will you keep raw spices consistent and contaminant-free?",
      "Do you have money to buy stock at harvest?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Spice & Premix Plant",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Food product development", to: "npd" },
        " for masalas, seasonings and premixes",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Machinery, layout and ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Spice & Premix Plant Setup",
    headingSplit: ["FAQs About Spice &", "Premix Plant Setup"],
    items: [
      {
        q: "How much does a small spice processing unit cost?",
        a: "A small unit typically needs ₹25–60 lakh excluding land. Sterilisation, cryo-grinding and automation drive the range. A DPR confirms your figure.",
      },
      {
        q: "Do I need cryogenic grinding?",
        a: "Not to start. Chilled or cryogenic grinding retains more aroma and suits premium and export products, but costs more. Many plants add it later.",
      },
      {
        q: "Can one plant make masalas and premixes?",
        a: "Yes, with careful cleaning between batches and allergen control. Premixes with milk or gluten need a clear changeover plan.",
      },
      {
        q: "What do export buyers check?",
        a: "Mainly pesticide residues, microbial load, aflatoxins and foreign matter, plus Spices Board registration and buyer audits.",
      },
      {
        q: "Who buys food premixes?",
        a: "Bakeries, ice cream makers, beverage brands, QSRs and food manufacturers who want consistent, ready-to-use blends.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Spice & Premix Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Spice Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Spice & Premix Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Spice & Premix Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Sauce, paste and gravy plant",
        slug: "sauce-paste-gravy-plant-setup",
        img: asset("img/1604908176997-125f25cc6f3d.jpg"),
        icon: "jar",
        live: true,
      },
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "Herbal extract and essential oil plant",
        slug: "turnkey-food-plant-setup/herbal-extract-essential-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

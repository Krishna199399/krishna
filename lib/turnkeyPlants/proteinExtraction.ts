import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const proteinExtractionData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/protein-extraction-plant-setup",
    plantCode: "PLANT 16",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Protein Extraction Plant",
    metaTitle: "Protein Extraction Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a plant protein concentrate or protein powder unit? See indicative setup cost, extraction and drying machinery, capacity and locations in India.",
    keywords: [
      "protein extraction plant setup",
      "plant protein concentrate plant",
      "protein concentrate manufacturing plant",
      "protein powder plant",
      "protein extraction plant cost",
      "protein business investment",
      "protein extraction machinery",
      "protein powder manufacturing machine",
      "turnkey protein plant",
    ],
    serviceType: "turnkey protein plant",
    claudeSearch:
      "Planning a plant protein concentrate or protein powder unit? See indicative setup cost, extraction and drying machinery, capacity and locations in India.",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    imgAlt: "Protein Extraction Plant Setup",
    icon: "flask",
  },
  hero: {
    h1Top: "Protein Extraction Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Pea, soy, peanut, rice and millet proteins now go into shakes, bars, meat alternatives, bakery and sports nutrition. India grows the raw materials but still imports much of its plant protein. A protein extraction plant turns crops and oil cakes into protein concentrates, and can also blend and pack finished protein powders. This page covers the options, machinery, locations and indicative investment. C2Ex helps entrepreneurs and ingredient companies plan these plants.",
    ctaLabel: "Discuss Your Protein Plant Project",
  },
  productFamilies: {
    heading: "What Can a Protein Extraction Plant Make?",
    split: 3,
    items: [
      {
        name: "Protein concentrates",
        desc: "pea, soy, chickpea, peanut and millet concentrates by dry or wet processing.",
      },
      {
        name: "Textured vegetable protein (TVP)",
        desc: "soy and pea chunks and granules by extrusion.",
      },
      {
        name: "Finished protein powders",
        desc: "whey or plant-protein blends, flavoured shakes and sports nutrition.",
      },
      {
        name: "By-products",
        desc: "starch and fibre that can be sold to food and feed makers.",
      },
    ],
    closingNote:
      "Dry fractionation (milling and air classification) makes concentrates at the lowest cost. Wet processing gives higher protein levels but needs more water, energy and investment. Blending finished powders is the simplest entry point.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, powder blending or small dry fractionation",
        bestFor: "D2C brands, pilot projects",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, concentrate line or extruder",
        bestFor: "Regional ingredient suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "10–15 tonnes/day",
        basis: "Continuous concentrate line, wet processing and spray drying",
        bestFor: "Ingredient makers, exporters",
      },
    ],
    footnote:
      "Large concentrate plants usually run continuously, so capacity is planned per day of raw material input.",
  },
  investment: {
    heading: "Protein Extraction Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹2–5 crore" },
      { tier: "Large-scale", amount: "₹10 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw store, processing hall, drying and packing area" },
      {
        component: "Machinery",
        covers: "Dehulling, milling, air classification, extraction, separation, drying, blending",
      },
      { component: "Utilities", covers: "Process water, effluent treatment, steam, power" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, pilot trials" },
      { component: "Working capital", covers: "Pulses, oil cakes, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Wet processing and spray drying sit at the top of each range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Protein Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Protein Extraction",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Cleaner and dehuller", role: "Removes husk and impurities", selection: "Raw material" },
      {
        name: "Fine mill and air classifier",
        role: "Separates protein-rich fraction (dry route)",
        selection: "Target protein level",
      },
      {
        name: "Extraction tanks and decanter",
        role: "Dissolves and separates protein (wet route)",
        selection: "Target protein level",
      },
      {
        name: "Precipitation and neutralisation tanks",
        role: "Recovers protein curd",
        selection: "Process design",
      },
      { name: "Spray dryer", role: "Dries protein into powder", selection: "Evaporation rate" },
      { name: "Extruder", role: "Makes TVP", selection: "Product type" },
      { name: "Blender, sifter and filler", role: "Makes finished protein powders", selection: "Pack format" },
    ],
    summaryNote:
      "Essential for a dry concentrate line: cleaning, dehulling, milling and air classification. A wet line adds extraction, separation, spray drying and effluent treatment. Finished powders need blending and filling.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Protein Extraction Process",
    split: 2,
    flows: [
      {
        label: "Concentrate (dry route):",
        steps: ["cleaning", "dehulling", "fine milling", "air classification", "packing."],
      },
      {
        label: "Concentrate (wet route):",
        steps: [
          "milling",
          "extraction",
          "separation of fibre and starch",
          "protein recovery",
          "washing",
          "spray drying",
          "packing.",
        ],
      },
    ],
    marginNote:
      "What matters most: protein yield, purity, taste (off-flavours from pulses), water use and selling by-products like starch and fibre.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,500–5,000 sq. ft. for a small unit; wet extraction plants need much more." },
      { label: "Power", value: "roughly 40–150 kW connected load; spray dryers add more." },
      { label: "Water", value: "wet extraction uses large volumes and needs effluent treatment." },
      { label: "Allergen control", value: "separate handling for milk, soy and nuts." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include yellow peas, soy, chickpea, peanut cake, rice bran or millets, and for powders, whey and plant-protein bases. Raw material, energy and water treatment drive most of the cost. A small unit typically needs 6–12 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Protein Extraction Plant in India",
    split: 5,
    body: [
      "Plants should sit close to pulse, soy or oil cake supply. States worth comparing include ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      " and ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " for soy and pulses, ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      " and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      " for pulses and peanut, and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " for millets. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence; ingredient, health supplement or proprietary food category.",
      "Protein content and claims must match testing.",
      "Factory licence, boiler registration and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How a Protein Plant Project Moves",
    split: 4,
    steps: [
      "Product and buyer review",
      "lab and pilot trials",
      "feasibility",
      "DPR",
      "process design and layout",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small plants usually take 5–9 months; wet extraction plants take longer.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Concentrate, TVP or finished powders?",
      "Do you have buyers for protein and by-products?",
      "Can you secure steady raw material at stable prices?",
      "Is water and effluent treatment available at your site?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Protein Plant",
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
        "Process design and layout through ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Protein Extraction Plant Setup",
    headingSplit: ["FAQs About Protein", "Extraction Plant Setup"],
    items: [
      {
        q: "How much does a small protein plant cost?",
        a: "A small blending or dry fractionation unit typically needs ₹25 lakh to ₹1.5 crore excluding land. Wet processing lines need more. A DPR confirms your figure.",
      },
      {
        q: "What is a protein concentrate?",
        a: "A protein concentrate is a powder with a higher protein level than the raw pulse or oil cake, usually about 50–70%. It is made by separating the protein-rich part from starch and fibre. Food, bakery and sports nutrition makers buy it as an ingredient.",
      },
      {
        q: "Which raw material is best?",
        a: "Yellow peas and soy are the most common. Peanut cake, chickpea, rice and millets suit specific markets. Availability and buyer demand should decide.",
      },
      {
        q: "What happens to the starch and fibre?",
        a: "They are valuable by-products for food, feed and industrial buyers. Selling them improves project economics considerably.",
      },
      {
        q: "Can I start with finished protein powders?",
        a: "Yes. Blending and packing bought-in protein is the lowest-risk start; extraction can follow once volumes justify it.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Protein Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Protein Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Protein Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Protein Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Pulses, grains and dal mill",
        slug: "turnkey-food-plant-setup/pulses-grains-dal-mill-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Spray drying plant",
        slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Extruded snacks plant",
        slug: "turnkey-food-plant-setup/extruded-snacks-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "bowl",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

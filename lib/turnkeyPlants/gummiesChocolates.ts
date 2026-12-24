import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const gummiesChocolatesData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/nutraceutical-gummies-candies-chocolates-plant-setup",
    plantCode: "PLANT 08",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Nutraceutical Gummies, Candies & Chocolates Plant",
    metaTitle: "Gummies & Chocolate Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a nutraceutical gummy, candy or chocolate plant? See indicative cost, depositing and tempering machinery, capacity, licences and locations.",
    keywords: [
      "gummy manufacturing plant setup",
      "nutraceutical gummies plant",
      "chocolate manufacturing plant setup",
      "candy manufacturing plant",
      "gummy plant cost",
      "chocolate plant cost",
      "gummy depositor machine",
      "chocolate tempering machine",
      "turnkey gummy and chocolate plant",
    ],
    serviceType: "turnkey gummy and chocolate plant",
    claudeSearch:
      "Planning a nutraceutical gummy, candy or chocolate plant? See indicative cost, depositing and tempering machinery, capacity, licences and locations.",
    img: asset("img/1509440159596-0249088772ff.jpg"),
    imgAlt: "Nutraceutical Gummies, Candies & Chocolates Plant Setup",
    icon: "bean",
  },
  hero: {
    h1Top: "Nutraceutical Gummies, Candies & Chocolates Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Vitamin gummies, functional candies, sugar-free chocolates and craft chocolate bars are some of the fastest-growing products in health and confectionery. They look like treats, but making them well needs precise cooking, dosing and temperature control at every stage. This page explains the product options, machinery, locations and indicative investment. C2Ex helps nutraceutical and confectionery brands plan and set up these plants.",
    ctaLabel: "Discuss Your Gummies & Chocolate Plant Project",
  },
  productFamilies: {
    heading: "What Can This Plant Make?",
    split: 3,
    items: [
      {
        name: "Nutraceutical gummies",
        desc: "vitamin, mineral, biotin, ashwagandha, apple cider vinegar and kids' gummies.",
      },
      {
        name: "Functional candies and lozenges",
        desc: "herbal, throat-care and energy candies.",
      },
      {
        name: "Sugar confectionery",
        desc: "toffees, hard-boiled candy, lollipops, jellies.",
      },
      {
        name: "Chocolates",
        desc: "bars, filled and enrobed chocolates, sugar-free and protein chocolates, bean-to-bar.",
      },
      {
        name: "Compound chocolate products",
        desc: "coatings, chips and gifting items.",
      },
    ],
    closingNote:
      "Gummies and candies use cooking and depositing. Real chocolate (cocoa butter) needs refining, conching and tempering; compound chocolate does not need tempering. Functional products also need accurate dosing of actives.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "20–50 kg/hour",
        basis: "1 shift, batch cooker, semi-auto depositor or small refiner",
        bestFor: "New D2C and craft brands",
      },
      {
        tier: "Medium-scale",
        capacity: "100–300 kg/hour",
        basis: "2 shifts, continuous cooker, automatic depositor or tempering line",
        bestFor: "Growing brands, contract manufacturing",
      },
      {
        tier: "Large-scale",
        capacity: "500–1,000 kg/hour",
        basis: "Automated depositing, moulding and enrobing lines",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Gummies need curing time after depositing, so drying-room capacity must match the depositor.",
  },
  investment: {
    heading: "Gummies, Candies & Chocolate Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹2–5 crore" },
      { tier: "Large-scale", amount: "₹8–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      {
        component: "Building",
        covers: "Temperature and humidity controlled rooms, curing room, packing",
      },
      {
        component: "Machinery",
        covers: "Cooking, dosing, depositing, refining, tempering, moulding, cooling, wrapping",
      },
      {
        component: "Utilities",
        covers: "Air conditioning, dehumidification, chillers, steam, power",
      },
      { component: "Quality lab", covers: "Active content, moisture and weight checks" },
      { component: "Pre-operative", covers: "Licences, DPR, formulation and stability trials" },
      {
        component: "Working capital",
        covers: "Gelatin or pectin, sugar, cocoa, actives, packaging",
      },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Gummies & Chocolate Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Gummies, Candies & Chocolates",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Cooker (batch or continuous)",
        role: "Cooks sugar, gelatin or pectin mass",
        selection: "Product type",
      },
      {
        name: "Active dosing system",
        role: "Adds vitamins and actives accurately",
        selection: "Heat-sensitive actives",
      },
      {
        name: "Depositor with moulds",
        role: "Forms gummies and candies",
        selection: "Shapes, speed, starchless vs. starch moulds",
      },
      { name: "Curing and drying room", role: "Sets gummies", selection: "Capacity, humidity" },
      {
        name: "Melangeur or ball mill refiner, conche",
        role: "Makes smooth chocolate",
        selection: "Real vs. compound",
      },
      {
        name: "Tempering, moulding and cooling tunnel",
        role: "Forms and sets chocolate",
        selection: "Shapes, speed",
      },
      {
        name: "Coating pan, wrapping or bottle filling",
        role: "Finishes and packs",
        selection: "Pack format",
      },
    ],
    summaryNote:
      "Essential for gummies: cooker, dosing, depositor, curing room and packing. For chocolate: refining, tempering, moulding, cooling and wrapping. Enrobers suit wafers and filled bars.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Manufacturing Process",
    split: 1,
    flows: [
      {
        label: "Gummies:",
        steps: [
          "weighing",
          "cooking",
          "cooling to dosing temperature",
          "adding actives, colours and flavours",
          "depositing",
          "curing",
          "demoulding",
          "sugar or oil coating",
          "packing.",
        ],
      },
      {
        label: "Chocolate:",
        steps: [
          "mixing",
          "refining",
          "conching",
          "tempering",
          "moulding or enrobing",
          "cooling",
          "wrapping",
          "cool storage.",
        ],
      },
    ],
    marginNote:
      "What matters most: accurate dosing of actives, controlled humidity for gummies, correct tempering for chocolate, and stability through shelf life.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–4,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 40–80 kW connected load, much of it cooling." },
      { label: "Climate", value: "rooms around 18–22 °C with controlled humidity." },
      {
        label: "Hygiene zoning",
        value: "separate material and personnel flow for nutraceutical products.",
      },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include gelatin or pectin, sugar and sugar alternatives, glucose syrup, cocoa mass, cocoa butter, compound fat, milk solids, vitamins and botanical actives, and packaging. Actives and cocoa are the biggest cost drivers, and cocoa prices swing heavily on world markets. A small unit typically needs 6–12 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Gummies & Chocolate Plant in India",
    split: 5,
    body: [
      "These plants depend more on skilled staff, testing labs and logistics than on farm supply, though cocoa is grown in the south. States worth comparing include ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Kerala", path: "locations/india/kerala" },
      ", ",
      { text: "Telangana", path: "locations/india/telangana" },
      " and ",
      { text: "Himachal Pradesh", path: "locations/india/himachal-pradesh" },
      ". Each state page lists industrial areas, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence; nutraceutical gummies fall under the Health Supplements and Nutraceuticals regulations.",
      "Confectionery and chocolate standards for regular products.",
      "Factory licence and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "Claims and ingredients must follow FSSAI rules. We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How a Gummies & Chocolate Project Moves",
    split: 4,
    steps: [
      "Product and claim review",
      "formulation and stability trials",
      "feasibility",
      "DPR",
      "layout, climate control and machinery",
      "procurement",
      "installation",
      "trial batches and production.",
    ],
    timelineNote: "Small plants usually take 5–8 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Nutraceutical gummies, regular candy or chocolate first?",
      "Gelatin or pectin (vegetarian) gummies?",
      "Are your claims allowed under current FSSAI rules?",
      "How will you protect products in summer distribution?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Gummies & Chocolate Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "reverse formulation", to: "reverse" },
      ],
      [
        { text: "Certification and licensing assistance", to: "certification" },
        " and ",
        { text: "lab testing assistance", to: "lab" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Climate-controlled layout and ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery, HVAC and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Gummies, Candies & Chocolate Plant Setup",
    headingSplit: ["FAQs About Gummies,", "Candies & Chocolate Plant Setup"],
    items: [
      {
        q: "How much does a small gummy or chocolate plant cost?",
        a: "A small unit typically needs ₹40 lakh to ₹1.5 crore excluding land. Climate control, depositor automation and chocolate refining drive the range. A DPR confirms your figure.",
      },
      {
        q: "Gelatin or pectin gummies?",
        a: "Gelatin gives a chewy texture; pectin is vegetarian and sets differently. Each needs its own recipe and process settings, so decide early.",
      },
      {
        q: "Can one plant make gummies and chocolates?",
        a: "Yes, with separate rooms. Gummies need cooking and curing; chocolate needs cool, dry rooms and tempering. Shared packing keeps costs down.",
      },
      {
        q: "How do actives survive cooking?",
        a: "Heat-sensitive vitamins are dosed after cooking at a lower temperature, often with overages to cover losses over shelf life. Stability testing confirms the levels.",
      },
      {
        q: "What shelf life do gummies have?",
        a: "Many gummies last 12–24 months with suitable packaging and humidity control. Shelf life must be validated through testing before launch.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Gummies & Chocolate Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Nutraceutical Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Gummies & Chocolate Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Gummies & Chocolate Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Spray drying plant",
        slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Bakery and confectionery plant",
        slug: "bakery-confectionery-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Protein extraction plant",
        slug: "turnkey-food-plant-setup/protein-extraction-plant-setup",
        img: asset("img/1579722821273-0f6c7d44362f.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

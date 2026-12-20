import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const proteinProductsData: TurnkeyPlantData = {
  page: {
    slug: "protein-products-plant-setup",
    plantCode: "PLANT 18",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Protein Products Plant",
    metaTitle: "Protein Products Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a protein powder, protein bar or plant-protein plant? See indicative setup cost, machinery, capacity, texture challenges and project steps.",
    keywords: [
      "protein products manufacturing plant setup",
      "protein bar manufacturing plant",
      "plant protein processing plant",
      "protein bar plant cost",
      "protein business investment",
      "protein bar making machine",
      "protein powder manufacturing machine",
      "turnkey protein manufacturing plant",
    ],
    serviceType: "turnkey protein manufacturing plant",
    claudeSearch:
      "Planning a protein powder, protein bar or plant-protein plant? See indicative setup cost, machinery, capacity, texture challenges and project steps.",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    imgAlt: "Protein Products Plant Setup",
    icon: "flask",
  },
  hero: {
    h1Top: "Protein Products Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Protein is the busiest shelf in health food: powders, bars, chips, meat alternatives and high-protein snacks. Each looks simple, but protein changes texture, taste and shelf life in ways that catch new brands off guard. This page covers product options, machinery and indicative investment. C2Ex helps brands and investors plan protein manufacturing plants.",
    ctaLabel: "Discuss Your Protein Plant Project",
  },
  productFamilies: {
    heading: "What Can a Protein Products Plant Make?",
    split: 3,
    items: [
      {
        name: "Protein powders",
        desc: "whey or plant-protein blends, flavoured shakes.",
      },
      {
        name: "Protein bars",
        desc: "cold-formed or baked bars.",
      },
      {
        name: "High-protein snacks",
        desc: "puffs, chips and crisps using extruded protein.",
      },
      {
        name: "Plant-based meat",
        desc: "textured vegetable protein (TVP) and ready products.",
      },
      {
        name: "Protein isolates",
        desc: "extracting protein from pea, soy or other crops (large projects).",
      },
    ],
    closingNote:
      "Blending powders and forming bars are entry-level. Extrusion is mid-level. Extracting isolates from crops is a large chemical-style process with much higher investment.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, blending or bar forming",
        bestFor: "D2C brands",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, bar line or extruder",
        bestFor: "Growing brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "20 tonnes/day and above",
        basis: "Protein extraction or high-volume extrusion",
        bestFor: "Ingredient makers, large brands",
      },
    ],
    footnote:
      "Bar lines are often counted in bars per minute; 30–40 g bars at 60–120 bars per minute is a common medium-scale range.",
  },
  investment: {
    heading: "Protein Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹4–12 crore" },
      { tier: "Large-scale", amount: "₹40–120 crore onwards (isolate extraction)" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Controlled processing rooms, stores" },
      { component: "Machinery", covers: "Blending, mixing, forming, extrusion, packing" },
      { component: "Utilities", covers: "HVAC, chilled water, steam for extrusion" },
      { component: "Installation", covers: "Erection, line trials" },
      { component: "Pre-operative", covers: "Licences, DPR, formulation trials" },
      { component: "Working capital", covers: "Protein ingredients, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Protein Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Protein Products",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Powder blender and sifter", role: "Mixes protein blends", selection: "Batch size" },
      { name: "Sigma or Z-blade mixer", role: "Mixes sticky bar dough", selection: "Bar formula" },
      { name: "Bar forming and cutting line", role: "Shapes and cuts bars", selection: "Bar size, speed" },
      { name: "Enrober and cooling tunnel", role: "Coats and sets bars", selection: "Coated bars" },
      { name: "Extruder", role: "Makes puffs or TVP", selection: "Product type" },
      { name: "Flow wrapper or powder filler", role: "Packs product", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: depends entirely on product. Powders need blending and filling; bars need mixing, forming, cutting and wrapping; TVP needs an extruder and dryer.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Protein Products Process",
    split: 2,
    flows: [
      {
        label: "Bars:",
        steps: [
          "weighing",
          "mixing binder and protein",
          "forming",
          "cutting",
          "enrobing (optional)",
          "cooling",
          "wrapping.",
        ],
      },
      {
        label: "Powders:",
        steps: [
          "dispensing",
          "sifting",
          "blending",
          "filling",
          "checkweighing.",
        ],
      },
      {
        label: "TVP and puffs:",
        steps: [
          "mixing",
          "extrusion",
          "cutting",
          "drying",
          "flavouring",
          "packing.",
        ],
      },
    ],
    marginNote:
      "What matters most: bars hardening over shelf life, protein flavour notes, and accurate protein content per serving.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,500–5,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 40–100 kW connected load; extruders add more." },
      { label: "Climate", value: "controlled temperature and humidity." },
      { label: "Allergen control", value: "separate handling for milk, soy and nuts." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Protein ingredients such as whey, pea and soy isolates drive most of the cost, and prices are volatile. Packaging and testing are next. A small unit typically needs 6–12 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence; health supplement or proprietary food category.",
      "Protein content and claims must match testing.",
      "Factory licence and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How a Protein Plant Project Moves",
    split: 4,
    steps: [
      "Product and claim review",
      "formulation and shelf-life trials",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "production.",
    ],
    timelineNote: "Small plants usually take 5–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Powder, bars, snacks or meat alternatives?",
      "Is your formula stable without bars turning hard?",
      "Can you source protein at stable prices?",
      "Is co-manufacturing better for your first year?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Protein Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "product reformulation", to: "reformulation" },
      ],
      [
        { text: "Shelf-life improvement", to: "shelfLife" },
        " and ",
        { text: "lab testing assistance", to: "lab" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and machinery planning",
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Protein Plant Setup",
    headingSplit: ["FAQs About Protein", "Plant Setup"],
    items: [
      {
        q: "How much does a small protein bar or powder plant cost?",
        a: "A small blending or bar-forming unit typically needs ₹50 lakh to ₹1.5 crore excluding land. Extrusion lines cost more, and protein isolate extraction is a much larger project. A DPR confirms your figure.",
      },
      {
        q: "Why do protein bars become hard over time?",
        a: "Protein absorbs moisture and changes structure during storage. Formulation, binder choice and packaging slow this down. Shelf-life testing shows how your bar behaves. Small recipe changes can make a big difference.",
      },
      {
        q: "Can I make plant-based meat in India?",
        a: "Yes. Textured vegetable protein is made by extrusion from soy, pea or wheat protein, and then flavoured or formed. It needs an extruder and careful recipe development. Taste and texture trials matter as much as the machine.",
      },
      {
        q: "How do I prove protein content on the label?",
        a: "Through laboratory testing of each formulation and regular batch checks. Label values must match test results under FSSAI rules. Plan the testing cost into your budget.",
      },
      {
        q: "Should I start with a co-manufacturer?",
        a: "Often yes, especially for bars. Once sales are steady, your own line improves cost and control. We help you compare both options. It also lowers early risk while you test the market.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Protein Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Protein Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Protein Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Protein Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Nutraceutical powder plant",
        slug: "nutraceutical-powder-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Functional beverage plant",
        slug: "functional-beverage-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Snacks and namkeen plant",
        slug: "snacks-namkeen-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "bowl",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const juiceProcessingData: TurnkeyPlantData = {
  page: {
    slug: "juice-processing-plant-setup",
    plantCode: "PLANT 10",
    categoryLabel: "Beverages",
    breadcrumbTitle: "Juice Processing Plant",
    metaTitle: "Juice Processing Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a fruit juice plant? See indicative setup cost, extraction, pasteurisation and filling machinery, capacity in litres, licences and project steps.",
    keywords: [
      "juice processing plant setup",
      "fruit juice manufacturing plant",
      "juice production unit",
      "juice plant cost",
      "juice manufacturing business investment",
      "juice making machine",
      "juice filling machine",
      "juice plant capacity",
      "turnkey juice processing plant",
    ],
    serviceType: "turnkey juice processing plant",
    claudeSearch:
      "Planning a fruit juice plant? See indicative setup cost, extraction, pasteurisation and filling machinery, capacity in litres, licences and project steps.",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    imgAlt: "Juice Processing Plant Setup",
    icon: "citrus",
  },
  hero: {
    h1Top: "Juice Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "A juice plant has to do two hard things at once: keep the fresh fruit taste and stay safe on the shelf. That balance comes from the right extraction, heat treatment and filling. This page shows the product options, machinery and indicative investment for a fruit juice plant. C2Ex helps entrepreneurs and beverage brands plan and build juice plants.",
    ctaLabel: "Discuss Your Juice Plant Project",
  },
  productFamilies: {
    heading: "What Can a Juice Processing Plant Make?",
    split: 3,
    items: [
      {
        name: "Fruit juices and nectars",
        desc: "mango, orange, apple, mixed fruit, guava.",
      },
      {
        name: "Fruit drinks",
        desc: "lower juice content, sold at lower price points.",
      },
      {
        name: "Not-from-concentrate (NFC) juices",
        desc: "premium, often chilled.",
      },
      {
        name: "Coconut water and vegetable juices",
        desc: "growing health categories.",
      },
    ],
    closingNote:
      "Plants either press fresh fruit or rebuild juice from pulp and concentrate. Using pulp or concentrate lets you run all year; fresh-fruit pressing ties you to harvest seasons.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500–1,000 litres/hour",
        basis: "1 shift, batch blending, hot fill",
        bestFor: "Startups, regional brands",
      },
      {
        tier: "Medium-scale",
        capacity: "2,000–5,000 litres/hour",
        basis: "2 shifts, continuous pasteuriser, auto filling",
        bestFor: "Established brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "10,000 litres/hour and above",
        basis: "Aseptic or high-speed PET lines",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Filling speed often limits output. Match your pasteuriser and filler capacity.",
  },
  investment: {
    heading: "Juice Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹75 lakh–2 crore" },
      { tier: "Medium-scale", amount: "₹4–10 crore" },
      { tier: "Large-scale", amount: "₹25–60 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Processing hall, filling room, warehouse" },
      { component: "Machinery", covers: "Extraction, blending, pasteurising, filling, labelling" },
      { component: "Utilities", covers: "Water treatment, boiler, chiller, compressed air" },
      { component: "Installation", covers: "Erection, CIP, commissioning" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe and shelf-life trials" },
      { component: "Working capital", covers: "Pulp or fruit, bottles, labels, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Juice Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Juice Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Fruit washer and extractor", role: "Cleans fruit, extracts juice", selection: "Only for fresh fruit" },
      { name: "Blending tanks", role: "Mixes pulp, water, sugar", selection: "Batch size" },
      { name: "Homogeniser", role: "Gives uniform texture", selection: "Pulpy juices" },
      { name: "Pasteuriser (plate or tubular)", role: "Heat-treats juice", selection: "Litres per hour" },
      { name: "Bottle filler and capper", role: "Fills PET, glass or cans", selection: "Bottles per hour" },
      { name: "Labeller and shrink wrap", role: "Labels and packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: blending, pasteurising and filling. Add extraction for fresh fruit and aseptic systems for long-life, preservative-free packs.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Juice Manufacturing Process",
    split: 2,
    steps: [
      "Fruit or pulp receiving",
      "washing and extraction (fresh fruit)",
      "blending",
      "homogenisation",
      "pasteurisation",
      "hot filling or aseptic filling",
      "capping",
      "cooling",
      "labelling",
      "storage.",
    ],
    marginNote:
      "What matters most: consistent Brix and acidity, correct pasteurisation and clean filling. Most quality complaints trace back to the filling stage.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 4,000–8,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 75–150 kW connected load." },
      { label: "Water", value: "treated water is an ingredient; plan RO and storage." },
      { label: "Utilities", value: "boiler, chiller and compressed air." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include fruit pulp or concentrate, sugar, acids, and bottles, caps and labels. Packaging often costs as much as the juice itself. Other drivers: power and distribution. A small unit typically needs 10–15 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and fruit beverage standards.",
      "Factory licence and boiler registration.",
      "Pollution control consent.",
      "Fire NOC and Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Juice Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "feasibility",
      "DPR",
      "layout, water and machinery plan",
      "procurement",
      "installation",
      "recipe and shelf-life trials",
      "production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Fresh fruit, pulp or concentrate as your base?",
      "Glass, PET, Tetra-style cartons or cans?",
      "Own plant or co-packer for the first year?",
      "Can your distribution handle a short summer peak?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Juice Plant",
    split: 6,
    items: [
      [
        "Juice ",
        { text: "product development", to: "npd" },
        " and ",
        { text: "shelf-life improvement", to: "shelfLife" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Line design through our ",
        { text: "RTD beverage plant setup service", to: "rtd" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        ", guided by our ",
        { text: "beverage consultants", consultant: "beverage" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Juice Plant Setup",
    headingSplit: ["FAQs About Juice", "Plant Setup"],
    items: [
      {
        q: "How much does a small juice plant cost?",
        a: "A small hot-fill juice unit typically needs ₹75 lakh to ₹2 crore excluding land. Pack format, automation and water treatment drive the range. A DPR confirms the right figure for your products.",
      },
      {
        q: "Can I make juice all year?",
        a: "Yes, if you use stored pulp or concentrate as your base. Fresh-fruit pressing ties you to harvest seasons. Most plants use pulp for year-round production. Good pulp storage and supplier contracts keep the line running.",
      },
      {
        q: "What shelf life can bottled juice have?",
        a: "Hot-filled juices typically last 6–9 months, and aseptic packs longer. Actual shelf life depends on recipe, process and packaging, and must be validated through testing. Light and oxygen protection also help keep colour and taste.",
      },
      {
        q: "Hot fill or aseptic?",
        a: "Hot fill suits glass and heat-resistant PET at small to medium scale. Aseptic suits cartons and long-life preservative-free products, but needs much higher investment. Most new plants start with hot fill and move to aseptic later.",
      },
      {
        q: "Should I start with a co-packer?",
        a: "Often yes. A co-packer lets you test the market and build volume before investing in a plant. We help you compare both routes. It also helps you finalise recipes and pack sizes.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Juice Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Juice Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Juice Plant Investment Assessment" },
      { lead: "Running a beverage unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Juice Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Fruit and vegetable processing plant",
        slug: "fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
      {
        label: "RTD beverage plant",
        slug: "rtd-beverage-plant-setup",
        img: asset("img/1544145945-f90425340c7e.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Functional beverage plant",
        slug: "functional-beverage-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "bottle",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

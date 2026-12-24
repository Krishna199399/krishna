import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const juicePulpData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/juice-pulp-extraction-plant-setup",
    plantCode: "PLANT 11",
    categoryLabel: "Beverages",
    breadcrumbTitle: "Juice & Pulp Extraction Plant",
    metaTitle: "Juice & Pulp Extraction Plant Setup: Cost - C2Ex",
    metaDescription:
      "Planning a fruit juice or pulp extraction plant? See indicative cost, pulping, pasteurising and filling machinery, capacity, licences and locations.",
    keywords: [
      "juice processing plant setup",
      "fruit pulp extraction plant",
      "mango pulp processing plant",
      "juice plant cost",
      "fruit pulp plant cost",
      "fruit pulper machine",
      "juice filling machine",
      "turnkey juice and pulp plant",
    ],
    serviceType: "turnkey juice and pulp plant",
    claudeSearch:
      "Planning a fruit juice or pulp extraction plant? See indicative cost, pulping, pasteurising and filling machinery, capacity, licences and locations.",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    imgAlt: "Juice & Pulp Extraction Plant Setup",
    icon: "citrus",
  },
  hero: {
    h1Top: "Juice & Pulp Extraction Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Mango pulp for export, fruit juices and nectars, coconut water and tomato paste all start the same way: good fruit, fast extraction and the right heat treatment. A juice and pulp plant must keep the fresh taste and stay safe on the shelf. This page shows the products, machinery, locations and indicative investment. C2Ex helps entrepreneurs, FPOs and beverage brands plan and build these plants.",
    ctaLabel: "Discuss Your Juice & Pulp Plant Project",
  },
  productFamilies: {
    heading: "What Can a Juice & Pulp Extraction Plant Make?",
    split: 3,
    items: [
      {
        name: "Fruit pulp and concentrate",
        desc: "mango, guava, papaya, banana; aseptic drums or bags for industry and export.",
      },
      {
        name: "Fruit juices and nectars",
        desc: "mango, orange, apple, mixed fruit, kinnow.",
      },
      {
        name: "Not-from-concentrate (NFC) juices",
        desc: "premium, often chilled.",
      },
      {
        name: "Coconut water and vegetable juices",
        desc: "growing health categories.",
      },
      {
        name: "Tomato and vegetable pulp",
        desc: "for sauces and food manufacturers.",
      },
    ],
    closingNote:
      "Pulp plants run in fruit season and sell to juice, dairy and food makers. Juice plants can run all year from stored pulp or concentrate. For carbonated drinks, flavoured RTDs and functional beverages, see our RTD beverage plant guide.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–250 litres/hour",
        basis: "1 shift, batch pulping and blending, hot fill",
        bestFor: "Startups, FPOs, regional brands",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 litres/hour",
        basis: "2 shifts, continuous pasteuriser, auto filling",
        bestFor: "Established brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Continuous pulping, aseptic processing and filling",
        bestFor: "Bulk pulp suppliers, exporters",
      },
    ],
    footnote:
      "Fruit input in season and filling speed usually limit output. Match pulper, pasteuriser and filler capacity.",
  },
  investment: {
    heading: "Juice & Pulp Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25 lakh–1 crore" },
      { tier: "Medium-scale", amount: "₹1.5–5 crore" },
      { tier: "Large-scale", amount: "₹5–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Fruit reception, ripening, processing hall, filling room, warehouse" },
      { component: "Machinery", covers: "Washing, sorting, pulping, blending, pasteurising, filling, labelling" },
      { component: "Utilities", covers: "Water treatment, boiler, chiller, compressed air" },
      { component: "Installation", covers: "Erection, CIP, commissioning" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe and shelf-life trials" },
      { component: "Working capital", covers: "Seasonal fruit, drums, bottles, labels, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Aseptic pulp lines sit at the top of each range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Juice & Pulp Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Juice & Pulp Extraction",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Fruit washer and sorting conveyor", role: "Cleans and grades fruit", selection: "Fruit type" },
      { name: "Destoner, pulper and finisher", role: "Extracts and refines pulp", selection: "Fruit type, throughput" },
      { name: "Juice extractor or press", role: "Extracts juice from citrus, apple", selection: "Only for juice fruits" },
      { name: "Blending tanks and homogeniser", role: "Mixes and stabilises juice", selection: "Batch size, pulpy juices" },
      { name: "Pasteuriser or aseptic steriliser", role: "Heat-treats product", selection: "Shelf life required" },
      { name: "Bottle filler or aseptic drum filler", role: "Fills juice or bulk pulp", selection: "Pack format" },
      { name: "Labeller and packing", role: "Labels and packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: washing, extraction, heat treatment and filling. Aseptic systems give long-life, preservative-free pulp and juice.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Juice & Pulp Process",
    split: 2,
    flows: [
      {
        label: "Pulp:",
        steps: [
          "fruit receiving",
          "ripening",
          "washing and sorting",
          "destoning and pulping",
          "finishing",
          "heating",
          "aseptic sterilisation",
          "drum or bag filling",
          "storage.",
        ],
      },
      {
        label: "Juice:",
        steps: [
          "pulp or fruit",
          "extraction",
          "blending",
          "homogenisation",
          "pasteurisation",
          "hot or aseptic filling",
          "capping",
          "cooling",
          "labelling.",
        ],
      },
    ],
    marginNote:
      "What matters most: fruit maturity, consistent Brix and acidity, correct heat treatment and clean filling.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–8,000 sq. ft. for a small unit, including fruit reception." },
      { label: "Power", value: "roughly 50–150 kW connected load." },
      { label: "Water", value: "treated water for washing and as an ingredient; plan RO and storage." },
      { label: "Utilities", value: "boiler, chiller and compressed air." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include fresh fruit, pulp or concentrate, sugar, acids, bottles, caps, labels and aseptic bags. Fruit price in season and packaging are the biggest cost drivers. A small unit typically needs 10–15 people per shift, more in peak season.",
  },
  locations: {
    heading: "Where to Set Up a Juice & Pulp Plant in India",
    split: 5,
    body: [
      "Pulp plants must sit inside fruit belts; juice plants can sit nearer their markets. States worth comparing include ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      " and ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " for mango, ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      " for mango and guava, ",
      { text: "Himachal Pradesh", path: "locations/india/himachal-pradesh" },
      " for apple, ",
      { text: "Punjab", path: "locations/india/punjab" },
      " for kinnow and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " for mixed fruit. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and fruit product standards.",
      "Factory licence and boiler registration.",
      "Pollution control consent.",
      "Fire NOC and Legal Metrology registration.",
      "APEDA registration and buyer certifications for pulp exports.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Juice & Pulp Plant Project Moves",
    split: 5,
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
    timelineNote: "Small plants usually take 5–8 months; plan to commission before the fruit season.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Bulk pulp, branded juice or both?",
      "Fresh fruit, pulp or concentrate as your base?",
      "Which fruits, and how many months a year will the plant run?",
      "Glass, PET, cartons or aseptic bulk?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Juice & Pulp Plant",
    split: 6,
    items: [
      [
        { text: "Agricultural value addition", to: "agri" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "shelf-life improvement", to: "shelfLife" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Line planning and ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Juice & Pulp Plant Setup",
    headingSplit: ["FAQs About Juice &", "Pulp Plant Setup"],
    items: [
      {
        q: "How much does a small juice or pulp plant cost?",
        a: "A small unit typically needs ₹25 lakh to ₹1 crore excluding land. Aseptic processing, filling automation and fruit reception size drive the range. A DPR confirms your figure.",
      },
      {
        q: "Should I start with pulp or branded juice?",
        a: "Pulp is a business-to-business product with seasonal production and bulk buyers. Branded juice needs marketing and distribution but runs all year. Your market access should decide.",
      },
      {
        q: "Can one plant process several fruits?",
        a: "Yes. A multi-fruit pulper and planned changeovers let you run mango, guava, papaya and tomato across different seasons, which improves utilisation.",
      },
      {
        q: "Do I need aseptic processing?",
        a: "For long-life pulp without preservatives, yes. Many small plants start with hot fill and add aseptic lines as volumes grow.",
      },
      {
        q: "What do pulp export buyers look for?",
        a: "Consistent Brix, colour and microbiology, APEDA registration and buyer certifications. Plan quality systems from the start.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Juice & Pulp Plant?",
    split: 5,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Juice Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Juice & Pulp Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Juice & Pulp Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTD beverage plant",
        slug: "turnkey-food-plant-setup/rtd-beverage-plant-setup",
        img: asset("img/1544145945-f90425340c7e.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Fruit and vegetable processing plant",
        slug: "turnkey-food-plant-setup/fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
      {
        label: "Spray drying plant",
        slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

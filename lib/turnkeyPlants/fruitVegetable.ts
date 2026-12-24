import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const fruitVegetableData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/fruit-vegetable-processing-plant-setup",
    plantCode: "PLANT 05",
    categoryLabel: "Fruits & Vegetables",
    breadcrumbTitle: "Fruit & Vegetable Processing Plant",
    metaTitle: "Fruit & Vegetable Processing Plant Setup: Cost - C2Ex",
    metaDescription:
      "Planning a fruit and vegetable processing plant? See indicative cost, pulping and preservation machinery, capacity, waste handling and project steps.",
    keywords: [
      "fruit and vegetable processing plant setup",
      "fruit processing plant",
      "vegetable processing unit",
      "fruit processing plant cost",
      "fruit processing business investment",
      "fruit pulping machine",
      "fruit processing machinery",
      "turnkey fruit processing plant",
    ],
    serviceType: "turnkey fruit processing plant",
    claudeSearch:
      "Planning a fruit and vegetable processing plant? See indicative cost, pulping and preservation machinery, capacity, waste handling and project steps.",
    img: asset("img/1610348725531-843dff563e2c.jpg"),
    imgAlt: "Fruit & Vegetable Processing Plant Setup",
    icon: "fruit",
  },
  hero: {
    h1Top: "Fruit & Vegetable Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "India grows huge volumes of fruit and vegetables, and a large share is lost before it reaches a buyer. A processing plant turns that seasonal surplus into pulp, puree, jam, pickles and other products you can sell all year. This page shows what to make, the machinery and the indicative investment. C2Ex helps entrepreneurs, FPOs and processors plan and build these plants.",
    ctaLabel: "Discuss Your Fruit Processing Plant Project",
  },
  productFamilies: {
    heading: "What Can a Fruit & Vegetable Plant Make?",
    split: 3,
    items: [
      {
        name: "Pulp and puree",
        desc: "mango, guava, papaya, tomato, for industrial buyers.",
      },
      {
        name: "Concentrates",
        desc: "tomato paste, fruit concentrates (larger plants).",
      },
      {
        name: "Retail products",
        desc: "jams, squashes, ketchup, pickles, chutneys.",
      },
      {
        name: "Minimally processed",
        desc: "cut fruit, peeled vegetables (short shelf life).",
      },
    ],
    closingNote:
      "Pulp and puree plants sell in bulk to beverage and food companies. Retail products need branding and distribution. Many plants run several fruits across the year to avoid idle months.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "250–500 kg/hour fruit input",
        basis: "1 shift, batch pulping, hot fill",
        bestFor: "FPOs, small brands",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Seasonal 2–3 shifts, continuous line",
        bestFor: "Regional processors",
      },
      {
        tier: "Large-scale",
        capacity: "10 tonnes/hour and above",
        basis: "Aseptic processing and filling",
        bestFor: "Bulk suppliers, exporters",
      },
    ],
    footnote:
      "Capacity is measured on fruit input. Pulp yield varies widely by fruit, for example roughly 50–70% for mango.",
  },
  investment: {
    heading: "Fruit Processing Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40 lakh–1.2 crore" },
      { tier: "Medium-scale", amount: "₹1.5–5 crore" },
      { tier: "Large-scale", amount: "₹10 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Wet processing hall, ripening room, stores" },
      { component: "Machinery", covers: "Washing, sorting, pulping, heating, filling" },
      { component: "Utilities", covers: "Boiler, water treatment, effluent treatment" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, trial runs" },
      { component: "Working capital", covers: "Seasonal fruit buying, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Aseptic lines sit at the top of the range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Fruit Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Fruit & Vegetable Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Washer and sorting conveyor", role: "Cleans and sorts produce", selection: "Fruit type" },
      { name: "Destoner or cutter", role: "Removes stones, cuts fruit", selection: "Fruit size" },
      { name: "Pulper and finisher", role: "Separates pulp from peel and seeds", selection: "Yield, screen size" },
      { name: "Steam kettle or heat exchanger", role: "Heats and preserves", selection: "Batch vs. continuous" },
      { name: "Evaporator (optional)", role: "Concentrates pulp or paste", selection: "Only for concentrates" },
      { name: "Filling machine", role: "Fills cans, bottles, pouches or aseptic bags", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: washing, sorting, pulping, heating and filling. Evaporators and aseptic systems belong to larger plants. A multi-fruit plant needs flexible pulpers.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Fruit Processing Process",
    split: 2,
    steps: [
      "Receiving",
      "ripening (if needed)",
      "washing",
      "sorting",
      "cutting or destoning",
      "pulping",
      "finishing",
      "heating or pasteurisation",
      "hot filling or aseptic filling",
      "cooling",
      "storage.",
    ],
    marginNote:
      "What matters most: fruit ripeness at processing, quick handling, correct heat treatment and acidity control. Peels and seeds are a large waste stream, so plan disposal or by-product use.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–5,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 30–75 kW connected load." },
      { label: "Water", value: "high usage for washing; plan treatment and recycling." },
      { label: "Effluent", value: "wet waste and wash water need an effluent plan." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Fruit is your biggest cost and is highly seasonal. You will buy a lot in a short window, so working capital and storage planning are critical. Other drivers: packaging, sugar, fuel and labour. Small units need 8–15 people in season.",
  },
  locations: {
    heading: "Where to Set Up a Fruit & Vegetable Processing Plant in India",
    split: 5,
    body: [
      "Processing plants must sit inside fruit and vegetable belts to cut losses. States worth comparing include ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      ", ",
      { text: "Himachal Pradesh", path: "locations/india/himachal-pradesh" },
      ", ",
      { text: "Punjab", path: "locations/india/punjab" },
      " and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and product standards for fruit products.",
      "Factory licence and boiler registration.",
      "Pollution control consent, given wet waste.",
      "Legal Metrology registration.",
      "APEDA registration if exporting.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Fruit Plant Project Moves",
    split: 4,
    steps: [
      "Crop and buyer study",
      "feasibility",
      "DPR and schemes",
      "layout and machinery",
      "procurement",
      "installation",
      "trials before the harvest season.",
    ],
    timelineNote: "Timing installation before harvest is critical; missing it can mean waiting a year.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Which fruits are available, and for how many months?",
      "Bulk pulp to industry, or your own brand?",
      "Can the plant run more than one crop to avoid idle months?",
      "Where will peels, seeds and wash water go?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Fruit Processing Plant",
    split: 6,
    items: [
      [
        { text: "Agricultural value addition", to: "agri" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Primary processing plant setup", to: "primary" },
        " for sorting and grading",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Process design and ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Fruit Processing Plant Setup",
    headingSplit: ["FAQs About Fruit", "Processing Plant Setup"],
    items: [
      {
        q: "How much does a small fruit processing unit cost?",
        a: "A small pulping and preservation unit typically needs ₹40 lakh to ₹1.2 crore excluding land. Aseptic filling and evaporators push costs much higher. A DPR confirms the right figure for your fruit and capacity.",
      },
      {
        q: "Can one plant process several fruits?",
        a: "Yes, and it usually should. Running mango, guava, papaya and tomato across seasons improves utilisation. Pulpers and filling machines need to suit each fruit's size and texture. A crop calendar helps plan capacity and working capital.",
      },
      {
        q: "What is aseptic processing?",
        a: "Sterilising pulp and filling it into sterile bags or drums without preservatives, so it stays stable for months at room temperature. It suits bulk supply but needs higher investment. Most small plants use hot filling instead.",
      },
      {
        q: "How do I manage fruit waste?",
        a: "Peels and seeds can become compost, animal feed or pectin raw material. Plan disposal and effluent treatment early, as pollution consent depends on it. Some by-products can even earn extra income.",
      },
      {
        q: "Can FPOs set up fruit processing plants?",
        a: "Yes. FPOs often start with grading and pulping near the growing area. Government schemes have supported such projects; we check current eligibility for your group. Starting near the farms reduces fruit damage and transport cost.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Fruit Processing Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Fruit Processing Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Fruit Plant Investment Assessment" },
      { lead: "Running a processing unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Fruit Processing Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Juice and pulp extraction plant",
        slug: "turnkey-food-plant-setup/juice-pulp-extraction-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "citrus",
        live: true,
      },
      {
        label: "Food dehydration plant",
        slug: "food-dehydration-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "leaf",
        live: true,
      },
      {
        label: "Frozen food plant",
        slug: "frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

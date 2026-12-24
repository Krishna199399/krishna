import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const foodDehydrationData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/food-dehydration-plant-setup",
    plantCode: "PLANT 21",
    categoryLabel: "Fruits & Vegetables",
    breadcrumbTitle: "Food Dehydration Plant",
    metaTitle: "Food Dehydration Plant Setup: Cost & Dryers - C2Ex",
    metaDescription:
      "Planning a food dehydration plant? See indicative setup cost, tray, belt and freeze dryer options, capacity, moisture control, licences and project steps.",
    keywords: [
      "food dehydration plant setup",
      "dehydrated vegetable plant",
      "fruit drying unit",
      "dehydration plant cost",
      "dehydrated food business investment",
      "food dehydrator machine",
      "freeze dryer for food",
      "belt dryer",
      "turnkey food dehydration plant",
    ],
    serviceType: "turnkey food dehydration plant",
    claudeSearch:
      "Planning a food dehydration plant? See indicative setup cost, tray, belt and freeze dryer options, capacity, moisture control, licences and project steps.",
    img: asset("img/1500382017468-9049fed747ef.jpg"),
    imgAlt: "Food Dehydration Plant Setup",
    icon: "leaf",
  },
  hero: {
    h1Top: "Food Dehydration Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Dried onion, garlic flakes, moringa powder, banana chips, freeze-dried fruit: drying turns perishable produce into light, long-life products that travel anywhere. The dryer you choose decides quality, cost and which markets you can serve. This page compares dryer options, machinery and indicative investment. C2Ex helps FPOs, entrepreneurs and processors plan dehydration plants.",
    ctaLabel: "Discuss Your Dehydration Plant Project",
  },
  productFamilies: {
    heading: "What Can a Dehydration Plant Make?",
    split: 3,
    items: [
      {
        name: "Dehydrated vegetables",
        desc: "onion, garlic, ginger, tomato, mixed vegetables.",
      },
      {
        name: "Dried fruits",
        desc: "mango, banana, pineapple, amla, fruit powders.",
      },
      {
        name: "Leaf and herb powders",
        desc: "moringa, curry leaf, mint, spinach.",
      },
      {
        name: "Freeze-dried products",
        desc: "premium fruits, ready meals, coffee (high investment).",
      },
      {
        name: "Ingredient powders",
        desc: "for soups, seasonings and premixes.",
      },
    ],
    closingNote:
      "Hot-air drying is affordable and suits most vegetables and herbs. Freeze drying keeps colour, shape and nutrients far better, but costs many times more to install and run.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–250 kg/hour",
        basis: "Tray or cabinet dryers, 1 shift",
        bestFor: "FPOs, rural enterprises",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 kg/hour",
        basis: "Multiple tray dryers or small belt dryer",
        bestFor: "Regional ingredient suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Continuous belt dryer or freeze dryer",
        bestFor: "Exporters, ingredient brands",
      },
    ],
    footnote:
      "Dried output is a fraction of fresh input: many vegetables give roughly 8–15% dry product by weight.",
  },
  investment: {
    heading: "Dehydration Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–75 lakh" },
      { tier: "Medium-scale", amount: "₹1–4 crore" },
      { tier: "Large-scale", amount: "₹10–40 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Prep area, dryer hall, dry packing room" },
      { component: "Machinery", covers: "Washing, cutting, blanching, drying, milling, packing" },
      { component: "Utilities", covers: "Heat source (biomass, gas, electric, solar), power" },
      { component: "Installation", covers: "Erection, drying trials" },
      { component: "Pre-operative", covers: "Licences, DPR, product trials" },
      { component: "Working capital", covers: "Seasonal produce, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Dehydration Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Food Dehydration",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Washer and peeler", role: "Cleans and peels produce", selection: "Produce type" },
      { name: "Slicer or dicer", role: "Cuts to uniform size", selection: "Even drying" },
      { name: "Blancher", role: "Stops enzyme browning", selection: "Vegetables" },
      { name: "Tray, belt or freeze dryer", role: "Removes moisture", selection: "Quality vs. cost" },
      { name: "Pulveriser and sifter", role: "Makes powders", selection: "Powder products" },
      { name: "Moisture analyser", role: "Checks final moisture", selection: "Quality control" },
      { name: "Packing machine", role: "Packs in moisture-proof bags", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: preparation, uniform cutting, the dryer and moisture-proof packing. Blanchers, pulverisers and sorters depend on products.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Dehydration Process",
    split: 1,
    steps: [
      "Receiving",
      "sorting",
      "washing",
      "peeling",
      "cutting",
      "pre-treatment (blanching or dipping)",
      "drying",
      "cooling",
      "milling (for powders)",
      "sorting",
      "moisture check",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: uniform cut size, correct drying temperature, final moisture (often under 5–8%) and moisture-proof packing. Re-absorbed moisture causes lumps and spoilage.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 20–50 kW connected load for electric dryers; less with biomass or gas." },
      { label: "Heat source", value: "biomass, LPG, electric or solar-assisted." },
      { label: "Dry room", value: "low-humidity area for packing." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Fresh produce is cheap in season, but you need a lot of it: 7–12 kg fresh for 1 kg dried in many cases. Energy is a major cost, so the heat source matters. A small unit typically needs 6–10 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Food Dehydration Plant in India",
    split: 6,
    body: [
      "Dehydration units should sit close to onion, garlic, fruit and vegetable belts. States worth comparing include ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      ", ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " and ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and local permissions.",
      "Pollution control consent, where applicable.",
      "APEDA registration for export.",
      "Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Dehydration Project Moves",
    split: 3,
    steps: [
      "Crop and buyer study",
      "drying trials",
      "feasibility",
      "DPR",
      "dryer selection and layout",
      "procurement",
      "installation",
      "production before harvest.",
    ],
    timelineNote: "Small units often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Bulk ingredients for industry, or retail packs?",
      "Which dryer gives the quality your buyers want?",
      "What is your cheapest reliable heat source?",
      "How many months a year will produce be available?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Dehydration Plant",
    split: 6,
    items: [
      [
        { text: "Agricultural value addition", to: "agri" },
        " and ",
        { text: "market research", to: "research" },
      ],
      [
        { text: "Process development", to: "process" },
        " and drying trials",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply dryers and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Dehydration Plant Setup",
    headingSplit: ["FAQs About Dehydration", "Plant Setup"],
    items: [
      {
        q: "How much does a small food dehydration unit cost?",
        a: "A small unit with tray or cabinet dryers typically needs ₹25–75 lakh excluding land. Belt dryers cost more, and freeze-drying plants run into crores. A DPR confirms your figure.",
      },
      {
        q: "Freeze dryer or hot-air dryer?",
        a: "Hot-air dryers are affordable and suit onions, herbs and most vegetables. Freeze dryers keep colour, shape and nutrients better and earn premium prices, but cost far more to buy and run.",
      },
      {
        q: "How much fresh produce makes 1 kg of dried product?",
        a: "Often 7–12 kg, depending on the crop's water content. Leafy greens need more; fruits with less water need less. This ratio strongly affects your cost per kilo, so test your crop before you buy a dryer.",
      },
      {
        q: "What moisture level should dried food have?",
        a: "Usually under 5–8%, depending on the product. Lower moisture means longer shelf life, as long as packing keeps moisture out. A moisture analyser helps you check every batch before packing.",
      },
      {
        q: "Is solar drying practical?",
        a: "Yes, for small units and FPOs in sunny regions. Solar-assisted dryers cut energy cost, though output depends on the weather. Many units combine solar with a backup heat source to keep drying times predictable.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Dehydration Plant?",
    split: 3,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Dehydration Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Dehydration Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Dehydration Plant Project" },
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
        label: "Fruit and vegetable processing plant",
        slug: "turnkey-food-plant-setup/fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
      {
        label: "Spice processing and premix plant",
        slug: "turnkey-food-plant-setup/spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

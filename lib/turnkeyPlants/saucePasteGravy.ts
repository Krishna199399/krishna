import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const saucePasteGravyData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/sauce-paste-gravy-plant-setup",
    plantCode: "PLANT 14",
    categoryLabel: "Fruits & Vegetables",
    breadcrumbTitle: "Sauce, Paste & Gravy Plant",
    metaTitle: "Sauce & Paste Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a sauce, ketchup, paste or gravy plant? See indicative setup cost, cooking and filling machinery, capacity, shelf life, licences and project steps.",
    keywords: [
      "sauce manufacturing plant setup",
      "ketchup manufacturing plant",
      "ginger garlic paste plant",
      "gravy manufacturing unit",
      "sauce plant cost",
      "sauce business investment",
      "sauce making machine",
      "paste filling machine",
      "turnkey sauce manufacturing plant",
    ],
    serviceType: "turnkey sauce manufacturing plant",
    claudeSearch:
      "Planning a sauce, ketchup, paste or gravy plant? See indicative setup cost, cooking and filling machinery, capacity, shelf life, licences and project steps.",
    img: asset("img/1604908176997-125f25cc6f3d.jpg"),
    imgAlt: "Sauce, Paste & Gravy Plant Setup",
    icon: "jar",
  },
  hero: {
    h1Top: "Sauce, Paste & Gravy Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Ketchup, chilli sauce, ginger-garlic paste, schezwan chutney, ready gravies: these products save time in homes and commercial kitchens, which is why demand keeps rising. The challenge is keeping taste, texture and safety stable for months. This page shows the products, machinery and indicative investment. C2Ex helps brands and entrepreneurs plan and build sauce plants.",
    ctaLabel: "Discuss Your Sauce Plant Project",
  },
  productFamilies: {
    heading: "What Can a Sauce & Paste Plant Make?",
    split: 3,
    items: [
      {
        name: "Table sauces",
        desc: "tomato ketchup, chilli sauce, soy-style sauces.",
      },
      {
        name: "Pastes",
        desc: "ginger, garlic, ginger-garlic, tamarind, chilli paste.",
      },
      {
        name: "Cooking gravies and bases",
        desc: "makhani, tikka, curry bases for HoReCa and retail.",
      },
      {
        name: "Chutneys and dips",
        desc: "mint, schezwan, mayonnaise-style dips.",
      },
    ],
    closingNote:
      "Acidic sauces like ketchup can be hot-filled safely. Low-acid gravies need retort or refrigeration. That one difference changes your machinery and investment.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–200 kg/hour",
        basis: "1 shift, steam kettles, semi-auto filling",
        bestFor: "Local brands, HoReCa supply",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 kg/hour",
        basis: "2 shifts, continuous cooking, auto filling",
        bestFor: "Regional brands, QSR supply",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Automated lines, multiple pack formats",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Filling format matters: sachets, bottles, jars and bulk pails run at very different speeds.",
  },
  investment: {
    heading: "Sauce Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40 lakh–1 crore" },
      { tier: "Medium-scale", amount: "₹2–5 crore" },
      { tier: "Large-scale", amount: "₹5 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Prep area, cooking hall, filling room" },
      { component: "Machinery", covers: "Grinding, cooking, homogenising, filling, sealing" },
      { component: "Utilities", covers: "Boiler, water, cooling" },
      { component: "Installation", covers: "Erection, piping, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, shelf-life trials" },
      { component: "Working capital", covers: "Tomato paste, spices, bottles, sachets" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Retort lines for low-acid gravies add cost. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Sauce Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Sauce Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Peeler and washer", role: "Prepares ginger, garlic, vegetables", selection: "Raw material" },
      { name: "Colloid mill or grinder", role: "Makes smooth paste", selection: "Texture required" },
      { name: "Steam-jacketed kettle with stirrer", role: "Cooks sauce", selection: "Batch size" },
      { name: "Homogeniser", role: "Gives smooth, stable texture", selection: "Emulsified sauces" },
      { name: "Filling machine", role: "Fills bottles, jars, sachets, pails", selection: "Pack format" },
      { name: "Capping and sealing", role: "Closes packs securely", selection: "Closure type" },
    ],
    summaryNote:
      "Essential: grinding, cooking and filling. Add a homogeniser for emulsified sauces and a retort for low-acid gravies.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Sauce Manufacturing Process",
    split: 2,
    steps: [
      "Receiving",
      "washing and peeling",
      "grinding",
      "cooking with ingredients",
      "acidity and consistency check",
      "homogenisation (if needed)",
      "hot filling",
      "sealing",
      "inverting or cooling",
      "labelling",
      "storage.",
    ],
    marginNote:
      "What matters most: pH control, cooking time, viscosity and fill temperature. These together decide shelf life without heavy preservatives.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–4,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 30–60 kW connected load." },
      { label: "Steam", value: "a boiler for kettles." },
      { label: "Hygiene", value: "washable walls and drains; garlic and onion odours need ventilation." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include tomato paste, ginger, garlic, chillies, vinegar, sugar, spices, oil and packaging. Tomato paste and packaging are often the biggest cost drivers. A small unit typically needs 8–12 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Sauce Plant in India",
    split: 5,
    body: [
      "Sauce plants sit best near tomato, chilli, ginger and garlic belts or near their HoReCa buyers. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      ", ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
      " and ",
      { text: "Haryana", path: "locations/india/haryana" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and product standards for sauces and pastes.",
      "Factory licence and boiler registration.",
      "Pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Sauce Plant Project Moves",
    split: 4,
    steps: [
      "Recipe and market study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "shelf-life trials and production.",
    ],
    timelineNote: "Small units often take 4–6 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Retail bottles, HoReCa pails or QSR sachets?",
      "Acidic sauces only, or low-acid gravies too?",
      "Can your recipe hold texture without separation?",
      "What shelf life do your buyers require?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Sauce Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "shelf-life improvement", to: "shelfLife" },
      ],
      [
        { text: "Reverse formulation", to: "reverse" },
        " of benchmark sauces",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "process development", to: "process" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Sauce Plant Setup",
    headingSplit: ["FAQs About Sauce", "Plant Setup"],
    items: [
      {
        q: "How much does a small sauce or paste unit cost?",
        a: "A small unit with steam kettles and semi-automatic filling typically needs ₹40 lakh to ₹1 crore excluding land. Automatic filling and retort processing push it higher. A DPR confirms the right figure.",
      },
      {
        q: "How long do ginger-garlic paste and ketchup last?",
        a: "With correct acidity, processing and packaging, many products reach 6–12 months. Actual shelf life depends on your recipe and must be validated through testing. Packaging and storage conditions also play a big role.",
      },
      {
        q: "Can I make sauces without preservatives?",
        a: "Often yes, using acidity, hot filling and good packaging. Low-acid gravies without preservatives usually need retort processing or refrigeration. Clean-label recipes need careful process control.",
      },
      {
        q: "Is HoReCa supply a good start?",
        a: "For many new units, yes. Restaurants and cloud kitchens buy in bulk packs, which simplifies packaging and gives steady volume while you build a retail brand. It also helps you refine recipes with chef feedback.",
      },
      {
        q: "Can one plant make sauces and pastes?",
        a: "Yes. Most equipment is shared, with careful cleaning between products. Separate prep areas help manage garlic and onion odours. A good cleaning schedule keeps flavours from mixing between batches.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Sauce Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Sauce Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Sauce Plant Investment Assessment" },
      { lead: "Running a food unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Sauce Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Spice processing and premix plant",
        slug: "turnkey-food-plant-setup/spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "crate",
        live: true,
      },
      {
        label: "Fruit and vegetable processing plant",
        slug: "turnkey-food-plant-setup/fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

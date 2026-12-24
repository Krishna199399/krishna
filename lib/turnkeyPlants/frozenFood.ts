import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const frozenFoodData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/frozen-food-plant-setup",
    plantCode: "PLANT 06",
    categoryLabel: "Dairy & Frozen",
    breadcrumbTitle: "Frozen Food Plant",
    metaTitle: "Frozen Food Plant Setup: Cost, IQF & Machinery - C2Ex",
    metaDescription:
      "Planning a frozen food plant? See indicative cost, IQF and blast freezing, cold storage and machinery for frozen snacks, vegetables and parathas.",
    keywords: [
      "frozen food plant setup",
      "frozen food manufacturing plant",
      "IQF plant setup",
      "frozen paratha plant",
      "frozen food plant cost",
      "frozen food business investment",
      "IQF freezer for frozen food",
      "blast freezer capacity",
      "turnkey frozen food plant",
    ],
    serviceType: "turnkey frozen food plant",
    claudeSearch:
      "Planning a frozen food plant? See indicative cost, IQF and blast freezing, cold storage and machinery for frozen snacks, vegetables and parathas.",
    img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
    imgAlt: "Frozen Food Plant Setup",
    icon: "carton",
  },
  hero: {
    h1Top: "Frozen Food Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Frozen samosas, nuggets, green peas, French fries, parathas and ready meals are filling freezers across Indian cities and Indian stores abroad. But a frozen food business lives or dies on one thing: the cold chain. This page covers all major frozen food lines, the freezing options, cold storage, locations and indicative investment. C2Ex helps entrepreneurs and manufacturers plan and build these plants.",
    ctaLabel: "Discuss Your Frozen Food Plant Project",
  },
  productFamilies: {
    heading: "What Can a Frozen Food Plant Make?",
    split: 3,
    items: [
      {
        name: "Frozen snacks",
        desc: "samosa, spring rolls, cutlets, nuggets, tikkis, momos.",
      },
      {
        name: "Frozen vegetables and fries",
        desc: "peas, sweet corn, mixed vegetables, French fries, potato wedges.",
      },
      {
        name: "Frozen breads",
        desc: "Malabar parotta, lachha and stuffed parathas, chapatis, naan, pizza bases.",
      },
      {
        name: "Frozen fruit and pulp",
        desc: "mango cubes, pulp blocks, berries.",
      },
      {
        name: "Frozen ready meals and desserts",
        desc: "curries, rice dishes, kulfi-style desserts.",
      },
    ],
    closingNote:
      "Vegetables mostly need blanching and IQF freezing. Snacks need forming, coating and often par-frying. Breads need dough sheeting and layering. Most plants start with one family and add others on a shared freezer and cold store.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day (or 500–1,000 parathas/hour)",
        basis: "1 shift, blast freezer, manual or semi-auto forming",
        bestFor: "Startups, HoReCa supply",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day (or 3,000–6,000 parathas/hour)",
        basis: "2 shifts, spiral or IQF freezer, forming or sheeting line",
        bestFor: "Regional brands, QSR supply",
      },
      {
        tier: "Large-scale",
        capacity: "20 tonnes/day and above",
        basis: "Automated lines, large IQF or tunnel freezer, big cold store",
        bestFor: "National and export brands",
      },
    ],
    footnote:
      "Freezer capacity, not forming speed, usually limits daily output. Size the freezer and cold store together.",
  },
  investment: {
    heading: "Frozen Food Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹75 lakh–2 crore" },
      { tier: "Medium-scale", amount: "₹8–15 crore" },
      { tier: "Large-scale", amount: "₹20–50 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Insulated panels, hygienic processing hall" },
      { component: "Machinery", covers: "Prep, blanching, forming or sheeting, frying, packing" },
      { component: "Refrigeration", covers: "Blast, spiral or IQF freezer, cold store, compressors" },
      { component: "Utilities", covers: "Power with backup, water, steam" },
      { component: "Installation", covers: "Erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Ingredients, packaging, frozen logistics" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, utilities, installation and initial working capital; excludes land and GST. Large IQF vegetable lines sit at the top of the range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Frozen Food Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Frozen Food Manufacturing",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Washer, peeler and blancher", role: "Prepares vegetables and potatoes", selection: "Product type" },
      { name: "Forming and coating line", role: "Shapes and breads snacks", selection: "Product shapes, coating" },
      {
        name: "Dough sheeter, layering and press line",
        role: "Makes parathas and flatbreads",
        selection: "Bread type, pieces per hour",
      },
      { name: "Par-fryer", role: "Pre-cooks snacks and fries", selection: "Oil management" },
      { name: "Blast, spiral or IQF freezer", role: "Freezes product fast", selection: "Capacity, product size" },
      { name: "Cold store at –18 °C or below", role: "Holds finished goods", selection: "Stock days needed" },
      { name: "Packing machine", role: "Packs frozen product", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: preparation, a fast freezer, cold storage and packing. Forming, sheeting and frying lines depend on your product list. Fast freezing protects texture, so do not cut corners on the freezer.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Frozen Food Manufacturing Process",
    split: 3,
    flows: [
      {
        label: "Snacks:",
        steps: [
          "preparation",
          "cooking fillings",
          "forming and coating",
          "par-frying",
          "pre-cooling",
          "freezing",
          "packing",
          "cold storage.",
        ],
      },
      {
        label: "Vegetables and fries:",
        steps: [
          "washing",
          "peeling and cutting",
          "blanching",
          "cooling",
          "IQF freezing",
          "packing",
          "cold storage.",
        ],
      },
      {
        label: "Parathas:",
        steps: [
          "mixing",
          "dividing",
          "sheeting and layering",
          "pressing",
          "(par-cooking)",
          "freezing",
          "stacking and packing",
          "cold storage.",
        ],
      },
    ],
    marginNote:
      "What matters most: speed through the freezer, hygiene in cooked zones and an unbroken –18 °C cold chain until the product reaches the customer.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small unit, including cold storage." },
      { label: "Power", value: "roughly 75–150 kW connected load, with backup generator." },
      { label: "Refrigeration", value: "freezer and cold room sized for 7–15 days of stock." },
      { label: "Water", value: "potable water for washing and blanching." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include vegetables, flour, potatoes, fat, paneer or meat, spices, oil, coatings and freezer-grade packaging. Electricity is a major cost driver, along with ingredients and frozen logistics. A small unit typically needs 10–20 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Frozen Food Plant in India",
    split: 5,
    body: [
      "Vegetable and fries plants sit near potato, pea and corn belts; snack and bread plants sit near city markets and reliable power. States worth comparing include ",
      { text: "Punjab", path: "locations/india/punjab" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      ", ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      ", ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " and ",
      { text: "Haryana", path: "locations/india/haryana" },
      " for the ",
      { text: "Delhi", path: "locations/india/delhi" },
      " NCR market. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and fire NOC.",
      "Pollution control consent.",
      "Legal Metrology registration.",
      "Export registrations and buyer certifications if exporting; meat products need extra approvals.",
    ],
    note: "We verify the current list for your state and products.",
  },
  projectMoves: {
    heading: "How a Frozen Food Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "recipe trials",
      "feasibility",
      "DPR and scheme check",
      "layout and refrigeration design",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Snacks, vegetables, breads or a mix?",
      "Do you have frozen distribution, or a partner for it?",
      "HoReCa, retail or export first?",
      "How reliable is power at your site?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Frozen Food Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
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
        "Freezer and layout planning through ",
        { text: "food processing plant setup", to: "plant" },
        ", plus ",
        { text: "turnkey execution", to: "turnkey" },
      ],
    ],
    note: "Refrigeration contractors and vendors supply equipment; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Frozen Food Plant Setup",
    headingSplit: ["FAQs About Frozen", "Food Plant Setup"],
    items: [
      {
        q: "How much does a small frozen food plant cost?",
        a: "A small frozen snacks or paratha unit typically needs ₹75 lakh to ₹2 crore excluding land. Freezer type, cold store size and automation drive the range. A DPR confirms the exact figure.",
      },
      {
        q: "IQF or blast freezer: which do I need?",
        a: "Blast freezers suit small batches and mixed products. IQF freezes pieces individually, which suits peas, corn and fries at higher volumes. Many plants start with a blast freezer and add IQF later.",
      },
      {
        q: "Can one plant make frozen snacks and parathas?",
        a: "Yes, with separate forming and sheeting areas sharing the freezer and cold store. Plan zones and freezer capacity for both from day one.",
      },
      {
        q: "How much cold storage should I plan?",
        a: "Most plants plan 7–15 days of finished-goods stock at –18 °C or below. Your distribution frequency is the best guide for sizing it.",
      },
      {
        q: "Is there export demand for Indian frozen foods?",
        a: "Yes, especially frozen breads and snacks for Indian communities abroad. Export needs registrations, buyer certifications and reliable frozen logistics.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Frozen Food Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Frozen Food Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Frozen Food Plant Investment Assessment" },
      { lead: "Running a food unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Frozen Food Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "Bakery and confectionery plant",
        slug: "turnkey-food-plant-setup/bakery-confectionery-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Fruit and vegetable processing plant",
        slug: "fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

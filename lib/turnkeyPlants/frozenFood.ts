import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const frozenFoodData: TurnkeyPlantData = {
  page: {
    slug: "frozen-food-plant-setup",
    plantCode: "PLANT 04",
    categoryLabel: "Dairy & Frozen",
    breadcrumbTitle: "Frozen Food Plant",
    metaTitle: "Frozen Food Plant Setup: Cost, IQF & Machinery - C2Ex",
    metaDescription:
      "Planning a frozen food plant? See indicative setup cost, IQF and blast freezer options, cold storage, capacity, licences and project steps for India.",
    keywords: [
      "frozen food plant setup",
      "frozen food manufacturing plant",
      "frozen snacks plant",
      "frozen food plant cost",
      "frozen food business investment",
      "IQF machine",
      "blast freezer for food plant",
      "turnkey frozen food plant",
    ],
    serviceType: "turnkey frozen food plant",
    claudeSearch:
      "Planning a frozen food plant? See indicative setup cost, IQF and blast freezer options, cold storage, capacity, licences and project steps for India.",
    img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
    imgAlt: "Frozen Food Plant Setup",
    icon: "carton",
  },
  hero: {
    h1Top: "Frozen Food Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Frozen samosas, nuggets, green peas and parathas are filling freezers across Indian cities. But a frozen food business lives or dies on one thing: the cold chain. This page explains the products, freezing options, cold storage and indicative investment for a frozen food plant. C2Ex helps entrepreneurs and manufacturers plan and build these plants.",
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
        name: "Frozen vegetables",
        desc: "peas, sweet corn, mixed vegetables, French fries.",
      },
      {
        name: "Frozen breads",
        desc: "parathas, chapatis, pizza bases (see our frozen paratha guide).",
      },
      {
        name: "Frozen ready meals and fruit",
        desc: "curries, mango pulp cubes, berries.",
      },
    ],
    closingNote:
      "Vegetables mostly need blanching and IQF freezing. Snacks need forming, coating and often par-frying before freezing. Many plants start with one family and add others.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, blast freezer, manual forming",
        bestFor: "Startups, HoReCa supply",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, spiral or IQF freezer, forming line",
        bestFor: "Regional brands, QSR supply",
      },
      {
        tier: "Large-scale",
        capacity: "20 tonnes/day and above",
        basis: "Automated lines, large IQF, cold store",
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
      { tier: "Medium-scale", amount: "₹4–10 crore" },
      { tier: "Large-scale", amount: "₹20–50 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Insulated panels, hygienic processing hall" },
      { component: "Machinery", covers: "Prep, forming, frying, freezing, packing" },
      { component: "Refrigeration", covers: "Blast or IQF freezer, cold store, compressors" },
      { component: "Utilities", covers: "Power with backup, water, steam" },
      { component: "Installation", covers: "Erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Ingredients, packaging, cold chain logistics" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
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
      { name: "Vegetable washer and blancher", role: "Cleans and blanches produce", selection: "Product type" },
      { name: "Forming machine", role: "Shapes samosa, nuggets, tikkis", selection: "Product shapes" },
      { name: "Batter and breading line", role: "Coats snacks", selection: "Coating type" },
      { name: "Par-fryer", role: "Pre-cooks and sets coating", selection: "Oil management" },
      { name: "Blast freezer, spiral or IQF", role: "Freezes product fast", selection: "Capacity, product size" },
      { name: "Cold storage at –18 °C or below", role: "Holds finished goods", selection: "Stock days needed" },
      { name: "Packing machine", role: "Packs frozen product", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: preparation, a fast freezer, cold storage and packing. Forming, coating and frying lines depend on your product list. Fast freezing protects texture, so do not cut corners on the freezer.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Frozen Food Manufacturing Process",
    split: 3,
    steps: [
      "Receiving",
      "washing and preparation",
      "blanching or cooking",
      "forming and coating",
      "par-frying (if needed)",
      "pre-cooling",
      "fast freezing",
      "packing",
      "cold storage at –18 °C",
      "frozen dispatch.",
    ],
    marginNote:
      "What matters most: speed through the freezer, hygiene in the cooked zone and an unbroken cold chain until the product reaches the customer.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small unit, including cold storage." },
      { label: "Power", value: "roughly 75–150 kW connected load, with backup generator." },
      { label: "Refrigeration", value: "blast freezer and cold room sized for 7–15 days of stock." },
      { label: "Water", value: "potable water for washing and blanching." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include vegetables, flour, potatoes, meat or paneer, spices, oil, coatings and freezer-grade packaging. Electricity is a major cost driver, along with ingredients and cold chain logistics. A small unit typically needs 10–20 people per shift, mostly in forming.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and fire NOC.",
      "Pollution control consent.",
      "Legal Metrology registration.",
      "Export registrations if exporting; meat products need extra approvals.",
    ],
    note: "We verify the current list for your state and products.",
  },
  projectMoves: {
    heading: "How a Frozen Food Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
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
      "Do you have frozen distribution, or a partner for it?",
      "Is your target market HoReCa, retail or export?",
      "Can you keep the cold store reasonably full?",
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
        " for frozen snacks",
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
        a: "A small frozen snacks unit typically needs ₹75 lakh to ₹2 crore excluding land. Freezer type, cold store size and automation drive the range. A DPR confirms the exact figure for your products.",
      },
      {
        q: "IQF or blast freezer: which do I need?",
        a: "Blast freezers suit small batches and mixed products. IQF freezes pieces individually, which suits peas, corn and fries at higher volumes. Your product and capacity decide the choice. Many plants start with a blast freezer and add IQF as volumes grow.",
      },
      {
        q: "How much cold storage should I plan?",
        a: "Most plants plan 7–15 days of finished-goods stock at –18 °C or below. Too little limits production; too much ties up capital and power. Your distribution frequency is the best guide for sizing it.",
      },
      {
        q: "Is power backup necessary?",
        a: "Yes. A power failure can spoil an entire cold store. Plan a generator sized for freezers and cold rooms, and monitor temperatures continuously. Alarms and remote temperature monitoring add a cheap layer of protection.",
      },
      {
        q: "Can I start with HoReCa supply before retail?",
        a: "Many frozen snack brands do exactly this. Hotels and cloud kitchens buy in bulk with simpler packaging, which helps you stabilise production before retail launch. It also gives quick feedback on taste and portion size.",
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
        label: "Frozen paratha plant",
        slug: "frozen-paratha-plant-setup",
        img: asset("img/1568901346375-23c9450c58cd.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "Fruit and vegetable processing plant",
        slug: "fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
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

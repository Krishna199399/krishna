import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const frozenParathaData: TurnkeyPlantData = {
  page: {
    slug: "frozen-paratha-plant-setup",
    plantCode: "PLANT 25",
    categoryLabel: "Dairy & Frozen",
    breadcrumbTitle: "Frozen Paratha Plant",
    metaTitle: "Frozen Paratha Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a frozen paratha or chapati plant? See indicative setup cost, sheeting, cooking and freezing machinery, capacity in pieces per hour and steps.",
    keywords: [
      "frozen paratha plant setup",
      "frozen chapati manufacturing plant",
      "flatbread production line",
      "frozen paratha plant cost",
      "frozen paratha business investment",
      "paratha making machine",
      "chapati making machine capacity",
      "turnkey frozen paratha plant",
    ],
    serviceType: "turnkey frozen paratha plant",
    claudeSearch:
      "Planning a frozen paratha or chapati plant? See indicative setup cost, sheeting, cooking and freezing machinery, capacity in pieces per hour and steps.",
    img: asset("img/1568901346375-23c9450c58cd.jpg"),
    imgAlt: "Frozen Paratha & Flatbread Plant Setup",
    icon: "bowl",
  },
  hero: {
    h1Top: "Frozen Paratha & Flatbread Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Malabar parotta, lachha paratha, aloo paratha and ready chapatis now fill freezers in India and Indian stores abroad. The product looks simple, but making thousands of flaky, consistent parathas an hour takes the right dough, sheeting and freezing. This page explains the options, machinery and indicative investment. C2Ex helps entrepreneurs and food brands plan flatbread plants.",
    ctaLabel: "Discuss Your Frozen Paratha Plant Project",
  },
  productFamilies: {
    heading: "What Can a Frozen Paratha Plant Make?",
    split: 4,
    items: [
      {
        name: "Layered parathas",
        desc: "Malabar parotta, lachha paratha.",
      },
      {
        name: "Stuffed parathas",
        desc: "aloo, gobi, paneer, methi.",
      },
      {
        name: "Plain flatbreads",
        desc: "chapati, roti, phulka.",
      },
      {
        name: "Other breads",
        desc: "naan, kulcha, tortilla-style wraps.",
      },
      {
        name: "Formats",
        desc: "raw frozen (cook at home) or par-cooked frozen (heat and eat).",
      },
    ],
    closingNote:
      "Raw frozen parathas keep a fresh-cooked taste at home. Par-cooked products are faster for consumers and HoReCa but need a cooking line before freezing.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500–1,000 pieces/hour",
        basis: "1 shift, semi-auto sheeting, manual layering, blast freezer",
        bestFor: "New brands, HoReCa",
      },
      {
        tier: "Medium-scale",
        capacity: "3,000–6,000 pieces/hour",
        basis: "2 shifts, automatic line, spiral freezer",
        bestFor: "Regional and export brands",
      },
      {
        tier: "Large-scale",
        capacity: "10,000–20,000 pieces/hour",
        basis: "Fully automated lines, large spiral or tunnel freezer",
        bestFor: "National brands, exporters",
      },
    ],
    footnote:
      "Stuffed parathas run slower than plain ones because filling and sealing take extra time.",
  },
  investment: {
    heading: "Frozen Paratha Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹4–10 crore" },
      { tier: "Large-scale", amount: "₹20–40 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Dough room, forming hall, freezer, cold store" },
      { component: "Machinery", covers: "Mixing, dividing, sheeting, layering, pressing, cooking" },
      { component: "Refrigeration", covers: "Blast or spiral freezer, cold storage at –18 °C" },
      { component: "Utilities", covers: "Power backup, water, compressed air" },
      { component: "Installation", covers: "Line erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Flour, fat, fillings, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Frozen Paratha Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Frozen Paratha Production",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Spiral or planetary dough mixer", role: "Mixes dough", selection: "Batch size" },
      { name: "Dough divider and rounder", role: "Makes equal dough balls", selection: "Piece weight" },
      { name: "Sheeter and layering unit", role: "Creates flaky layers", selection: "Paratha type" },
      { name: "Stuffing and encrusting machine", role: "Fills stuffed parathas", selection: "Stuffed range" },
      { name: "Press and film interleaver", role: "Shapes and separates pieces", selection: "Stacking" },
      { name: "Cooking or toasting line", role: "Par-cooks product", selection: "Par-cooked range" },
      { name: "Freezer and packing", role: "Freezes and packs stacks", selection: "Pieces per hour" },
    ],
    summaryNote:
      "Essential: mixer, divider, sheeting and pressing, freezer and packing. Layering, stuffing and cooking units depend on the product range.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Frozen Paratha Process",
    split: 2,
    steps: [
      "Flour and ingredient weighing",
      "mixing",
      "resting",
      "dividing and rounding",
      "sheeting and layering (or stuffing)",
      "pressing",
      "film interleaving",
      "par-cooking (if needed)",
      "cooling",
      "freezing",
      "stacking and packing",
      "cold storage.",
    ],
    marginNote:
      "What matters most: dough consistency, layer formation, uniform piece weight and fast freezing. Slow freezing damages texture and causes pieces to stick.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small unit, including cold store." },
      { label: "Power", value: "roughly 75–150 kW connected load, with backup." },
      { label: "Refrigeration", value: "freezer sized to the line's pieces per hour." },
      { label: "Hygiene", value: "filling areas need careful temperature and hygiene control." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Main inputs are wheat flour (atta or maida), fat or ghee, salt, fillings and interleaving film and packaging. Fat and power are big cost drivers, along with frozen logistics. A small unit typically needs 10–20 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and fire NOC.",
      "Pollution control consent.",
      "Legal Metrology registration.",
      "Export registrations and buyer certifications if exporting.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Frozen Paratha Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "recipe trials",
      "feasibility",
      "DPR",
      "line and freezer design",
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
      "Raw frozen or par-cooked?",
      "Domestic retail, HoReCa or export?",
      "How will you distribute frozen stock?",
      "Is your recipe ready for machine sheeting?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Frozen Paratha Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "shelf-life improvement", to: "shelfLife" },
      ],
      [
        { text: "Market feasibility", to: "feasibility" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Line and freezer planning through ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and refrigeration; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Frozen Paratha Plant Setup",
    headingSplit: ["FAQs About Frozen Paratha", "Plant Setup"],
    items: [
      {
        q: "How much does a small frozen paratha plant cost?",
        a: "A small semi-automatic unit making 500–1,000 pieces per hour typically needs ₹50 lakh to ₹1.5 crore excluding land. Automation and freezer size drive the range. A DPR confirms your figure.",
      },
      {
        q: "Raw frozen or par-cooked: which sells better?",
        a: "Raw frozen parathas are popular in retail because they taste freshly made. Par-cooked products suit HoReCa and convenience buyers. Many brands offer both. Your target channel should decide the first product.",
      },
      {
        q: "Can one line make plain and stuffed parathas?",
        a: "Yes, with a stuffing or encrusting unit added. Stuffed products run slower and need extra hygiene control for fillings. Many plants start with plain parathas and add stuffed variants.",
      },
      {
        q: "What shelf life do frozen parathas have?",
        a: "Often 6–12 months at –18 °C, depending on recipe and packaging. Shelf life must be validated through testing before launch. The cold chain must hold –18 °C all the way to the customer.",
      },
      {
        q: "Is there export demand?",
        a: "Yes. Indian frozen breads sell to Indian communities abroad. Export needs suitable registrations, buyer certifications and reliable frozen logistics. Gulf, UK, US and Canada are common markets.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Frozen Paratha Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Frozen Paratha Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Frozen Paratha Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Frozen Paratha Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Frozen food plant",
        slug: "frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
        live: true,
      },
      {
        label: "Bakery and biscuit plant",
        slug: "bakery-biscuit-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "RTE and RTC food plant",
        slug: "rte-rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "crate",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const bakeryBiscuitData: TurnkeyPlantData = {
  page: {
    slug: "bakery-biscuit-plant-setup",
    plantCode: "PLANT 07",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Bakery & Biscuit Plant",
    metaTitle: "Bakery & Biscuit Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a bakery or biscuit plant? See indicative setup cost, ovens and machinery, capacity, factory space, licences and project steps for India.",
    keywords: [
      "biscuit manufacturing plant setup",
      "bakery manufacturing plant",
      "cookies manufacturing unit",
      "biscuit plant cost",
      "bakery business investment",
      "biscuit making machine",
      "tunnel oven",
      "bakery production line",
      "turnkey biscuit plant",
    ],
    serviceType: "turnkey biscuit plant",
    claudeSearch:
      "Planning a bakery or biscuit plant? See indicative setup cost, ovens and machinery, capacity, factory space, licences and project steps for India.",
    img: asset("img/1509440159596-0249088772ff.jpg"),
    imgAlt: "Bakery & Biscuit Plant Setup",
    icon: "wheat",
  },
  hero: {
    h1Top: "Bakery & Biscuit Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Biscuits, cookies, rusk and bread are in almost every Indian home, which makes the market big but competitive. Winning needs the right product, the right oven and tight cost control. This page shows the products, machinery and indicative investment for a bakery or biscuit plant. C2Ex helps entrepreneurs and food brands plan and set up these plants.",
    ctaLabel: "Discuss Your Bakery Plant Project",
  },
  productFamilies: {
    heading: "What Can a Bakery & Biscuit Plant Make?",
    split: 3,
    items: [
      {
        name: "Biscuits",
        desc: "glucose, marie, cream, crackers.",
      },
      {
        name: "Cookies",
        desc: "butter, nankhatai, millet and multigrain cookies.",
      },
      {
        name: "Rusk and toast",
        desc: "a strong regional category.",
      },
      {
        name: "Bread and buns",
        desc: "daily fresh products with short shelf life.",
      },
      {
        name: "Cakes and muffins",
        desc: "packaged cakes with longer shelf life.",
      },
    ],
    closingNote:
      "Biscuits and cookies keep for months and travel far. Bread and buns sell within days and need local distribution. That difference shapes your whole business model.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, rotary rack ovens",
        bestFor: "Local bakery brands",
      },
      {
        tier: "Medium-scale",
        capacity: "1–3 tonnes/day",
        basis: "2 shifts, semi-auto cookie line",
        bestFor: "Regional and private label",
      },
      {
        tier: "Large-scale",
        capacity: "1–2 tonnes/hour",
        basis: "Continuous tunnel oven line",
        bestFor: "National biscuit brands",
      },
    ],
    footnote:
      "Oven capacity sets your output. A tunnel oven runs continuously, while rack ovens work in batches.",
  },
  investment: {
    heading: "Biscuit Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹30–80 lakh" },
      { tier: "Medium-scale", amount: "₹2–6 crore" },
      { tier: "Large-scale", amount: "₹20–60 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Mixing, forming, baking, cooling and packing areas" },
      { component: "Machinery", covers: "Mixers, moulders, ovens, coolers, packing" },
      { component: "Utilities", covers: "Power, gas or diesel for ovens, compressed air" },
      { component: "Installation", covers: "Oven erection, line alignment" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      { component: "Working capital", covers: "Flour, sugar, fat, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Bakery Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Biscuit & Bakery Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Dough mixer", role: "Mixes flour, fat, sugar and water", selection: "Batch size, dough type" },
      {
        name: "Rotary moulder or wire-cut machine",
        role: "Shapes biscuits and cookies",
        selection: "Hard vs. soft dough",
      },
      { name: "Sheeter and laminator", role: "Forms crackers and puff dough", selection: "Product type" },
      { name: "Oven (rack or tunnel)", role: "Bakes the product", selection: "Capacity, fuel" },
      { name: "Cooling conveyor", role: "Cools before packing", selection: "Line length" },
      { name: "Packing machine", role: "Flow-wraps or packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: mixer, forming machine, oven, cooling and packing. Cream biscuits add a sandwiching machine; bread adds a proofer and slicer.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Biscuit Manufacturing Process",
    split: 2,
    steps: [
      "Ingredient weighing",
      "mixing",
      "dough resting (if needed)",
      "forming",
      "baking",
      "oil spraying or sandwiching (if needed)",
      "cooling",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: consistent dough, even baking temperature and full cooling before packing. Packing warm biscuits traps moisture and ruins crispness.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      {
        label: "Space",
        value: "about 2,000–4,000 sq. ft. for a small unit; tunnel-oven lines need long halls.",
      },
      { label: "Power", value: "roughly 30–60 kW connected load, plus oven fuel." },
      { label: "Fuel", value: "LPG, PNG, diesel or electric ovens." },
      { label: "Ventilation", value: "heat extraction around ovens keeps the floor workable." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Main inputs are wheat flour, sugar, vegetable fat or butter, milk solids, leavening agents and packaging film. Fat, sugar and packaging are the biggest cost drivers. A small unit typically needs 8–15 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and fire NOC.",
      "Pollution control consent, where applicable.",
      "Legal Metrology registration.",
      "GST and Udyam registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Bakery Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "feasibility",
      "DPR",
      "layout and oven selection",
      "procurement",
      "installation",
      "recipe trials and production.",
    ],
    timelineNote: "Small plants usually take 4–6 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Long shelf-life biscuits or daily fresh bread?",
      "Can you compete on price with large brands, or will you target a niche?",
      "Is your recipe stable at machine scale?",
      "How will you reach retailers?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Bakery Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "business opportunity identification", to: "opportunity" },
      ],
      [
        { text: "Food product development", to: "npd" },
        " for cookies, millet and better-for-you biscuits",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and machinery planning",
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through trials",
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Bakery & Biscuit Plant Setup",
    headingSplit: ["FAQs About Bakery &", "Biscuit Plant Setup"],
    items: [
      {
        q: "How much does a small biscuit or cookie unit cost?",
        a: "A small unit with rack ovens typically needs ₹30–80 lakh excluding land. Semi-automatic cookie lines cost more, and tunnel-oven biscuit lines run into crores. A DPR confirms the right figure.",
      },
      {
        q: "Rack oven or tunnel oven?",
        a: "Rack ovens suit small batches and varied products. Tunnel ovens suit high, steady volumes of a few products. Most new businesses start with rack ovens and move to tunnel ovens later.",
      },
      {
        q: "Can I make millet or healthy biscuits?",
        a: "Yes, and it is a growing niche. These recipes behave differently from wheat dough, so they need product development and trial bakes before scaling. Shelf-life and texture checks are especially important here.",
      },
      {
        q: "What shelf life do biscuits have?",
        a: "Typically 6–9 months with good packaging, but it depends on fat type, moisture and pack. We validate shelf life through testing before launch. Moisture-barrier packaging is the single biggest factor.",
      },
      {
        q: "How much space does a bakery plant need?",
        a: "A small unit needs about 2,000–4,000 sq. ft. Continuous biscuit lines need long halls, sometimes over 100 metres, so building shape matters as much as size. Plan the building around the oven, not the other way round.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Bakery Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Bakery Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Bakery Plant Investment Assessment" },
      { lead: "Running a bakery?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Bakery Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Millet processing plant",
        slug: "millet-processing-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Chocolate and confectionery plant",
        slug: "chocolate-confectionery-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "bean",
        live: true,
      },
      {
        label: "Food premix plant",
        slug: "food-premix-ingredient-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "jar",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const bakeryConfectioneryData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/bakery-confectionery-plant-setup",
    plantCode: "PLANT 07",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Bakery & Confectionery Plant",
    metaTitle: "Bakery & Confectionery Plant Setup Cost - C2Ex",
    metaDescription:
      "Planning a biscuit, cookie, rusk, bread or cake plant? See indicative cost, ovens and bakery machinery, capacity, licences, locations and project steps.",
    keywords: [
      "bakery and confectionery plant setup",
      "biscuit manufacturing plant setup",
      "bakery manufacturing plant",
      "bakery plant cost",
      "biscuit business investment",
      "biscuit making machine",
      "bakery oven capacity",
      "turnkey bakery plant",
    ],
    serviceType: "turnkey bakery plant",
    claudeSearch:
      "Planning a biscuit, cookie, rusk, bread or cake plant? See indicative cost, ovens and bakery machinery, capacity, licences, locations and project steps.",
    img: asset("img/1509440159596-0249088772ff.jpg"),
    imgAlt: "Bakery & Confectionery Plant Setup",
    icon: "wheat",
  },
  hero: {
    h1Top: "Bakery & Confectionery Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Biscuits, cookies, rusk, bread, cakes and pastries are in almost every Indian home, which makes the market big but competitive. Winning needs the right product, the right oven and tight cost control. This page shows the bakery and flour-confectionery lines, machinery, locations and indicative investment. C2Ex helps entrepreneurs and food brands plan and set up these plants.",
    ctaLabel: "Discuss Your Bakery Plant Project",
  },
  productFamilies: {
    heading: "What Can a Bakery & Confectionery Plant Make?",
    split: 4,
    items: [
      { name: "Biscuits", desc: "glucose, marie, cream, crackers." },
      { name: "Cookies", desc: "butter, nankhatai, millet and multigrain cookies." },
      { name: "Rusk and toast", desc: "a strong regional category." },
      { name: "Bread and buns", desc: "daily fresh products with short shelf life." },
      { name: "Cakes, muffins and pastries", desc: "packaged cakes, cream rolls, puffs." },
    ],
    closingNote:
      "Biscuits and cookies keep for months and travel far. Bread and buns sell within days and need local distribution. That difference shapes your whole business model. For chocolates, candies and gummies, see our nutraceutical gummies, candies and chocolates plant guide.",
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
        basis: "2 shifts, semi-auto cookie or cake line",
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
    heading: "Bakery Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹30–80 lakh" },
      { tier: "Medium-scale", amount: "₹2–8 crore" },
      { tier: "Large-scale", amount: "₹15 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Mixing, forming, baking, cooling and packing areas" },
      { component: "Machinery", covers: "Mixers, moulders, sheeters, ovens, coolers, packing" },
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
    heading: "Machinery Required for Bakery & Confectionery",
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
      { name: "Depositor", role: "Fills cake and muffin moulds", selection: "Product range" },
      { name: "Oven (rack or tunnel)", role: "Bakes the product", selection: "Capacity, fuel" },
      { name: "Cooling conveyor", role: "Cools before packing", selection: "Line length" },
      { name: "Packing machine", role: "Flow-wraps or packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: mixer, forming machine, oven, cooling and packing. Cream biscuits add a sandwiching machine; bread adds a proofer and slicer; cakes add a depositor.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Bakery Manufacturing Process",
    split: 2,
    steps: [
      "Ingredient weighing",
      "mixing",
      "dough resting (if needed)",
      "forming or depositing",
      "baking",
      "oil spraying, creaming or sandwiching (if needed)",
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
  locations: {
    heading: "Where to Set Up a Bakery Plant in India",
    split: 5,
    body: [
      "Bakery plants are best close to their markets because volumes are bulky and margins thin. States worth comparing include ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      ", ",
      { text: "Haryana", path: "locations/india/haryana" },
      ", ",
      { text: "Delhi", path: "locations/india/delhi" },
      ", ",
      { text: "Punjab", path: "locations/india/punjab" },
      ", ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " and ",
      { text: "Kerala", path: "locations/india/kerala" },
      ", where bakery is a district focus product in several districts. Each state page lists raw materials, food parks and schemes.",
    ],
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
      "Long shelf-life biscuits or daily fresh bread and cakes?",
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
        "Oven, line and layout planning through ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through trials",
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Bakery & Confectionery Plant Setup",
    headingSplit: ["FAQs About Bakery &", "Confectionery Plant Setup"],
    items: [
      {
        q: "How much does a small bakery unit cost?",
        a: "A small unit typically needs ₹30–80 lakh excluding land. Oven type, automation and product range drive the range. A DPR confirms your exact figure.",
      },
      {
        q: "Rack oven or tunnel oven?",
        a: "Rack ovens suit small batches and many products. Tunnel ovens suit continuous, high-volume biscuit production. Start with what your sales can absorb.",
      },
      {
        q: "Can one plant make biscuits and cakes?",
        a: "Yes, if the layout separates dough forming from cake depositing and both share the oven and packing. Plan it from day one.",
      },
      {
        q: "How do I keep biscuits crisp on the shelf?",
        a: "Bake to the right moisture, cool fully before packing and use barrier packaging. Shelf-life testing confirms the result.",
      },
      {
        q: "What shelf life do biscuits have?",
        a: "Many biscuits and cookies last 6–12 months with the right packaging and storage. Shelf life must be validated through testing before launch.",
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
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Bakery Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Nutraceutical gummies, candies and chocolates plant",
        slug: "turnkey-food-plant-setup/nutraceutical-gummies-candies-chocolates-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "bean",
        live: true,
      },
      {
        label: "Frozen food plant",
        slug: "frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
        live: true,
      },
      {
        label: "Millet processing plant",
        slug: "millet-processing-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

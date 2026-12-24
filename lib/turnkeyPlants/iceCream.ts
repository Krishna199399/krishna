import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const iceCreamData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/ice-cream-plant-setup",
    plantCode: "PLANT 15",
    categoryLabel: "Dairy & Frozen",
    breadcrumbTitle: "Ice Cream Plant",
    metaTitle: "Ice Cream Plant Setup: Cost, Machinery & Capacity - C2Ex",
    metaDescription:
      "Planning an ice cream plant? See indicative setup cost by litres per day, freezing and hardening machinery, cold chain, licences and project steps.",
    keywords: [
      "ice cream manufacturing plant setup",
      "ice cream plant",
      "ice cream factory setup",
      "ice cream plant cost",
      "ice cream business investment",
      "ice cream making machine",
      "continuous freezer",
      "ice cream plant capacity",
      "turnkey ice cream plant",
    ],
    serviceType: "turnkey ice cream plant",
    claudeSearch:
      "Planning an ice cream plant? See indicative setup cost by litres per day, freezing and hardening machinery, cold chain, licences and project steps.",
    img: asset("img/1556911220-e15b29be8c8f.jpg"),
    imgAlt: "Ice Cream Plant Setup",
    icon: "cup",
  },
  hero: {
    h1Top: "Ice Cream Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Ice cream is a summer-driven, cold-chain business. You make it in a plant, but you win or lose it in the freezer at the shop. This page explains the products, capacities, machinery and indicative investment for an ice cream plant, and what to plan beyond the factory. C2Ex helps dairy businesses and entrepreneurs plan and build ice cream plants.",
    ctaLabel: "Discuss Your Ice Cream Plant Project",
  },
  productFamilies: {
    heading: "What Can an Ice Cream Plant Make?",
    split: 3,
    items: [
      {
        name: "Bulk packs and tubs",
        desc: "family packs, party packs.",
      },
      {
        name: "Cups and cones",
        desc: "single-serve impulse products.",
      },
      {
        name: "Stick products",
        desc: "kulfi, candies, chocobars.",
      },
      {
        name: "Frozen desserts",
        desc: "made with vegetable fat, labelled differently from ice cream.",
      },
    ],
    closingNote:
      "Ice cream (milk fat) and frozen dessert (vegetable fat) use similar machinery but have different FSSAI standards and labels. Stick products and cones need their own moulding or filling equipment.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 litres/day",
        basis: "1 shift, batch freezers, manual filling",
        bestFor: "Local brands, parlours",
      },
      {
        tier: "Medium-scale",
        capacity: "1,000–1,500 litres/day",
        basis: "2 shifts, continuous freezer, cup filling",
        bestFor: "Regional brands",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/day",
        basis: "Multiple continuous freezers, stick and cone lines",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Ice cream volume includes air (overrun). Mix volume is lower than finished volume.",
  },
  investment: {
    heading: "Ice Cream Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹2–4 crore" },
      { tier: "Large-scale", amount: "₹8 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Mix room, freezing hall, hardening room, cold store" },
      { component: "Machinery", covers: "Pasteurising, homogenising, ageing, freezing, filling" },
      { component: "Refrigeration", covers: "Hardening tunnel or room, cold store at –25 °C" },
      { component: "Utilities", covers: "Power backup, boiler, water" },
      { component: "Installation", covers: "Erection, refrigeration commissioning" },
      { component: "Working capital", covers: "Milk solids, sugar, flavours, packaging, freezers for retailers" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, refrigeration, utilities, installation and initial working capital; excludes land, distribution vehicles, retail freezers and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an Ice Cream Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Ice Cream Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Mix tank and pasteuriser", role: "Blends and heat-treats mix", selection: "Batch size" },
      { name: "Homogeniser", role: "Smooths fat globules", selection: "Texture" },
      { name: "Ageing vats", role: "Hold mix at 4 °C for hours", selection: "Number of flavours" },
      { name: "Batch or continuous freezer", role: "Freezes mix and adds air", selection: "Capacity, overrun" },
      { name: "Filling machine", role: "Fills cups, cones, tubs", selection: "Pack format" },
      { name: "Stick or kulfi moulding unit", role: "Makes stick products", selection: "Product range" },
      { name: "Hardening tunnel or room", role: "Deep-freezes product", selection: "Throughput" },
    ],
    summaryNote:
      "Essential: pasteuriser, homogeniser, ageing vats, freezer, filling and hardening. Stick, cone and extrusion lines are added by product.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Ice Cream Manufacturing Process",
    split: 2,
    steps: [
      "Mix preparation",
      "pasteurisation",
      "homogenisation",
      "cooling and ageing",
      "flavouring",
      "freezing",
      "filling",
      "hardening at –30 °C or below",
      "cold storage",
      "frozen distribution.",
    ],
    marginNote:
      "What matters most: mix formulation, overrun control, quick hardening and an unbroken cold chain. Melting and refreezing creates ice crystals and a gritty texture.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–4,000 sq. ft. for a small unit, including cold store." },
      { label: "Power", value: "roughly 50–100 kW connected load, with full backup." },
      { label: "Refrigeration", value: "hardening and cold storage are major investments." },
      { label: "Hygiene", value: "dairy-grade hygiene and CIP as you grow." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include milk, cream, milk powder, sugar, stabilisers, flavours and packaging. Electricity and cold chain logistics are big ongoing costs. Sales peak sharply in summer, so plan cash flow for slow months. A small unit typically needs 8–15 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an Ice Cream Plant in India",
    split: 5,
    body: [
      "Ice cream plants need reliable milk supply and a short cold chain to their market. States worth comparing include ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      " and ",
      { text: "Punjab", path: "locations/india/punjab" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence; ice cream and frozen dessert standards.",
      "Factory licence and fire NOC.",
      "Pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an Ice Cream Project Moves",
    split: 4,
    steps: [
      "Market and product study",
      "feasibility",
      "DPR",
      "layout and refrigeration design",
      "procurement",
      "installation",
      "recipe trials and production.",
    ],
    timelineNote: "Aim to finish before summer; small plants often take 5–8 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Do you have, or can you fund, freezers at retailers?",
      "Ice cream or frozen dessert positioning?",
      "How will you manage winter sales?",
      "Is power at your site reliable?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an Ice Cream Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " for ice cream and frozen dessert mixes",
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Plant and refrigeration planning with our ",
        { text: "dairy consulting", consultant: "dairy" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and refrigeration; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Ice Cream Plant Setup",
    headingSplit: ["FAQs About Ice Cream", "Plant Setup"],
    items: [
      {
        q: "How much does a small ice cream plant cost?",
        a: "A small unit making 200–500 litres per day typically needs ₹50 lakh to ₹1.5 crore excluding land. Hardening and cold storage are big parts of it. A DPR confirms the figure for your products.",
      },
      {
        q: "What is the difference between ice cream and frozen dessert?",
        a: "Ice cream uses milk fat; frozen dessert uses vegetable fat. Both are allowed, but FSSAI requires clear and correct labelling for each. Your choice affects cost, taste and positioning on the shelf.",
      },
      {
        q: "What is overrun?",
        a: "The air whipped into ice cream during freezing. Overrun affects texture, cost and how much ice cream you get from each litre of mix. It is a key lever for both quality and cost.",
      },
      {
        q: "Do I need retail freezers?",
        a: "Usually yes. Many brands place freezers at retailers to secure shelf space. Include them in your business plan, even though they sit outside the factory budget. Freezer placement is often a big part of early marketing spend.",
      },
      {
        q: "When is the best time to start production?",
        a: "Before summer. Starting in early spring gives you time to stabilise production and build distribution before peak demand. Plan off-season products or institutional sales for winter.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Ice Cream Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Ice Cream Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an Ice Cream Plant Investment Assessment" },
      { lead: "Running a dairy?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Ice Cream Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Frozen food plant",
        slug: "turnkey-food-plant-setup/frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
        live: true,
      },
      {
        label: "Nutraceutical gummies, candies and chocolates plant",
        slug: "turnkey-food-plant-setup/nutraceutical-gummies-candies-chocolates-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "bean",
        live: true,
      },
      {
        label: "Dairy processing plant",
        slug: "turnkey-food-plant-setup/dairy-processing-plant-setup",
        img: asset("img/1550583724-b2692b85b150.jpg"),
        icon: "carton",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

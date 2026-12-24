import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const rteFoodData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/rte-food-plant-setup",
    plantCode: "PLANT 03",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "RTE Food Plant",
    metaTitle: "RTE Food Plant Setup: Cost, Machinery & Capacity - C2Ex",
    metaDescription:
      "Planning a ready-to-eat food plant for snacks, energy bars or chocolates? See indicative cost, machinery, capacity, licences, locations and project steps.",
    keywords: [
      "ready to eat food plant setup",
      "RTE food manufacturing plant",
      "energy bar manufacturing plant",
      "ready to eat snacks plant",
      "RTE food plant cost",
      "ready to eat business investment",
      "energy bar making machine",
      "RTE snacks production line",
      "turnkey RTE food plant",
    ],
    serviceType: "turnkey RTE food plant",
    claudeSearch:
      "Planning a ready-to-eat food plant for snacks, energy bars or chocolates? See indicative cost, machinery, capacity, licences, locations and project steps.",
    img: asset("img/1547592180-85f173990554.jpg"),
    imgAlt: "RTE Food Plant Setup",
    icon: "crate",
  },
  hero: {
    h1Top: "RTE Food Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Open the pack and eat: that is the promise behind roasted snacks, energy bars, chikki, chocolate-coated treats and ready-to-eat sweets. These products sell fast in retail, quick commerce and travel, but they only win repeat buyers if taste, crunch and freshness hold until the last day of shelf life. This page shows the products, machinery, locations and indicative investment for an RTE food plant. C2Ex helps entrepreneurs and brands plan and build these plants.",
    ctaLabel: "Discuss Your RTE Food Plant Project",
  },
  productFamilies: {
    heading: "What Can an RTE Food Plant Make?",
    split: 3,
    items: [
      {
        name: "RTE snacks",
        desc: "roasted chana, peanuts, makhana, seeds and trail mixes, baked and fried snacks.",
      },
      {
        name: "Energy and protein bars",
        desc: "cereal, nut, date and millet bars, cold-formed or baked.",
      },
      {
        name: "Chocolates and chocolate-coated products",
        desc: "coated nuts, wafers, bars and gifting packs.",
      },
      {
        name: "Traditional RTE sweets",
        desc: "chikki, laddoo, til and dry-fruit sweets.",
      },
      {
        name: "RTE breakfast",
        desc: "flakes, muesli and granola.",
      },
    ],
    closingNote:
      "Each family uses its own line. Roasting and seasoning suit snacks; mixing, forming and cutting suit bars; tempering and enrobing suit chocolates. Many plants start with one family and add a second once sales are steady. For retort meals, dry premixes and canned foods, see our RTC food plant guide.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "300–500 kg/day",
        basis: "1 shift, batch roasting, bar forming or small enrober",
        bestFor: "Startups, D2C brands",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, continuous roasting, automatic bar line, flow-wrapping",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "15 tonnes/day and above",
        basis: "Multiple automated lines",
        bestFor: "National brands, exporters",
      },
    ],
    footnote:
      "Packing speed and product changeovers often limit real output more than the main machine does.",
  },
  investment: {
    heading: "RTE Food Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25 lakh–1 crore" },
      { tier: "Medium-scale", amount: "₹2–8 crore" },
      { tier: "Large-scale", amount: "₹10–25 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw store, processing, cooling and packing halls" },
      {
        component: "Machinery",
        covers: "Roasting, mixing, forming, cutting, enrobing, seasoning, packing",
      },
      {
        component: "Utilities",
        covers: "Power, compressed air, chilling, air conditioning for chocolate",
      },
      { component: "Installation", covers: "Erection, line trials, operator training" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe and shelf-life trials" },
      { component: "Working capital", covers: "Nuts, grains, cocoa, sweeteners, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an RTE Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for RTE Food Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Roaster (drum or continuous)",
        role: "Roasts nuts, seeds, pulses, makhana",
        selection: "Batch vs. continuous",
      },
      {
        name: "Seasoning drum",
        role: "Coats snacks evenly",
        selection: "Flavour changeover",
      },
      {
        name: "Sigma or planetary mixer",
        role: "Mixes bar and chikki mass",
        selection: "Batch size, binder type",
      },
      {
        name: "Bar forming and cutting line",
        role: "Shapes and cuts bars",
        selection: "Bar size, speed",
      },
      {
        name: "Tempering machine and enrober",
        role: "Coats with chocolate",
        selection: "Real vs. compound chocolate",
      },
      {
        name: "Cooling tunnel",
        role: "Sets bars and coatings",
        selection: "Line length",
      },
      {
        name: "Flow-wrap or pouch packing machine",
        role: "Packs with nitrogen flush",
        selection: "Pack format",
      },
    ],
    summaryNote:
      "Essential for snacks: roaster, seasoning and packing. For bars: mixer, forming, cutting, cooling and wrapping. Chocolate coating adds tempering, enrobing and climate control.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "RTE Food Manufacturing Process",
    split: 2,
    flows: [
      {
        label: "Snacks:",
        steps: [
          "receiving",
          "cleaning",
          "roasting",
          "cooling",
          "seasoning",
          "nitrogen-flushed packing.",
        ],
      },
      {
        label: "Bars:",
        steps: [
          "weighing",
          "binder cooking",
          "mixing",
          "forming",
          "cutting",
          "(enrobing)",
          "cooling",
          "wrapping.",
        ],
      },
    ],
    marginNote:
      "What matters most: moisture and oil control, bars that do not harden over shelf life, correct chocolate tempering, and packing that protects crunch.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–4,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 30–60 kW connected load." },
      { label: "Climate", value: "cool, dry rooms for chocolate and bars." },
      {
        label: "Allergen control",
        value: "separate handling for nuts, milk and gluten.",
      },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include nuts, seeds, pulses, millets, oats, dates, jaggery, sugar syrups, cocoa and compound, and laminated packaging. Nuts, cocoa and packaging are the biggest cost drivers. A small unit typically needs 8–12 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an RTE Food Plant in India",
    split: 5,
    body: [
      "RTE plants sit best close to their retail markets and to nut, grain and millet supply. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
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
      "FSSAI licence for the product category.",
      "Factory licence and local permissions.",
      "Fire NOC and pollution control consent, where applicable.",
      "Legal Metrology registration.",
      "GST and Udyam registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an RTE Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "recipe and shelf-life trials",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units usually take 4–6 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Snacks, bars, chocolates or a mix?",
      "Is your recipe stable at machine scale?",
      "Retail, quick commerce, gifting or export?",
      "Would a co-packer suit your first year?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an RTE Food Plant",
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
        "Line planning through our ",
        { text: "RTE & RTC plant setup service", to: "rte" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through trials",
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About RTE Food Plant Setup",
    headingSplit: ["FAQs About RTE", "Food Plant Setup"],
    items: [
      {
        q: "How much does a small ready-to-eat food plant cost?",
        a: "A small RTE unit typically needs ₹25 lakh to ₹1 crore excluding land. Product type, automation and chocolate climate control drive the range. A DPR confirms your exact figure.",
      },
      {
        q: "Can one plant make snacks and energy bars?",
        a: "Yes, with separate zones. Roasting creates heat and dust, while bars and chocolate need cool, clean rooms. Plan both areas in the layout from day one.",
      },
      {
        q: "Why do energy bars turn hard?",
        a: "Moisture movement and binder choice cause bars to harden over time. Recipe development and shelf-life testing before launch prevent this.",
      },
      {
        q: "What shelf life do RTE snacks have?",
        a: "Many roasted snacks and bars last 4–9 months with nitrogen-flushed, high-barrier packaging. Shelf life must be validated through testing before launch.",
      },
      {
        q: "Is government support available?",
        a: "Schemes such as PMFME have supported small food units with credit-linked subsidies. Eligibility changes from time to time, so we check current guidelines for your project.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your RTE Food Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore RTE Food Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an RTE Plant Investment Assessment" },
      { lead: "Running a food unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey RTE Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "crate",
        live: true,
      },
      {
        label: "Extruded snacks plant",
        slug: "turnkey-food-plant-setup/extruded-snacks-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "Nutraceutical gummies, candies and chocolates plant",
        slug: "turnkey-food-plant-setup/nutraceutical-gummies-candies-chocolates-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "bean",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

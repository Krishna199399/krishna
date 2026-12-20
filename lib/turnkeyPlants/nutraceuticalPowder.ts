import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const nutraceuticalPowderData: TurnkeyPlantData = {
  page: {
    slug: "nutraceutical-powder-plant-setup",
    plantCode: "PLANT 17",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Nutraceutical Powder Plant",
    metaTitle: "Nutraceutical Powder Plant Setup: Cost Guide - C2Ex",
    metaDescription:
      "Planning a nutraceutical powder plant? See indicative setup cost, blending, granulation and filling machinery, clean rooms, licences and project steps.",
    keywords: [
      "nutraceutical manufacturing plant setup",
      "nutraceutical powder manufacturing unit",
      "health supplement manufacturing plant",
      "nutraceutical plant cost",
      "nutraceutical business investment",
      "powder blending machine",
      "sachet filling machine",
      "nutraceutical machinery",
      "turnkey nutraceutical manufacturing plant",
    ],
    serviceType: "turnkey nutraceutical manufacturing plant",
    claudeSearch:
      "Planning a nutraceutical powder plant? See indicative setup cost, blending, granulation and filling machinery, clean rooms, licences and project steps.",
    img: asset("img/1603909223429-69bb7101f420.jpg"),
    imgAlt: "Nutraceutical Powder Plant Setup",
    icon: "flask",
  },
  hero: {
    h1Top: "Nutraceutical Powder Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Many nutraceutical brands begin with a contract manufacturer. Once volumes grow, owning the plant gives better control over quality, cost and launches. This page explains what a nutraceutical powder plant makes, the machinery, the clean-area needs and indicative investment. C2Ex helps health and wellness brands plan and set up these plants.",
    ctaLabel: "Discuss Your Nutraceutical Plant Project",
  },
  productFamilies: {
    heading: "What Can a Nutraceutical Powder Plant Make?",
    split: 3,
    items: [
      {
        name: "Health drink powders",
        desc: "malted drinks, nutrition powders, kids' nutrition.",
      },
      {
        name: "Sports nutrition",
        desc: "protein blends, pre-workout, electrolyte mixes.",
      },
      {
        name: "Herbal powders",
        desc: "single herbs and Ayurvedic blends.",
      },
      {
        name: "Specialised nutrition",
        desc: "diabetic, women's health, elderly nutrition.",
      },
      {
        name: "Dosage forms",
        desc: "sachets, jars, stick packs; capsules and tablets need extra lines.",
      },
    ],
    closingNote:
      "Simple dry blending is the most common starting point. Granulation improves flow and mixing. Spray drying belongs to larger plants making their own base powders.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–300 kg/day",
        basis: "1 shift, blending, manual or semi-auto filling",
        bestFor: "New D2C brands",
      },
      {
        tier: "Medium-scale",
        capacity: "1–3 tonnes/day",
        basis: "2 shifts, granulation, auto filling",
        bestFor: "Growing brands, contract work",
      },
      {
        tier: "Large-scale",
        capacity: "10 tonnes/day and above",
        basis: "Automated blending, spray drying, multiple packing lines",
        bestFor: "Large brands",
      },
    ],
    footnote:
      "Output drops with many small SKUs, because each changeover needs full cleaning.",
  },
  investment: {
    heading: "Nutraceutical Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40 lakh–1 crore" },
      { tier: "Medium-scale", amount: "₹3–8 crore" },
      { tier: "Large-scale", amount: "₹20–50 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Controlled processing rooms, airlocks, stores" },
      { component: "Machinery", covers: "Sifting, blending, granulating, filling, sealing" },
      { component: "Utilities", covers: "HVAC with dehumidification, dust extraction, purified air" },
      { component: "Quality lab", covers: "Basic testing for moisture, flow, weights" },
      { component: "Pre-operative", covers: "Licences, DPR, validation, documentation" },
      { component: "Working capital", covers: "Actives, base powders, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, HVAC, utilities, installation and initial working capital; excludes land and GST. Capsule and tablet lines add cost. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Nutraceutical Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Nutraceutical Powders",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Vibro sifter", role: "Removes lumps, foreign matter", selection: "Mesh size" },
      { name: "Blender (octagonal, V or ribbon)", role: "Mixes powders uniformly", selection: "Batch size, fragile actives" },
      { name: "Granulator and fluid bed dryer", role: "Improves flow and dissolution", selection: "Product type" },
      { name: "Auger filler", role: "Fills jars and pouches", selection: "Fill accuracy" },
      { name: "Sachet or stick-pack machine", role: "Single-serve packs", selection: "Pack format" },
      { name: "Metal detector and checkweigher", role: "Final safety and weight checks", selection: "Line speed" },
    ],
    summaryNote:
      "Essential: sifting, blending, filling and checkweighing. Granulation, spray drying, capsules and tablets are added by product.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Nutraceutical Powder Process",
    split: 2,
    steps: [
      "Raw material receiving and testing",
      "dispensing",
      "sifting",
      "blending (with granulation if needed)",
      "in-process checks",
      "filling",
      "sealing",
      "checkweighing and metal detection",
      "labelling",
      "quarantine and release.",
    ],
    marginNote:
      "What matters most: dosing small actives accurately, blend uniformity, low humidity and full traceability of every batch.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,500–5,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 40–80 kW connected load, much of it HVAC." },
      { label: "Climate", value: "controlled temperature and low humidity in processing rooms." },
      { label: "Hygiene zoning", value: "airlocks, gowning and separate material and personnel flow." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Active ingredients, protein bases and specialty extracts drive cost. Packaging, testing and HVAC power are next. A small unit typically needs 8–12 people per shift, including quality staff.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence under Health Supplements and Nutraceuticals rules.",
      "AYUSH licence for Ayurvedic products, where relevant.",
      "Factory licence and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "Product approval depends on ingredients and claims. We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How a Nutraceutical Plant Project Moves",
    split: 4,
    steps: [
      "Product and claim review",
      "feasibility",
      "DPR",
      "layout, HVAC and machinery",
      "procurement",
      "installation",
      "qualification and trial batches",
      "production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Are your products ready for in-house production, or still changing?",
      "How many SKUs and how often will you change over?",
      "Which approvals do your products need?",
      "Will you also take contract manufacturing work?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Nutraceutical Plant",
    split: 6,
    items: [
      [
        "Formulation with our ",
        { text: "nutraceutical consultants", consultant: "nutraceutical" },
      ],
      [
        { text: "Lab testing assistance", to: "lab" },
        " and ",
        { text: "licensing support", to: "certification" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and HVAC; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Nutraceutical Plant Setup",
    headingSplit: ["FAQs About Nutraceutical", "Plant Setup"],
    items: [
      {
        q: "How much does a small nutraceutical powder plant cost?",
        a: "A small blending and filling unit typically needs ₹40 lakh to ₹1 crore excluding land. HVAC, clean zoning and automatic filling drive the range. A DPR confirms the right figure for your products.",
      },
      {
        q: "When should a brand move from contract manufacturing to its own plant?",
        a: "Usually when volumes are steady, product range is settled and you want tighter control over cost and quality. We help compare both options with real numbers. A feasibility study makes the comparison clear.",
      },
      {
        q: "Do I need a clean room?",
        a: "You need a controlled, hygienic area with low humidity and proper zoning. Full pharma-grade clean rooms are not always required for food-category nutraceuticals. The right level depends on your products and buyer requirements.",
      },
      {
        q: "Which FSSAI category applies to my product?",
        a: "It depends on ingredients, dose and claims. Most fall under health supplements, nutraceuticals or special dietary foods. We help you identify the right route. Getting it right avoids product approval delays.",
      },
      {
        q: "Can I also make capsules and tablets?",
        a: "Yes, with separate encapsulation or tableting lines. These add investment and need careful documentation, so many plants add them in a second phase. Plan space for them in the first layout.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Nutraceutical Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Nutraceutical Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Nutraceutical Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Nutraceutical Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Protein products plant",
        slug: "protein-products-plant-setup",
        img: asset("img/1579722821273-0f6c7d44362f.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Herbal extract plant",
        slug: "herbal-extract-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "leaf",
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

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const snacksNamkeenData: TurnkeyPlantData = {
  page: {
    slug: "snacks-namkeen-plant-setup",
    plantCode: "PLANT 01",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Snacks & Namkeen Plant",
    metaTitle: "Snacks & Namkeen Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a snacks or namkeen plant? See indicative setup cost, machinery, capacity, factory space, licences and the steps to start production in India.",
    keywords: [
      "snacks manufacturing plant setup",
      "namkeen manufacturing plant",
      "snacks processing plant",
      "snacks manufacturing plant cost",
      "namkeen business investment",
      "namkeen making machine",
      "snacks production line capacity",
      "turnkey snacks manufacturing plant",
    ],
    serviceType: "turnkey snacks manufacturing plant",
    claudeSearch:
      "Planning a snacks or namkeen plant? See indicative setup cost, machinery, capacity, factory space, licences and the steps to start production in India.",
    img: asset("img/1565608087341-404b25492fee.jpg"),
    imgAlt: "Snacks & Namkeen Manufacturing Plant Setup",
    icon: "bowl",
  },
  hero: {
    h1Top: "Snacks & Namkeen Manufacturing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Thinking of starting a namkeen or snacks unit? Before you buy a single machine, you need three answers: what to make, how much to make and what it will really cost. This page gives you indicative numbers for all three. C2Ex helps entrepreneurs and manufacturers plan, fund and set up snacks plants, from first idea to first batch.",
    ctaLabel: "Discuss Your Snacks Plant Project",
  },
  productFamilies: {
    heading: "What Can a Snacks & Namkeen Plant Make?",
    split: 5,
    intro: "Most plants start with one product family and add more later:",
    items: [
      { name: "Traditional namkeen", desc: "bhujia, sev, mixture, dal moth, chana chur." },
      { name: "Fried snacks", desc: "potato chips, banana chips, fryums." },
      { name: "Extruded snacks", desc: "corn puffs, rings, cereal shapes (kurkure-style)." },
      { name: "Roasted snacks", desc: "roasted chana, peanuts, makhana." },
      { name: "Better-for-you snacks", desc: "millet, baked and protein snacks." },
    ],
    closingNote:
      "Know this early: namkeen, chips and extruded snacks need different lines. One plant can run several, if the layout is planned for it from day one.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "60–100 kg/hour",
        basis: "1 shift, semi-automatic batch fryer",
        bestFor: "First-time entrepreneurs, local brands",
      },
      {
        tier: "Medium-scale",
        capacity: "250–500 kg/hour",
        basis: "2 shifts, continuous fryer, auto packing",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "1–2 tonnes/hour",
        basis: "2–3 shifts, integrated lines",
        bestFor: "National brands, multi-product plants",
      },
    ],
    footnote: "Capacities are finished-product output, not a single machine's top speed.",
  },
  investment: {
    heading: "Snacks Manufacturing Plant Setup Cost",
    split: 3,
    intro: "The question everyone asks first. Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–60 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–4 crore" },
      { tier: "Large-scale", amount: "₹8–20 crore onwards" },
    ],
    budgetTitle: "What goes into the budget:",
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building and civil works", covers: "Shed, food-grade flooring, drainage" },
      { component: "Machinery and equipment", covers: "Mixers, extruders, fryers, seasoning, packing" },
      { component: "Utilities", covers: "Power, fuel system, water, exhaust" },
      { component: "Installation", covers: "Erection, trials, operator training" },
      { component: "Pre-operative", covers: "Licences, DPR, recruitment, trial batches" },
      { component: "Working capital", covers: "1–2 months of materials, oil, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Snacks Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Snacks & Namkeen Manufacturing",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Dough mixer", role: "Mixes besan, flour and spices", selection: "Batch size" },
      { name: "Sev/bhujia extruder", role: "Shapes dough into strands", selection: "Die options, capacity" },
      { name: "Fryer (batch or continuous)", role: "Fries at controlled temperature", selection: "Oil volume, fuel" },
      { name: "De-oiling centrifuge", role: "Removes surface oil", selection: "Needed for low-oil claims" },
      { name: "Seasoning drum", role: "Coats spices evenly", selection: "Flavour changeover" },
      { name: "Packaging machine", role: "Weighs, fills, seals pouches", selection: "Pack size, nitrogen flush" },
    ],
    summaryNote:
      "Essential: mixer, extruder, fryer, seasoning and packing. Worth adding as you grow: oil filtration, cooling conveyors, auto-weighers. Extruded snacks need an extruder, dryer and flavouring system.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Snacks Manufacturing Process",
    split: 2,
    steps: [
      "Receiving",
      "cleaning and sieving",
      "dough mixing",
      "extrusion",
      "frying",
      "de-oiling and cooling",
      "seasoning",
      "quality check and packing",
      "dispatch.",
    ],
    marginNote:
      "What decides your profit: frying temperature, oil turnover, seasoning uniformity and moisture. Good oil management alone protects both taste and margin.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      {
        label: "Space",
        value: "about 1,500–3,000 sq. ft. built-up for a small unit; 8,000–15,000 sq. ft. for medium.",
      },
      { label: "Power", value: "roughly 15–30 kW connected load for a small unit." },
      { label: "Heating", value: "diesel, LPG, PNG or thermic fluid for the fryer." },
      {
        label: "Layout",
        value: "separate raw material, frying, packing and finished-goods zones, with fume exhaust over the fryer.",
      },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Main inputs: besan, pulses, flours, peanuts, potatoes, edible oil, spices and laminated pouches. Biggest cost drivers: oil, packaging and raw material, then fuel and labour. A small unit runs with 6–10 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence (state or central, by capacity).",
      "Factory licence and local trade permission.",
      "Fire NOC and pollution control consent, where applicable.",
      "Legal Metrology registration for packaged goods.",
      "GST and Udyam registration.",
    ],
    note: "Requirements vary by state and capacity; we verify them for your location.",
  },
  projectMoves: {
    heading: "How a Snacks Plant Project Moves",
    split: 4,
    steps: [
      "Opportunity check",
      "feasibility",
      "DPR and funding",
      "layout and machinery plan",
      "procurement",
      "installation",
      "trials and commercial production.",
    ],
    timelineNote: "A small unit on a ready shed often takes 4–6 months; bigger projects take longer.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Do you have buyers or distributors for the first 6 months of output?",
      "Will you make your own brand, private label or both?",
      "How will you manage oil cost and quality?",
      "Can the layout take a second line later?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Snacks Plant",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Machinery selection, layout and ",
        { text: "process development", to: "process" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through installation and trials",
      ],
    ],
    note: "Vendors and contractors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Snacks & Namkeen Plant Setup",
    headingSplit: ["FAQs About Snacks &", "Namkeen Plant Setup"],
    items: [
      {
        q: "How much investment does a small namkeen unit need?",
        a: "Typically ₹25–60 lakh excluding land, covering building work, machinery, utilities and initial working capital. A unit in an existing shed with basic semi-automatic machinery can start lower. A DPR confirms your exact figure.",
      },
      {
        q: "What capacity should a new snacks plant start with?",
        a: "Most first-time units start at 60–100 kg per hour in one shift. That is enough to build distribution without locking too much money into machinery you cannot yet use. Leave layout space to add a second line later.",
      },
      {
        q: "Can one plant make namkeen, chips and extruded snacks?",
        a: "Yes, but each product family needs its own line. Plan the layout, power and utilities for all of them at the start, even if you install the second and third lines later as sales grow.",
      },
      {
        q: "How much space do I need?",
        a: "A small unit usually needs 1,500–3,000 sq. ft. of built-up area, including raw material storage, processing, packing and finished goods. Medium plants with continuous lines typically need 8,000 sq. ft. or more.",
      },
      {
        q: "Is government support available?",
        a: "Schemes such as PMFME and PMEGP have supported small snacks units with credit-linked subsidies. Eligibility and benefits change from time to time, so we check current guidelines for your specific project.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Snacks Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing a product?", action: "Explore Snacks Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Snacks Plant Investment Assessment" },
      { lead: "Already running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Snacks Plant Project" },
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
        label: "Frozen food plant",
        slug: "frozen-food-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "carton",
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

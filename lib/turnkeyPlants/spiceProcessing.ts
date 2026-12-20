import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const spiceProcessingData: TurnkeyPlantData = {
  page: {
    slug: "spice-processing-plant-setup",
    plantCode: "PLANT 08",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Spice Processing Plant",
    metaTitle: "Spice Processing Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a spice processing plant? See indicative setup cost, grinding and sterilisation machinery, capacity, space, licences and project steps in India.",
    keywords: [
      "spice processing plant setup",
      "masala manufacturing plant",
      "spice grinding unit",
      "spice processing plant cost",
      "masala business investment",
      "spice grinding machine",
      "masala making machine",
      "turnkey spice processing plant",
    ],
    serviceType: "turnkey spice processing plant",
    claudeSearch:
      "Planning a spice processing plant? See indicative setup cost, grinding and sterilisation machinery, capacity, space, licences and project steps in India.",
    img: asset("img/1596040033229-a9821ebd058d.jpg"),
    imgAlt: "Spice Processing Plant Setup",
    icon: "chili",
  },
  hero: {
    h1Top: "Spice Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "India is the world's spice kitchen, and branded masalas keep growing as families trust packed spices over loose ones. A good spice plant protects aroma, colour and purity. This page shows what you can make, the machinery and the indicative investment. C2Ex helps entrepreneurs, traders and FPOs plan and set up spice processing plants.",
    ctaLabel: "Discuss Your Spice Plant Project",
  },
  productFamilies: {
    heading: "What Can a Spice Processing Plant Make?",
    split: 3,
    items: [
      {
        name: "Straight powders",
        desc: "chilli, turmeric, coriander, cumin, pepper.",
      },
      {
        name: "Blended masalas",
        desc: "garam masala, sambar, chole, biryani, meat masala.",
      },
      {
        name: "Whole and cleaned spices",
        desc: "graded and sorted for retail or export.",
      },
      {
        name: "Value-added",
        desc: "seasonings, ready spice pastes, oleoresins (separate plant).",
      },
    ],
    closingNote:
      "Straight powders compete on price. Blended masalas earn more but depend on recipe and brand. Many plants run both on the same grinding line with careful cleaning between batches.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–300 kg/hour",
        basis: "1 shift, pulveriser, semi-auto packing",
        bestFor: "Local brands, FPOs",
      },
      {
        tier: "Medium-scale",
        capacity: "500–1,000 kg/hour",
        basis: "2 shifts, cleaning line, auto packing",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "2–5 tonnes/hour",
        basis: "Integrated cleaning, sterilisation, cryo-grinding options",
        bestFor: "National and export brands",
      },
    ],
    footnote:
      "Output differs by spice: oily spices like cumin grind slower than dry chilli or coriander.",
  },
  investment: {
    heading: "Spice Processing Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–60 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–4 crore" },
      { tier: "Large-scale", amount: "₹10–25 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw spice store, grinding room, packing hall" },
      { component: "Machinery", covers: "Cleaning, drying, grinding, sieving, blending, packing" },
      { component: "Utilities", covers: "Power, dust collection, chilling for grinders" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      { component: "Working capital", covers: "Seasonal spice stocks, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Steam sterilisation and cryo-grinding sit at the top of the range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Spice Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Spice Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Destoner and cleaner", role: "Removes stones, dust, foreign matter", selection: "Spice type" },
      {
        name: "Roaster or dryer",
        role: "Dries or roasts where needed",
        selection: "Masala vs. straight powder",
      },
      { name: "Pulveriser or grinder", role: "Grinds spices", selection: "Heat build-up, fineness" },
      { name: "Sifter", role: "Ensures uniform particle size", selection: "Mesh size" },
      { name: "Ribbon blender", role: "Mixes masala blends", selection: "Batch size" },
      { name: "Packing machine", role: "Fills pouches or jars", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: cleaning, grinding, sieving and packing. Blenders for masalas, sterilisers for export, and chilled or cryogenic grinding for premium aroma retention are add-ons.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Spice Processing Process",
    split: 2,
    steps: [
      "Receiving",
      "cleaning and destoning",
      "drying or roasting",
      "grinding",
      "sieving",
      "blending (for masalas)",
      "optional sterilisation",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: removing foreign matter, controlling grinding heat (it drives off aroma) and avoiding cross-contamination between spices. Microbial load and contaminant tests matter, especially for export.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 25–50 kW connected load." },
      { label: "Dust control", value: "cyclones and bag filters; spice dust is an irritant." },
      { label: "Storage", value: "dry, pest-proof storage for whole spices." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Whole spices are your biggest cost, and prices change sharply each season. Buying at harvest needs working capital. Other drivers: packaging, power and labour. A small unit typically needs 6–10 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and spice standards compliance.",
      "Factory licence and local permissions.",
      "Pollution control consent, where applicable.",
      "Legal Metrology registration.",
      "Spices Board registration for export, plus buyer certifications.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Spice Plant Project Moves",
    split: 4,
    steps: [
      "Market and recipe study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Straight powders, blends or both?",
      "Domestic retail, bulk supply or export?",
      "How will you keep raw spices consistent and contaminant-free?",
      "Do you have money to buy stock at harvest?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Spice Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Food product development", to: "npd" },
        " for masala blends and ",
        { text: "lab testing assistance", to: "lab" },
      ],
      [
        { text: "Primary processing plant setup", to: "primary" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Spice Plant Setup",
    headingSplit: ["FAQs About Spice", "Plant Setup"],
    items: [
      {
        q: "How much does a small spice processing unit cost?",
        a: "A small grinding and packing unit typically needs ₹25–60 lakh excluding land. Sterilisation, cryo-grinding and automatic packing add to that. A DPR confirms the right figure for your products and capacity.",
      },
      {
        q: "Why does grinding heat matter?",
        a: "Spices lose essential oils, and therefore aroma and flavour, when they heat up during grinding. Chilled or cryogenic grinding keeps more aroma, which premium and export buyers value. Grinder speed, cooling and batch size all affect heat build-up.",
      },
      {
        q: "Can one plant make powders and masala blends?",
        a: "Yes. The same grinding line can handle both, with a blender added for masalas. Clean thoroughly between spices to avoid flavour and allergen carry-over. A cleaning schedule should be part of your SOPs.",
      },
      {
        q: "Do I need steam sterilisation?",
        a: "For many export markets and premium buyers, yes, because they set strict microbial limits. For domestic retail it is optional but improves quality and safety. Check your target buyers' specifications before deciding.",
      },
      {
        q: "Can FPOs start a spice processing unit?",
        a: "Yes. FPOs in spice-growing areas often start with cleaning, grading and grinding. Government schemes have supported such units; we check current eligibility for your group. Sorting and grading alone can lift prices for members.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Spice Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Spice Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Spice Plant Investment Assessment" },
      { lead: "Running a spice unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Spice Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Essential oil and oleoresin plant",
        slug: "essential-oil-oleoresin-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
      {
        label: "Food premix plant",
        slug: "food-premix-ingredient-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "jar",
        live: true,
      },
      {
        label: "Food dehydration plant",
        slug: "food-dehydration-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "leaf",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

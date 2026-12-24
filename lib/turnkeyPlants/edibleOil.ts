import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const edibleOilData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/edible-oil-plant-setup",
    plantCode: "PLANT 10",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Edible Oil Plant",
    metaTitle: "Edible Oil Plant Setup: Cost, Machinery & Capacity - C2Ex",
    metaDescription:
      "Planning an edible oil mill or cold-press unit? See indicative setup cost, expeller and filtration machinery, capacity, licences and project steps.",
    keywords: [
      "edible oil plant setup",
      "oil mill plant",
      "cold pressed oil unit",
      "oil mill plant cost",
      "cold press oil business investment",
      "oil expeller machine",
      "oil filter press",
      "oil mill capacity",
      "turnkey edible oil plant",
    ],
    serviceType: "turnkey edible oil plant",
    claudeSearch:
      "Planning an edible oil mill or cold-press unit? See indicative setup cost, expeller and filtration machinery, capacity, licences and project steps.",
    img: asset("img/1608571423902-eed4a5ad8108.jpg"),
    imgAlt: "Edible Oil Plant Setup",
    icon: "drop",
  },
  hero: {
    h1Top: "Edible Oil Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "From wood-pressed groundnut oil to large refineries, edible oil is a volume business where small margins add up. The first decision is your model: cold-pressed for premium buyers, expeller oil for local markets, or solvent extraction and refining at scale. This page compares them and gives indicative investment. C2Ex helps entrepreneurs and agri businesses plan edible oil projects.",
    ctaLabel: "Discuss Your Edible Oil Plant Project",
  },
  productFamilies: {
    heading: "What Can an Edible Oil Plant Make?",
    split: 3,
    items: [
      {
        name: "Cold-pressed or wood-pressed oils",
        desc: "groundnut, sesame, coconut, mustard.",
      },
      {
        name: "Expeller-pressed filtered oils",
        desc: "mustard, groundnut, sunflower for local markets.",
      },
      {
        name: "Refined oils",
        desc: "large plants that refine crude oil.",
      },
      {
        name: "By-products",
        desc: "oil cake for cattle feed, a meaningful revenue line.",
      },
    ],
    closingNote:
      "Cold-pressed oils earn premium prices but sell in smaller volumes. Refining needs much larger investment and steady raw material supply.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500 kg–1 tonne/day",
        basis: "1–2 shifts, cold press or expeller, filter press",
        bestFor: "Premium brands, FPOs",
      },
      {
        tier: "Medium-scale",
        capacity: "5–10 tonnes/day",
        basis: "Multiple expellers, filtration, auto filling",
        bestFor: "Regional oil brands",
      },
      {
        tier: "Large-scale",
        capacity: "100 tonnes/day and above",
        basis: "Solvent extraction and refinery",
        bestFor: "Large processors",
      },
    ],
    footnote:
      "Capacity is measured on seed input. Oil yield varies by seed, for example roughly 40–45% for groundnut kernels and 33–38% for mustard.",
  },
  investment: {
    heading: "Edible Oil Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹2–8 crore" },
      { tier: "Large-scale", amount: "₹40–50 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Seed store, pressing hall, oil storage" },
      { component: "Machinery", covers: "Cleaning, decorticating, pressing, filtration, filling" },
      { component: "Utilities", covers: "Power, steam (for larger plants), fire safety" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, trial pressing" },
      { component: "Working capital", covers: "Seed stocks, bottles and tins, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Solvent extraction and refinery sit only in the large band. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an Edible Oil Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for an Edible Oil Plant",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Seed cleaner and destoner", role: "Removes stones and dust", selection: "Seed type" },
      { name: "Decorticator (for groundnut)", role: "Removes shells", selection: "Only for shelled seeds" },
      { name: "Cold press, wooden ghani or expeller", role: "Extracts oil", selection: "Premium vs. volume" },
      { name: "Filter press", role: "Clears oil", selection: "Throughput" },
      { name: "Oil storage tanks", role: "Holds filtered oil", selection: "Stock days" },
      { name: "Filling and capping machine", role: "Fills bottles, pouches, tins", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: cleaning, pressing, filtration and filling. Solvent extraction plants, refineries and degumming units are separate large-scale investments.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Edible Oil Manufacturing Process",
    split: 2,
    steps: [
      "Seed receiving",
      "cleaning",
      "decortication (if needed)",
      "conditioning",
      "pressing",
      "settling",
      "filtration",
      "storage",
      "filling",
      "dispatch.",
    ],
    scaleNote:
      "Larger plants add solvent extraction of cake, then degumming, neutralising, bleaching and deodorising.",
    marginNote:
      "What matters most: dry, clean seed, controlled pressing temperature for cold-pressed claims, and clear filtration. Oil oxidises with light and air, so packaging and storage protect shelf life.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small cold-press unit." },
      { label: "Power", value: "roughly 20–50 kW connected load." },
      { label: "Storage", value: "clean seed storage and stainless steel oil tanks." },
      { label: "Fire safety", value: "oil storage needs proper fire protection." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Oilseed is 80% or more of your running cost, so buying price decides profit. Oil cake sales offset part of it. Other drivers: packaging, power and labour. A small unit typically needs 4–8 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an Edible Oil Plant in India",
    split: 5,
    body: [
      "Oil mills should sit close to their oilseed belt. States worth comparing include ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      " for mustard, ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      " for groundnut, ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      " for soybean, ",
      { text: "Kerala", path: "locations/india/kerala" },
      " for coconut and ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and edible oil standards compliance.",
      "Factory licence and fire NOC.",
      "Pollution control consent.",
      "Legal Metrology registration.",
      "Additional approvals for solvent extraction plants.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an Edible Oil Project Moves",
    split: 4,
    steps: [
      "Seed and market study",
      "feasibility",
      "DPR",
      "machinery and layout",
      "procurement",
      "installation",
      "trial pressing and production.",
    ],
    timelineNote: "Small cold-press units often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Premium cold-pressed brand or volume expeller oil?",
      "Is seed available locally year-round?",
      "Who buys your oil cake?",
      "How will you prove purity to customers?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an Edible Oil Plant",
    split: 6,
    items: [
      [
        { text: "Market feasibility", to: "feasibility" },
        " and ",
        { text: "techno-economic feasibility", to: "tev" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Machinery selection and ",
        { text: "primary processing plant setup", to: "primary" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Edible Oil Plant Setup",
    headingSplit: ["FAQs About Edible Oil", "Plant Setup"],
    items: [
      {
        q: "How much does a small cold-pressed oil unit cost?",
        a: "A small cold-press or wooden ghani unit typically needs ₹25 lakh to ₹1.5 crore excluding land, depending on the number of presses, filtration and filling. A DPR confirms the right figure for your seeds and capacity.",
      },
      {
        q: "Cold-pressed or expeller: which is better?",
        a: "Cold-pressed oil keeps more natural flavour and sells at a premium, but yields slightly less. Expeller oil suits volume markets. Your target customer decides the model. Many units offer both, with separate pressing lines.",
      },
      {
        q: "What is the oil yield from seeds?",
        a: "It varies by seed. Groundnut kernels give roughly 40–45%, mustard about 33–38% and sesame about 40–45%. Actual yield depends on seed quality and pressing method. Trial pressing of your local seed gives the most reliable figure.",
      },
      {
        q: "What do I do with oil cake?",
        a: "Oil cake is sold as cattle feed or for further extraction. It is an important revenue stream, so include it in your financial plan. Local dairy and cattle farmers are often ready buyers.",
      },
      {
        q: "Do small oil mills need FSSAI licence?",
        a: "Yes. Every edible oil unit needs FSSAI registration or licence, depending on capacity, and must meet edible oil quality and labelling standards. Labels must also follow edible oil packaging rules.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Edible Oil Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Edible Oil Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an Edible Oil Plant Investment Assessment" },
      { lead: "Running an oil mill?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Edible Oil Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Pulses, grains and dal mill",
        slug: "turnkey-food-plant-setup/pulses-grains-dal-mill-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Herbal extract and essential oil plant",
        slug: "turnkey-food-plant-setup/herbal-extract-essential-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
      {
        label: "Protein extraction plant",
        slug: "turnkey-food-plant-setup/protein-extraction-plant-setup",
        img: asset("img/1579722821273-0f6c7d44362f.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const essentialOilData: TurnkeyPlantData = {
  page: {
    slug: "essential-oil-oleoresin-plant-setup",
    plantCode: "PLANT 20",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Essential Oil & Oleoresin Plant",
    metaTitle: "Essential Oil Plant Setup: Cost & Distillation - C2Ex",
    metaDescription:
      "Planning an essential oil or oleoresin plant? See indicative setup cost, distillation and extraction units, yields, capacity, licences and project steps.",
    keywords: [
      "essential oil plant setup cost",
      "essential oil distillation unit",
      "oleoresin plant",
      "essential oil distillation plant cost",
      "essential oil business investment",
      "steam distillation unit",
      "essential oil extraction machine",
      "turnkey essential oil plant",
    ],
    serviceType: "turnkey essential oil plant",
    claudeSearch:
      "Planning an essential oil or oleoresin plant? See indicative setup cost, distillation and extraction units, yields, capacity, licences and project steps.",
    img: asset("img/1608571423902-eed4a5ad8108.jpg"),
    imgAlt: "Essential Oil & Oleoresin Plant Setup",
    icon: "drop",
  },
  hero: {
    h1Top: "Essential Oil & Oleoresin Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Lemongrass, mint, palmarosa, rose, vetiver: aromatic crops can earn far more as oil than as raw biomass. But oil yields are small, often under 1–2%, so the plant must be sized and run well to pay back. This page explains distillation and oleoresin options, machinery and indicative investment. C2Ex helps growers, FPOs and investors plan these plants.",
    ctaLabel: "Discuss Your Essential Oil Plant Project",
  },
  productFamilies: {
    heading: "What Can an Essential Oil & Oleoresin Plant Make?",
    split: 4,
    items: [
      {
        name: "Steam-distilled oils",
        desc: "lemongrass, mint, palmarosa, eucalyptus, citronella.",
      },
      {
        name: "Specialty oils",
        desc: "rose, vetiver, sandalwood (higher value, specialist handling).",
      },
      {
        name: "Cold-pressed citrus oils",
        desc: "orange, lemon peel oils.",
      },
      {
        name: "Oleoresins",
        desc: "solvent extracts of spices like turmeric, ginger, chilli, pepper.",
      },
    ],
    closingNote:
      "Steam distillation is simpler and common for growers. Oleoresin extraction uses solvents and needs a larger, safety-focused plant.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "0.5–1 tonne biomass/batch",
        basis: "1–2 stills, field distillation",
        bestFor: "Growers, FPOs",
      },
      {
        tier: "Medium-scale",
        capacity: "3–10 tonnes biomass/day",
        basis: "Multiple stills, boiler, storage",
        bestFor: "Aggregators, regional processors",
      },
      {
        tier: "Large-scale",
        capacity: "5–20 tonnes spice/day (oleoresin)",
        basis: "Solvent extraction with recovery",
        bestFor: "Ingredient exporters",
      },
    ],
    footnote:
      "Oil output is small: for example, lemongrass often yields roughly 0.5–1% oil, mint around 0.5–1% of fresh herb.",
  },
  investment: {
    heading: "Essential Oil Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹15–50 lakh" },
      { tier: "Medium-scale", amount: "₹1–4 crore" },
      { tier: "Large-scale", amount: "₹10–40 crore onwards (oleoresin)" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Still shed, oil store, office and lab" },
      { component: "Machinery", covers: "Stills, condensers, separators, boiler" },
      { component: "Utilities", covers: "Cooling water, fuel storage, power" },
      { component: "Installation", covers: "Erection, trial distillation" },
      { component: "Pre-operative", covers: "Licences, DPR, crop trials" },
      { component: "Working capital", covers: "Biomass buying, fuel, drums" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land, cultivation and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an Essential Oil Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Essential Oil Extraction",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Distillation still", role: "Holds biomass for steam distillation", selection: "Batch size, crop" },
      { name: "Boiler", role: "Generates steam", selection: "Fuel type" },
      { name: "Condenser", role: "Cools vapour to liquid", selection: "Cooling water" },
      { name: "Florentine separator", role: "Separates oil from water", selection: "Oil density" },
      { name: "Solvent extractor (oleoresin)", role: "Extracts resin from spices", selection: "Solvent type" },
      { name: "Solvent recovery system", role: "Removes and recovers solvent", selection: "Safety, residue limits" },
      { name: "Storage drums and filters", role: "Store and polish oil", selection: "Stock volume" },
    ],
    summaryNote:
      "Essential for distillation: still, boiler, condenser and separator. Oleoresin plants add extractors, evaporators and solvent recovery.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Essential Oil Process",
    split: 2,
    flows: [
      {
        label: "Distillation:",
        steps: [
          "harvesting",
          "partial drying (crop-specific)",
          "loading still",
          "steam distillation",
          "condensation",
          "oil-water separation",
          "drying and filtration",
          "storage.",
        ],
      },
      {
        label: "Oleoresin:",
        steps: [
          "spice grinding",
          "solvent extraction",
          "filtration",
          "solvent recovery",
          "standardisation",
          "packing.",
        ],
      },
    ],
    marginNote:
      "What matters most: harvest timing, distillation time, separation and solvent residue control. Buyers test composition closely.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,000–2,500 sq. ft. shed for a small distillation unit." },
      { label: "Power", value: "roughly 10–30 kW; most energy is boiler fuel." },
      { label: "Water", value: "plenty of cooling water." },
      { label: "Location", value: "close to the crop to cut transport of bulky biomass." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Biomass supply and harvest timing drive output. Fuel for the boiler is the next major cost; spent biomass is often reused as fuel. A small unit typically needs 3–6 people per shift in season.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence for food-grade oils and oleoresins.",
      "Factory licence and boiler registration.",
      "Pollution control consent.",
      "Solvent storage and fire safety approvals for oleoresin plants.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an Essential Oil Project Moves",
    split: 4,
    steps: [
      "Crop and buyer study",
      "trial distillation",
      "feasibility",
      "DPR",
      "still and plant design",
      "procurement",
      "installation",
      "production.",
    ],
    timelineNote: "Small distillation units often take 2–4 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Do you have enough biomass for a full season?",
      "Who buys your oil, and at what specification?",
      "Can one plant handle more than one crop?",
      "Are you ready for solvent safety if you move to oleoresin?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an Essential Oil Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        "Plant design through our ",
        { text: "essential oil extraction plant service", to: "essentialOil" },
        " and ",
        { text: "machine design", to: "machine" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        ", with our ",
        { text: "essential oil and extract consultants", consultant: "essentialOil" },
      ],
    ],
    note: "Vendors supply stills and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Essential Oil Plant Setup",
    headingSplit: ["FAQs About Essential", "Oil Plant Setup"],
    items: [
      {
        q: "How much does a small essential oil distillation unit cost?",
        a: "A small steam distillation unit with one or two stills typically needs ₹15–50 lakh excluding land. Boiler type, still material and capacity drive the range. A DPR confirms the right figure.",
      },
      {
        q: "What oil yield can I expect?",
        a: "Most aromatic crops yield under 1–2% oil by weight. Lemongrass and mint are often around 0.5–1%. Trial distillation on your own crop gives the real number. Harvest timing and drying also affect yield.",
      },
      {
        q: "Can one still distil several crops?",
        a: "Yes, with good cleaning between crops. Running different crops across seasons improves utilisation and payback. A crop calendar helps plan biomass supply across the year.",
      },
      {
        q: "What are oleoresins?",
        a: "Concentrated spice extracts made with solvents, used for flavour and colour in food. They need solvent extraction and recovery, so investment and safety needs are higher. Many units start with steam distillation and add oleoresin later.",
      },
      {
        q: "Should the plant be near the farm?",
        a: "Usually yes. Biomass is bulky and loses oil when stored too long. Distilling close to the field saves transport and protects yield. Mobile or field stills are common for small growers.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Essential Oil Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring crops?", action: "Explore Essential Oil Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an Essential Oil Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Essential Oil Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Herbal extract plant",
        slug: "herbal-extract-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "leaf",
        live: true,
      },
      {
        label: "Spice processing plant",
        slug: "spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
      {
        label: "Edible oil plant",
        slug: "edible-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

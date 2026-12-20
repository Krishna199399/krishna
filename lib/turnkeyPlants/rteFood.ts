import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const rteFoodData: TurnkeyPlantData = {
  page: {
    slug: "rte-rtc-food-plant-setup",
    plantCode: "PLANT 03",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "RTE & RTC Food Plant",
    metaTitle: "RTE & RTC Food Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a ready-to-eat or ready-to-cook food plant? See indicative cost, retort and packing machinery, capacity, shelf life, licences and project steps.",
    keywords: [
      "ready to eat food plant setup",
      "RTE food manufacturing plant",
      "ready to cook food plant",
      "RTE food plant cost",
      "ready to eat business investment",
      "retort machine for ready to eat food",
      "RTE production line",
      "turnkey RTE food plant",
    ],
    serviceType: "turnkey RTE food plant",
    claudeSearch:
      "Planning a ready-to-eat or ready-to-cook food plant? See indicative cost, retort and packing machinery, capacity, shelf life, licences and project steps.",
    img: asset("img/1547592180-85f173990554.jpg"),
    imgAlt: "RTE & RTC Food Plant Setup",
    icon: "crate",
  },
  hero: {
    h1Top: "RTE & RTC Food Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Ready-to-eat curries, rice and instant mixes sell on one promise: open, heat, eat. Delivering that promise safely for 6–12 months is a technical job. This page shows the products, machinery and indicative investment for an RTE or RTC plant. C2Ex helps entrepreneurs and brands plan and build these plants.",
    ctaLabel: "Discuss Your RTE Food Plant Project",
  },
  productFamilies: {
    heading: "What Can an RTE & RTC Food Plant Make?",
    split: 3,
    items: [
      {
        name: "Retort pouch meals",
        desc: "dal makhani, rajma, curries, biryani, pulao, khichdi.",
      },
      {
        name: "Ready-to-cook mixes",
        desc: "upma, poha, dosa, idli and gravy premixes.",
      },
      {
        name: "Instant products",
        desc: "instant noodles, soups, dehydrated meals.",
      },
      {
        name: "Chilled and frozen meals",
        desc: "short shelf-life ready meals for cities.",
      },
    ],
    closingNote:
      "RTE (heat-and-eat) and RTC (add water and cook) use very different technology. Retort meals need cooking, filling and sterilisation. Dry mixes need blending and packing. Decide your core product before you plan the plant.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "300–500 kg/day (retort) or 1 tonne/day (dry mixes)",
        basis: "1 shift, batch retort",
        bestFor: "Startups, D2C brands",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, multiple retorts, auto filling",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "15 tonnes/day and above",
        basis: "Continuous cooking, automated retort lines",
        bestFor: "National and export brands",
      },
    ],
    footnote:
      "Retort output is limited by retort cycle time, so the number and size of retorts set your real daily capacity.",
  },
  investment: {
    heading: "RTE Food Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹3–8 crore" },
      { tier: "Large-scale", amount: "₹15–40 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Hygienic zoning, washable walls, drains" },
      { component: "Machinery", covers: "Cooking kettles, fillers, sealers, retorts, packing" },
      { component: "Utilities", covers: "Boiler, chilled water, compressed air, power" },
      { component: "Installation", covers: "Erection, heat-penetration trials" },
      { component: "Pre-operative", covers: "Licences, DPR, shelf-life validation" },
      { component: "Working capital", covers: "Ingredients, retort pouches, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Dry-mix-only plants cost less. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an RTE Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for RTE & RTC Food Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Steam-jacketed kettles", role: "Cook gravies and fillings", selection: "Batch size, stirring" },
      { name: "Vegetable prep equipment", role: "Wash, peel, cut", selection: "Product range" },
      { name: "Pouch filler and sealer", role: "Fills and seals retort pouches", selection: "Fill accuracy, seal strength" },
      { name: "Retort (sterilizer)", role: "Sterilises sealed packs", selection: "Water spray vs. steam-air" },
      { name: "Ribbon blender", role: "Mixes dry RTC ingredients", selection: "Batch size" },
      { name: "Packing machine", role: "Packs dry mixes", selection: "Pack format" },
    ],
    summaryNote:
      "Essential for retort meals: kettles, filler-sealer, retort and boiler. Dry mixes need a blender, sifter and packing machine. The retort is the heart of the plant, so choose it carefully.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "RTE Food Manufacturing Process",
    split: 2,
    steps: [
      "Receiving",
      "preparation",
      "cooking",
      "filling",
      "sealing",
      "retort sterilisation",
      "cooling",
      "inspection",
      "cartoning",
      "storage.",
    ],
    marginNote:
      "The critical step is sterilisation. Each product needs a validated time-temperature process (based on heat-penetration testing) so it stays safe at room temperature. Seal integrity checks matter as much as recipe.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small retort unit." },
      { label: "Power", value: "roughly 40–80 kW connected load." },
      { label: "Steam", value: "a boiler sized for kettles and retort." },
      {
        label: "Layout",
        value: "separate raw, cooking, filling and post-retort zones to avoid cross-contamination.",
      },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include pulses, rice, vegetables, spices, oil, dairy and retort pouches. Retort pouches and fuel are big cost drivers, along with ingredient prices and labour. A small unit typically needs 10–15 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence for the product category.",
      "Factory licence and boiler registration.",
      "Fire NOC and pollution control consent.",
      "Legal Metrology registration.",
      "Export registrations, if you plan to export.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an RTE Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "heat-penetration trials, shelf-life validation and production.",
    ],
    timelineNote: "Small projects usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Are you making retort meals, dry mixes or both?",
      "Is your recipe ready for retort, or does it need reformulation?",
      "Can your sales plan absorb a retort's minimum batch output?",
      "Would a co-packer suit your first year better?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an RTE Food Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "shelf-life validation", to: "shelfLife" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Process design, retort selection and layout through our ",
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
        a: "A small retort-based unit typically needs ₹50 lakh to ₹1.5 crore excluding land. A dry-mix plant costs less. The number and size of retorts are the biggest variables. A DPR confirms your exact figure.",
      },
      {
        q: "What shelf life can retort meals achieve?",
        a: "Many retort pouch meals reach 9–12 months at room temperature. The real figure depends on recipe, process and packaging, and must be validated through testing before launch. Seal quality and pouch material matter as much as the recipe itself.",
      },
      {
        q: "Do I need a boiler?",
        a: "Usually yes. Steam heats cooking kettles and many retorts. Small electric options exist, but for regular production a boiler is normally more economical. Its size depends on the number of kettles, retorts and daily batches.",
      },
      {
        q: "Can one plant make retort meals and dry mixes?",
        a: "Yes, if they have separate zones. Dry mixes need dust control, while retort meals need wet cooking areas. Plan both zones in the layout from the start. Shared utilities like power and water keep the extra cost manageable.",
      },
      {
        q: "How long does it take to set up an RTE plant?",
        a: "Usually 6–9 months for a small plant, including heat-penetration trials and shelf-life checks. Larger projects take longer, depending on construction and machinery delivery. Ready sheds and early licence applications can save weeks.",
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
        label: "Sauce and gravy plant",
        slug: "sauce-paste-gravy-plant-setup",
        img: asset("img/1604908176997-125f25cc6f3d.jpg"),
        icon: "jar",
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

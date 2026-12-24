import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const honeyProcessingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/honey-processing-plant-setup",
    plantCode: "PLANT 23",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Honey Processing Plant",
    metaTitle: "Honey Processing Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a honey processing plant? See indicative setup cost, filtration and moisture-reduction machinery, capacity, testing, licences and project steps.",
    keywords: [
      "honey processing plant setup",
      "honey processing unit",
      "honey bottling plant",
      "honey processing plant cost",
      "honey business investment",
      "honey processing machine",
      "honey processing plant capacity",
      "turnkey honey processing plant",
    ],
    serviceType: "turnkey honey processing plant",
    claudeSearch:
      "Planning a honey processing plant? See indicative setup cost, filtration and moisture-reduction machinery, capacity, testing, licences and project steps.",
    img: asset("img/1532187863486-abf9dbad1b69.jpg"),
    imgAlt: "Honey Processing Plant Setup",
    icon: "jar",
  },
  hero: {
    h1Top: "Honey Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Buyers today ask hard questions about honey: is it pure, is it raw, where does it come from? A processing plant that can answer those questions with clean processing and strong testing earns trust and better prices. This page explains products, machinery and indicative investment for a honey plant. C2Ex helps beekeeper groups, FPOs and brands plan honey processing units.",
    ctaLabel: "Discuss Your Honey Plant Project",
  },
  productFamilies: {
    heading: "What Can a Honey Processing Plant Make?",
    split: 3,
    items: [
      {
        name: "Processed honey",
        desc: "filtered, moisture-reduced, bottled honey.",
      },
      {
        name: "Raw and single-origin honey",
        desc: "minimally processed, premium positioning.",
      },
      {
        name: "Bulk honey",
        desc: "for food industry and export buyers.",
      },
      {
        name: "Value-added products",
        desc: "flavoured honey, honey spreads, comb honey.",
      },
      {
        name: "Bee by-products",
        desc: "beeswax, and with care, pollen and propolis.",
      },
    ],
    closingNote:
      "Raw honey sells on minimal processing and origin. Processed honey sells on consistency and shelf stability. Your positioning changes how much heat and filtering you use.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, batch processing, semi-auto filling",
        bestFor: "FPOs, beekeeper groups",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, continuous processing, auto filling",
        bestFor: "Regional brands",
      },
      {
        tier: "Large-scale",
        capacity: "5 tonnes/day and above",
        basis: "Automated processing, bulk and retail lines",
        bestFor: "Exporters, large brands",
      },
    ],
    footnote:
      "Output depends on honey supply, which is seasonal and varies by flowering.",
  },
  investment: {
    heading: "Honey Processing Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–50 lakh" },
      { tier: "Medium-scale", amount: "₹1–2 crore" },
      { tier: "Large-scale", amount: "₹5 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Receiving, processing room, bottling, storage" },
      { component: "Machinery", covers: "Heating, filtering, moisture reduction, settling, filling" },
      { component: "Utilities", covers: "Hot water or steam, power" },
      { component: "Quality lab", covers: "Moisture and basic quality checks" },
      { component: "Pre-operative", covers: "Licences, DPR, testing" },
      { component: "Working capital", covers: "Raw honey buying, jars, labels" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land, bee colonies and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Honey Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Honey Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Drum warmer or heating tank", role: "Liquefies honey gently", selection: "Batch size" },
      { name: "Strainers and filters", role: "Remove wax and debris", selection: "Filtration level" },
      { name: "Moisture reduction unit", role: "Lowers moisture under vacuum", selection: "Target moisture" },
      { name: "Settling tanks", role: "Let air bubbles rise", selection: "Stock volume" },
      { name: "Filling machine", role: "Fills jars and bottles", selection: "Pack sizes" },
      { name: "Capping and labelling", role: "Seals and labels", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: gentle heating, filtration, moisture reduction, settling and filling. Raw honey brands use minimal heat and coarse straining only.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Honey Processing Process",
    split: 2,
    steps: [
      "Receiving and testing",
      "warming",
      "straining",
      "filtration",
      "moisture reduction",
      "settling",
      "bottling",
      "capping and labelling",
      "storage.",
    ],
    marginNote:
      "What matters most: controlling heat (overheating raises HMF and damages quality), reducing moisture to avoid fermentation, and testing for purity and adulteration. Many buyers ask for advanced purity tests before they buy.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,000–2,500 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 10–30 kW connected load." },
      { label: "Hygiene", value: "food-grade stainless steel, closed processing." },
      { label: "Storage", value: "cool, dry storage for raw and bottled honey." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Raw honey is the largest cost, and quality varies by source and season. Glass jars and labels are next. Testing costs are significant if you sell to export or premium buyers. A small unit typically needs 4–6 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Honey Processing Plant in India",
    split: 6,
    body: [
      "Honey plants should sit close to beekeeping clusters and collection centres. States worth comparing include ",
      { text: "Punjab", path: "locations/india/punjab" },
      ", ",
      { text: "Bihar", path: "locations/india/bihar" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      ", ",
      { text: "Himachal Pradesh", path: "locations/india/himachal-pradesh" },
      " and ",
      { text: "West Bengal", path: "locations/india/west-bengal" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and honey standards compliance.",
      "Registration with the National Bee Board, where applicable.",
      "Factory licence and local permissions.",
      "Legal Metrology registration.",
      "APEDA registration and buyer testing for export.",
    ],
    note: "We verify the current list for your products and markets.",
  },
  projectMoves: {
    heading: "How a Honey Plant Project Moves",
    split: 4,
    steps: [
      "Supply and buyer study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units often take 2–4 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Raw premium or processed mass-market honey?",
      "Can you trace honey back to beekeepers?",
      "How will you prove purity to buyers?",
      "Is supply steady across seasons?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Honey Plant",
    split: 6,
    items: [
      [
        { text: "Agricultural value addition", to: "agri" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Lab testing assistance", to: "lab" },
        " and ",
        { text: "licensing support", to: "certification" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Honey Plant Setup",
    headingSplit: ["FAQs About Honey", "Plant Setup"],
    items: [
      {
        q: "How much does a small honey processing unit cost?",
        a: "A small unit processing 200–500 kg per day typically needs ₹25–50 lakh excluding land. Moisture reduction and automatic filling drive the range. A DPR confirms the right figure for your project.",
      },
      {
        q: "Why does honey need moisture reduction?",
        a: "Honey with high moisture can ferment. Reducing moisture under gentle vacuum heat keeps it stable while protecting flavour and quality. Most standards set an upper moisture limit, so measure it batch by batch before bottling.",
      },
      {
        q: "What is HMF and why does it matter?",
        a: "HMF is a compound that rises when honey is overheated or stored too long. Standards limit it, so gentle heating and good storage are essential. Test HMF on incoming honey too, not just on the finished product.",
      },
      {
        q: "How do buyers check honey purity?",
        a: "Through laboratory tests for moisture, sugars, HMF and adulteration; some export buyers ask for advanced tests. Build testing costs into your plan. Traceability to beekeepers also builds buyer trust.",
      },
      {
        q: "Can beekeeper groups set up a honey plant?",
        a: "Yes. Beekeeper groups and FPOs often set up common processing units. Schemes such as the National Beekeeping and Honey Mission have supported this; we check current eligibility. Shared plants lower cost per member.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Honey Plant?",
    split: 3,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Honey Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Honey Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Honey Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Herbal extract and essential oil plant",
        slug: "turnkey-food-plant-setup/herbal-extract-essential-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
      {
        label: "Fruit and vegetable processing plant",
        slug: "turnkey-food-plant-setup/fruit-vegetable-processing-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "fruit",
        live: true,
      },
      {
        label: "Spice processing and premix plant",
        slug: "turnkey-food-plant-setup/spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const rtdBeverageData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/rtd-beverage-plant-setup",
    plantCode: "PLANT 12",
    categoryLabel: "Beverages",
    breadcrumbTitle: "RTD Beverage Plant",
    metaTitle: "RTD Beverage Plant Setup: Cost & Bottling Line - C2Ex",
    metaDescription:
      "Planning an RTD or functional beverage plant? See indicative cost, bottling and processing machinery, capacity, licences, locations and project steps.",
    keywords: [
      "RTD beverage plant cost",
      "RTD beverage manufacturing plant",
      "functional beverage plant setup",
      "energy drink plant",
      "beverage plant cost",
      "soft drink business investment",
      "beverage bottling machine",
      "RTD filling line capacity",
      "turnkey beverage plant",
    ],
    serviceType: "turnkey beverage plant",
    claudeSearch:
      "Planning an RTD or functional beverage plant? See indicative cost, bottling and processing machinery, capacity, licences, locations and project steps.",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    imgAlt: "RTD Beverage Plant Setup",
    icon: "bottle",
  },
  hero: {
    h1Top: "RTD Beverage Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Iced teas, sodas, lemonades, flavoured milk, electrolyte drinks, energy drinks and protein shakes: ready-to-drink beverages win on convenience, but they are unforgiving on stability and cost. A bottle that separates, fades or loses its active benefit on the shelf loses the customer. This page covers regular and functional RTD lines, machinery, locations and indicative investment. C2Ex helps brands and investors plan and set up beverage plants.",
    ctaLabel: "Discuss Your RTD Beverage Plant Project",
  },
  productFamilies: {
    heading: "What Can an RTD Beverage Plant Make?",
    split: 3,
    items: [
      {
        name: "Carbonated drinks",
        desc: "sodas, flavoured and craft sodas.",
      },
      {
        name: "Non-carbonated drinks",
        desc: "iced tea, lemonade, jaljeera, aam panna.",
      },
      {
        name: "Functional beverages",
        desc: "electrolyte, energy, vitamin, probiotic and botanical drinks.",
      },
      {
        name: "Protein and dairy-based RTDs",
        desc: "protein shakes, flavoured milk, cold coffee, lassi.",
      },
      {
        name: "Plant-based RTDs",
        desc: "almond, oat and coconut drinks.",
      },
    ],
    closingNote:
      "Carbonated and non-carbonated drinks can share much of a line. Protein and dairy RTDs need homogenisation and stronger heat treatment such as UHT or retort. Functional drinks also need precise dosing of actives. Pick your core range first.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "1,000–2,500 bottles/hour",
        basis: "1 shift, semi-auto rinse-fill-cap",
        bestFor: "New brands, regional launches",
      },
      {
        tier: "Medium-scale",
        capacity: "6,000–12,000 bottles/hour",
        basis: "2 shifts, automatic line, shrink packing",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "15,000 bottles/hour and above",
        basis: "Blow-fill-cap blocks, full automation",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Capacities assume 200–300 ml bottles. Bigger packs mean fewer bottles per hour; many short-run functional SKUs reduce real output.",
  },
  investment: {
    heading: "RTD Beverage Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹30 lakh–1 crore" },
      { tier: "Medium-scale", amount: "₹1.5–3 crore" },
      { tier: "Large-scale", amount: "₹10–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Syrup and dispensing room, processing, filling hall, warehouse" },
      { component: "Machinery", covers: "Water treatment, syrup, mixing, heat treatment, filling, labelling" },
      { component: "Utilities", covers: "Boiler, chiller, CO₂ system, compressed air" },
      { component: "Quality lab", covers: "pH, Brix and active content checks" },
      { component: "Pre-operative", covers: "Licences, DPR, stability trials" },
      { component: "Working capital", covers: "Preforms, caps, labels, ingredients, actives" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. UHT, aseptic and blow-moulding sit at the top of each range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an RTD Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for an RTD Beverage Plant",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Water treatment (RO, UV)", role: "Makes treated process water", selection: "Daily litres" },
      {
        name: "Syrup room, dispensing and mixing tanks",
        role: "Prepares and blends syrup and actives",
        selection: "Batch size, micro-ingredients",
      },
      {
        name: "High-shear mixer and homogeniser",
        role: "Disperses proteins, keeps drinks stable",
        selection: "Protein and dairy RTDs",
      },
      { name: "Carbonator", role: "Adds CO₂", selection: "Only for carbonated drinks" },
      { name: "Pasteuriser, UHT or retort", role: "Makes drinks shelf-stable", selection: "Product type" },
      { name: "Rinse-fill-cap machine", role: "Fills and caps bottles or cans", selection: "Bottles per hour" },
      { name: "Labeller and shrink packer", role: "Labels and packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: water treatment, syrup preparation, heat treatment or carbonation, filling and labelling. Homogenisers and UHT are essential for protein drinks; in-house blow moulding makes sense only at higher volumes.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "RTD Beverage Manufacturing Process",
    split: 2,
    steps: [
      "Water treatment",
      "ingredient dispensing",
      "syrup preparation",
      "blending",
      "(homogenisation)",
      "filtration",
      "carbonation or heat treatment",
      "filling and capping",
      "(tunnel pasteurisation)",
      "coding and labelling",
      "packing",
      "release testing.",
    ],
    marginNote:
      "What matters most: water quality, stable formulation (no settling, colour loss or flavour drift), protecting heat-sensitive vitamins and probiotics, and hygienic filling.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 5,000–10,000 sq. ft. for a small line, including warehouse." },
      { label: "Power", value: "roughly 100–200 kW connected load." },
      { label: "Water", value: "often 2–3 litres of water per litre of product, including cleaning." },
      { label: "Utilities", value: "chiller, boiler, CO₂ storage and compressed air." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include sugar or sweeteners, flavours, acids, concentrates, CO₂, proteins, vitamins, botanical extracts and packaging. PET preforms, caps and labels are major cost drivers, along with actives for functional drinks and distribution. A small line typically needs 10–20 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an RTD Beverage Plant in India",
    split: 5,
    body: [
      "RTD plants sit best close to their markets because finished drinks are heavy to transport, and they need reliable water. States worth comparing include ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      " and ",
      { text: "Haryana", path: "locations/india/haryana" },
      " for the ",
      { text: "Delhi", path: "locations/india/delhi" },
      " NCR market. Each state page lists industrial areas, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and beverage standards; functional drinks often fall under nutraceutical or caffeinated beverage regulations.",
      "Factory licence and boiler registration.",
      "Pollution control consent and groundwater permission, where applicable.",
      "Fire NOC and Legal Metrology registration.",
    ],
    note: "Claims and ingredients must follow FSSAI rules. We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How an RTD Project Moves",
    split: 4,
    steps: [
      "Product and claim review",
      "formulation",
      "feasibility",
      "DPR",
      "line design",
      "procurement",
      "installation",
      "stability trials and production.",
    ],
    timelineNote: "Small plants typically take 6–12 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Regular, functional or protein drinks first?",
      "Is your formula stable for the shelf life you need?",
      "Own plant or co-packer for year one?",
      "Which pack format do your buyers prefer?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an RTD Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "reverse formulation", to: "reverse" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Line and water planning through our ",
        { text: "RTD beverage plant setup service", to: "rtd" },
      ],
      [
        { text: "Certification and licensing assistance", to: "certification" },
        " and ",
        { text: "turnkey execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About RTD Beverage Plant Setup",
    headingSplit: ["FAQs About RTD", "Beverage Plant Setup"],
    items: [
      {
        q: "How much does a small RTD beverage plant cost?",
        a: "A small semi-automatic line typically needs ₹30 lakh to ₹1 crore excluding land. Heat treatment, filling automation and pack format drive the range. A DPR confirms your figure.",
      },
      {
        q: "Can one line make sodas and functional drinks?",
        a: "Often yes, with a dispensing room for actives and a suitable heat treatment step. Protein drinks need homogenisation and UHT, so plan for them separately if they are in your range.",
      },
      {
        q: "PET, glass or cans?",
        a: "PET is light and cheap; glass suits premium and hot-fill products; cans suit sodas and energy drinks. Your market and filler choice decide.",
      },
      {
        q: "Are functional drink claims regulated?",
        a: "Yes. Ingredients and claims must follow FSSAI rules, often under nutraceutical regulations. We guide compliance; authorities approve.",
      },
      {
        q: "Should I start with a co-packer?",
        a: "Many new brands do, to prove the product and build sales before investing in a line. Your own plant makes sense when volumes are steady.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your RTD Beverage Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Beverage Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an RTD Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey RTD Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Juice and pulp extraction plant",
        slug: "turnkey-food-plant-setup/juice-pulp-extraction-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "citrus",
        live: true,
      },
      {
        label: "Spray drying plant",
        slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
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

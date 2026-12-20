import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const rtdBeverageData: TurnkeyPlantData = {
  page: {
    slug: "rtd-beverage-plant-setup",
    plantCode: "PLANT 11",
    categoryLabel: "Beverages",
    breadcrumbTitle: "RTD Beverage Plant",
    metaTitle: "RTD Beverage Plant Setup: Cost & Machinery Guide - C2Ex",
    metaDescription:
      "Planning an RTD beverage plant? See indicative cost by bottles per hour, filling and processing machinery, stability, licences and project steps.",
    keywords: [
      "RTD beverage plant cost",
      "ready to drink beverage manufacturing plant",
      "beverage bottling plant",
      "beverage bottling plant cost",
      "RTD beverage business investment",
      "beverage filling machine",
      "bottling line capacity",
      "turnkey beverage bottling plant",
    ],
    serviceType: "turnkey beverage bottling plant",
    claudeSearch:
      "Planning an RTD beverage plant? See indicative cost by bottles per hour, filling and processing machinery, stability, licences and project steps.",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    imgAlt: "RTD Beverage Plant Setup",
    icon: "bottle",
  },
  hero: {
    h1Top: "RTD Beverage Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Iced teas, flavoured milk, carbonated drinks, lemonades: ready-to-drink beverages win on convenience, but they are unforgiving on stability and cost. A bottle that separates or fades on the shelf loses the customer. This page explains the plant options, bottling line and indicative investment. C2Ex helps brands and investors plan and set up RTD beverage plants.",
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
        name: "Dairy-based RTDs",
        desc: "flavoured milk, cold coffee, lassi (need dairy processing).",
      },
      {
        name: "Plant-based RTDs",
        desc: "almond, oat and coconut drinks.",
      },
    ],
    closingNote:
      "Carbonated and non-carbonated drinks can share much of a line. Dairy RTDs need different heat treatment and hygiene, so plan them separately.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "1,000–2,000 bottles/hour",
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
        capacity: "24,000 bottles/hour and above",
        basis: "Blow-fill-cap blocks, full automation",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Capacities assume 200–300 ml bottles. Bigger packs mean fewer bottles per hour.",
  },
  investment: {
    heading: "RTD Beverage Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹1–3 crore" },
      { tier: "Medium-scale", amount: "₹6–15 crore" },
      { tier: "Large-scale", amount: "₹30–80 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Syrup room, filling hall, warehouse" },
      { component: "Machinery", covers: "Water treatment, syrup, mixing, filling, labelling" },
      { component: "Utilities", covers: "Boiler, chiller, CO₂ system, compressed air" },
      { component: "Installation", covers: "Erection, CIP, commissioning" },
      { component: "Pre-operative", covers: "Licences, DPR, stability trials" },
      { component: "Working capital", covers: "Preforms, caps, labels, ingredients" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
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
      { name: "Syrup room and mixing tanks", role: "Prepares and blends syrup", selection: "Batch size" },
      { name: "Carbonator (for sodas)", role: "Adds CO₂", selection: "Only for carbonated drinks" },
      { name: "Pasteuriser or tunnel pasteuriser", role: "Makes drinks shelf-stable", selection: "Product type" },
      { name: "Rinse-fill-cap machine", role: "Fills and caps bottles", selection: "Bottles per hour" },
      { name: "Blow moulder (optional)", role: "Makes PET bottles in-house", selection: "Large plants" },
      { name: "Labeller and shrink packer", role: "Labels and packs", selection: "Pack format" },
    ],
    summaryNote:
      "Essential: water treatment, syrup preparation, heat treatment or carbonation, filling and labelling. In-house blow moulding makes sense only at higher volumes.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "RTD Beverage Manufacturing Process",
    split: 2,
    steps: [
      "Water treatment",
      "syrup preparation",
      "blending",
      "filtration",
      "carbonation or pasteurisation",
      "filling and capping",
      "(tunnel pasteurisation where used)",
      "coding and labelling",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: water quality, stable formulation (no settling, colour loss or flavour drift) and hygienic filling.",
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
    body: "Inputs include sugar or sweeteners, flavours, acids, concentrates, CO₂ and packaging. PET preforms, caps and labels are major cost drivers, along with distribution. A small line typically needs 10–20 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and beverage standards.",
      "Factory licence and boiler registration.",
      "Pollution control consent and groundwater permission, where applicable.",
      "Fire NOC and Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an RTD Project Moves",
    split: 4,
    steps: [
      "Product and market study",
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
      "Is your formula stable for the shelf life you need?",
      "Own plant or co-packer for year one?",
      "Can you sell enough to keep the line running?",
      "Which pack format do your buyers prefer?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an RTD Plant",
    split: 6,
    items: [
      [
        "Formulation through our ",
        { text: "beverage formulation consultants", consultant: "beverageFormulation" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Line planning through our ",
        { text: "RTD beverage plant setup service", to: "rtd" },
        " and ",
        { text: "beverage plant setup consultants", consultant: "beveragePlant" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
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
        a: "A small semi-automatic bottling line typically needs ₹1–3 crore excluding land. Automation, water treatment and pack format drive the range. A DPR confirms the right figure for your products and volumes.",
      },
      {
        q: "What capacity should a new RTD plant start with?",
        a: "Most new plants start at 1,000–2,000 bottles per hour. Size the line for realistic sales, not peak dreams, because idle beverage lines lose money fast. Leave room in the layout to add a faster filler later.",
      },
      {
        q: "Can one line fill carbonated and non-carbonated drinks?",
        a: "Often yes, with a carbonator and suitable filler. Dairy-based drinks need different processing and hygiene, so they usually need a separate line. Confirm filler compatibility with vendors before you buy.",
      },
      {
        q: "How do I stop my drink from settling or fading?",
        a: "Through formulation: stabilisers, emulsions, pH control and light-protective packaging. Stability testing before launch catches these problems early. Accelerated shelf-life tests give early answers within weeks.",
      },
      {
        q: "Should I start with a co-packer?",
        a: "Many brands do. A co-packer lets you test the market and build volume before investing. Once volumes are steady, your own plant usually lowers cost per bottle. We help you compare both routes with real numbers.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your RTD Beverage Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore RTD Beverage Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an RTD Plant Investment Assessment" },
      { lead: "Running a bottling unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey RTD Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Juice processing plant",
        slug: "juice-processing-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "citrus",
        live: true,
      },
      {
        label: "Functional beverage plant",
        slug: "functional-beverage-plant-setup",
        img: asset("img/1622597467836-f3285f2131b8.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Tea and coffee processing plant",
        slug: "tea-coffee-processing-plant-setup",
        img: asset("img/1544145945-f90425340c7e.jpg"),
        icon: "cup",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

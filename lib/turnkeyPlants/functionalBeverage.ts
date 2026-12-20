import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const functionalBeverageData: TurnkeyPlantData = {
  page: {
    slug: "functional-beverage-plant-setup",
    plantCode: "PLANT 13",
    categoryLabel: "Beverages",
    breadcrumbTitle: "Functional Beverage Plant",
    metaTitle: "Functional Beverage Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a functional or health drink plant? See indicative setup cost, ingredient handling, processing and filling machinery, stability and project steps.",
    keywords: [
      "functional beverage plant setup",
      "health drink manufacturing plant",
      "energy drink manufacturing plant",
      "functional beverage plant cost",
      "health drink business investment",
      "functional beverage production line",
      "protein drink manufacturing machine",
      "turnkey functional beverage plant",
    ],
    serviceType: "turnkey functional beverage plant",
    claudeSearch:
      "Planning a functional or health drink plant? See indicative setup cost, ingredient handling, processing and filling machinery, stability and project steps.",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    imgAlt: "Functional Beverage Plant Setup",
    icon: "bottle",
  },
  hero: {
    h1Top: "Functional Beverage Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Protein shakes, electrolyte drinks, energy drinks, probiotic and botanical drinks: functional beverages sell a benefit, not just a taste. That means active ingredients must survive processing and stay effective until the last day of shelf life. This page covers the plant options, machinery and indicative investment. C2Ex helps health and wellness brands plan functional beverage plants.",
    ctaLabel: "Discuss Your Functional Beverage Plant Project",
  },
  productFamilies: {
    heading: "What Can a Functional Beverage Plant Make?",
    split: 3,
    items: [
      {
        name: "Sports and hydration",
        desc: "electrolyte drinks, isotonic drinks.",
      },
      {
        name: "Protein drinks",
        desc: "dairy or plant-protein shakes.",
      },
      {
        name: "Energy drinks",
        desc: "caffeinated and vitamin-fortified drinks.",
      },
      {
        name: "Botanical and gut-health drinks",
        desc: "ashwagandha, ginger, kombucha, probiotic drinks.",
      },
      {
        name: "Powder formats",
        desc: "drink mixes and effervescent tablets (see our nutraceutical powder guide).",
      },
    ],
    closingNote:
      "Protein drinks behave very differently from clear energy drinks. Protein needs homogenisation and stronger heat treatment; clear drinks need clarity and flavour stability. Pick your core range first.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500–1,000 litres/hour",
        basis: "1 shift, batch processing, semi-auto filling",
        bestFor: "New brands, pilots",
      },
      {
        tier: "Medium-scale",
        capacity: "2,000–5,000 litres/hour",
        basis: "2 shifts, UHT or retort, auto filling",
        bestFor: "Growing brands",
      },
      {
        tier: "Large-scale",
        capacity: "10,000 litres/hour and above",
        basis: "Aseptic or high-speed filling",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Real output depends on batch changeovers. Many functional brands run several short-run SKUs.",
  },
  investment: {
    heading: "Functional Beverage Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹1–2.5 crore" },
      { tier: "Medium-scale", amount: "₹5–12 crore" },
      { tier: "Large-scale", amount: "₹25–60 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Ingredient store, dispensing room, processing, filling" },
      { component: "Machinery", covers: "Dispensing, mixing, homogenising, heat treatment, filling" },
      { component: "Utilities", covers: "Water treatment, steam, chilling, compressed air" },
      { component: "Installation", covers: "Erection, CIP, validation" },
      { component: "Pre-operative", covers: "Licences, DPR, stability and lab testing" },
      { component: "Working capital", covers: "Active ingredients, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Functional Beverage Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Functional Beverages",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Precision weighing and dispensing", role: "Doses actives accurately", selection: "Micro-ingredients" },
      { name: "High-shear mixer", role: "Disperses powders and proteins", selection: "Protein load" },
      { name: "Homogeniser", role: "Keeps protein and fats stable", selection: "Protein drinks" },
      { name: "UHT, pasteuriser or retort", role: "Makes product shelf-stable", selection: "Product type" },
      { name: "Filler and capper", role: "Fills bottles or cans", selection: "Pack format" },
      { name: "In-process lab equipment", role: "Checks pH, Brix, viscosity", selection: "Quality control" },
    ],
    summaryNote:
      "Essential: accurate dispensing, mixing, heat treatment and filling. Homogenisers and UHT are essential for protein drinks; clear drinks may need only pasteurisation.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Functional Beverage Process",
    split: 2,
    steps: [
      "Ingredient receiving and testing",
      "weighing and dispensing",
      "hydration and mixing",
      "homogenisation (if needed)",
      "heat treatment",
      "filling and sealing",
      "cooling",
      "coding and labelling",
      "quarantine and release testing.",
    ],
    marginNote:
      "What matters most: accurate dosing of actives, protecting heat-sensitive vitamins and probiotics, and stability through shelf life. Overages are often added to cover vitamin loss over time.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 4,000–8,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 75–150 kW connected load." },
      { label: "Utilities", value: "treated water, steam, chilled water." },
      { label: "Lab", value: "a small quality lab for release checks." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Active ingredients such as proteins, vitamins and botanical extracts are expensive and drive product cost. Packaging is next. A small unit typically needs 10–15 people per shift, including quality staff.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence, often under health supplement or nutraceutical regulations.",
      "Caffeinated beverage and proprietary food standards, where relevant.",
      "Factory licence, boiler registration and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "Claims and ingredients must follow FSSAI rules. We guide compliance; authorities approve.",
  },
  projectMoves: {
    heading: "How a Functional Beverage Project Moves",
    split: 5,
    steps: [
      "Concept and claim review",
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
      "Are your claims allowed under current FSSAI rules?",
      "Can your actives survive heat treatment?",
      "Is your volume enough for your own line, or is co-packing better?",
      "Do you have testing budget for every batch?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Functional Beverage Plant",
    split: 6,
    items: [
      [
        "Formulation through our ",
        { text: "beverage formulation consultants", consultant: "beverageFormulation" },
        " and ",
        { text: "nutraceutical consultants", consultant: "nutraceutical" },
      ],
      [
        { text: "Lab testing assistance", to: "lab" },
        " and ",
        { text: "certification support", to: "certification" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and line planning",
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Functional Beverage Plant Setup",
    headingSplit: ["FAQs About Functional", "Beverage Plant Setup"],
    items: [
      {
        q: "How much does a small functional beverage plant cost?",
        a: "A small batch-processing line typically needs ₹1–2.5 crore excluding land. Protein drinks with UHT or retort cost more than clear drinks. A DPR confirms the right figure for your range.",
      },
      {
        q: "Do functional drinks need a special FSSAI category?",
        a: "Often yes. Many fall under health supplement, nutraceutical or proprietary food rules, and caffeinated drinks have their own standards. We help you identify the right category. Getting this right early avoids relabelling and delays.",
      },
      {
        q: "How do I stop protein drinks from settling?",
        a: "Through formulation and processing: the right protein, stabilisers, homogenisation and heat treatment. Stability testing confirms the result before launch. Protein type and pH have a big influence on stability.",
      },
      {
        q: "Can probiotics survive in a drink?",
        a: "Some can, with the right strains, cold chain or packaging. Heat treatment kills most probiotics, so they are often added after processing or used in chilled products. Viable counts must be tested through shelf life.",
      },
      {
        q: "Should I start with a co-packer?",
        a: "For many functional brands, yes. Co-packing lets you prove demand and stability before investing in your own plant. It also helps you finalise recipes and pack formats before buying machinery.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Functional Beverage Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Functional Beverage Opportunities" },
      { lead: "Want numbers first?", action: "Get a Functional Beverage Investment Assessment" },
      { lead: "Running a beverage unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Functional Beverage Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTD beverage plant",
        slug: "rtd-beverage-plant-setup",
        img: asset("img/1544145945-f90425340c7e.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Nutraceutical powder plant",
        slug: "nutraceutical-powder-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Protein products plant",
        slug: "protein-products-plant-setup",
        img: asset("img/1579722821273-0f6c7d44362f.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

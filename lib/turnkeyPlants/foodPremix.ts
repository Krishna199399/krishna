import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const foodPremixData: TurnkeyPlantData = {
  page: {
    slug: "food-premix-ingredient-plant-setup",
    plantCode: "PLANT 27",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Food Premix Plant",
    metaTitle: "Food Premix Plant Setup: Cost & Blending Machinery - C2Ex",
    metaDescription:
      "Planning a food premix or ingredient blending plant? See indicative setup cost, weighing, blending and packing machinery, capacity, licences and steps.",
    keywords: [
      "food premix manufacturing plant setup",
      "food ingredient blending plant",
      "premix manufacturing unit",
      "premix plant cost",
      "premix business investment",
      "premix blending machine",
      "ribbon blender capacity",
      "turnkey premix manufacturing plant",
    ],
    serviceType: "turnkey premix manufacturing plant",
    claudeSearch:
      "Planning a food premix or ingredient blending plant? See indicative setup cost, weighing, blending and packing machinery, capacity, licences and steps.",
    img: asset("img/1596040033229-a9821ebd058d.jpg"),
    imgAlt: "Food Ingredient & Premix Plant Setup",
    icon: "jar",
  },
  hero: {
    h1Top: "Food Ingredient & Premix Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Bakeries, restaurants and food factories increasingly buy ready premixes: cake mixes, seasonings, gravy bases, batter mixes and fortification blends. A premix plant looks simple, but accuracy, uniform blending and contamination control decide whether customers trust you. This page covers products, machinery and indicative investment. C2Ex helps entrepreneurs and ingredient firms plan premix plants.",
    ctaLabel: "Discuss Your Premix Plant Project",
  },
  productFamilies: {
    heading: "What Can a Premix Plant Make?",
    split: 3,
    items: [
      {
        name: "Bakery premixes",
        desc: "cake, muffin, bread and cookie mixes.",
      },
      {
        name: "Seasonings and spice blends",
        desc: "snack seasonings, masala blends.",
      },
      {
        name: "HoReCa premixes",
        desc: "gravy bases, batter and coating mixes, beverage premixes.",
      },
      {
        name: "Instant mixes",
        desc: "dosa, idli, dhokla, soup mixes for retail.",
      },
      {
        name: "Micronutrient premixes",
        desc: "vitamin and mineral blends for fortification.",
      },
    ],
    closingNote:
      "B2B premixes are made to customer specifications and sold in bulk bags. Retail mixes need branding and consumer packaging. Many plants start B2B and add retail later.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day",
        basis: "1 shift, manual weighing, ribbon blender",
        bestFor: "Startups, HoReCa suppliers",
      },
      {
        tier: "Medium-scale",
        capacity: "2–5 tonnes/day",
        basis: "2 shifts, multiple blenders, auto packing",
        bestFor: "B2B ingredient suppliers",
      },
      {
        tier: "Large-scale",
        capacity: "20 tonnes/day and above",
        basis: "Automated dosing, bulk handling",
        bestFor: "Large ingredient companies",
      },
    ],
    footnote:
      "Changeovers reduce real output, so plants with many recipes plan dedicated blenders for allergen or colour-heavy products.",
  },
  investment: {
    heading: "Premix Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–60 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–4 crore" },
      { tier: "Large-scale", amount: "₹10–25 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw material store, dispensing, blending, packing rooms" },
      { component: "Machinery", covers: "Sifting, weighing, blending, packing, metal detection" },
      { component: "Utilities", covers: "Dust extraction, air handling, power" },
      { component: "Quality lab", covers: "Moisture, particle size, basic micro checks" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      { component: "Working capital", covers: "Ingredients, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Premix Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Premix Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Vibro sifter", role: "Removes lumps and foreign matter", selection: "Mesh size" },
      { name: "Precision scales", role: "Weigh major and minor ingredients", selection: "Accuracy for micro-ingredients" },
      { name: "Ribbon or paddle blender", role: "Mixes powders uniformly", selection: "Batch size, fragile particles" },
      { name: "Fat or liquid spray system", role: "Adds oils and flavours", selection: "Recipe type" },
      { name: "Packing machine", role: "Fills bags or pouches", selection: "Pack size" },
      { name: "Metal detector", role: "Final safety check", selection: "Line speed" },
    ],
    summaryNote:
      "Essential: sifting, accurate weighing, blending, packing and metal detection. Liquid spray, automatic dosing and bulk handling come with scale.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Premix Manufacturing Process",
    split: 2,
    steps: [
      "Ingredient receiving and checking",
      "sifting",
      "weighing (major and minor)",
      "pre-blending of micro-ingredients",
      "main blending",
      "liquid addition (if needed)",
      "in-process check",
      "packing",
      "metal detection",
      "labelling",
      "storage.",
    ],
    marginNote:
      "What matters most: weighing accuracy, blend uniformity, moisture control and allergen separation. Micro-ingredients are pre-blended so they spread evenly.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 15–40 kW connected load." },
      { label: "Dust control", value: "extraction at sifting and blending." },
      { label: "Climate", value: "dry storage and packing rooms." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include flours, sugar, starches, spices, milk solids, flavours, leavening agents, vitamins and minerals. Ingredient prices and packaging drive cost. A small unit typically needs 5–8 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence; fortification standards for micronutrient premixes.",
      "Factory licence and local permissions.",
      "Legal Metrology registration for retail packs.",
      "Buyer audits and certifications for B2B customers.",
    ],
    note: "We verify the current list for your products.",
  },
  projectMoves: {
    heading: "How a Premix Project Moves",
    split: 3,
    steps: [
      "Product and buyer study",
      "recipe development",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small plants often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "B2B custom blends or retail brand?",
      "How many recipes and how often will you change over?",
      "How will you control allergens?",
      "Do your buyers need certifications?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Premix Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "reverse formulation", to: "reverse" },
        " of benchmark mixes",
      ],
      [
        { text: "Market research", to: "research" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        { text: "Certification and licensing assistance", to: "certification" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Premix Plant Setup",
    headingSplit: ["FAQs About Premix", "Plant Setup"],
    items: [
      {
        q: "How much does a small premix plant cost?",
        a: "A small blending and packing unit typically needs ₹25–60 lakh excluding land. Automatic dosing, multiple blenders and bulk handling raise the figure. A DPR confirms the right number.",
      },
      {
        q: "How do I make sure the blend is uniform?",
        a: "By pre-blending small ingredients, using the right blender and mixing time, and testing samples from different points. Uniformity validation is part of plant trials. Record results for every recipe.",
      },
      {
        q: "Can one plant make sweet and savoury premixes?",
        a: "Yes, with careful cleaning or separate blenders. Strong spices and colours carry over easily, so many plants dedicate equipment to each family. Plan this in the layout from the start.",
      },
      {
        q: "What is a micronutrient premix?",
        a: "A blend of vitamins and minerals used to fortify foods like flour, rice or oil. It needs very accurate weighing and must meet FSSAI fortification standards. Buyers usually ask for detailed test reports.",
      },
      {
        q: "Is B2B or retail the better start?",
        a: "B2B often gives steadier volumes and lower marketing cost. Retail earns more per kilo but needs brand building. Many plants start B2B and add retail later. Your recipes and network should decide.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Premix Plant?",
    split: 3,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Premix Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Premix Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Premix Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Spice processing plant",
        slug: "spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
      {
        label: "Bakery and biscuit plant",
        slug: "bakery-biscuit-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Nutraceutical powder plant",
        slug: "nutraceutical-powder-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

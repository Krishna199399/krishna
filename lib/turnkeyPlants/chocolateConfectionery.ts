import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const chocolateConfectioneryData: TurnkeyPlantData = {
  page: {
    slug: "chocolate-confectionery-plant-setup",
    plantCode: "PLANT 15",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Chocolate & Confectionery Plant",
    metaTitle: "Chocolate & Confectionery Plant Setup: Cost - C2Ex",
    metaDescription:
      "Planning a chocolate or confectionery plant? See indicative setup cost, refining, conching, tempering and moulding machinery, capacity and project steps.",
    keywords: [
      "chocolate manufacturing plant setup",
      "confectionery manufacturing plant",
      "candy manufacturing unit",
      "chocolate plant cost",
      "chocolate business investment",
      "chocolate making machine",
      "chocolate tempering machine",
      "confectionery machinery",
      "turnkey chocolate plant",
    ],
    serviceType: "turnkey chocolate plant",
    claudeSearch:
      "Planning a chocolate or confectionery plant? See indicative setup cost, refining, conching, tempering and moulding machinery, capacity and project steps.",
    img: asset("img/1509440159596-0249088772ff.jpg"),
    imgAlt: "Chocolate & Confectionery Plant Setup",
    icon: "bean",
  },
  hero: {
    h1Top: "Chocolate & Confectionery Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Craft chocolate, gifting boxes, toffees and gummies: Indian confectionery is moving towards premium and better-for-you products. Making them well means precise temperature control at every stage. This page explains the product options, machinery and indicative investment for a chocolate or confectionery plant. C2Ex helps brands and entrepreneurs plan and set up these plants.",
    ctaLabel: "Discuss Your Chocolate Plant Project",
  },
  productFamilies: {
    heading: "What Can a Chocolate & Confectionery Plant Make?",
    split: 4,
    items: [
      {
        name: "Chocolate",
        desc: "bars, filled chocolates, enrobed products, bean-to-bar.",
      },
      {
        name: "Compound chocolate products",
        desc: "coatings, chips and gifting items.",
      },
      {
        name: "Sugar confectionery",
        desc: "toffees, hard-boiled candy, lollipops.",
      },
      {
        name: "Gummies and jellies",
        desc: "including vitamin and functional gummies.",
      },
    ],
    closingNote:
      "Real chocolate (cocoa butter) needs tempering; compound chocolate (vegetable fat) does not. Sugar confectionery uses cooking and forming instead. Each needs a different line.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "50–300 kg/day",
        basis: "1 shift, melangeur or small refiner, manual moulding",
        bestFor: "Craft and gifting brands",
      },
      {
        tier: "Medium-scale",
        capacity: "1–3 tonnes/day",
        basis: "2 shifts, ball mill, tempering, moulding line",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "10 tonnes/day and above",
        basis: "Automated refining, conching, moulding, enrobing",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Bean-to-bar adds roasting, winnowing and long refining, so daily output is lower than plants starting from chocolate mass or compound.",
  },
  investment: {
    heading: "Chocolate Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹30–80 lakh" },
      { tier: "Medium-scale", amount: "₹3–8 crore" },
      { tier: "Large-scale", amount: "₹25–60 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Temperature and humidity controlled rooms" },
      { component: "Machinery", covers: "Refining, conching, tempering, moulding, cooling, wrapping" },
      { component: "Utilities", covers: "Air conditioning, chillers, power" },
      { component: "Installation", covers: "Erection, line balancing" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      { component: "Working capital", covers: "Cocoa, sugar, milk solids, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Chocolate Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Chocolate & Confectionery",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Melangeur or ball mill refiner", role: "Grinds to smooth particle size", selection: "Batch vs. continuous" },
      { name: "Conche", role: "Develops flavour and texture", selection: "Real chocolate" },
      { name: "Tempering machine", role: "Sets cocoa butter crystals", selection: "Real chocolate only" },
      { name: "Moulding line with vibrator", role: "Forms bars and shapes", selection: "Shapes, speed" },
      { name: "Cooling tunnel", role: "Sets chocolate quickly", selection: "Line length" },
      { name: "Cooker and depositor", role: "Makes candy and gummies", selection: "Sugar confectionery" },
      { name: "Wrapping machine", role: "Wraps bars and candies", selection: "Pack style" },
    ],
    summaryNote:
      "Essential for chocolate: refining, tempering, moulding, cooling and wrapping. Enrobers suit wafers and bars with fillings. Candy and gummies need cookers and depositors.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Chocolate Manufacturing Process",
    split: 2,
    steps: [
      "Ingredient weighing",
      "mixing",
      "refining",
      "conching",
      "tempering",
      "moulding or enrobing",
      "cooling",
      "demoulding",
      "wrapping",
      "cool storage.",
    ],
    marginNote:
      "What matters most: particle size (smoothness), correct tempering (snap and shine) and temperature control in every room. Poor tempering causes bloom, the white haze customers return.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,500–3,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 30–60 kW connected load, much of it cooling." },
      { label: "Climate", value: "production and storage around 18–22 °C with controlled humidity." },
      { label: "Cold chain", value: "cool storage and careful summer distribution." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include cocoa mass or powder, cocoa butter, compound fat, sugar, milk solids, nuts and packaging. Cocoa prices swing heavily on world markets, which can change your margin quickly. A small unit typically needs 6–12 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence and chocolate or confectionery standards.",
      "Factory licence and local permissions.",
      "Fire NOC and pollution control consent, where applicable.",
      "Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Chocolate Project Moves",
    split: 3,
    steps: [
      "Product and market study",
      "recipe development",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units often take 4–6 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Real chocolate, compound or sugar confectionery?",
      "Gifting and premium, or mass market?",
      "How will you protect products in summer distribution?",
      "Can you absorb cocoa price swings?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Chocolate Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "reverse formulation", to: "reverse" },
      ],
      [
        { text: "Market research", to: "research" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Machinery planning and ",
        { text: "process development", to: "process" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Chocolate Plant Setup",
    headingSplit: ["FAQs About Chocolate", "Plant Setup"],
    items: [
      {
        q: "How much does a small chocolate unit cost?",
        a: "A small craft or compound chocolate unit typically needs ₹30–80 lakh excluding land. Bean-to-bar equipment and automated moulding raise the figure. A DPR confirms the right number for your products.",
      },
      {
        q: "What is the difference between real and compound chocolate?",
        a: "Real chocolate uses cocoa butter and needs tempering. Compound chocolate uses vegetable fat, is easier to handle and cheaper, but must be labelled correctly under FSSAI rules. Many brands use compound for coatings and real chocolate for premium bars.",
      },
      {
        q: "Do I need air conditioning in a chocolate plant?",
        a: "Yes. Chocolate melts and blooms with heat and humidity. Production and storage areas usually stay around 18–22 °C with humidity control. Plan the HVAC load early, as it affects power and budget.",
      },
      {
        q: "Can I make gummies in the same plant?",
        a: "Yes, with separate cooking and depositing equipment. Functional or vitamin gummies may also need nutraceutical compliance, which we can guide. Keep sugar cooking areas separate from chocolate rooms.",
      },
      {
        q: "What shelf life does chocolate have?",
        a: "Often 9–12 months for well-made, well-packed products. Fillings, nuts and milk content reduce it. We validate shelf life through testing before launch. Cool, dry storage in distribution is equally important.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Chocolate Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Confectionery Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Chocolate Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Chocolate Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Bakery and biscuit plant",
        slug: "bakery-biscuit-plant-setup",
        img: asset("img/1509440159596-0249088772ff.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Ice cream plant",
        slug: "ice-cream-plant-setup",
        img: asset("img/1556911220-e15b29be8c8f.jpg"),
        icon: "cup",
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

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const petFoodData: TurnkeyPlantData = {
  page: {
    slug: "pet-food-plant-setup",
    plantCode: "PLANT 26",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Pet Food Plant",
    metaTitle: "Pet Food Plant Setup: Cost, Extruder & Machinery - C2Ex",
    metaDescription:
      "Planning a pet food or animal feed plant? See indicative setup cost, extrusion, drying and coating machinery, capacity, standards and project steps in India.",
    keywords: [
      "pet food manufacturing plant setup",
      "dog food manufacturing plant",
      "animal feed plant",
      "pet food plant cost",
      "pet food business investment",
      "pet food extruder",
      "pet food production line capacity",
      "turnkey pet food plant",
    ],
    serviceType: "turnkey pet food plant",
    claudeSearch:
      "Planning a pet food or animal feed plant? See indicative setup cost, extrusion, drying and coating machinery, capacity, standards and project steps in India.",
    img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
    imgAlt: "Pet Food & Animal Nutrition Plant Setup",
    icon: "crate",
  },
  hero: {
    h1Top: "Pet Food & Animal Nutrition Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "More Indian families now treat pets as family, and they want packaged, balanced food made locally. That makes pet food one of the faster-growing processed food categories. This page explains the product options, extrusion line and indicative investment for a pet food or animal nutrition plant. C2Ex helps entrepreneurs and feed companies plan these plants.",
    ctaLabel: "Discuss Your Pet Food Plant Project",
  },
  productFamilies: {
    heading: "What Can a Pet Food Plant Make?",
    split: 3,
    items: [
      {
        name: "Dry kibble",
        desc: "dog and cat food made by extrusion.",
      },
      {
        name: "Treats and chews",
        desc: "baked biscuits, jerky-style treats, dental chews.",
      },
      {
        name: "Wet food",
        desc: "gravies and pâtés in pouches or cans (retort process).",
      },
      {
        name: "Animal feed",
        desc: "poultry, cattle and aqua feed pellets.",
      },
    ],
    closingNote:
      "Dry kibble is the most common starting point. Wet food needs retort processing like RTE meals, and treats can often be made on smaller baking or drying lines.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "100–300 kg/hour",
        basis: "1 shift, small extruder or treat line",
        bestFor: "New brands, treats",
      },
      {
        tier: "Medium-scale",
        capacity: "1–2 tonnes/hour",
        basis: "2 shifts, twin- or single-screw extruder, dryer, coater",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "5–10 tonnes/hour",
        basis: "Automated lines, multiple recipes",
        bestFor: "Large brands, feed companies",
      },
    ],
    footnote:
      "Extruder throughput is the bottleneck; dryer and coater must match it.",
  },
  investment: {
    heading: "Pet Food Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹5–15 crore" },
      { tier: "Large-scale", amount: "₹40–100 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw material store, process hall, packing" },
      { component: "Machinery", covers: "Grinding, mixing, conditioning, extrusion, drying, coating" },
      { component: "Utilities", covers: "Boiler for steam, power, dust and odour control" },
      { component: "Installation", covers: "Erection, line trials" },
      { component: "Pre-operative", covers: "Approvals, DPR, recipe trials" },
      { component: "Working capital", covers: "Grains, protein meals, fats, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Wet food (retort) lines add cost. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Pet Food Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Pet Food Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Hammer mill", role: "Grinds grains and meals", selection: "Particle size" },
      { name: "Mixer", role: "Blends recipe ingredients", selection: "Batch size" },
      { name: "Preconditioner", role: "Adds steam and moisture", selection: "Cooking quality" },
      { name: "Extruder (single or twin screw)", role: "Cooks and shapes kibble", selection: "Recipe range, fat level" },
      { name: "Dryer and cooler", role: "Brings moisture down", selection: "Throughput" },
      { name: "Fat and flavour coater", role: "Coats kibble", selection: "Palatability" },
      { name: "Packing machine", role: "Bags product", selection: "Pack size" },
    ],
    summaryNote:
      "Essential for kibble: grinding, mixing, conditioning, extrusion, drying, coating and packing. Twin-screw extruders handle higher fat and meat inclusion but cost more.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Pet Food Manufacturing Process",
    split: 2,
    steps: [
      "Raw material receiving",
      "grinding",
      "batching and mixing",
      "preconditioning",
      "extrusion",
      "drying",
      "cooling",
      "fat and flavour coating",
      "screening",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: a balanced recipe, correct cooking in the extruder, final moisture and safe storage of meat meals and fats to prevent rancidity.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–6,000 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 75–150 kW connected load." },
      { label: "Steam", value: "a boiler for conditioning." },
      { label: "Odour control", value: "meat meals and fats need good ventilation and handling." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include cereals, meat or fish meal, plant proteins, fats, vitamin and mineral premix, and packaging. Protein sources are the biggest cost driver. A small unit typically needs 6–12 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "Pet food is not regulated like human food by FSSAI; BIS standards exist for dog and cat food.",
      "Animal feed may need registrations under the Department of Animal Husbandry and state rules.",
      "Factory licence, boiler registration and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "Rules in this category are evolving, so we verify current requirements for your products.",
  },
  projectMoves: {
    heading: "How a Pet Food Project Moves",
    split: 4,
    steps: [
      "Market and recipe study",
      "feasibility",
      "DPR",
      "line design",
      "procurement",
      "installation",
      "recipe trials and production.",
    ],
    timelineNote: "Small plants usually take 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Dry kibble, treats, wet food or animal feed?",
      "Can you match imported brands on quality and price?",
      "Do you have reliable protein meal supply?",
      "Which channels: pet shops, online or vets?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Pet Food Plant",
    split: 6,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "business opportunity identification", to: "opportunity" },
      ],
      [
        "Recipe and ",
        { text: "process development", to: "process" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "machine design", to: "machine" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Pet Food Plant Setup",
    headingSplit: ["FAQs About Pet Food", "Plant Setup"],
    items: [
      {
        q: "How much does a small pet food plant cost?",
        a: "A small kibble or treat unit typically needs ₹50 lakh to ₹1.5 crore excluding land. Extruder type and line automation drive the range. A DPR confirms the figure for your products and capacity.",
      },
      {
        q: "Single-screw or twin-screw extruder?",
        a: "Single-screw extruders are cheaper and suit standard kibble. Twin-screw extruders handle higher fat, fresh meat and more recipe variety, but cost more. Your recipe plans for the next few years should decide.",
      },
      {
        q: "Does pet food need FSSAI licence?",
        a: "Pet food is generally not covered by FSSAI like human food. BIS standards exist for dog and cat food, and other rules may apply. We check current requirements for you.",
      },
      {
        q: "Can the same plant make animal feed?",
        a: "Often yes, with recipe and setting changes, since both use grinding, mixing and extrusion or pelleting. Keep hygiene and labelling clearly separate. Check the rules that apply to each product.",
      },
      {
        q: "Can I start with treats instead of kibble?",
        a: "Yes. Treats can be made on smaller baking or drying lines with less investment, helping you build a brand before installing an extruder. Treats also earn good margins per kilo.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Pet Food Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Pet Food Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Pet Food Plant Investment Assessment" },
      { lead: "Running a feed unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Pet Food Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Snacks and namkeen plant",
        slug: "snacks-namkeen-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "bowl",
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
        label: "Meat and poultry processing plant",
        slug: "meat-poultry-processing-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "factory",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

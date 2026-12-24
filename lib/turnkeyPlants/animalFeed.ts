import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const animalFeedData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/animal-feed-plant-setup",
    plantCode: "PLANT 22",
    categoryLabel: "Other Industries",
    breadcrumbTitle: "Animal Feed Plant",
    metaTitle: "Animal Feed Plant Setup: Pet, Poultry & Fish Feed - C2Ex",
    metaDescription:
      "Planning a pet food, poultry feed, fish feed or cattle feed plant? See indicative cost, pellet mill and extruder machinery, capacity and locations.",
    keywords: [
      "animal feed plant setup",
      "pet food manufacturing plant setup",
      "poultry feed plant",
      "fish feed plant",
      "cattle feed plant",
      "animal feed plant cost",
      "pet food plant cost",
      "poultry feed plant cost",
      "feed pellet mill",
      "pet food extruder",
      "floating fish feed machine",
      "turnkey animal feed plant",
    ],
    serviceType: "turnkey animal feed plant",
    claudeSearch:
      "Planning a pet food, poultry feed, fish feed or cattle feed plant? See indicative cost, pellet mill and extruder machinery, capacity and locations.",
    img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
    imgAlt: "Animal Feed Industry Plant Setup",
    icon: "crate",
  },
  hero: {
    h1Top: "Animal Feed Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Pet owners want balanced, safe food made locally. Poultry and fish farmers want feed that converts well. Dairy farmers want feed that lifts milk yield. Each needs the right recipe and the right processing line. This page covers pet food, poultry feed, aqua (fish and shrimp) feed and cattle feed plants, machinery, locations and indicative investment. C2Ex helps entrepreneurs, feed companies and cooperatives plan these plants.",
    ctaLabel: "Discuss Your Animal Feed Plant Project",
  },
  productFamilies: {
    heading: "Types of Animal Feed Plants",
    split: 3,
    subSections: [
      {
        heading: "Pet Food Plant",
        body: "Dry kibble for dogs and cats is made by extrusion, then dried and coated with fat and flavour. Treats and chews use baking or drying lines, and wet pet food in pouches needs retort processing. Pet food is a fast-growing retail and online category.",
      },
      {
        heading: "Poultry Feed Plant",
        body: "Broiler and layer feed is made as mash, crumbles or pellets on a grinding, batching, mixing and pellet mill line. Poultry feed is a high-volume business sold through dealers and integrators.",
      },
      {
        heading: "Seafood and Aqua Feed Plant",
        body: "Floating fish feed and sinking shrimp feed need fine grinding and, for floating feed, an extruder. Aqua feed demands precise particle size, water stability and protein levels.",
      },
      {
        heading: "Cattle Feed and Mineral Mixture Plant",
        body: "Compound cattle feed pellets, mash and mineral mixtures support dairy farmers. Cattle feed plants use pellet mills and are often linked to dairy cooperatives.",
      },
    ],
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "4–5 tonnes/day",
        basis: "1 shift, small pellet mill or extruder",
        bestFor: "Local feed brands, FPOs, new pet brands",
      },
      {
        tier: "Medium-scale",
        capacity: "20 tonnes/day",
        basis: "2 shifts, automated batching, dryer and coater",
        bestFor: "Regional brands, cooperatives",
      },
      {
        tier: "Large-scale",
        capacity: "40 tonnes/day and above",
        basis: "Fully automated plants, multiple lines",
        bestFor: "Large feed companies, national brands",
      },
    ],
    footnote:
      "Pellet mills and extruders are the bottleneck; batching, drying and cooling must match them.",
  },
  investment: {
    heading: "Animal Feed Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹3–6 crore" },
      { tier: "Medium-scale", amount: "₹10–20 crore" },
      { tier: "Large-scale", amount: "₹25–30 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw material godown, process hall or tower, bagging, finished goods" },
      {
        component: "Machinery",
        covers: "Grinding, batching, mixing, conditioning, pelleting or extrusion, drying, coating",
      },
      { component: "Utilities", covers: "Boiler for steam, power, dust and odour control" },
      { component: "Installation", covers: "Erection, line trials" },
      { component: "Pre-operative", covers: "Approvals, DPR, formulation trials" },
      { component: "Working capital", covers: "Grains, oil cakes, protein meals, premixes, bags" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Extruded pet and floating fish feed sit at the top of each range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an Animal Feed Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Animal Feed Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Hammer mill or pulveriser",
        role: "Grinds grains and meals",
        selection: "Particle size (fine for aqua feed)",
      },
      {
        name: "Batching and mixer",
        role: "Weighs and blends the recipe",
        selection: "Number of ingredients",
      },
      { name: "Steam conditioner", role: "Adds heat and moisture", selection: "Pellet quality" },
      { name: "Pellet mill", role: "Makes poultry and cattle pellets", selection: "Tonnes per day" },
      {
        name: "Extruder (single or twin screw)",
        role: "Makes pet kibble and floating fish feed",
        selection: "Recipe range, fat level",
      },
      {
        name: "Dryer, cooler and coater",
        role: "Sets moisture, adds fat and flavour",
        selection: "Throughput",
      },
      { name: "Bagging machine", role: "Weighs and bags product", selection: "Bag size" },
    ],
    summaryNote:
      "Essential for poultry and cattle feed: grinding, batching, mixing, conditioning, pelleting, cooling and bagging. Pet food and floating fish feed add extrusion, drying and coating.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Animal Feed Process",
    split: 2,
    steps: [
      "Raw material receiving and testing",
      "grinding",
      "batching and mixing",
      "conditioning",
      "pelleting or extrusion",
      "drying and cooling",
      "coating (pet and aqua)",
      "screening",
      "bagging",
      "storage.",
    ],
    marginNote:
      "What matters most: a balanced, least-cost recipe, consistent raw material quality (especially aflatoxin control), correct conditioning, water stability for aqua feed and final moisture.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 3,000–8,000 sq. ft. for a small unit, plus raw material godown." },
      { label: "Power", value: "roughly 75–200 kW connected load." },
      { label: "Steam", value: "a boiler for conditioning and extrusion." },
      { label: "Odour and dust control", value: "good ventilation around meals and fats." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include maize, broken rice, oil cakes (soybean, mustard, cottonseed), fish or meat meal, bran, fats, vitamin and mineral premix, and bags. Protein ingredients and maize are the biggest cost drivers. A small unit typically needs 6–12 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an Animal Feed Plant in India",
    split: 6,
    body: [
      "Feed plants should sit close to their farmers or pet markets and to maize and oil cake supply. States worth comparing include ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      " and ",
      { text: "Telangana", path: "locations/india/telangana" },
      " for poultry and aqua feed, ",
      { text: "Punjab", path: "locations/india/punjab" },
      ", ",
      { text: "Haryana", path: "locations/india/haryana" },
      " and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      " for cattle feed, and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      " and ",
      { text: "Bihar", path: "locations/india/bihar" },
      " for maize. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "BIS standards for compound cattle feed, poultry feed and dog and cat food.",
      "Registrations under the Department of Animal Husbandry and state rules, where applicable.",
      "Factory licence, boiler registration and pollution control consent.",
      "Legal Metrology registration.",
    ],
    note: "Rules in this category are evolving, so we verify current requirements for your products.",
  },
  projectMoves: {
    heading: "How an Animal Feed Project Moves",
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
      "Pet, poultry, aqua or cattle feed?",
      "Do you have dealer, integrator or retail channels to sell through?",
      "Can you secure steady maize and protein meal supply?",
      "Can your recipe compete with established brands on price and results?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an Animal Feed Plant",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market research", to: "research" },
      ],
      [
        { text: "Food product development", to: "npd" },
        " for pet food and treats",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        "Line planning and ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Animal Feed Plant Setup",
    headingSplit: ["FAQs About Animal", "Feed Plant Setup"],
    items: [
      {
        q: "How much does a small animal feed plant cost?",
        a: "A small feed plant typically needs ₹3–6 crore excluding land. Pet food and floating fish feed lines need an extruder and sit at the higher end. A DPR confirms your figure.",
      },
      {
        q: "Pellet mill or extruder?",
        a: "Pellet mills suit poultry and cattle feed. Extruders are needed for floating fish feed and pet kibble. Some plants run both for a wider product range.",
      },
      {
        q: "Can one plant make pet food and poultry feed?",
        a: "It is possible with separate lines, but hygiene, recipes and buyers are very different. Most companies focus on one category first.",
      },
      {
        q: "Is pet food regulated by FSSAI?",
        a: "Pet food is not regulated like human food by FSSAI; BIS standards exist for dog and cat food. Rules are evolving, so we check current requirements.",
      },
      {
        q: "What makes good fish feed?",
        a: "The right protein level, fine and uniform grinding, and pellets that stay stable in water. Floating feed needs extrusion.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Animal Feed Plant?",
    split: 5,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Animal Feed Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an Animal Feed Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Animal Feed Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Seafood processing plant",
        slug: "turnkey-food-plant-setup/seafood-processing-plant-setup",
        img: asset("img/1586528116311-ad8dd3c8310d.jpg"),
        icon: "crate",
        live: true,
      },
      {
        label: "Meat and poultry processing plant",
        slug: "turnkey-food-plant-setup/meat-poultry-processing-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "factory",
        live: true,
      },
      {
        label: "Pulses, grains and dal mill",
        slug: "turnkey-food-plant-setup/pulses-grains-dal-mill-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const dairyProcessingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/dairy-processing-plant-setup",
    plantCode: "PLANT 24",
    categoryLabel: "Dairy & Frozen",
    breadcrumbTitle: "Dairy Processing Plant",
    metaTitle: "Dairy Processing Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a dairy processing plant? See indicative setup cost by litres per day, machinery, cold chain, space, licences and project steps for India.",
    keywords: [
      "dairy processing plant setup",
      "milk processing plant",
      "mini dairy plant",
      "dairy plant cost",
      "milk processing plant cost per litre",
      "dairy plant machinery",
      "milk pasteurizer",
      "5000 LPD dairy plant",
      "turnkey dairy processing plant",
    ],
    serviceType: "turnkey dairy processing plant",
    claudeSearch:
      "Planning a dairy processing plant? See indicative setup cost by litres per day, machinery, cold chain, space, licences and project steps for India.",
    img: asset("img/1550583724-b2692b85b150.jpg"),
    imgAlt: "Dairy Processing Plant Setup",
    icon: "carton",
  },
  hero: {
    h1Top: "Dairy Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "In dairy, everything starts with one number: how many litres of milk you can collect every day. That number decides your plant size, products, machinery and investment. This page gives you indicative figures for each. C2Ex helps dairy entrepreneurs, cooperatives and private processors plan and build milk processing plants.",
    ctaLabel: "Discuss Your Dairy Plant Project",
  },
  productFamilies: {
    heading: "What Can a Dairy Processing Plant Make?",
    split: 3,
    items: [
      {
        name: "Liquid milk",
        desc: "pasteurised pouch milk (toned, full cream), bulk milk.",
      },
      {
        name: "Fermented products",
        desc: "curd, dahi, lassi, buttermilk.",
      },
      {
        name: "Fat products",
        desc: "cream, butter, ghee.",
      },
      {
        name: "Indigenous products",
        desc: "paneer, khoa, peda.",
      },
      {
        name: "Value-added",
        desc: "flavoured milk, ice cream, cheese, milk powder (large plants).",
      },
    ],
    closingNote:
      "Most new plants start with pouch milk, curd and paneer, then add ghee and flavoured milk as volumes grow.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "2,000–5,000 litres/day",
        basis: "Single shift, plate pasteuriser, pouch packing",
        bestFor: "Mini dairies, FPOs",
      },
      {
        tier: "Medium-scale",
        capacity: "10,000–50,000 litres/day",
        basis: "Multiple products, CIP, cold store",
        bestFor: "Regional brands, cooperatives",
      },
      {
        tier: "Large-scale",
        capacity: "1 lakh litres/day and above",
        basis: "Automated lines, powder or UHT",
        bestFor: "Large processors",
      },
    ],
    footnote:
      "Plan for seasonal swings: milk supply can drop by a third in summer and rise sharply in the flush season.",
  },
  investment: {
    heading: "Dairy Plant Setup Cost",
    split: 2,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹50 lakh–1.5 crore" },
      { tier: "Medium-scale", amount: "₹4–15 crore" },
      { tier: "Large-scale", amount: "₹30–80 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Reception dock, processing hall, cold rooms" },
      { component: "Machinery", covers: "Chilling, pasteurising, separating, packing" },
      { component: "Utilities", covers: "Boiler, refrigeration, water, effluent treatment" },
      { component: "Installation", covers: "Piping, CIP, commissioning" },
      { component: "Pre-operative", covers: "Licences, DPR, milk procurement set-up" },
      { component: "Working capital", covers: "Milk payments, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land, collection centres, vehicles and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Dairy Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for a Dairy Plant",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Milk reception and testing",
        role: "Weighs and tests fat, SNF, adulterants",
        selection: "Daily intake",
      },
      { name: "Chiller and silo", role: "Cools and stores raw milk", selection: "Storage hours" },
      { name: "Cream separator", role: "Separates cream from milk", selection: "Capacity" },
      { name: "Homogeniser", role: "Prevents cream separation", selection: "Needed for pouch milk" },
      { name: "Plate pasteuriser (PHE)", role: "Heats and cools milk", selection: "Litres per hour" },
      { name: "Pouch packing machine", role: "Fills milk pouches", selection: "Pouches per hour" },
      { name: "CIP system", role: "Cleans equipment in place", selection: "Hygiene, automation" },
    ],
    summaryNote:
      "Essential: reception, chilling, pasteurising and packing. Add paneer vats, ghee kettles or curd incubation rooms for each product. CIP is a must as soon as you run more than one product.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Dairy Processing Process",
    split: 2,
    steps: [
      "Milk reception and testing",
      "chilling to about 4 °C",
      "storage",
      "clarification and separation",
      "standardisation",
      "homogenisation",
      "pasteurisation",
      "packing",
      "cold storage",
      "dispatch.",
    ],
    marginNote:
      "What matters most: milk quality at reception, time to chill, correct pasteurisation and daily cleaning. One bad lot can contaminate a full silo.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,500–5,000 sq. ft. for a 5,000 LPD plant." },
      { label: "Power", value: "roughly 60–120 kW connected load." },
      { label: "Utilities", value: "boiler, ice bank or chiller, softened water and effluent treatment." },
      { label: "Cold chain", value: "cold room for finished goods and insulated delivery vehicles." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Milk is 70–80% of your running cost, so procurement price and quality decide profit. Other drivers are packaging, power, fuel and distribution. A 5,000 LPD plant typically needs 12–20 people across shifts.",
  },
  locations: {
    heading: "Where to Set Up a Dairy Processing Plant in India",
    split: 6,
    body: [
      "A dairy plant must sit inside a strong milk-collection area. States worth comparing include ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      ", ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      ", ",
      { text: "Punjab", path: "locations/india/punjab" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence (central licence above certain capacities).",
      "Factory licence and boiler registration.",
      "Pollution control consent (dairy effluent).",
      "Fire NOC and Legal Metrology registration.",
    ],
    note: "We verify the current list for your state and capacity.",
  },
  projectMoves: {
    heading: "How a Dairy Plant Project Moves",
    split: 4,
    steps: [
      "Milk supply study",
      "feasibility",
      "DPR and funding",
      "layout and machinery",
      "procurement",
      "installation and CIP piping",
      "trials and production.",
    ],
    timelineNote: "A small dairy usually takes 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "How much milk can you reliably collect, in lean and flush seasons?",
      "Will you pay farmers on time when sales are slow?",
      "What product mix handles surplus milk?",
      "Who distributes your milk every morning?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Dairy Plant",
    split: 6,
    items: [
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Plant sizing, layout and machinery through ",
        { text: "food processing plant setup", to: "plant" },
      ],
      [
        "Product development for paneer, curd, ghee and flavoured milk",
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " and support with ",
        { text: "schemes and subsidies", to: "schemes" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Dairy Plant Setup",
    headingSplit: ["FAQs About Dairy", "Plant Setup"],
    items: [
      {
        q: "How much does a 5,000 litre per day dairy plant cost?",
        a: "Typically ₹80 lakh to ₹1.5 crore excluding land, for pouch milk, curd and paneer. Adding ghee, flavoured milk or more automation raises the figure. A DPR confirms the cost for your product mix.",
      },
      {
        q: "What capacity should a new dairy start with?",
        a: "Start at the milk volume you can reliably collect today, with space to grow. Many new plants begin at 2,000–5,000 litres per day and expand after building procurement. Oversizing early leaves expensive machinery idle and hurts cash flow.",
      },
      {
        q: "Which products earn more?",
        a: "Paneer, ghee and curd usually earn more per litre than pouch milk, but need more labour and handling. A balanced mix also helps use surplus milk in flush season. Your local market and competition should guide the final mix.",
      },
      {
        q: "Do I need a cold store?",
        a: "Yes. Pasteurised milk and curd must stay cold until dispatch. A cold room and insulated vehicles are part of the core investment. Size it for at least one day's production plus a safety margin.",
      },
      {
        q: "Can dairy cooperatives or FPOs get support?",
        a: "Schemes under the Department of Animal Husbandry and Dairying have supported dairy infrastructure. Eligibility changes, so we check current guidelines for your project. A bankable DPR is usually required for any application.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Dairy Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Dairy Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Dairy Plant Investment Assessment" },
      { lead: "Running a dairy?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Dairy Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Ice cream plant",
        slug: "turnkey-food-plant-setup/ice-cream-plant-setup",
        img: asset("img/1556911220-e15b29be8c8f.jpg"),
        icon: "cup",
        live: true,
      },
      {
        label: "RTD beverage plant",
        slug: "turnkey-food-plant-setup/rtd-beverage-plant-setup",
        img: asset("img/1544145945-f90425340c7e.jpg"),
        icon: "bottle",
        live: true,
      },
      {
        label: "Spray drying plant",
        slug: "turnkey-food-plant-setup/spray-drying-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "flask",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

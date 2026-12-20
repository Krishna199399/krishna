import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const teaCoffeeData: TurnkeyPlantData = {
  page: {
    slug: "tea-coffee-processing-plant-setup",
    plantCode: "PLANT 12",
    categoryLabel: "Beverages",
    breadcrumbTitle: "Tea & Coffee Processing Plant",
    metaTitle: "Tea & Coffee Processing Plant Setup: Cost Guide - C2Ex",
    metaDescription:
      "Planning a tea blending or coffee roasting unit? See indicative setup cost, roasting, grinding and packing machinery, capacity, licences and project steps.",
    keywords: [
      "tea and coffee processing plant setup",
      "coffee roasting unit",
      "tea blending and packing unit",
      "coffee roasting business cost",
      "tea packing business investment",
      "coffee roaster machine",
      "tea packing machine",
      "turnkey coffee processing plant",
    ],
    serviceType: "turnkey coffee processing plant",
    claudeSearch:
      "Planning a tea blending or coffee roasting unit? See indicative setup cost, roasting, grinding and packing machinery, capacity, licences and project steps.",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    imgAlt: "Tea & Coffee Processing Plant Setup",
    icon: "cup",
  },
  hero: {
    h1Top: "Tea & Coffee Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "India's tea and coffee drinkers are trading up to specialty roasts, premium blends and flavoured teas. That opens room for new brands, if the product is consistent and fresh. This page covers tea blending, coffee roasting and packing, with machinery and indicative investment. C2Ex helps entrepreneurs and estates plan and set up these units.",
    ctaLabel: "Discuss Your Tea or Coffee Plant Project",
  },
  productFamilies: {
    heading: "What Can a Tea & Coffee Plant Make?",
    split: 3,
    items: [
      {
        name: "Tea",
        desc: "blended CTC and orthodox tea, green tea, flavoured and herbal tea, tea bags.",
      },
      {
        name: "Coffee",
        desc: "roasted beans, ground filter coffee, coffee-chicory blends.",
      },
      {
        name: "Specialty",
        desc: "single-origin roasts, cold brew packs, drip bags.",
      },
      {
        name: "Instant coffee",
        desc: "a separate, much larger extraction and drying plant.",
      },
    ],
    closingNote:
      "Most new brands buy made tea or green coffee and focus on blending, roasting and packing. Estate processing (withering, rolling, pulping) and instant coffee are different, larger projects.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "200–500 kg/day tea or 30–60 kg/hour coffee roasting",
        basis: "1 shift, semi-auto packing",
        bestFor: "D2C brands, cafés",
      },
      {
        tier: "Medium-scale",
        capacity: "1–3 tonnes/day",
        basis: "2 shifts, auto blending and packing",
        bestFor: "Regional brands",
      },
      {
        tier: "Large-scale",
        capacity: "10 tonnes/day and above",
        basis: "Automated blending, roasting, tea-bag lines",
        bestFor: "National brands",
      },
    ],
    footnote:
      "Roasting capacity is measured on green coffee. Beans lose about 15–20% weight during roasting.",
  },
  investment: {
    heading: "Tea & Coffee Plant Setup Cost",
    split: 4,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹20–60 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–5 crore" },
      { tier: "Large-scale", amount: "₹10–30 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Storage, blending or roasting room, packing hall" },
      { component: "Machinery", covers: "Sorting, roasting, grinding, blending, packing" },
      { component: "Utilities", covers: "Power, gas for roasters, dust and smoke extraction" },
      { component: "Installation", covers: "Erection, trials" },
      { component: "Pre-operative", covers: "Licences, DPR, blend development" },
      { component: "Working capital", covers: "Made tea or green coffee stock, packaging" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land, estate processing, instant coffee plants and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Tea or Coffee Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Tea & Coffee Processing",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Sorter and sifter", role: "Grades tea or green coffee", selection: "Quality required" },
      { name: "Coffee roaster", role: "Roasts green beans", selection: "Batch size, profile control" },
      { name: "Destoner and cooler", role: "Cleans and cools roasted beans", selection: "Roaster size" },
      { name: "Grinder", role: "Grinds coffee to the right size", selection: "Filter vs. espresso" },
      { name: "Blender (drum or ribbon)", role: "Blends tea grades and flavours", selection: "Batch size" },
      { name: "Packing machine", role: "Packs pouches, tea bags, drip bags", selection: "Pack format" },
    ],
    summaryNote:
      "Essential for coffee: roaster, cooler, grinder and packing with degassing valves. Essential for tea: sifting, blending and packing. Tea-bag machines are a separate investment.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Tea & Coffee Process",
    split: 3,
    flows: [
      {
        label: "Coffee:",
        steps: [
          "green bean receiving",
          "cleaning",
          "roasting",
          "cooling",
          "destoning",
          "degassing",
          "grinding (if sold ground)",
          "packing with valve.",
        ],
      },
      {
        label: "Tea:",
        steps: [
          "made tea receiving",
          "sifting and grading",
          "blending",
          "flavouring (if used)",
          "packing.",
        ],
      },
    ],
    marginNote:
      "What matters most: consistent roast profiles, freshness and moisture protection. Ground coffee loses aroma fast, so packing speed and valve packs matter.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 1,000–2,500 sq. ft. for a small unit." },
      { label: "Power", value: "roughly 15–40 kW connected load." },
      { label: "Fuel", value: "LPG or PNG for most roasters." },
      { label: "Extraction", value: "smoke and chaff handling for roasting; dust control for tea." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Made tea or green coffee is your biggest cost, and auction prices move every season. Packaging is the next big driver, especially for tea bags and valve pouches. A small unit typically needs 4–8 people per shift.",
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Tea Board licence for tea blenders and packers; Coffee Board registration where applicable.",
      "Factory licence and local permissions.",
      "Legal Metrology registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Tea or Coffee Project Moves",
    split: 5,
    steps: [
      "Market and blend study",
      "feasibility",
      "DPR",
      "layout and machinery",
      "procurement",
      "installation",
      "roast or blend trials and production.",
    ],
    timelineNote: "Small units often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Retail brand, café supply or private label?",
      "Can you source consistent quality year after year?",
      "Whole bean, ground, tea bags or all three?",
      "How will you sell online and offline?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Tea or Coffee Plant",
    split: 7,
    items: [
      [
        { text: "Market research", to: "research" },
        " and ",
        { text: "business opportunity identification", to: "opportunity" },
      ],
      [
        "Blend and product development, plus ",
        { text: "certification and licensing assistance", to: "certification" },
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and machinery planning",
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Tea & Coffee Plant Setup",
    headingSplit: ["FAQs About Tea &", "Coffee Plant Setup"],
    items: [
      {
        q: "How much does a small coffee roasting unit cost?",
        a: "A small roasting, grinding and packing unit typically needs ₹20–60 lakh excluding land. Roaster size and packing automation drive the range. A DPR confirms the right figure for your volumes.",
      },
      {
        q: "Do I need a Tea Board licence?",
        a: "Tea blenders and packers in India generally need registration with the Tea Board, along with FSSAI. Requirements change, so we verify current rules for your business. Coffee businesses may need Coffee Board registration.",
      },
      {
        q: "How much weight does coffee lose in roasting?",
        a: "Usually about 15–20%, depending on bean and roast level. Darker roasts lose more. Plan your green coffee purchases with this loss in mind. Track it batch by batch to control cost per kilo.",
      },
      {
        q: "Can one unit handle tea and coffee?",
        a: "Yes, with separate areas. Coffee roasting creates smoke and aroma that can taint tea, so keep the zones and air handling apart. Separate packing lines also prevent flavour transfer.",
      },
      {
        q: "Is instant coffee part of this setup?",
        a: "No. Instant coffee needs extraction, concentration and spray or freeze drying, which is a much larger project. We can assess it separately. Most new brands start with roasting and packing.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Tea or Coffee Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Tea & Coffee Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Tea or Coffee Plant Investment Assessment" },
      { lead: "Running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Tea or Coffee Plant Project" },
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
        label: "Herbal extract plant",
        slug: "herbal-extract-plant-setup",
        img: asset("img/1603909223429-69bb7101f420.jpg"),
        icon: "leaf",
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

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const milletProcessingData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/millet-processing-plant-setup",
    plantCode: "PLANT 02",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Millet Processing Plant",
    metaTitle: "Millet Processing Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning a millet processing plant? See indicative setup cost, dehulling and milling machinery, capacity, space, licences and project steps for India.",
    keywords: [
      "millet processing plant setup",
      "millet processing unit",
      "millet milling plant",
      "millet processing plant cost",
      "millet business investment",
      "millet dehuller machine",
      "millet processing machinery",
      "turnkey millet processing plant",
    ],
    serviceType: "turnkey millet processing plant",
    claudeSearch:
      "Planning a millet processing plant? See indicative setup cost, dehulling and milling machinery, capacity, space, licences and project steps for India.",
    img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
    imgAlt: "Millet Processing Plant Setup",
    icon: "wheat",
  },
  hero: {
    h1Top: "Millet Processing Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Millets are back on India's plate, and buyers now want clean, ready-to-cook millet products, not just raw grain. If you are planning a millet processing plant, this page shows what you can make, what machinery you need and the indicative investment. C2Ex helps FPOs, entrepreneurs and food brands plan and set up millet units.",
    ctaLabel: "Discuss Your Millet Plant Project",
  },
  productFamilies: {
    heading: "What Can a Millet Processing Plant Make?",
    split: 4,
    intro: "Think in two levels:",
    items: [
      {
        name: "Primary processing",
        desc: "cleaned, graded and dehulled millet rice (foxtail, little, kodo, barnyard, proso), ragi and jowar flour.",
      },
      {
        name: "Value-added products",
        desc: "millet rava, flakes, multi-millet atta, dosa and idli mixes, noodles, pasta, cookies and extruded snacks.",
      },
    ],
    closingNote:
      "Primary processing is the base. Value-added lines earn better margins, but each one adds machinery, packaging and marketing effort. Many units start with dehulling and flour, then add one value-added line once supply is steady.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "300–500 kg/hour",
        basis: "1 shift, cleaning, dehulling, flour",
        bestFor: "FPOs, rural enterprises",
      },
      {
        tier: "Medium-scale",
        capacity: "1–2 tonnes/hour",
        basis: "2 shifts, plus rava or mix line",
        bestFor: "Regional brands, aggregators",
      },
      {
        tier: "Large-scale",
        capacity: "4–5 tonnes/hour and above",
        basis: "Integrated primary and value-added lines",
        bestFor: "Large brands, institutional supply",
      },
    ],
    footnote:
      "Small millets lose 20–30% of weight as husk and bran during dehulling, so finished output is lower than raw grain input.",
  },
  investment: {
    heading: "Millet Processing Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹40–75 lakh" },
      { tier: "Medium-scale", amount: "₹1.5–4 crore" },
      { tier: "Large-scale", amount: "₹10–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Processing hall, raw and finished storage" },
      { component: "Machinery", covers: "Cleaning, destoning, grading, dehulling, milling, packing" },
      { component: "Utilities", covers: "Power, dust collection, compressed air" },
      { component: "Installation", covers: "Erection, alignment, trial runs" },
      { component: "Pre-operative", covers: "Licences, DPR, trial lots" },
      { component: "Working capital", covers: "Seasonal grain stock, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, product mix, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Millet Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Millet Processing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Pre-cleaner and destoner", role: "Removes dust, stones, chaff", selection: "Grain type, capacity" },
      { name: "Grader", role: "Separates by size", selection: "Number of millet types" },
      { name: "Dehuller (huller)", role: "Removes the hard husk", selection: "Suits small vs. major millets" },
      { name: "Aspirator and polisher", role: "Separates husk, polishes grain", selection: "Output quality" },
      { name: "Pulveriser or flour mill", role: "Makes flour and rava", selection: "Fineness, heat build-up" },
      { name: "Packing machine", role: "Fills and seals packs", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: cleaning, grading, dehulling and packing. Add a pulveriser, roaster or extruder only for value-added products. One dehuller rarely suits every millet, so your crop list decides the machine.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Millet Processing Process",
    split: 2,
    steps: [
      "Receiving",
      "pre-cleaning",
      "destoning",
      "grading",
      "dehulling",
      "aspiration",
      "polishing",
      "milling (for flour)",
      "sieving",
      "packing",
      "storage.",
    ],
    marginNote:
      "What matters most: correct grading before dehulling, low broken percentage, and keeping flour cool during milling. Millet flour has a short shelf life because of its fat content, so packing and storage planning are critical.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–4,000 sq. ft. for a small unit, including grain storage." },
      { label: "Power", value: "roughly 30–60 kW connected load for a small line." },
      { label: "Dust control", value: "cyclones and bag filters to keep the plant clean and safe." },
      { label: "Storage", value: "dry, pest-free grain storage for seasonal buying." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Raw grain is your biggest cost, and prices swing with the harvest. Buying in season needs working capital and good storage. Other cost drivers are power, packaging and labour. A small unit typically needs 5–8 people per shift. By-products like husk and bran can be sold as fuel or feed.",
  },
  locations: {
    heading: "Where to Set Up a Millet Processing Plant in India",
    split: 5,
    body: [
      "Millet plants should sit close to growing belts and FPOs. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      " and ",
      { text: "Odisha", path: "locations/india/odisha" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and local permissions.",
      "Pollution control consent, where applicable.",
      "Legal Metrology registration for packed products.",
      "GST and Udyam registration.",
    ],
    note: "We check the current list for your state and capacity.",
  },
  projectMoves: {
    heading: "How a Millet Plant Project Moves",
    split: 4,
    steps: [
      "Crop and market study",
      "feasibility",
      "DPR and funding",
      "machinery and layout",
      "procurement",
      "installation",
      "trial runs and production.",
    ],
    timelineNote: "A small primary unit often takes 4–6 months from approved plan to production.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Which millets grow near you, and in what volumes?",
      "Will you sell grain and flour, or build value-added products?",
      "Do you have storage and money for seasonal buying?",
      "Who buys: retail, institutions, exporters or brands?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Millet Plant",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market research", to: "research" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        { text: "Government scheme support", to: "schemes" },
        " for FPO and MSME projects",
      ],
      [
        "Product development for millet mixes, plus ",
        { text: "turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Machinery and civil work come from vendors; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Millet Processing Plant Setup",
    headingSplit: ["FAQs About Millet", "Processing Plant Setup"],
    items: [
      {
        q: "How much does a small millet processing unit cost?",
        a: "A small cleaning, dehulling and flour unit typically needs ₹40–75 lakh excluding land. The range depends on capacity, number of millet types and whether you add value-added lines. A DPR confirms the exact figure.",
      },
      {
        q: "Which machine is most important in a millet plant?",
        a: "The dehuller. Small millets have a hard husk, and dehulling efficiency decides your yield and broken percentage. Choose it based on the millets you will actually process. Trial runs with your own grain before buying are worth the time.",
      },
      {
        q: "Can I process all millets on one line?",
        a: "Usually yes for cleaning and grading, but dehulling settings change by millet. Ragi and jowar are mostly milled directly, while small millets need dehulling first. Plan for regular changeovers. Grading before dehulling reduces breakage across all types.",
      },
      {
        q: "How long does millet flour last?",
        a: "Typically shorter than wheat flour, because of its fat content. Good cleaning, cool milling and moisture-proof packing help. We validate shelf life through testing before launch. Nitrogen-flushed or laminated packs can extend it further.",
      },
      {
        q: "Can FPOs get support for a millet plant?",
        a: "Schemes such as PMFME and state millet missions have supported millet units. Rules and eligibility change, so we check current guidelines for your group. A bankable DPR is usually the first document lenders and agencies ask for.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Millet Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore Millet Business Opportunities" },
      { lead: "Want numbers first?", action: "Get a Millet Plant Investment Assessment" },
      { lead: "Already processing grain?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Millet Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Pulses, grains and dal mill",
        slug: "turnkey-food-plant-setup/pulses-grains-dal-mill-plant-setup",
        img: asset("img/1500382017468-9049fed747ef.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Extruded snacks plant",
        slug: "turnkey-food-plant-setup/extruded-snacks-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "crate",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

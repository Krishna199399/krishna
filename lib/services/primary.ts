// 16 · Primary Processing Plant: exact content from approved markdown document.
// Note: Configure host-level 301 redirect from /primary-food-processing-units-setup-consulting-services/ -> /primary-processing-plant/ at deploy time.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const primaryData: ServicePageData = {
  page: {
    key: "primary" as ServiceKey,
    slug: "primary-processing-plant",
    title: "Flour, Dal, Rice Mill & Spice Plant Setup - C2Ex",
    description:
      "Primary processing plant setup: flour, rice and dal mills, spice, millet, cashew, oilseed and dehydration units. Capacity, machinery, layout, DPR and subsidy support.",
    keywords: [
      "flour mill plant",
      "rice mill plant",
      "dal mill plant",
      "dehydration plant",
      "cashew processing plant",
      "primary processing unit",
      "spice processing plant",
      "millet processing plant",
      "pulse processing plant",
      "onion dehydration plant",
      "atta chakki plant",
      "rice mill plant cost",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "Primary Processing Plant Setup"],
    serviceType: "Primary food processing plant setup consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development",
    h1: { top: "Primary Food", accent: "Processing", tail: "Plant Setup" },
    sub: "Turn raw grain, pulses, spices, millets, oilseeds, cashew or fresh produce into clean, graded, packed products that earn more. C2Ex plans the capacity, machinery, layout, funding and approvals for your primary processing unit.",
    proof: [
      "Commodity-specific process design",
      "Entrepreneurs, MSMEs, FPOs and cooperatives",
      "DPR + subsidy + machinery in one plan",
    ],
    primary: "Discuss Your Processing Unit",
    secondary: "WhatsApp an Expert",
    motifs: ["wheat", "chili", "crate"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our Primary Processing Plant Setup Services
  intro: {
    heading: "Our Primary Processing Plant Setup Services",
    story: [
      "Primary processing is the foundation of the food industry: it turns raw farm produce into clean, graded, safe, market-ready commodities through cleaning, grading, drying, milling, splitting, polishing, grinding and packing. It ",
      { mark: "cuts post-harvest losses" },
      ", extends storage life, gives consistent quality, improves price realisation for farmers, ",
    ],
    resolve: "supports exports and feeds secondary processors.",
    richBody: [
      "Each commodity needs its own process and machinery, and the business depends on raw-material access and seasonality. C2Ex designs technically sound, subsidy-linked, scalable units around a specific commodity and region for entrepreneurs, MSMEs, FPOs, cooperatives and agri-businesses.",
    ] as Rich,
  },

  // S5a · Types of Primary Processing Units
  categories: {
    heading: "Types of Primary Processing Units",
    split: 4,
    items: [
      {
        title: "Grain and Flour Processing",
        icon: "wheat",
        img: img("1509440159596-0249088772ff"),
        alt: "Grain and Flour Processing",
        text: ["Flour mills for wheat, maize, millet and multigrain atta, from chakki units to roller mills; cleaning, de-stoning, grading and milling; grain fortification (iron, folic acid, vitamins); silos and retail packing. For domestic retail, institutional supply and exports."] as Rich,
      },
      {
        title: "Rice Processing",
        icon: "bowl",
        img: img("1574323347407-f5e1ad6d020b"),
        alt: "Rice Processing",
        text: ["Rice mills for raw, boiled and parboiled rice: husking, whitening, polishing, colour sorting and grading."] as Rich,
      },
      {
        title: "Pulse (Dal) Processing",
        icon: "bean",
        img: img("1500382017468-9049fed747ef"),
        alt: "Pulse (Dal) Processing",
        text: ["Dal milling, splitting and polishing; colour sorting and grading; husk used as cattle feed; bulk and retail packing."] as Rich,
      },
      {
        title: "Spice and Millet Processing",
        icon: "chili",
        img: img("1596040033229-a9821ebd058d"),
        alt: "Spice and Millet Processing",
        text: ["Spice cleaning, drying, grinding and blending; cryogenic grinding for aroma, colour and oil retention; steam sterilisation and export-grade packing for EU, US and GCC buyers. Millet cleaning, destoning, dehulling and flour."] as Rich,
      },
      {
        title: "Fruit, Vegetable and Dehydration Units",
        icon: "fruit",
        img: img("1547592180-85f173990554"),
        alt: "Fruit, Vegetable and Dehydration Units",
        text: ["Sorting, washing and grading lines; pulping, dehydration (onion, garlic, ginger, vegetables), freezing and minimal processing; cold storage and ripening chambers; peel, pomace and compost use."] as Rich,
      },
      {
        title: "Oilseed, Cashew and Other Units",
        icon: "drop",
        img: img("1603909223429-69bb7101f420"),
        alt: "Oilseed, Cashew and Other Units",
        text: ["Edible oil from groundnut, mustard, sesame, sunflower and coconut (expellers, filtration, refining, packing; oil cake for feed and fertiliser); cashew steaming, shelling, peeling and grading."] as Rich,
      },
    ],
  },

  // S5b · Raw Material Handling and Processing Requirements
  processMatrix: {
    heading: "Raw Material Handling and Processing Requirements",
    split: 4,
    columns: ["Unit", "Key raw-material issues", "Critical steps"],
    items: [
      {
        unit: "Flour mill",
        issues: "Grain quality, moisture",
        steps: "Cleaning, conditioning, milling, sifting",
        icon: "wheat",
        img: img("1509440159596-0249088772ff"),
        alt: "Flour mill processing",
      },
      {
        unit: "Rice mill",
        issues: "Variety, moisture, broken %",
        steps: "Parboiling (optional), husking, polishing, sorting",
        icon: "bowl",
        img: img("1574323347407-f5e1ad6d020b"),
        alt: "Rice mill processing",
      },
      {
        unit: "Dal mill",
        issues: "Variety, conditioning",
        steps: "Pitting, conditioning, dehusking, splitting, polishing",
        icon: "bean",
        img: img("1500382017468-9049fed747ef"),
        alt: "Dal mill processing",
      },
      {
        unit: "Spice unit",
        issues: "Microbial load, moisture, aflatoxin",
        steps: "Cleaning, drying, grinding, sterilisation",
        icon: "chili",
        img: img("1596040033229-a9821ebd058d"),
        alt: "Spice unit processing",
      },
      {
        unit: "Millet unit",
        issues: "Stones, husk, small grain size",
        steps: "Destoning, dehulling, grading",
        icon: "leaf",
        img: img("1610348725531-843dff563e2c"),
        alt: "Millet unit processing",
      },
      {
        unit: "Dehydration",
        issues: "Freshness, seasonal supply",
        steps: "Washing, slicing, drying, milling",
        icon: "fruit",
        img: img("1547592180-85f173990554"),
        alt: "Dehydration unit processing",
      },
      {
        unit: "Oilseed",
        issues: "Oil content, moisture",
        steps: "Cleaning, expelling, filtration, refining",
        icon: "drop",
        img: img("1603909223429-69bb7101f420"),
        alt: "Oilseed unit processing",
      },
    ],
  },

  // S5c · Machinery and Infrastructure Requirements
  categoryCallout: {
    heading: "Machinery and Infrastructure Requirements",
    split: 2,
    text: [
      "Machinery depends on commodity and tonnes per day: cleaners and destoners, graders, dryers, mills, dehullers, polishers, colour sorters, sifters, expellers, packing machines and dust collection. Infrastructure includes raw-material storage or silos, a covered processing hall, finished-goods store, power and, for dehydration and cold storage, steam or refrigeration. Special handling goes to our ",
      { text: "machine design team", to: "machine" },
      ".",
    ] as Rich,
  },

  // S5d · Storage, Packaging and Post-harvest Considerations
  complianceCallout: {
    heading: "Storage, Packaging and Post-harvest Considerations",
    split: 3,
    text: [
      "Harvests are seasonal, so units often need months of raw-material storage. We plan warehouse or silo capacity, fumigation and pest control, moisture management and pack formats from bulk bags to consumer packs. Post-harvest infrastructure may qualify for the ",
      { text: "Agriculture Infrastructure Fund", to: "schemes" },
      ".",
    ] as Rich,
  },

  // S5e · Our End-to-End Consulting Services for Primary Processing
  partnerServices: {
    heading: "Our End-to-End Consulting Services for Primary Processing",
    split: 4,
    items: [
      {
        to: "dpr",
        title: "Feasibility Study & Detailed Project Report",
        bullets: [
          "Commodity assessment and sourcing analysis",
          "Capacity planning and technology selection",
          "CAPEX, OPEX, ROI and break-even analysis",
          "Bankable DPR for loans and funding",
        ],
      },
      {
        to: "schemes",
        title: "Government Subsidy & Scheme Assistance",
        bullets: [
          "MoFPI / PMFME",
          "APEDA",
          "MSME, FPO and cooperative incentives",
          "Handholding until approval and disbursement",
        ],
      },
      {
        to: "certification",
        title: "Licensing & Regulatory Compliance",
        bullets: [
          "FSSAI licensing and documentation",
          "ISO, HACCP and GMP compliance",
          "Pollution Control Board approvals",
          "Export compliance (APEDA, EU, US FDA where applicable)",
        ],
      },
      {
        icon: "factory",
        title: "Plant Layout & Infrastructure Planning",
        bullets: [
          "Hygienic plant layout as per food safety norms",
          "Material and people flow optimisation",
          "Utilities planning: power, water, steam, waste handling",
          "Provision for future expansion",
        ],
      },
      {
        to: "machine",
        title: "Machinery Selection & Customisation",
        bullets: [
          "Technology benchmarking and vendor evaluation",
          "Machinery customised to capacity and budget",
          "Installation and commissioning support",
          "Performance validation and trials",
        ],
      },
      {
        to: "shelfLife",
        title: "Quality Assurance & Shelf-life Support",
        bullets: [
          "SOPs for processing and hygiene",
          "Quality checkpoints and CCP definition",
          "Shelf-life evaluation and lab testing support",
          "Packaging material selection",
        ],
      },
      {
        icon: "crate",
        title: "Export Readiness & Market Support",
        bullets: [
          "Export documentation and certifications",
          "Packaging and labelling compliance for global markets",
          "Guidance on buyer expectations and quality benchmarks",
        ],
      },
    ],
  },

  // S6 · Primary Processing Plant Setup Process
  processSteps: {
    heading: "Primary Processing Plant Setup Process",
    split: 3,
    steps: [
      { name: "Commodity and sourcing study", text: ["raw material, catchment, prices and seasonality."] as Rich, width: 100 },
      { name: "Capacity and technology", text: ["tonnes per day, process route and automation."] as Rich, width: 88 },
      { name: "DPR and funding", text: ["bankable DPR, loan and scheme applications."] as Rich, width: 76 },
      { name: "Layout and machinery", text: ["layout, utilities, specifications and vendor evaluation."] as Rich, width: 64 },
      { name: "Approvals", text: ["FSSAI, pollution control and other permissions."] as Rich, width: 52 },
      { name: "Installation and commissioning", text: ["coordination, trials and training."] as Rich, width: 38 },
      { name: "Market linkage support", text: ["quality specs and packing for target buyers and exports."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Primary Processing Deliverables",
    icon: "wheat",
    items: [
      "Process flow and mass balance",
      "Capacity plan",
      "Machinery list and vendor comparison",
      "Plant layout and utility plan",
      "Project cost and DPR inputs",
      "Commissioning support",
    ],
  },

  // S4 · Who Can Benefit from Primary Processing Units? (after S7 per page structure)
  who: {
    heading: "Who Can Benefit from Primary Processing Units?",
    split: 4,
    afterDeliverables: true,
    items: [
      { icon: "bean", text: "Individual entrepreneurs" },
      { icon: "wheat", text: "Farmer Producer Organisations (FPOs)" },
      { icon: "leaf", text: "Cooperatives and SHGs" },
      { icon: "flask", text: "Agri-startups" },
      { icon: "factory", text: "MSMEs and exporters" },
      { icon: "crate", text: "Traders moving into processing" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us the commodity, location and capacity. We will outline the process, machinery and investment.",
    button: "Discuss Your Processing Unit",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Grains & flour", icon: "wheat" },
      { name: "Rice", icon: "bowl" },
      { name: "Pulses", icon: "bean" },
      { name: "Spices", icon: "chili" },
      { name: "Millets", icon: "leaf" },
      { name: "Fruits & vegetables", icon: "fruit" },
      { name: "Cashew & nuts", icon: "crate" },
      { name: "Oilseeds", icon: "drop" },
      { name: "Agro-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "Primary processing links with ",
      { text: "agricultural value addition", to: "agri" },
      ", ",
      { text: "bankable DPRs", to: "dpr" },
      ", ",
      { text: "government schemes", to: "schemes" },
      " and wider ",
      { text: "food processing plant setup", to: "plant" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Primary Processing?
  why: {
    heading: "Why Choose C2Ex for Primary Processing?",
    split: 3,
    // [Verify examples]: "Experience across grains, pulses, spices and produce"
    // [Verify]: "Large agricultural project experience, such as a 1,000-acre ginger cultivation and value-addition project"
    items: [
      "Commodity-specific process design, not one template for every crop",
      "Funding, subsidy, machinery and compliance planned together",
      "Solutions for micro, small and large units",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]
  // Draft example from document:
  // "A spice processor in Karnataka wanted to scale for domestic and export markets. C2Ex delivered a bankable DPR that secured a 30% MoFPI subsidy, FSSAI and export compliance support, and a cryogenic grinding process for premium quality. Result: exports to Europe and the Middle East started, with better margins and consistent quality."
  caseStudies: [],

  // S13: hidden until verified figures exist
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is the difference between primary and secondary food processing?",
        a: "Primary processing is cleaning, grading, milling and basic processing of raw produce. Secondary processing turns those outputs into value-added products such as RTE, RTC, beverages and bakery.",
      },
      {
        q: "Are subsidies available for primary processing units?",
        a: "Often yes, through PMFME, AIF and state schemes, subject to eligibility and current status.",
      },
      {
        q: "How much does a rice mill or dal mill plant cost?",
        a: "It depends on capacity, automation and whether parboiling, sorting and storage are included. Small units start in lakhs; automated plants run into crores. We estimate it in the DPR.",
      },
      {
        q: "Do you help with machinery procurement?",
        a: "Yes: selection, vendor comparison, customisation, layout, installation and commissioning.",
      },
      {
        q: "What is the typical project timeline?",
        a: "Usually 6–9 months, depending on scale, approvals and subsidy timing.",
      },
      {
        q: "Can FPOs and farmer groups set up these units?",
        a: "Yes. FPOs control raw material, and several schemes give them extra support.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "agri",
        label: "Agri Value Addition",
        img: img("1500382017468-9049fed747ef"),
        alt: "Agri Value Addition",
      },
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1547592180-85f173990554"),
        alt: "Government Schemes & Subsidy",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
    ],
  },

  // S16 · Set Up Your Primary Processing Unit with Confidence
  form: {
    heading: "Set Up Your Primary Processing Unit with Confidence",
    title: ["Set Up Your Primary Processing", "Unit with Confidence"],
    text: "C2Ex turns raw produce into market-ready commodities, creating value for farmers, entrepreneurs and exporters. Tell us the commodity, location, capacity and budget.",
    button: "Discuss Your Processing Unit",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

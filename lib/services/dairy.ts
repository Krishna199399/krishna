// 20 · Dairy Plant Setup: exact content from approved markdown document.
// Note: Configure host-level 301 redirect from /dairy-industry-consulting-services-setup-processing-export-expertise/ -> /dairy-plant/ at deploy time.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const dairyData: ServicePageData = {
  page: {
    key: "dairy" as ServiceKey,
    slug: "dairy-plant",
    title: "Dairy Plant Setup – Milk Processing Plant - C2Ex",
    description:
      "Set up a milk processing, paneer, ghee, curd, ice cream or milk powder plant. Capacity planning, process lines, cold chain, machinery, licences and DPR.",
    keywords: [
      "milk processing plant",
      "milk plant",
      "dairy plant",
      "dairy plant setup",
      "mini dairy plant",
      "dairy processing plant",
      "milk processing plant cost",
      "paneer plant",
      "milk powder plant",
      "ice cream plant",
      "milk chilling plant",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "Dairy Plant Setup"],
    serviceType: "Dairy Plant Setup",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development · Setup, processing & export expertise",
    h1: { top: "Dairy Plant Setup", accent: "for Milk &", tail: "Dairy Processing" },
    // [Verify]: "...with a dairy specialist who has 35+ years in the sector."
    sub: "Plan a dairy plant that handles milk safely from collection to cold store. C2Ex designs milk processing, paneer, ghee, curd, ice cream and milk powder plants.",
    // [Verify]: "Dairy subject-matter expert, 35+ years"
    proof: [
      "Chilling, pasteurisation, UHT, fermentation and drying lines",
      "DPR, subsidy and FSSAI support",
    ],
    primary: "Discuss Your Dairy Plant",
    secondary: "WhatsApp a Dairy Expert",
    motifs: ["carton", "drop", "factory"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Dairy Plant Setup Services
  intro: {
    heading: "Our Dairy Plant Setup Services",
    // Note: Keep "over 22% of world milk production" only with a cited source.
    story: [
      "India is the world's largest milk producer, and demand keeps shifting to packaged milk and value-added products: ghee, paneer, butter, cheese, yoghurt, probiotic drinks, flavoured milk, ice cream, milk powder and fortified, lactose-free or high-protein dairy. Dairy is also the least forgiving food category: ",
      { mark: "raw milk spoils in hours without chilling" },
      ", ",
      { mark: "hygiene failures carry serious risks" },
      ", and ",
      { mark: "cold chain costs decide margins" },
      ". ",
    ],
    resolve: "C2Ex designs dairy plants around your milk supply and product mix:",
    richBody: [
      "capacity in litres per day, process lines and cold chain, machinery and utilities, hygiene and testing, plus DPR, subsidies, licences and commissioning.",
    ] as Rich,
  },

  // S5a · Types of Dairy Processing Units We Support
  categories: {
    heading: "Types of Dairy Processing Units We Support",
    split: 4,
    items: [
      {
        title: "Milk Processing and Chilling Plants",
        icon: "carton",
        img: img("1550583724-b2692b85b150"),
        alt: "Milk Processing and Chilling Plants",
        text: ["Bulk milk chilling centres; pasteurised, UHT and packaged milk (toned, double-toned, full cream); standardisation and homogenisation."] as Rich,
      },
      {
        title: "Paneer, Cheese and Value-added Dairy",
        icon: "bowl",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Paneer, Cheese and Value-added Dairy",
        text: ["Paneer, khoa, cheese, butter, ghee, curd, yoghurt, probiotic drinks, buttermilk, lassi and flavoured milk."] as Rich,
      },
      {
        title: "Ice Cream and Frozen Desserts",
        icon: "drop",
        img: img("1565608087341-404b25492fee"),
        alt: "Ice Cream and Frozen Desserts",
        text: ["Ice cream, gelato and frozen desserts: mix preparation, pasteurisation, ageing, freezing and hardening."] as Rich,
      },
      {
        title: "Milk Powder and Speciality Dairy",
        icon: "factory",
        img: img("1581092160607-ee22621dd758"),
        alt: "Milk Powder and Speciality Dairy",
        text: ["SMP, WMP, dairy whitener, condensed milk and infant nutrition (large, capital-intensive plants); organic, lactose-free, fortified and high-protein products."] as Rich,
      },
    ],
  },

  // S5a Table · Indicative Plant Scales
  processMatrix: {
    heading: "",
    mode: "plain",
    beforeTechMatrix: true,
    columns: ["Plant type", "Main products", "Scale (indicative)"],
    items: [
      {
        unit: "Mini dairy / BMC",
        issues: "Chilled raw milk, pouch milk",
        steps: "1,000–10,000 LPD",
        icon: "carton",
        img: img("1550583724-b2692b85b150"),
        alt: "Mini dairy and bulk milk chilling plant",
      },
      {
        unit: "Value-added dairy",
        issues: "Paneer, curd, ghee, butter, lassi",
        steps: "2,000–20,000 LPD",
        icon: "bowl",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Value-added dairy production",
      },
      {
        unit: "Ice cream plant",
        issues: "Ice cream, frozen desserts",
        steps: "Litres of mix per hour",
        icon: "drop",
        img: img("1565608087341-404b25492fee"),
        alt: "Ice cream and frozen dessert unit",
      },
      {
        unit: "UHT plant",
        issues: "Long-life milk and milk drinks",
        steps: "Large",
        icon: "gear",
        img: img("1581092160607-ee22621dd758"),
        alt: "UHT dairy line",
      },
      {
        unit: "Milk powder plant",
        issues: "SMP, WMP, whitener",
        steps: "Very large",
        icon: "factory",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Milk powder processing unit",
      },
    ],
  },

  // S5b–S5e · Handling, Machinery, Layout & Compliance
  factors: {
    items: [
      {
        icon: "drop",
        title: "Milk Handling and Processing Requirements",
        text: "Raw milk must be chilled to about 4°C quickly after milking and tested at reception for fat, SNF, adulterants and quality. The plant then runs clarification, standardisation, homogenisation, pasteurisation or UHT, followed by product-specific steps and packing. Milk procurement routes and payment systems matter as much as the factory.",
      },
      {
        icon: "gear",
        title: "Dairy Processing Machinery and Technology",
        text: [
          "Milk reception and testing, chillers and silos, clarifiers and separators, homogenisers, plate pasteurisers, UHT systems, curd and paneer vats, ghee boilers, ice cream freezers and hardening rooms, evaporators and spray dryers, pouch and cup fillers and CIP. Special needs go to our ",
          { text: "machine design team", to: "machine" },
          ".",
        ] as Rich,
      },
      {
        icon: "factory",
        title: "Plant Layout, Utilities and Cold Chain",
        text: "Hygienic layout separating raw-milk and processed-product areas, with drainage and washable surfaces; steam, refrigeration (ammonia or glycol), chilled water, compressed air, power backup, soft water and ETP; cold rooms, insulated vehicles and distribution planning.",
      },
      {
        icon: "carton",
        title: "Dairy Quality, Hygiene and Compliance",
        text: [
          "Platform tests at reception, an in-house lab for fat, SNF and microbiology, CIP validation, HACCP and FSSAI dairy standards; licences usually include FSSAI, pollution control consent, factory licence and export certifications. See ",
          { text: "certifications and licensing", to: "certification" },
          ".",
        ] as Rich,
      },
    ],
  },

  // S5f · End-to-End Dairy Solutions
  partnerServices: {
    heading: "End-to-End Dairy Solutions",
    split: 2,
    intro: "C2Ex supports complete project execution from concept to commercial production.",
    items: [
      {
        to: "dpr",
        title: "Feasibility Studies & Bankable DPRs",
        bullets: ["Project viability analysis and a detailed plan for securing finance"],
      },
      {
        to: "schemes",
        title: "Subsidy & Government Scheme Support",
        bullets: ["NABARD, MoFPI, APEDA, NDDB, MSME and state policies"],
      },
      {
        icon: "carton",
        title: "Dairy Plant Setup & Process Line Design",
        bullets: ["Pasteurisation, homogenisation, UHT, chilling and packaging"],
      },
      {
        to: "npd",
        title: "Product Development & Innovation",
        bullets: ["Cheeses, probiotic drinks, fortified milk and speciality dairy"],
      },
      {
        to: "shelfLife",
        title: "Shelf-life Enhancement & Laboratory Testing",
        text: ["Longer shelf life backed by lab test results; see also ", { text: "lab testing", to: "lab" }] as Rich,
      },
      {
        icon: "bottle",
        title: "Packaging Design & Branding",
        bullets: ["Tetra Pak cartons, PET bottles, pouches and glass jars"],
      },
      {
        to: "certification",
        title: "Certifications & Regulatory Compliance",
        bullets: ["FSSAI, ISO, HACCP, GMP and export permits"],
      },
      {
        icon: "crate",
        title: "Export Market Readiness & Registrations",
        bullets: ["APEDA, EU/US approvals, Halal and Kosher"],
      },
    ],
  },

  // S6 · Dairy Plant Setup Process
  processSteps: {
    heading: "Dairy Plant Setup Process",
    split: 3,
    steps: [
      { name: "Milk supply and market study", text: ["availability, procurement model and product mix."] as Rich, width: 100 },
      { name: "Capacity and technology", text: ["LPD, product lines and automation."] as Rich, width: 88 },
      { name: "DPR and funding", text: ["bankable DPR and dairy schemes."] as Rich, width: 76 },
      { name: "Design", text: ["process flow, layout, utilities, cold chain and machinery."] as Rich, width: 64 },
      { name: "Approvals and procurement", text: ["licences, vendor evaluation and orders."] as Rich, width: 52 },
      { name: "Installation and commissioning", text: ["trials, product validation and training."] as Rich, width: 38 },
      { name: "Operations support", text: ["SOPs, quality system and early production support."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "carton",
    items: [
      "Milk procurement and capacity plan",
      "Product mix",
      "Process flow per product",
      "Machinery list and specifications",
      "Plant layout",
      "Utility and refrigeration plan",
      "Project cost estimate",
      "Licence checklist",
      "Commissioning support",
    ],
  },

  // S4 · Who Needs a Dairy Plant? (after S7 per page structure)
  who: {
    heading: "Who Needs a Dairy Plant?",
    split: 3,
    afterDeliverables: true,
    items: [
      { icon: "wheat", text: "Dairy farmers and cooperatives" },
      { icon: "leaf", text: "FPOs" },
      { icon: "carton", text: "Entrepreneurs entering packaged milk or paneer" },
      { icon: "crate", text: ["Existing dairies adding products or capacity (see ", { text: "plant expansion", to: "expansion" }, ")"] as Rich },
      { icon: "factory", text: "Investors in premium or export dairy" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us your milk supply, location and products.",
    accent: "Our dairy team will outline the plant.",
    button: "Discuss Your Dairy Plant",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Liquid milk", icon: "bottle" },
      { name: "Value-added dairy", icon: "carton" },
      { name: "Ice cream & frozen desserts", icon: "drop" },
      { name: "Milk powder & nutrition", icon: "factory" },
      { name: "Speciality dairy (organic, A2, lactose-free, high-protein)", icon: "flask" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Dairy projects use the ",
      { text: "DPR", to: "dpr" },
      ", ",
      { text: "schemes", to: "schemes" },
      ", ",
      { text: "licensing", to: "certification" },
      ", ",
      { text: "product development", to: "npd" },
      " and ",
      { text: "plant expansion", to: "expansion" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Partner with C2Ex for Your Dairy Plant?
  why: {
    heading: "Why Partner with C2Ex for Your Dairy Plant?",
    split: 5,
    items: [
      // [Krishna H S — Verify]: "A dairy specialist with 35+ years in the sector"
      "Efficient process lines designed for hygiene, yield and energy",
      "Support from raw-milk procurement to export compliance",
      "Automation for quality consistency; access to labs for microbiological and nutritional analysis",
      // [Verify]: "Subsidy support under several schemes"
    ],
  },

  // S12 · Relevant Dairy Projects / Case Studies
  // [Verify + client permission before publishing] + [Add capacity in LPD.]:
  // "A Maharashtra-based startup wanted to launch a premium probiotic yoghurt brand. C2Ex delivered a bankable DPR and MoFPI subsidy approval, product formulation and nutrition label design, machinery selection for fermentation and cold chain, and FSSAI licensing and packaging strategy. Result: launch across Tier-1 cities, with plans for Southeast Asian exports."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How much does a milk processing plant cost in India?",
        a: "A 5,000–10,000 LPD unit may cost about ₹50 lakh to ₹1.5 crore; large automated plants ₹5–25 crore, depending on products and automation.",
      },
      {
        q: "What is a mini dairy plant?",
        a: "A small plant, typically a few thousand litres a day, that chills, pasteurises and packs milk and may make paneer, curd or ghee.",
      },
      {
        q: "Which licences does a dairy plant need?",
        a: "Usually FSSAI, pollution control NOC, factory licence and local permissions; exports need additional certifications.",
      },
      {
        q: "What is the shelf life of dairy products?",
        a: "Pasteurised milk lasts 2–3 days under refrigeration; UHT milk 6–9 months unopened; ghee and butter several months. Each product must be validated.",
      },
      {
        q: "Can dairy products be exported?",
        a: "Yes, with demand in the Middle East, Africa and Asia, subject to export approvals.",
      },
      {
        q: "Do you support dairy product innovation?",
        a: "Yes: flavoured, fortified, probiotic, lactose-free and high-protein products.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1500382017468-9049fed747ef"),
        alt: "Government Schemes & Subsidy",
      },
      {
        key: "expansion",
        label: "Plant Expansion",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Plant Expansion",
      },
    ],
  },

  // S16 · Build Your Dairy Business with Clarity, Compliance and Confidence
  form: {
    heading: "Build Your Dairy Business with Clarity, Compliance and Confidence",
    title: ["Build Your Dairy Business with", "Clarity, Compliance and Confidence"],
    text: "Tell us your milk supply, location, products and target capacity.",
    button: "Discuss Your Dairy Plant",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

// 18 · RTE & RTC Plant: exact content from approved markdown document (URL kept per Search Console note).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const rteData: ServicePageData = {
  page: {
    key: "rte" as ServiceKey,
    slug: "rte-rtc-products-manufacturing-units-setup-consulting-services",
    title: "RTE & RTC Food Manufacturing Plant Setup - C2Ex",
    description:
      "Set up a ready-to-eat or ready-to-cook food plant: retort meals, frozen foods, instant mixes, batters and namkeen. Process, machinery, packaging, licences and DPR.",
    keywords: [
      "ready to eat food",
      "ready to cook food",
      "RTE food manufacturing",
      "retort pouch packaging",
      "namkeen manufacturing plant",
      "frozen food manufacturing",
      "retort pouch food",
      "instant food mix",
      "idli dosa batter business",
      "frozen food business",
      "ready to cook food business",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "RTE & RTC Manufacturing Plant Setup"],
    serviceType: "RTE and RTC food manufacturing plant setup consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development",
    h1: { top: "RTE & RTC", accent: "Food Manufacturing", tail: "Plant Setup" },
    sub: "Build a ready-to-eat or ready-to-cook food plant that delivers home-style taste with long, safe shelf life. C2Ex designs the recipe, process, packaging and production line for retort meals, frozen foods, instant mixes, batters and snacks.",
    proof: [
      "Retort, freezing/IQF and dehydration expertise",
      "Recipe standardisation for factory scale",
      "DPR, subsidy and licensing support",
    ],
    primary: "Discuss Your RTE/RTC Plant",
    secondary: "WhatsApp an Expert",
    motifs: ["bowl", "jar", "factory"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our RTE and RTC Plant Setup Services
  intro: {
    heading: "Our RTE and RTC Plant Setup Services",
    story: [
      "Ready-to-eat (RTE) foods are cooked and can be eaten directly or after heating. Ready-to-cook (RTC) foods are prepared ingredients or mixes that need short cooking. Urban lifestyles, smaller households, working couples and quick commerce keep demand growing in India and in export markets with large Indian communities. The challenge is ",
      { mark: "making home-style food safely, at scale" },
      ", with the ",
      { mark: "right shelf life and cost" },
      ". ",
    ],
    resolve: "C2Ex sets up RTE and RTC units end to end:",
    richBody: [
      "recipe standardisation, process and preservation technology, machinery and layout, packaging, licences, funding and commissioning.",
    ] as Rich,
  },

  // S5a · RTE & RTC Product Categories We Support
  categories: {
    heading: "RTE & RTC Product Categories We Support",
    split: 4,
    items: [
      {
        title: "Ready-to-Eat (RTE) Products",
        icon: "bowl",
        img: img("1568901346375-23c9450c58cd"),
        alt: "Ready-to-Eat (RTE) Products",
        bullets: [
          "Frozen foods: parathas, samosas, cutlets, kebabs",
          "Pre-cooked curries, gravies and biryanis",
          "Retort-packed shelf-stable meals",
          "Snacks, breakfast items and instant desserts",
        ],
      },
      {
        title: "Ready-to-Cook (RTC) Products",
        icon: "jar",
        img: img("1512621776951-a57141f2eefd"),
        alt: "Ready-to-Cook (RTC) Products",
        bullets: [
          "Instant mixes: idli, dosa, upma, soups and gravies",
          "Semi-cooked noodles, pasta and rice-based products",
          "Frozen marinated vegetables and meats",
          "Spice blends, masalas and seasoning mixes",
          "Fresh idli and dosa batter, chapati dough and meal kits, sold chilled",
        ],
      },
    ],
  },

  // S5b · RTE and RTC Processing Technologies
  techMatrix: {
    heading: "RTE and RTC Processing Technologies",
    split: 3,
    columns: ["Technology", "Products", "Shelf life (typical)", "Storage"],
    items: [
      {
        tech: "Retort processing",
        products: "Curries, dals, rice dishes",
        shelfLife: "9–18 months",
        storage: "Ambient",
        icon: "jar",
      },
      {
        tech: "Blast freezing / IQF",
        products: "Parathas, snacks, vegetables, meats",
        shelfLife: "6–12 months",
        storage: "Frozen (−18°C)",
        icon: "crate",
      },
      {
        tech: "Dehydration / freeze drying",
        products: "Instant mixes, soups",
        shelfLife: "6–12 months",
        storage: "Ambient",
        icon: "wheat",
      },
      {
        tech: "Chilled processing",
        products: "Batters, fresh meal kits",
        shelfLife: "Days",
        storage: "Chilled (0–4°C)",
        icon: "carton",
      },
      {
        tech: "Frying / baking + barrier packing",
        products: "Namkeen, snacks",
        shelfLife: "3–6 months",
        storage: "Ambient",
        icon: "chili",
      },
    ],
    note: [
      "Shelf lives are indicative and must be validated per product (",
      { text: "shelf-life study", to: "shelfLife" },
      ").",
    ] as Rich,
    callout: {
      heading: "RTE vs RTC: What Changes in the Plant",
      text: "RTE plants need validated kill steps (retort F0 values, cooking temperatures) and strict high-care zones after cooking, because the consumer may not heat the food again. RTC plants focus on raw-material hygiene, cold chain and clear cooking instructions.",
    },
  },

  // S5c · Our End-to-End Consulting Services for RTE & RTC Units
  partnerServices: {
    heading: "Our End-to-End Consulting Services for RTE & RTC Units",
    split: 4,
    items: [
      {
        to: "dpr",
        title: "Feasibility Study & Bankable DPR",
        bullets: [
          "Market opportunity and product positioning",
          "Capacity planning and technology selection",
          "CAPEX, OPEX, ROI and break-even assessment",
          "Bankable DPR for loans, investors and subsidies",
        ],
      },
      {
        to: "process",
        title: "Process Development & Shelf-life Optimisation",
        bullets: [
          "Technology selection: retort, freezing and IQF, dehydration and freeze drying",
          "SOPs for commercial-scale production",
          "Shelf-life extension through process and packaging",
        ],
      },
      {
        to: "npd",
        title: "Product Development & Formulation",
        bullets: [
          "Recipe development and standardisation",
          "Reverse formulation of benchmark products",
          "Nutrition optimisation and clean-label solutions",
          "Pilot trials and sensory validation",
        ],
      },
      {
        to: "machine",
        title: "Machinery Selection & Plant Layout Design",
        bullets: [
          "Retort systems, freezing tunnels, mixers and dryers",
          "Packaging lines for frozen, ambient and chilled products",
          "Hygienic layout as per food safety norms",
          "Provision for future expansion",
        ],
      },
      {
        icon: "carton",
        title: "Packaging Solutions",
        bullets: [
          "Vacuum packaging and MAP",
          "Retort pouches, trays and cups",
          "Frozen-grade packaging materials",
          "Shelf-life and logistics-friendly designs",
        ],
      },
      {
        to: "certification",
        title: "Licensing, Certifications & Compliance",
        bullets: [
          "FSSAI licensing and documentation",
          "HACCP, ISO and GMP compliance",
          "AYUSH where applicable",
          "Export certifications: APEDA, US FDA, EU, Halal and Kosher",
        ],
      },
      {
        to: "schemes",
        title: "Government Subsidy & Export Support",
        bullets: [
          "MoFPI, PMFME, APEDA and state schemes",
          "Application support, technical clarifications and follow-ups",
          "Export market entry and buyer compliance",
        ],
      },
    ],
  },

  // S6 · RTE & RTC Plant Setup Process
  processSteps: {
    heading: "RTE & RTC Plant Setup Process",
    split: 3,
    steps: [
      { name: "Product range and market", text: ["what to make first, for which channel."] as Rich, width: 100 },
      { name: "Recipe standardisation", text: ["home recipes turned into factory formulas."] as Rich, width: 88 },
      { name: "Technology and capacity", text: ["retort, freezing or drying; daily output."] as Rich, width: 76 },
      { name: "DPR and funding", text: ["bankable DPR and scheme applications."] as Rich, width: 64 },
      { name: "Layout and machinery", text: ["hygienic zoning, line design, utilities and vendor evaluation."] as Rich, width: 52 },
      { name: "Installation and validation", text: ["trials, retort process validation, shelf-life testing."] as Rich, width: 38 },
      { name: "Launch", text: ["SOPs, training and production support."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "RTE & RTC Deliverables",
    icon: "bowl",
    items: [
      "Product and capacity plan",
      "Standardised recipes",
      "Process flow and CCPs",
      "Machinery list and specifications",
      "Plant layout and zoning",
      "Packaging specifications",
      "Project cost estimate",
      "Licence checklist",
      "Commissioning support",
    ],
  },

  // S4 · Who Can Benefit from RTE & RTC Manufacturing Units? (after S7 per page structure)
  who: {
    heading: "Who Can Benefit from RTE & RTC Manufacturing Units?",
    split: 4,
    afterDeliverables: true,
    items: [
      { icon: "bean", text: "Startups and first-time food entrepreneurs" },
      { icon: "factory", text: "MSMEs and regional food brands" },
      { icon: "carton", text: "Institutional food suppliers" },
      { icon: "crate", text: "Export-oriented food manufacturers" },
      { icon: "bowl", text: "Cloud kitchens and restaurant brands moving into packaged products" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Retort, frozen or dry mix?",
    accent: "Tell us your product and market and we will suggest the right route.",
    button: "Discuss Your RTE/RTC Plant",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Retort foods", icon: "jar" },
      { name: "Frozen foods", icon: "crate" },
      { name: "Instant mixes", icon: "wheat" },
      { name: "Batters", icon: "bowl" },
      { name: "Snacks & namkeen", icon: "chili" },
      { name: "Bakery", icon: "cup" },
      { name: "Meat & poultry products", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "RTE/RTC projects combine ",
      { text: "shelf-life work", to: "shelfLife" },
      ", ",
      { text: "product development", to: "npd" },
      ", the ",
      { text: "DPR", to: "dpr" },
      ", ",
      { text: "schemes", to: "schemes" },
      " and ",
      { text: "turnkey execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for RTE & RTC Projects?
  why: {
    heading: "Why Choose C2Ex for RTE & RTC Projects?",
    split: 3,
    // ["excellent track record" kept only with a verified number]
    items: [
      "Indian and global convenience-food market expertise",
      "Retort and cold-chain technology experience",
      "Recipe and process developed together, so taste survives retort or freezing",
      "Access to third-party lab testing and validation",
      "Subsidy support and solutions for micro, small and large units",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]
  // Draft example from document:
  // "A food startup in Belagavi, Karnataka planned RTC instant dosa and idli mixes and frozen parathas. C2Ex delivered a bankable DPR for MoFPI subsidy support, FSSAI licensing and nutrition label compliance, and shelf-life and packaging design. Result: launch across Tier-1 Indian cities and expansion into Singapore and Dubai. See also the turnkey RTE/RTC case on the turnkey execution page."
  caseStudies: [],

  // S13: hidden until verified figures exist
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is the typical investment for an RTE/RTC unit?",
        a: "Small units may start from ₹40–60 lakh; export-oriented plants with retort or IQF lines may need ₹5–10 crore, depending on capacity and technology.",
      },
      {
        q: "What is the difference between RTE and RTC food?",
        a: "RTE food is fully cooked and eaten directly or after heating. RTC food needs short cooking before eating.",
      },
      {
        q: "What shelf life can RTE and RTC products achieve?",
        a: "Typically 9–18 months for retort, 6–12 months frozen and 6–12 months for dry mixes, once validated.",
      },
      {
        q: "Retort or frozen: which is better?",
        a: "Retort gives ambient shelf life and lower storage cost but changes texture for some foods. Freezing keeps texture closer to fresh but needs a cold chain.",
      },
      {
        q: "Do you support recipe development and standardisation?",
        a: "Yes, including formulation, reverse formulation of benchmarks and shelf-life improvement.",
      },
      {
        q: "Can RTE and RTC products be exported?",
        a: "Yes, with APEDA registration and US FDA, EU, Halal or Kosher requirements met.",
      },
      {
        q: "Do you assist with machinery setup?",
        a: "Yes: selection, customisation, layout, installation and commissioning.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "shelfLife",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Shelf-life Improvement",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
      {
        key: "turnkey",
        img: img("1581092160607-ee22621dd758"),
        alt: "Turnkey Project Execution",
      },
    ],
  },

  // S16 · Start Your RTE & RTC Manufacturing Journey
  form: {
    heading: "Start Your RTE & RTC Manufacturing Journey",
    title: ["Start Your RTE & RTC", "Manufacturing Journey"],
    text: "With C2Ex, your RTE and RTC ideas become scalable, compliant and globally competitive manufacturing ventures. Tell us the products, target market and capacity.",
    button: "Discuss Your RTE/RTC Plant",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

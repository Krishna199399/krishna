// 17 · RTD Beverage Plant Setup: exact content from approved markdown document (URL kept per Search Console note).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const rtdData: ServicePageData = {
  page: {
    key: "rtd" as ServiceKey,
    slug: "rtd-beverages-manufacturing-units-setup-consulting-services",
    title: "RTD Beverage & Juice Plant Setup in India - C2Ex",
    description:
      "Set up a juice, functional drink, dairy drink or packaged water plant: formulation, process (hot-fill, aseptic, retort), filling lines, utilities, licences and DPR.",
    keywords: [
      "beverage plant",
      "juice plant",
      "RTD beverages",
      "mineral water plant",
      "ready to drink beverages",
      "packaged drinking water plant",
      "mineral water plant setup",
      "packaged drinking water plant cost",
      "fruit juice processing plant",
      "energy drink plant",
      "beverage manufacturing plant",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "RTD Beverage Plant Setup"],
    serviceType: "RTD Beverage Plant Setup",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development · Tap into the fast-growing RTD market",
    h1: { top: "RTD Beverage", accent: "Manufacturing Plant", tail: "Setup" },
    sub: "Launch your own juice, functional drink, dairy drink or packaged water plant with a process that keeps every bottle safe and stable. C2Ex plans the formulation, technology, filling line, utilities, licences and funding — through commissioning.",
    proof: [
      "Hot-fill, cold-fill, aseptic and retort processes",
      "PET, glass, can, Tetra Pak and pouch lines",
      "Formulation and plant under one team",
    ],
    primary: "Discuss Your Beverage Plant",
    secondary: "WhatsApp a Beverage Expert",
    motifs: ["bottle", "drop", "factory"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our RTD Beverage Plant Setup Services
  intro: {
    heading: "Our RTD Beverage Plant Setup Services",
    story: [
      "Ready-to-drink beverages are among the fastest-growing food categories, driven by urban lifestyles, convenience and demand for healthy, functional and clean-label drinks — an opportunity for startups, MSMEs and established brands in India and abroad. They are also ",
      { mark: "technically unforgiving" },
      ": the drink must stay safe and stable for months, often at ambient temperature, and ",
      { mark: "the filling line decides your cost per bottle" },
      ". ",
    ],
    resolve: "C2Ex sets up and scales RTD beverage plants from concept and formulation to commercial production, compliance and launch:",
    richBody: [
      "we develop or refine the drink, choose the preservation technology and packaging, design the process and filling line, plan utilities, and support licensing, DPR and commissioning.",
    ] as Rich,
  },

  // S5a · Types of Ready-to-Drink Beverages We Support
  categories: {
    heading: "Types of Ready-to-Drink Beverages We Support",
    split: 4,
    items: [
      {
        title: "Health & Functional RTD Drinks",
        icon: "flask",
        img: img("1579722821273-0f6c7d44362f"),
        alt: "Health & Functional RTD Drinks",
        bullets: [
          "Nutraceutical and herbal formulations",
          "Vitamin- and mineral-fortified beverages",
          "Energy, hydration and protein drinks",
          "Immunity and wellness drinks",
        ],
      },
      {
        title: "Juices & Fruit-based Beverages",
        icon: "fruit",
        img: img("1622597467836-f3285f2131b8"),
        alt: "Juices & Fruit-based Beverages",
        bullets: [
          "100% fruit juices",
          "Fruit pulp and concentrate-based drinks",
          "Nectars, squashes and flavoured beverages",
          "Clean-label, low-sugar and no-added-sugar variants",
        ],
      },
      {
        title: "Dairy & Plant-based RTDs",
        icon: "carton",
        img: img("1550583724-b2692b85b150"),
        alt: "Dairy & Plant-based RTDs",
        bullets: [
          "Flavoured milk and milk-based smoothies",
          "Yoghurt and fermented dairy drinks",
          "Almond, soy, oat and other plant-based beverages",
          "Lactose-free and functional dairy drinks",
        ],
      },
      {
        title: "Tea, Coffee & Infusions",
        icon: "cup",
        img: img("1544145945-f90425340c7e"),
        alt: "Tea, Coffee & Infusions",
        bullets: [
          "Iced tea and green tea blends",
          "Cold-brew and flavoured coffee drinks",
          "Herbal and botanical infusions",
        ],
      },
      {
        title: "Carbonated & Non-carbonated Beverages",
        icon: "bottle",
        img: img("1610348725531-843dff563e2c"),
        alt: "Carbonated & Non-carbonated Beverages",
        bullets: [
          "Flavoured sparkling water",
          "Functional carbonated drinks",
          "Non-carbonated flavoured beverages",
          "Low-sugar and sugar-free variants",
        ],
      },
      {
        title: "Packaged Drinking Water",
        icon: "drop",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Packaged Drinking Water",
        // [Verify current requirement.] "Packaged drinking water also needs BIS certification in addition to FSSAI."
        text: ["Raw water treatment, filtration, RO, UV and ozonation, and bottling."] as Rich,
      },
    ],
  },

  // S5b · Beverage Formulation and Processing Requirements
  categoryCallout: {
    heading: "Beverage Formulation and Processing Requirements",
    split: 3,
    beforeTechMatrix: true,
    text: [
      "The drink's pH, sugar, pulp, protein and active ingredients decide which process is safe. High-acid juices can often be hot-filled; low-acid dairy and plant-based drinks usually need UHT with aseptic filling, or retort. Our ",
      { text: "food product development", to: "npd" },
      " team develops or adapts the recipe, with sugar reduction and clean-label options, and our ",
      { text: "shelf-life team", to: "shelfLife" },
      " validates it.",
    ] as Rich,
  },

  // S5c · Beverage Manufacturing Technologies
  techMatrix: {
    heading: "Beverage Manufacturing Technologies",
    split: 2,
    columns: ["Technology", "Suits", "Shelf life (typical)", "Packaging"],
    items: [
      {
        tech: "Hot-fill",
        products: "High-acid juices, teas, some functional drinks",
        shelfLife: "Months, ambient",
        storage: "Heat-set PET, glass",
        icon: "bottle",
      },
      {
        tech: "Cold-fill with preservatives",
        products: "Carbonated and still drinks",
        shelfLife: "Months, ambient",
        storage: "PET, cans",
        icon: "crate",
      },
      {
        tech: "Pasteurised, chilled",
        products: "Fresh juices, dairy drinks",
        shelfLife: "Days to weeks, chilled",
        storage: "PET, HDPE, glass",
        icon: "carton",
      },
      {
        tech: "UHT + aseptic",
        products: "Dairy, plant-based, low-acid drinks",
        shelfLife: "Several months, ambient",
        storage: "Tetra Pak, aseptic PET",
        icon: "factory",
      },
      {
        tech: "Retort",
        products: "Low-acid drinks in cans or bottles",
        shelfLife: "Long, ambient",
        storage: "Cans, glass, retortable bottles",
        icon: "jar",
      },
      {
        tech: "HPP (cold-pressed)",
        products: "Premium juices",
        shelfLife: "Weeks, chilled",
        storage: "PET",
        icon: "fruit",
      },
    ],
    note: ["Shelf lives are indicative and must be validated for each product."] as Rich,
  },

  // S5d–S5f · Filling, Utilities & Quality Requirements
  factors: {
    items: [
      {
        icon: "gear",
        title: "Filling, Packaging and Production Line Requirements",
        text: "Water treatment, syrup and ingredient preparation, blending, homogenisation (dairy and plant-based), heat treatment, filling, capping or sealing, coding, labelling and case packing. For PET, decide between buying preforms and blowing bottles in-house. Line speed (bottles per hour) is matched to your sales forecast, with room to add capacity.",
      },
      {
        icon: "factory",
        title: "Plant Capacity, Utilities and Infrastructure",
        text: "Capacity in litres per hour and shifts; utilities sized for water, steam, CIP, refrigeration, compressed air and effluent treatment; hygienic layout with separate syrup room, filling room and warehouse, and space to expand.",
      },
      {
        icon: "flask",
        title: "Quality, Shelf-life and Regulatory Requirements",
        text: [
          "FSSAI licence and standards, labelling and claims, BIS for packaged drinking water, AYUSH rules for herbal drinks, and export certifications (US FDA, EU, Halal, Kosher). In-house QC basics: Brix, pH, acidity, CO₂ volume, microbiology. Accelerated and real-time shelf-life studies through our ",
          { text: "lab testing assistance", to: "lab" },
          ". See ",
          { text: "certifications and licensing", to: "certification" },
          ".",
        ] as Rich,
      },
    ],
  },

  // S6 · RTD Beverage Plant Setup Process
  processSteps: {
    heading: "RTD Beverage Plant Setup Process",
    split: 3,
    steps: [
      { name: "Product and market", text: ["drink type, positioning, pack format and volumes."] as Rich, width: 100 },
      { name: "Formulation and technology", text: ["recipe, process route and shelf-life target."] as Rich, width: 88 },
      {
        name: "DPR and funding",
        text: [{ text: "bankable DPR", to: "dpr" }, " and ", { text: "scheme support", to: "schemes" }, "."] as Rich,
        width: 76,
      },
      { name: "Plant design", text: ["layout, line design, utilities and machinery specifications."] as Rich, width: 64 },
      { name: "Procurement and installation", text: ["vendor evaluation, orders and installation coordination."] as Rich, width: 52 },
      { name: "Trials and validation", text: ["trial runs, product and shelf-life validation, training."] as Rich, width: 38 },
      { name: "Commercial launch", text: ["SOPs, QC system and production support."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "bottle",
    items: [
      "Capacity plan",
      "Process flow and technology recommendation",
      "Filling line specification",
      "Machinery list and vendor comparison",
      "Plant layout and utility plan",
      "Project cost estimate",
      "Licence checklist",
      "Commissioning support",
    ],
  },

  // S4 · Who Needs an RTD Beverage Plant? (after S7 per page structure)
  who: {
    heading: "Who Needs an RTD Beverage Plant?",
    split: 4,
    afterDeliverables: true,
    items: [
      { icon: "bottle", text: "Beverage startups moving off co-packers" },
      { icon: "carton", text: "Dairy and fruit processors adding drinks" },
      { icon: "factory", text: "Regional brands scaling up" },
      { icon: "crate", text: "Investors entering the beverage category" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Not sure which technology fits your drink?",
    accent: "Tell us the product and pack.",
    button: "Discuss Your Beverage Plant",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Juices & fruit beverages", icon: "fruit" },
      { name: "Functional & energy drinks", icon: "flask" },
      { name: "Dairy & plant-based drinks", icon: "carton" },
      { name: "Tea & coffee beverages", icon: "cup" },
      { name: "Carbonated drinks", icon: "bottle" },
      { name: "Packaged drinking water", icon: "drop" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Beverage plants draw on ",
      { text: "product development", to: "npd" },
      ", ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", the ",
      { text: "DPR", to: "dpr" },
      ", ",
      { text: "licensing", to: "certification" },
      " and ",
      { text: "turnkey execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Your Beverage Plant?
  why: {
    heading: "Why Choose C2Ex for Your Beverage Plant?",
    split: 4,
    items: [
      "Formulation and plant design by one team, so recipe and process fit",
      "Technology chosen for food safety and cost, not vendor preference",
      "Filling line sized for your sales plan, with room to grow",
      "Licensing, testing, DPR and subsidy support included",
    ],
  },

  // S12 · Relevant Beverage Projects / Case Studies
  // [Move this case to page 13. Add a verified beverage plant project here: product, capacity (LPH or BPH), technology, C2Ex's role, outcome. Until then, link to the beverage DPR case on page 05.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How much does it cost to set up a juice or beverage plant?",
        // [Add verified ranges.]
        a: "It depends on capacity, technology and packaging. A small hot-fill juice line costs far less than an aseptic PET or Tetra Pak line. We estimate it in the DPR.",
      },
      {
        q: "Which is better: hot-fill, aseptic or retort?",
        a: "It depends on the drink's acidity and shelf-life target. High-acid drinks often suit hot-fill; low-acid dairy and plant-based drinks usually need UHT with aseptic filling, or retort.",
      },
      {
        q: "What licences does a beverage plant need?",
        a: "FSSAI licence, pollution control consents, factory licence and local permissions. Packaged drinking water also needs BIS certification.",
      },
      {
        q: "Can I start with a co-packer and build a plant later?",
        a: "Yes. Many brands prove demand with a co-packer first; we develop the recipe so it transfers to your own plant.",
      },
      {
        q: "What shelf life can an RTD beverage achieve?",
        a: "From a few days (fresh, chilled) to several months (hot-fill, aseptic or retort), validated by a shelf-life study.",
      },
      {
        q: "How long does it take to set up a beverage plant?",
        a: "Typically 6–12 months, depending on scale, equipment lead times and approvals.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "npd",
        label: "Food Product Development",
        img: img("1579722821273-0f6c7d44362f"),
        alt: "Food Product Development",
      },
      {
        key: "shelfLife",
        label: "Shelf-life Improvement",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Shelf-life Improvement",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
    ],
  },

  // S16 · Discuss Your RTD Beverage Plant
  form: {
    heading: "Discuss Your RTD Beverage Plant",
    title: ["Discuss Your", "RTD Beverage Plant"],
    text: "Tell us the drink, pack format, target capacity and location. We will suggest the right technology and an outline of the plant.",
    button: "Discuss Your Beverage Plant",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

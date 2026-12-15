// 19 · Essential Oil Extraction Plant Setup: exact content from approved markdown document (URL kept per Search Console note).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const essentialOilData: ServicePageData = {
  page: {
    key: "essentialOil" as ServiceKey,
    slug: "essential-oils-extraction-processing-consulting",
    title: "Essential Oil Extraction Plant Setup in India - C2Ex",
    description:
      "Set up an essential oil or oleoresin plant: raw-material study, steam distillation or CO₂ extraction, machinery, GC-MS quality testing, DPR and export compliance.",
    keywords: [
      "essential oil extraction",
      "steam distillation",
      "essential oil plant",
      "essential oil distillation unit",
      "essential oil extraction machine",
      "essential oil manufacturing",
      "oleoresin extraction",
      "supercritical CO2 extraction",
      "essential oil extraction process",
      "essential oil extraction plant",
      "essential oil project report",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "Essential Oil Extraction Plant Setup"],
    serviceType: "Essential Oil Extraction Plant Setup",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development · From farm to formulation to global markets",
    h1: { top: "Essential Oil Extraction", accent: "& Processing Plant Setup", tail: "in India" },
    sub: "Turn aromatic crops and spices into high-value oils and extracts. C2Ex matches your raw material to the right extraction technology, then plans the plant, quality testing, licences, funding and export readiness.",
    // [Verify] "Cultivation-to-oil experience" omitted until verified.
    proof: [
      "Steam distillation, cold press, solvent and CO₂ extraction",
      "GC-MS quality and export documentation",
    ],
    primary: "Discuss Your Extraction Plant",
    secondary: "WhatsApp an Expert",
    motifs: ["drop", "leaf", "flask"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Essential Oil Plant Setup Services
  intro: {
    heading: "Our Essential Oil Plant Setup Services",
    story: [
      "Essential oil profit depends on three things: ",
      { mark: "a reliable supply of the right raw material" },
      ", ",
      { mark: "an extraction method that gives good yield and quality" },
      " for that material, and ",
      { mark: "buyers who trust your oil's purity" },
      ". ",
    ],
    resolve: "C2Ex offers end-to-end support for setting up and scaling essential oil units that connects all three.",
    richBody: [
      "We assess raw-material availability and oil content, select the extraction technology, design the distillation or extraction unit, set up quality testing, and support licensing, DPR, subsidies and export entry. Where growers need cultivation help, our ",
      { text: "Smart Agriculture team", href: "https://c2exconsulting.com/agricultural-project-consultants-india/" },
      " plans the crop.",
    ] as Rich,
  },

  // S4 · Where Essential Oils Are Used
  who: {
    heading: "Where Essential Oils Are Used",
    split: 3,
    items: [
      { icon: "bowl", text: "Food and beverages:", detail: "natural flavouring agents" },
      { icon: "drop", text: "Cosmetics and personal care:", detail: "skin, hair and wellness formulations" },
      { icon: "flask", text: "Pharmaceuticals and nutraceuticals:", detail: "therapeutic and functional uses" },
      { icon: "leaf", text: "Aromatherapy and wellness:", detail: "stress relief, immunity and lifestyle wellness" },
      { icon: "crate", text: "Home and hygiene products:", detail: "eco-friendly cleaners, repellents and diffusers" },
    ],
  },

  // S5a · Types of Essential Oils and Raw Materials We Support
  processMatrix: {
    heading: "Types of Essential Oils and Raw Materials We Support",
    split: 5,
    mode: "plain",
    beforeTechMatrix: true,
    columns: ["Group", "Examples", "Usual method"],
    items: [
      {
        unit: "Spice oils",
        issues: "Black pepper, clove, cinnamon, cardamom, cumin, ginger",
        steps: "Steam distillation; oleoresins by solvent",
        icon: "chili",
        img: img("1596040033229-a9821ebd058d"),
        alt: "Spice essential oil raw materials",
      },
      {
        unit: "Herbal oils",
        issues: "Tulsi, rosemary, tea tree, lemongrass, mint, eucalyptus",
        steps: "Steam distillation",
        icon: "leaf",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Herbal essential oil extraction",
      },
      {
        unit: "Citrus oils",
        issues: "Lemon, orange, bergamot, citronella",
        steps: "Cold press (peel); steam for citronella",
        icon: "citrus",
        img: img("1610348725531-843dff563e2c"),
        alt: "Citrus peel oil extraction",
      },
      {
        unit: "Flower oils",
        issues: "Jasmine, rose, lavender, geranium",
        steps: "Steam (rose, lavender) or solvent (jasmine)",
        icon: "leaf",
        img: img("1500382017468-9049fed747ef"),
        alt: "Botanical flower fields for essential oils",
      },
      {
        unit: "Seed and nut oils",
        issues: "Mustard, sesame, almond, coconut",
        steps: "Cold press",
        icon: "bean",
        img: img("1603909223429-69bb7101f420"),
        alt: "Seed and nut cold-press oils",
      },
    ],
    // [Neem and moringa moved: usually pressed or extracted oils, not distilled essential oils.]
    note: [
      "Oil content varies widely: some herbs yield a few percent, rose yields a tiny fraction of a percent. Yield, harvest season and farm-to-still distance decide plant size and economics.",
    ] as Rich,
  },

  // S5b · Essential Oil Extraction Technologies (4 method cards + 4-row table below)
  factors: {
    heading: "Essential Oil Extraction Technologies",
    split: 2,
    beforeTechMatrix: true,
    items: [
      {
        icon: "drop",
        title: "Steam Distillation",
        text: "The most common method for herbs, leaves, grasses, roots and many spices; steam carries the volatile oil out and it separates from condensed water. Variants: hydro and steam-hydro distillation.",
      },
      {
        icon: "citrus",
        title: "Cold Press Extraction",
        text: "For citrus peels, seeds and nuts.",
      },
      {
        icon: "flask",
        title: "Solvent Extraction",
        text: "For delicate flowers (concretes and absolutes) and oleoresins (pepper, ginger, turmeric, paprika), with solvent recovery — a different, more capital-intensive project.",
      },
      {
        icon: "factory",
        title: "Supercritical CO₂ Extraction",
        text: "For premium, solvent-free, high-purity extracts.",
      },
    ],
  },

  techMatrix: {
    heading: "",
    columns: ["Method", "Best for", "Capital cost", "Output"],
    items: [
      {
        tech: "Steam distillation",
        products: "Herbs, leaves, grasses, many spices",
        shelfLife: "Low–medium",
        storage: "Essential oil",
        icon: "drop",
      },
      {
        tech: "Cold press",
        products: "Citrus peel, seeds, nuts",
        shelfLife: "Low",
        storage: "Cold-pressed oil",
        icon: "citrus",
      },
      {
        tech: "Solvent extraction",
        products: "Flowers, spices",
        shelfLife: "Medium–high",
        storage: "Absolute, oleoresin",
        icon: "flask",
      },
      {
        tech: "Supercritical CO₂",
        products: "Premium extracts",
        shelfLife: "High",
        storage: "CO₂ extract",
        icon: "factory",
      },
    ],
  },

  // S5c · Machinery and Plant Infrastructure
  categoryCallout: {
    heading: "Machinery and Plant Infrastructure",
    split: 2,
    text: [
      "Stainless-steel stills, boiler or steam generator, condensers, Florentine separators, cooling water, raw-material handling and storage, oil storage, filtration and filling. CO₂ and solvent plants add pressure vessels, solvent recovery and stricter safety systems. Special requirements go to our ",
      { text: "machine design team", to: "machine" },
      ".",
    ] as Rich,
  },

  // S5d · Quality, Purity and Testing Requirements
  complianceCallout: {
    heading: "Quality, Purity and Testing Requirements",
    split: 3,
    text: [
      "Buyers check composition by GC-MS, plus specific gravity, refractive index, optical rotation and other parameters against ISO or buyer specifications. We set up in-house checks and SOPs, and coordinate GC-MS, microbial and stability tests through our ",
      { text: "lab testing assistance", to: "lab" },
      ".",
    ] as Rich,
  },

  // S5e · Our Core Essential Oil Services
  partnerServices: {
    heading: "Our Core Essential Oil Services",
    split: 3,
    items: [
      {
        to: "dpr",
        title: "Feasibility Studies & Bankable DPRs",
        bullets: [
          "Raw material analysis",
          "Market demand assessment",
          "Financial viability and ROI",
        ],
      },
      {
        to: "schemes",
        title: "Government Subsidy & Grant Assistance",
        bullets: [
          "MoFPI, AYUSH, APEDA and MSME schemes",
          "Application support and documentation",
          "Handholding until approval",
        ],
      },
      {
        icon: "drop",
        title: "Extraction Technology Selection",
        bullets: [
          "Steam distillation",
          "Cold press extraction",
          "Solvent extraction",
          "Supercritical CO₂ extraction",
        ],
      },
      {
        to: "lab",
        title: "Quality Enhancement & Shelf-life Improvement",
        bullets: [
          "GC–MS purity profiling",
          "Microbial and stability testing",
          "Standardised SOPs",
        ],
      },
      {
        to: "certification",
        title: "Certifications & Regulatory Compliance",
        bullets: [
          "FSSAI",
          "AYUSH",
          "ISO / HACCP / GMP",
          "Kosher and Halal",
          "Export documentation",
        ],
      },
      {
        to: "npd",
        title: "Product Development & Formulation",
        bullets: [
          "Fragrance blends",
          "Aromatherapy oils",
          "Cosmetic-grade formulations",
          "Therapeutic blends",
        ],
      },
      {
        icon: "carton",
        title: "Packaging & Branding Support",
        bullets: [
          "Amber bottles, glass vials and droppers",
          "Export-grade packaging",
          "Label design and compliance",
        ],
      },
      {
        icon: "crate",
        title: "Export Readiness & Market Entry",
        bullets: [
          "APEDA registration",
          "EU, US and GCC compliance",
          "Export documentation and logistics network",
        ],
      },
    ],
  },

  // S6 · Essential Oil Plant Setup Process
  processSteps: {
    heading: "Essential Oil Plant Setup Process",
    split: 3,
    steps: [
      { name: "Raw material and market study", text: ["crop availability, oil content, season and buyers."] as Rich, width: 100 },
      { name: "Technology selection", text: ["method, capacity and batch cycle."] as Rich, width: 84 },
      { name: "DPR and funding", text: ["bankable DPR and scheme support."] as Rich, width: 68 },
      { name: "Plant design", text: ["layout, still sizing, utilities and machinery specifications."] as Rich, width: 52 },
      { name: "Installation and trials", text: ["commissioning, yield trials and quality checks."] as Rich, width: 36 },
      { name: "Compliance and export", text: ["licences, packaging and buyer documentation."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "drop",
    items: [
      "Raw-material assessment",
      "Technology recommendation",
      "Capacity and batch plan",
      "Machinery specifications",
      "Plant layout",
      "Quality testing plan",
      "Project cost and DPR inputs",
      "Licence and export checklist",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us the crop or raw material and the quantity available.",
    accent: "We will recommend the extraction method.",
    button: "Discuss Your Extraction Plant",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Flavours & fragrances", icon: "citrus" },
      { name: "Cosmetics & personal care", icon: "drop" },
      { name: "Aromatherapy", icon: "leaf" },
      { name: "Pharmaceuticals & nutraceuticals", icon: "flask" },
      { name: "Food processing", icon: "bowl" },
      { name: "Home care", icon: "crate" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Extraction projects link to ",
      { text: "agricultural value addition", to: "agri" },
      ", ",
      { text: "Smart Agriculture", href: "https://c2exconsulting.com/agricultural-project-consultants-india/" },
      ", the ",
      { text: "DPR", to: "dpr" },
      ", ",
      { text: "lab testing", to: "lab" },
      " and ",
      { text: "certifications", to: "certification" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Essential Oil Projects?
  why: {
    heading: "Why Choose C2Ex for Essential Oil Projects?",
    split: 4,
    items: [
      "Farm-to-oil view: cultivation planning and extraction under one roof",
      "Technology chosen for your raw material, not one method for everything",
      "Access to labs for GC-MS, stability and purity testing",
      "Branding, packaging, export strategy and certifications (US FDA, EU, Halal, Kosher)",
      // [Verify count]
      "Subsidy and plant setup experience",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]:
  // "A Kerala startup wanted to launch therapeutic aromatherapy oils. C2Ex supported a bankable DPR and AYUSH subsidy approvals, set up lavender and rosemary steam distillation units, standardised product quality and supported US FDA and EU certification. Result: exports to Europe and the Middle East, and supply of premium oils to leading Indian cosmetic brands."
  // [Add the 200-acre damask rose project if it included oil extraction.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is the minimum investment for an essential oil unit?",
        a: "Small steam distillation units can start at about ₹20–40 lakh; export-focused plants may need ₹3–5 crore, and CO₂ plants more.",
      },
      {
        q: "Which extraction technology is best?",
        a: "It depends on the raw material: steam distillation for herbs, leaves and spices; cold press for citrus, seeds and nuts; solvent or CO₂ for delicate flowers and premium extracts.",
      },
      {
        q: "What is the yield of essential oil?",
        a: "It varies by crop, from a few percent for some herbs to a tiny fraction for rose. Yield trials are part of feasibility.",
      },
      {
        q: "What is the difference between an essential oil and an oleoresin?",
        a: "An essential oil holds the volatile aroma compounds, usually by distillation. An oleoresin also holds non-volatile flavour and colour compounds, extracted with solvents.",
      },
      {
        q: "Can essential oils be exported easily?",
        a: "Yes, with quality documentation (GC-MS, specifications), suitable packaging and certifications such as APEDA, US FDA, Halal or Kosher.",
      },
      {
        q: "Are essential oils approved for food and pharma use?",
        a: "Many are, as flavouring or therapeutic ingredients, once they meet the relevant regulatory specifications.",
      },
      {
        q: "Do you support branding and packaging?",
        a: "Yes: amber bottles, droppers, export-grade packs, label design and compliance.",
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
        key: "lab",
        label: "Lab Testing Assistance",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Lab Testing Assistance",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
    ],
  },

  // S16 · Start Your Essential Oils Business with C2Ex
  form: {
    heading: "Start Your Essential Oils Business with C2Ex",
    title: ["Start Your Essential", "Oils Business with C2Ex"],
    text: "With C2Ex, you get one partner from raw material to extraction to global markets. Tell us the crop or raw material, quantity, location and target market.",
    button: "Discuss Your Extraction Plant",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

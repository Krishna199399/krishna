// 14 · Certifications & Licensing Assistance: exact content from approved markdown document (URL kept per "(keep)").
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const certificationData: ServicePageData = {
  page: {
    key: "certification" as ServiceKey,
    slug: "certifications-licensing-assistance-for-food-beverage-nutraceutical-brands",
    title: "FSSAI License, HACCP & ISO 22000 Certification - C2Ex",
    description:
      "FSSAI licence and registration, HACCP, ISO 22000, FSSC 22000, GMP, Halal and export certifications for food plants: documents, gap audits and filing support.",
    keywords: [
      "FSSAI license",
      "food license",
      "FSSAI registration",
      "FSSAI central license",
      "HACCP certification",
      "ISO 22000 certification",
      "FSSC 22000 certification",
      "GMP certification",
      "Halal certification",
      "organic certification",
    ],
    breadcrumb: ["Home", "Services", "Process & Technology Development", "Certifications & Licensing Assistance"],
    serviceType: "Certifications & Licensing Assistance",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Process & Technology Development · Achieve compliance with confidence",
    h1: { top: "Food Business Licensing", accent: "& Certification Assistance", tail: "in India" },
    sub: "Get the right licences and food safety certifications for your plant and products — FSSAI, HACCP, ISO 22000, FSSC 22000, GMP, Halal and export registrations — with documentation, gap audits and inspection readiness handled by C2Ex.",
    proof: [
      "Statutory licences + voluntary certifications in one plan",
      "SOPs, HACCP plans and mock audits",
      "Domestic and export compliance",
    ],
    primary: "Plan My Licences & Certifications",
    secondary: "WhatsApp a Compliance Expert",
    motifs: ["carton", "gear", "flask"],
  },

  // S1 scope line under hero
  heroNotice:
    "We support food manufacturers, processors and brands as part of a plant, product or export project. We are a consulting firm, not a government authority or certification body.",

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Food Licensing and Certification Assistance
  intro: {
    heading: "Our Food Licensing and Certification Assistance",
    story: [
      "Regulatory approvals are both a legal requirement and the basis of buyer trust. Compliance has two layers: ",
      { mark: "statutory licences such as the FSSAI licence" },
      ", which you need to operate, and ",
      { mark: "voluntary certifications" },
      " such as HACCP, ISO 22000, FSSC 22000, GMP or Halal, issued by certification bodies and ",
    ],
    resolve: "often demanded by retailers, institutional buyers and importers.",
    richBody: [
      "C2Ex works out which your business needs, prepares documents and systems, files applications, liaises with authorities, and prepares your team for inspections and audits. Approvals are granted by the authority or certification body; our job is to make sure your application and plant are ready.",
    ],
  },

  // S5a · Food Business Licences and Registrations
  componentCards: {
    heading: "Food Business Licences and Registrations",
    split: 3,
    table: {
      // [Verify thresholds on FoSCoS] — verified semantic labels kept without hardcoded thresholds
      columns: ["FSSAI category", "Typical fit"],
      rows: [
        { left: "Basic registration", right: "Small and petty food businesses below the licence threshold" },
        { left: "State licence", right: "Medium manufacturers and processors in one state" },
        { left: "Central licence", right: "Large units, importers, exporters and some multi-state operations" },
      ],
    },
    items: [
      {
        title: "FSSAI Registration and Licensing",
        icon: "carton",
        text: "Every food business operator in India needs FSSAI registration or a licence. The category depends mainly on turnover, capacity and activity.",
      },
      {
        title: "Central and State FSSAI Licences",
        icon: "factory",
        bullets: [
          "Basic registration: Small and petty food businesses below the licence threshold",
          "State licence: Medium manufacturers and processors in one state",
          "Central licence: Large units, importers, exporters and some multi-state operations",
        ],
      },
      {
        title: "Other Registrations",
        icon: "crate",
        // Note: "MOFPI licensing" removed — MoFPI runs schemes, not a licence.
        text: "Udyam (MSME), Startup India, APEDA (exporters), IEC, AYUSH approvals for herbal and Ayurvedic products, pollution control consents, factory licence and legal metrology.",
      },
    ],
    note: "We also handle modifications (new products, capacity, address), renewals and annual returns.",
  },

  // S5b · Food Safety and Quality Certifications
  factors: {
    heading: "Food Safety and Quality Certifications",
    split: 3,
    afterUnitMatrix: true,
    items: [
      {
        icon: "gear",
        title: "HACCP",
        text: "Hazard analysis and critical control point system for your process, with prerequisite programmes and monitoring records.",
      },
      {
        icon: "carton",
        title: "ISO 22000 and FSSC 22000",
        text: "Food safety management systems; FSSC 22000 is GFSI-recognised and often required by large retailers. ISO 9001 and ISO 14001 where buyers ask.",
      },
      {
        icon: "leaf",
        title: "GMP, Halal, Kosher and Other Certifications",
        text: "GMP (key for nutraceuticals), Halal, Kosher, organic, BRCGS and GLOBALG.A.P. as buyers require.",
      },
    ],
  },

  // S5c · International Market Certifications
  fundingRoutes: {
    heading: "International Market Certifications",
    split: 2,
    items: [
      { icon: "carton", text: "US FDA food facility registration for US exports" },
      { icon: "crate", text: "EU market conformity" },
      { icon: "leaf", text: "Halal and Kosher for global buyers" },
      { icon: "gear", text: ["CE marking for machines and equipment (see ", { text: "machine design", to: "machine" }, ")."] },
    ],
  },

  // S4 · Which Licence or Certification Does Your Business Need?
  comparison: {
    heading: "Which Licence or Certification Does Your Business Need?",
    split: 5,
    afterFundingRoutes: true,
    columns: ["Business situation", "Usually required", "Often requested"],
    rows: [
      {
        point: "New small unit selling locally",
        left: "FSSAI registration or state licence, Udyam",
        right: "HACCP basics",
      },
      {
        point: "Manufacturer supplying modern retail",
        left: "FSSAI licence",
        right: "HACCP or ISO 22000",
      },
      {
        point: "Supplier to multinationals",
        left: "FSSAI licence",
        right: "FSSC 22000",
      },
      {
        point: "Nutraceutical manufacturer",
        left: "FSSAI licence (nutraceutical category)",
        right: "GMP, ISO 22000",
      },
      {
        point: "Exporter",
        left: "FSSAI central licence, IEC, APEDA (scheduled products)",
        right: "Halal, Kosher, organic, BRCGS, US FDA registration",
      },
    ],
  },

  // S5d · Product and Industry-specific Compliance
  decisionImpact: {
    heading: "Product and Industry-specific Compliance",
    split: 3,
    text: [
      "FSSAI product standards and approvals, labelling and claims, nutraceutical rules, packaged drinking water requirements and target-country export rules, with tests arranged through our ",
      { text: "lab testing assistance", to: "lab" },
      ". Sector support for ",
      { text: "RTD beverages", to: "rtd" },
      " and ",
      { text: "dairy", to: "dairy" },
      ".",
    ],
  },

  // S6 · Documentation and Application Process
  processSteps: {
    heading: "Documentation and Application Process",
    split: 3,
    steps: [
      { name: "Requirement assessment", text: ["products, activity, capacity and target markets reviewed."] as Rich, width: 100 },
      { name: "Gap analysis", text: ["layout, hygiene, records and systems checked against requirements."] as Rich, width: 84 },
      { name: "Documentation", text: ["SOPs, HACCP plan, manuals, records and application documents."] as Rich, width: 68 },
      {
        name: "Application and liaison",
        text: ["filing on official portals (such as FoSCoS) or with the certification body, with follow-ups."] as Rich,
        width: 52,
      },
      { name: "Audit preparation", text: ["staff training and a mock audit."] as Rich, width: 36 },
      { name: "Inspection and closure", text: ["on-site coordination and closing non-conformities."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "carton",
    items: [
      "Compliance requirement map",
      "Gap analysis report",
      "SOPs, HACCP plan and food safety manual",
      "Application files and portal submissions",
      "Mock audit report and corrective action plan",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Get a map of every licence and certification your plant needs,",
    accent: "in the right order.",
    button: "Plan My Licences & Certifications",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Food processing", icon: "factory" },
      { name: "Dairy", icon: "carton" },
      { name: "Beverages & packaged drinking water", icon: "bottle" },
      { name: "Bakery", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "RTE & RTC", icon: "jar" },
      { name: "Nutraceuticals & herbal products", icon: "flask" },
      { name: "Essential oils", icon: "drop" },
      { name: "Exporters", icon: "crate" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Licensing connects with ",
      { text: "lab testing", to: "lab" },
      ", ",
      { text: "plant setup", to: "plant" },
      " (layouts designed to pass inspection first time), the ",
      { text: "DPR", to: "dpr" },
      " and ",
      { text: "turnkey execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Businesses Partner with C2Ex
  why: {
    heading: "Why Businesses Partner with C2Ex",
    split: 3,
    items: [
      "Hand-holding from requirement mapping to audit closure",
      "Indian and global food regulatory expertise in one plan",
      "Food technologists build systems that work on the floor, not just on paper",
      "Solutions sized for startups through large manufacturers",
      "Export compliance for the Middle East, US and EU",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Confirm the final outcome with the client.] [Verify + client permission before publishing]:
  // "A nutraceutical manufacturer in Karnataka wanted to expand into the US and the Middle East. C2Ex handled FSSAI and AYUSH approvals, US FDA compliance and Halal certification. Result: export-ready in 8 months."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Which certifications are compulsory in India?",
        a: "Every food business needs FSSAI registration or a licence. AYUSH, ISO, GMP and others depend on product type and buyers.",
      },
      {
        q: "Do I need a state or central FSSAI licence?",
        a: "Large units above the central threshold, importers, exporters and some multi-state operations need a central licence; most other medium manufacturers need a state licence.",
      },
      {
        q: "Is HACCP mandatory in India?",
        a: "Licensed manufacturers must follow food safety management practices. Formal HACCP or ISO 22000 certification is voluntary but often required by buyers.",
      },
      {
        q: "What is the difference between ISO 22000 and FSSC 22000?",
        a: "FSSC 22000 builds on ISO 22000 with extra requirements and is GFSI-recognised, so global retailers often prefer it.",
      },
      {
        q: "How long does certification take?",
        a: "FSSAI licensing can take a few weeks to a couple of months; ISO 22000 or US FDA readiness usually takes 3–6 months including system implementation.",
      },
      {
        q: "Do you support startups and exporters?",
        a: "Yes: essential licences for startups and export certifications such as APEDA, US FDA, EU, Halal and Kosher.",
      },
      {
        q: "Will you prepare us for inspections?",
        a: "Yes, through documentation reviews, staff training and mock audits.",
      },
      {
        q: "Do you handle only basic FSSAI registration?",
        a: "Basic registration on its own is best done directly on FoSCoS. We focus on licences and certifications for manufacturing units and brands.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "lab",
        label: "Lab Testing Assistance",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Lab Testing Assistance",
      },
      {
        key: "plant",
        label: "Food Processing Plant Setup",
        img: img("1581092160607-ee22621dd758"),
        alt: "Food Processing Plant Setup",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1581092160562-40aa08e78837"),
        alt: "Bankable DPR",
      },
    ],
  },

  // S16 · Plan Your Licences and Certifications
  form: {
    heading: "Plan Your Licences and Certifications",
    title: ["Plan Your Licences", "and Certifications"],
    text: "Certification is your gateway to credibility and international growth. Tell us your product, plant size and target markets, and we will map every licence and certification you need.",
    button: "Plan My Licences & Certifications",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

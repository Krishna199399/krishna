// 10 · Shelf-life Improvement: exact content from approved markdown document.
// Note: 301 redirect from /product-shelf-life-improvement-solutions/ -> /shelf-life-improvement/ (configure on hosting layer).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const shelfLifeData: ServicePageData = {
  page: {
    key: "shelfLife" as ServiceKey,
    slug: "shelf-life-improvement",
    title: "Food Shelf-life Extension & Shelf-life Study - C2Ex",
    description:
      "Extend food and beverage shelf life with formulation, processing and packaging changes (MAP, retort, nitrogen flushing), validated by shelf-life studies.",
    keywords: [
      "shelf life extension",
      "modified atmosphere packaging",
      "food preservation techniques",
      "natural preservatives for food",
      "shelf life study",
      "shelf life testing",
      "accelerated shelf life testing",
      "shelf life of products",
      "shelf life calculation",
      "food packaging and shelf life",
      "increase shelf life of food",
    ],
    breadcrumb: ["Home", "Services", "Product Development & Formulation", "Shelf-life Improvement"],
    serviceType: "Shelf-life Improvement",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Product Development & Formulation · Maximise shelf life without compromising quality or nutrition",
    h1: { top: "Food Shelf-life", accent: "Improvement & Extension" },
    sub: "Short shelf life limits where you can sell and how much you waste. C2Ex finds why your product spoils and fixes it through formulation, processing and packaging — then proves the new shelf life with a proper study.",
    proof: [
      "Root-cause diagnosis, not guesswork",
      "Clean-label and natural preservation options",
      "Real-time and accelerated shelf-life studies",
    ],
    primary: "Fix My Shelf Life",
    secondary: "WhatsApp a Food Technologist",
    motifs: ["jar", "flask", "carton"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Shelf-life Improvement Services
  intro: {
    heading: "Our Shelf-life Improvement Services",
    story: [
      "C2Ex treats shelf life as a system: what is in the product, how it is processed, how it is packed, and how it is stored and moved. We diagnose the ",
      { mark: "main spoilage cause" },
      ", design ",
      { mark: "formulation, process and packaging changes" },
      " for your product, target shelf life and market, and ",
    ],
    resolve: "validate the result with a shelf-life study through qualified third-party laboratories.",
    richBody: [
      "Products stay safe, stable and appealing without losing taste, texture, nutrition or compliance. We do not promise a number of extra months before testing; we give you a target, a plan and evidence.",
    ],
  },

  // S4 · Why Shelf Life Decides Where You Can Sell
  definition: {
    heading: "Why Shelf Life Decides Where You Can Sell",
    split: 4,
    text: [
      "Products with short shelf life face higher wastage, limited distribution, frequent returns and difficulty entering modern retail and export markets. Longer, validated shelf life lets brands cut spoilage, reach distant markets, run leaner supply chains and meet FSSAI, US FDA, HACCP, ISO and GMP expectations.",
    ],
  },

  // S5a · Factors That Affect Food Product Shelf Life
  processMatrix: {
    heading: "Factors That Affect Food Product Shelf Life",
    split: 4,
    mode: "tags",
    columns: ["Factor", "What goes wrong", "Typical products"],
    items: [
      {
        unit: "Microbial growth",
        issues: "Bacteria, yeast, mould",
        steps: "Dairy, batters, sauces, juices, RTE meals",
        icon: "jar",
      },
      {
        unit: "Oxidation / rancidity",
        issues: "Off-flavours in fats and oils",
        steps: "Snacks, namkeen, nuts, bakery",
        icon: "chili",
      },
      {
        unit: "Moisture migration",
        issues: "Sogginess, caking, hardening",
        steps: "Biscuits, powders, instant mixes",
        icon: "wheat",
      },
      {
        unit: "Enzymatic activity",
        issues: "Browning, texture loss",
        steps: "Fruits, vegetables, fresh-cut",
        icon: "fruit",
      },
      {
        unit: "Physical instability",
        issues: "Separation, sedimentation",
        steps: "Beverages, emulsions, dairy drinks",
        icon: "bottle",
      },
      {
        unit: "Packaging and storage",
        issues: "Oxygen, light and moisture ingress; heat in transit",
        steps: "All categories",
        icon: "carton",
      },
    ],
  },

  // S5b · Approaches to Shelf-life Improvement
  factors: {
    heading: "Approaches to Shelf-life Improvement",
    split: 2,
    items: [
      {
        icon: "jar",
        title: "Formulation and Ingredient Adjustments",
        text: [
          "Natural preservatives, antioxidants (rosemary extract, tocopherols) and stabilisers; water-activity and pH control; unstable ingredients replaced; taste, texture and nutrition balanced with stability in a clean-label recipe. See ",
          { text: "product reformulation", to: "reformulation" },
          ".",
        ],
      },
      {
        icon: "gear",
        title: "Processing and Preservation Methods",
        text: [
          "Retort, pasteurisation, UHT, aseptic processing, HPP, freezing and drying, plus moisture control and hygienic process design, chosen by product category, target shelf life and distribution geography. Key choices for ",
          { text: "RTE & RTC", to: "rte" },
          " and ",
          { text: "RTD beverage", to: "rtd" },
          " plants.",
        ],
      },
      {
        icon: "carton",
        title: "Packaging and Storage Conditions",
        text: "Modified atmosphere packaging (MAP), vacuum packing and nitrogen flushing, multilayer barrier films, export-grade packs, material compatibility checks, and storage temperature and humidity guidance.",
      },
    ],
  },

  // S5c · Shelf-life Study and Testing Requirements
  complianceCallout: {
    heading: "Shelf-life Study and Testing Requirements",
    split: 3,
    text: [
      "A shelf-life study stores samples under defined conditions and tests them at intervals for microbiology, chemistry (peroxide value, pH, moisture) and sensory quality until a defined limit fails. We design the study to FSSAI and buyer protocols, coordinate testing through qualified third-party labs via our ",
      { text: "lab testing assistance", to: "lab" },
      ", and provide compliance-ready documentation for label declarations, exports and retail audits.",
    ],
  },

  // S5d · Accelerated vs Real-time Shelf-life Testing
  comparison: {
    heading: "Accelerated vs Real-time Shelf-life Testing",
    split: 3,
    columns: ["Point", "Accelerated (ASLT)", "Real-time"],
    rows: [
      {
        point: "How",
        left: "Higher temperature/humidity to speed deterioration",
        right: "Normal storage conditions",
      },
      {
        point: "Time",
        left: "Weeks to a few months",
        right: "Full claimed shelf life",
      },
      {
        point: "Use",
        left: "Early estimate, comparing options",
        right: "Final confirmation of the declared shelf life",
      },
      {
        point: "Limits",
        left: "Best for chemical changes; less reliable for microbial spoilage",
        right: "Slow, but most reliable",
      },
    ],
  },

  // S6–S7 · Shelf-life Improvement Process and Deliverables
  processSteps: {
    heading: "Shelf-life Improvement Process and Deliverables",
    split: 3,
    steps: [
      { name: "Diagnosis", text: ["current product, failure mode and spoilage pattern."] as Rich, width: 100 },
      { name: "Study design", text: ["target shelf life, conditions, tests and intervals."] as Rich, width: 82 },
      { name: "Interventions", text: ["formulation, process and packaging options trialled."] as Rich, width: 64 },
      { name: "Testing", text: ["ASLT and real-time studies with qualified third-party labs."] as Rich, width: 48 },
      { name: "Validation and handover", text: ["final changes, SOPs and shelf-life report."] as Rich, width: 32 },
    ],
  },

  deliverables: {
    heading: "Deliverables",
    split: 1,
    label: "Deliverables",
    icon: "jar",
    items: [
      "Root-cause report",
      "Study plan",
      "Test results and interpretation",
      "Recommended changes",
      "Shelf-life report supporting your label declaration",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us your current and target shelf life.",
    accent: "We will suggest likely causes and a study plan.",
    button: "Fix My Shelf Life",
  },

  // S9 · Products and Industries We Support
  industries: {
    heading: "Products and Industries We Support",
    split: 4,
    items: [
      { name: "Snacks & namkeen", icon: "chili" },
      { name: "Bakery", icon: "wheat" },
      { name: "Dairy", icon: "carton" },
      { name: "RTE & RTC meals", icon: "jar" },
      { name: "Batters & mixes", icon: "bowl" },
      { name: "Juices & RTD beverages", icon: "bottle" },
      { name: "Sauces & pickles", icon: "jar" },
      { name: "Protein powders & nutraceuticals", icon: "flask" },
      { name: "Essential oils", icon: "drop" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Shelf-life work links with ",
      { text: "product development", to: "npd" },
      ", ",
      { text: "lab testing", to: "lab" },
      ", ",
      { text: "reformulation", to: "reformulation" },
      " and ",
      { text: "certifications", to: "certification" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Shelf-life Improvement?
  why: {
    heading: "Why Choose C2Ex for Shelf-life Improvement?",
    split: 4,
    items: [
      "Diagnosis first: we find the real failure mode before changing anything",
      "Product-specific solutions across formulation, process and packaging",
      "Clean-label and natural preservation expertise",
      "Results validated by third-party lab studies, from diagnosis to documentation",
      "FSSAI, US FDA, HACCP, GMP and ISO compliance",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]:
  // "A millet snack manufacturer saw quality drop within two months, which blocked market expansion. C2Ex traced the cause to oxidation and packaging permeability, reformulated the oil system with natural antioxidants, moved to nitrogen-flushed high-barrier packaging and validated the new shelf life. Result: shelf life extended from 2 to 8 months, entry into modern retail and e-commerce, and fewer returns."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Why is shelf-life improvement important?",
        a: "It reduces wastage, improves profit, enables wider distribution and supports export readiness.",
      },
      {
        q: "How can I increase the shelf life of my food product?",
        a: "Identify why it spoils (microbes, oxidation, moisture or enzymes), fix that cause through formulation, processing, packaging or storage, then validate with a shelf-life study.",
      },
      {
        q: "Can shelf life be extended without chemical preservatives?",
        a: "Often yes, using water-activity control, natural antioxidants, better processing and barrier or modified-atmosphere packaging.",
      },
      {
        q: "Do you provide shelf-life certificates?",
        a: "The testing laboratory issues the test reports. We design the study and provide a shelf-life report that interprets the results for your label and buyers.",
      },
      {
        q: "How long does a shelf-life study take?",
        a: "Accelerated studies take weeks to a few months; real-time studies run for the full claimed shelf life.",
      },
      {
        q: "Can you help make products export-ready?",
        a: "Yes. Shelf-life strategies are aligned with target-country rules and long-distance logistics.",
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
        key: "reformulation",
        label: "Product Reformulation",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Product Reformulation",
      },
      {
        key: "rte",
        label: "RTE & RTC Plant Setup",
        img: img("1565608087341-404b25492fee"),
        alt: "RTE & RTC Plant Setup",
      },
    ],
  },

  // S16 · Extend Your Product's Market Life
  form: {
    heading: "Extend Your Product's Market Life",
    title: ["Extend Your Product's", "Market Life"],
    text: "With C2Ex, your products last longer, travel further and earn more. Tell us the product, current shelf life and the target your market needs. We will suggest the likely causes and a study plan.",
    button: "Fix My Shelf Life",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

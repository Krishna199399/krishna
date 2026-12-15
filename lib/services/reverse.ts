// 08 · Reverse Formulation Development: exact content from approved markdown document.
// Note: 301 redirect from /reverse-formulation-development-services-india/ -> /reverse-formulation/ (configure on hosting layer).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const reverseData: ServicePageData = {
  page: {
    key: "reverse" as ServiceKey,
    slug: "reverse-formulation",
    title: "Food Reverse Formulation & Deformulation - C2Ex",
    description:
      "Match or improve a benchmark food, beverage or supplement product. C2Ex benchmarks, analyses and rebuilds the formulation, then validates it with trials.",
    keywords: [
      "reverse formulation",
      "food reverse engineering",
      "deformulation services",
      "reverse engineering food products",
      "deformulation analysis",
      "formulation analysis",
      "flavour matching",
      "product benchmarking",
      "competitor product analysis",
    ],
    breadcrumb: ["Home", "Services", "Product Development & Formulation", "Reverse Formulation Development"],
    serviceType: "Reverse Formulation Development",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Product Development & Formulation · Replicate, Improve & Compete with Confidence",
    h1: { top: "Food Reverse Formulation", accent: "& Product Deformulation", tail: "Services" },
    sub: "Need a product that matches a market leader — or beats it on cost, nutrition or shelf life? C2Ex benchmarks the reference product, analyses its composition, and rebuilds a formulation you own and can manufacture.",
    proof: [
      "Sensory + lab analysis + formulation in one team",
      "Cost and localisation built in",
      "IP-respecting approach",
    ],
    primary: "Discuss Your Benchmark Product",
    secondary: "WhatsApp a Food Technologist",
    motifs: ["flask", "bean", "carton"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Reverse Formulation Services
  intro: {
    heading: "Our Reverse Formulation Services",
    story: [
      "Reverse formulation (also called deformulation or food reverse engineering) studies an existing product to understand what it is made of and how it behaves, then ",
      { mark: "develops a formulation" },
      " that delivers the same — or better — ",
    ],
    resolve: "taste, texture, nutrition and stability.",
    richBody: [
      "Brands use it to launch faster in a proven category, localise an imported product for Indian ingredients and prices, or cut cost without losing quality. C2Ex follows a scientific, data-driven and regulation-compliant method: label and sensory analysis, laboratory testing through qualified third-party labs and hands-on formulation, so the result works on your production line.",
    ],
  },

  // S4 · When Does a Business Need Reverse Formulation?
  who: {
    heading: "When Does a Business Need Reverse Formulation?",
    split: 4,
    items: [
      { icon: "crate", text: "A competitor product is winning and you need a comparable offer quickly" },
      { icon: "bean", text: "An imported product needs a local version at a lower landed cost" },
      { icon: "bottle", text: "A supplier has discontinued a blend you relied on" },
      { icon: "carton", text: "You want a private-label version of a category benchmark" },
      { icon: "flask", text: "A B2B or export buyer gave you a reference sample to match" },
    ],
  },

  // S5a · How Reverse Formulation Works
  componentCards: {
    heading: "How Reverse Formulation Works",
    split: 2,
    items: [
      {
        title: "Product Benchmarking",
        icon: "jar",
        text: "Taste, texture, aroma, appearance, nutrition profile, ingredient positioning, shelf life and pack format of the reference product, plus its USPs, cost drivers and gaps against your brand and target price.",
      },
      {
        title: "Ingredient and Composition Analysis",
        icon: "flask",
        text: [
          "Label and ingredient-order analysis; lab tests for macro- and micronutrients, moisture and other markers through our ",
          { text: "lab testing assistance", to: "lab" },
          "; sensory evaluation (taste, mouthfeel, aroma, aftertaste); stability and oxidation risk.",
        ],
      },
      {
        title: "Formulation Reconstruction",
        icon: "bean",
        text: "A close-match version or an improved one, using cost-effective, compliant and clean-label ingredients, functional additives (protein, fibre, vitamins, minerals) and dietary adaptations (plant-based, sugar-free, allergen-aware).",
      },
      {
        title: "Process Development and Scale-up",
        icon: "gear",
        text: "Lab formulation converted to commercial SOPs for batch or continuous production on existing or planned machinery, with process controls for shelf life and pilot trials.",
      },
      {
        title: "Regulatory and Labelling Support",
        icon: "carton",
        text: [
          "FSSAI, GMP, HACCP, ISO and export rules (US FDA, EU, Middle East, APEDA); nutrition label, ingredient declaration and claim checks. See ",
          { text: "certifications", to: "certification" },
          ".",
        ],
      },
    ],
  },

  // S5b · Products and Categories Supported
  unitMatrix: {
    heading: "Products and Categories Supported",
    split: 3,
    columns: ["Category", "Examples"],
    items: [
      {
        unit: "Food and FMCG",
        focus: "Confectionery, snacks, bakery, sauces, instant mixes, RTE and RTC",
        icon: "bowl",
      },
      {
        unit: "Beverages",
        focus: "Energy drinks, juices, health drinks, plant-based and functional drinks",
        icon: "bottle",
      },
      {
        unit: "Dairy",
        focus: "Flavoured milk, yoghurt drinks, dairy desserts",
        icon: "carton",
      },
      {
        unit: "Nutraceuticals",
        focus: "Protein blends, powders, tablets, capsules, gummies, herbal extracts",
        icon: "flask",
      },
      {
        unit: "Health and wellness",
        focus: "Fortified foods, immunity products, clean-label nutrition",
        icon: "leaf",
      },
    ],
  },

  // S5c · Reverse Formulation vs New Product Development
  comparison: {
    heading: "Reverse Formulation vs New Product Development",
    split: 3,
    columns: ["Point", "Reverse formulation", "New product development"],
    rows: [
      {
        point: "Starting point",
        left: "An existing reference product",
        right: "An idea or concept",
      },
      {
        point: "Goal",
        left: "Match or improve a known benchmark",
        right: "Create something new",
      },
      {
        point: "Speed",
        left: "Usually faster: the target is defined",
        right: "Longer: the concept must be proven",
      },
      {
        point: "Main risk",
        left: "Matching closely without copying protected elements",
        right: "Market acceptance",
      },
    ],
    note: ["For a fully new product, see ", { text: "food product development", to: "npd" }, "."],
  },

  // S6–S7 · Reverse Formulation Process and Key Deliverables
  processSteps: {
    heading: "Reverse Formulation Process and Key Deliverables",
    split: 4,
    steps: [
      { name: "Brief and reference samples", text: ["product, target (match or improve), cost and claims."] as Rich, width: 100 },
      { name: "Benchmarking", text: ["sensory and label analysis."] as Rich, width: 84 },
      { name: "Analytical testing", text: ["lab tests chosen for the product."] as Rich, width: 68 },
      { name: "Reconstruction", text: ["2–4 candidate formulations."] as Rich, width: 52 },
      { name: "Validation", text: ["side-by-side sensory, stability and pilot trial."] as Rich, width: 36 },
      { name: "Handover", text: ["final formulation, process sheet, specifications and cost per unit."] as Rich, width: 22 },
    ],
  },

  deliverables: {
    heading: "Deliverables",
    split: 1,
    label: "Deliverables",
    icon: "flask",
    items: [
      "Benchmark report",
      "Lab results",
      "Final formulation and process sheet",
      "Costing",
      "Label inputs",
      "Regulatory check",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us the product you want to match or beat.",
    accent: "We will say what is achievable.",
    button: "Discuss Your Benchmark Product",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Food & FMCG", icon: "bowl" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Nutraceuticals & dietary supplements", icon: "flask" },
      { name: "Health & wellness foods", icon: "leaf" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Reverse formulation connects with ",
      { text: "product reformulation", to: "reformulation" },
      ", ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", ",
      { text: "lab testing", to: "lab" },
      " and ",
      { text: "plant setup", to: "plant" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Reverse Formulation?
  why: {
    heading: "Why Choose C2Ex for Reverse Formulation?",
    split: 4,
    items: [
      "Food scientists, nutritionists and process experts, so the recipe runs on real machines",
      "Analytical testing (via qualified third-party labs) and trained sensory evaluation",
      "Cost and localisation expertise for Indian ingredients and suppliers",
      "Honest about limits: we tell you how close a match is achievable",
      "Labelling and FSSAI compliance built in",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]:
  // "A nutraceutical startup wanted a protein blend like a popular international brand, at a price that works in India. C2Ex reverse-engineered the reference product, developed a plant-protein-enhanced formulation, cut production cost by 30%, improved nutrition and taste, and made the label FSSAI-compliant and export-ready. Result: a successful launch with higher margins and strong acceptance in domestic and export channels."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is reverse formulation?",
        a: "The scientific process of analysing an existing product's ingredients, composition and properties, then recreating a similar or improved version using compliant, non-infringing methods.",
      },
      {
        q: "Is reverse formulation legal?",
        a: "Analysing a product you bought is common practice. The new product must not infringe patents, trademarks, trade dress or confidential information. Take legal advice for high-risk cases.",
      },
      {
        q: "Can lab tests reveal an exact recipe?",
        a: "No. Tests show composition (protein, fat, sugars, moisture), not exact ingredients or processing. Expert formulation and trials close the gap.",
      },
      {
        q: "Can reverse formulation reduce product cost?",
        a: "Yes. Cost reduction through local ingredients and smarter formulation is one of the main reasons brands use it.",
      },
      {
        q: "Which products suit reverse formulation?",
        a: "Foods, beverages, nutraceuticals and FMCG products with strong demand and room for localisation, cost reduction or functional improvement.",
      },
      {
        q: "Do you support regulatory approvals?",
        a: "Yes: FSSAI, GMP, HACCP, US FDA and export compliance for the new product.",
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
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Food Product Development",
      },
      {
        key: "lab",
        label: "Lab Testing Assistance",
        img: img("1579722821273-0f6c7d44362f"),
        alt: "Lab Testing Assistance",
      },
      {
        key: "reformulation",
        label: "Product Reformulation",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Product Reformulation",
      },
    ],
  },

  // S16 · Discuss Your Reverse Formulation Project
  form: {
    heading: "Discuss Your Reverse Formulation Project",
    title: ["Discuss Your", "Reverse Formulation Project"],
    text: "Tell us the reference product and your target — match, cheaper, healthier or longer shelf life. We will tell you what is achievable and how long it takes.",
    button: "Discuss Your Benchmark Product",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

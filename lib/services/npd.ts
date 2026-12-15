// 07 · Food Product Development: exact content from approved markdown document.
// Note: 301 redirect from /new-product-development-services-food-industry-india/ -> /food-product-development/ (configure on hosting layer).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const npdData: ServicePageData = {
  page: {
    key: "npd" as ServiceKey,
    slug: "food-product-development",
    title: "Food Product Development Services in India - C2Ex",
    description:
      "From concept to commercial recipe: food, beverage and nutraceutical product development with formulation, prototypes, shelf-life trials and scale-up support.",
    keywords: [
      "food product development",
      "new product development services",
      "food product development services",
      "recipe development",
      "nutraceutical product development",
      "NPD in food industry",
    ],
    breadcrumb: ["Home", "Services", "Product Development & Formulation", "Food Product Development"],
    serviceType: "Food Product Development",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Product Development & Formulation · Innovate. Formulate. Launch.",
    h1: { top: "Food Product Development", accent: "for Food, Beverage", tail: "& Nutraceutical Brands" },
    sub: "Turn a product idea into a stable, cost-right recipe your factory can make every day. C2Ex food technologists handle concept, formulation, prototypes, shelf-life trials, labelling and scale-up.",
    // [Verify] omitted pending verification: "Senior food technologist with 25+ years in F&B"
    proof: [
      "Formulation, process and compliance in one team",
      "Built for commercial scale, not just the lab",
    ],
    primary: "Discuss Your Product Idea",
    secondary: "WhatsApp a Food Technologist",
    motifs: ["flask", "jar", "bottle"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Food Product Development Services
  intro: {
    heading: "Our Food Product Development Services",
    story: [
      "Demand for healthy snacks, functional beverages, fortified foods, clean-label products and nutraceuticals keeps rising, and brands must launch to stay relevant. A good idea still fails when the recipe ",
      { mark: "cannot be made consistently" },
      ", ",
      { mark: "costs too much" },
      ", or ",
      { mark: "spoils before it sells" },
      ". ",
    ],
    resolve: "C2Ex develops new products with commercial production in mind from day one.",
    richBody: [
      "Our food technologists, nutrition specialists, process engineers and regulatory specialists select ingredients, build the formulation, make prototypes, run sensory and shelf-life checks, and hand over a recipe and process your plant or co-packer can run, with labels and compliance ready.",
    ],
  },

  // S4 · Who Needs Product Development?
  who: {
    heading: "Who Needs Product Development?",
    split: 3,
    items: [
      { icon: "bean", text: "Startups launching a first product" },
      { icon: "carton", text: "FMCG brands extending a range" },
      { icon: "factory", text: "Manufacturers entering new categories" },
      { icon: "crate", text: "Exporters adapting products for target countries" },
      { icon: "bowl", text: "HoReCa and private-label suppliers" },
    ],
    note: [
      "To match an existing product, see ",
      { text: "reverse formulation", to: "reverse" },
      "; to improve a product you already sell, see ",
      { text: "product reformulation", to: "reformulation" },
      ".",
    ],
  },

  // S5a · Product Categories We Support
  categories: {
    heading: "Product Categories We Support",
    split: 2,
    items: [
      {
        title: "Food Products",
        icon: "bowl",
        img: img("1547592180-85f173990554"),
        alt: "Prepared food products, meals, bakery and snacks",
        text: [
          "RTE and RTC meals, instant mixes, snacks and namkeen, bakery and confectionery, millet and whole-grain products, sauces, spreads and pickles.",
        ],
      },
      {
        title: "Beverages",
        icon: "bottle",
        img: img("1622597467836-f3285f2131b8"),
        alt: "Juices, functional drinks and dairy beverages",
        text: [
          "Juices, functional and energy drinks, flavoured milk and dairy drinks, plant-based milks, iced tea, cold coffee, carbonated drinks. See ",
          { text: "RTD beverage plant setup", to: "rtd" },
          ".",
        ],
      },
      {
        title: "Nutraceutical and Functional Products",
        icon: "flask",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Nutraceutical and functional product formulation in the lab",
        text: [
          "Protein powders and blends, herbal formulations, fortified foods, gummies, capsules and tablets, sports and wellness nutrition.",
        ],
        // Note: "Herbal extract machinery" and "Packaging Solutions" omitted per approved markdown.
      },
    ],
  },

  // S5b · From Product Concept to Commercial Formulation
  factors: {
    heading: "From Product Concept to Commercial Formulation",
    split: 4,
    items: [
      {
        icon: "bean",
        title: "Concept and Ingredient Selection",
        text: "Trends and consumer insights, category benchmarking, then the target consumer, claims (high protein, no added sugar, clean label), price point, pack format and the natural, functional or clean-label ingredients that deliver them.",
      },
      {
        icon: "flask",
        title: "Formulation and Prototype Development",
        text: "Bench-scale recipes for nutrition, taste and stability; small-batch prototypes refined for flavour and texture; cost per unit tracked at each iteration.",
      },
      {
        icon: "jar",
        title: "Product Trials and Validation",
        text: [
          "Sensory panels and consumer feedback, ",
          { text: "shelf-life and stability studies", to: "shelfLife" },
          ", and nutrition and safety tests through our ",
          { text: "lab testing assistance", to: "lab" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Scale-up and Commercial Readiness",
        text: [
          "Pilot batches, commercial SOPs, process flow, CCPs and QC parameters, equipment selection with our ",
          { text: "process development", to: "process" },
          " team, packaging format for shelf life, and FSSAI-compliant labels.",
        ],
      },
    ],
  },

  // S6 · Our Product Development Process
  processSteps: {
    heading: "Our Product Development Process",
    split: 3,
    steps: [
      { name: "Brief", text: ["product idea, target consumer, claims, price and launch market."] as Rich, width: 100 },
      { name: "Research", text: ["category benchmarks, competitor products and ingredient options."] as Rich, width: 88 },
      { name: "Prototype", text: ["bench-scale recipes and iterations."] as Rich, width: 76 },
      { name: "Testing", text: ["sensory evaluation, nutrition analysis and stability checks."] as Rich, width: 64 },
      { name: "Optimisation", text: ["cost, taste and stability balanced; final recipe locked."] as Rich, width: 52 },
      { name: "Pilot and scale-up", text: ["pilot run, SOPs, process parameters and equipment list."] as Rich, width: 40 },
      { name: "Launch support", text: ["label inputs, FSSAI category and claims check, packaging guidance, pilot market validation."] as Rich, width: 28 },
    ],
  },

  // S7 · Key Product Development Deliverables
  deliverables: {
    heading: "Key Product Development Deliverables",
    split: 2,
    label: "Key Product Development Deliverables",
    icon: "flask",
    columns: ["Deliverable", "What you receive"],
    rows: [
      { name: "Final formulation", detail: "Ingredient list with percentages and specifications" },
      { name: "Process sheet", detail: "Steps, temperatures, times, critical control points" },
      { name: "Prototype samples", detail: "Approved bench and pilot samples" },
      { name: "Test reports", detail: "Nutrition, microbiology and shelf-life results (via qualified third-party labs)" },
      { name: "Costing", detail: "Cost per unit at target batch size" },
      { name: "Label inputs", detail: "Nutrition panel, ingredient declaration, claims check" },
      { name: "Scale-up pack", detail: "SOPs, equipment list, QC parameters" },
    ],
    items: [],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Have a product idea?",
    accent: "A food technologist will tell you the fastest route to a launch-ready recipe.",
    button: "Discuss Your Product Idea",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC foods", icon: "jar" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery & confectionery", icon: "wheat" },
      { name: "Snacks", icon: "chili" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Health & wellness foods", icon: "leaf" },
      { name: "Plant-based products", icon: "fruit" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Product development links to ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", ",
      { text: "lab testing", to: "lab" },
      ", ",
      { text: "certifications and licensing", to: "certification" },
      " and ",
      { text: "plant setup", to: "plant" },
      " when you are ready to manufacture. Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Brands Choose C2Ex for Product Development
  why: {
    heading: "Why Brands Choose C2Ex for Product Development",
    split: 5,
    items: [
      // [Verify] omitted pending verification: "20+ years of combined R&D experience across food, FMCG, beverage and nutraceuticals"
      "Recipes designed for your machinery, scale and cost target",
      "Compliance support for FSSAI, AYUSH, US FDA, EU and other export markets",
      "One team from concept to factory, so nothing is lost in handover",
      "Your formulation and data stay yours, under NDA",
    ],
  },

  // S12 · Relevant Product Development Projects
  // [Verify + client permission before publishing; add the shelf life achieved]:
  // "A Karnataka-based startup wanted to launch a plant-based protein drink. C2Ex developed a soy and pea protein formulation with better digestibility, selected retort-compatible packaging for long shelf life, prepared FSSAI and export compliance documents, and planned pilot production and scale-up. Result: the product launched in India and expanded to the UAE within 6 months."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How long does food product development take?",
        a: "Usually 3–6 months from brief to scale-up, depending on the category, complexity and shelf-life study length.",
      },
      {
        q: "Do you support startups with limited budgets?",
        a: "Yes. Work can be phased, starting with formulation and prototypes, and scaled as the product proves itself.",
      },
      {
        q: "Who owns the recipe?",
        a: "You do. Formulations developed for you are handed over under a confidentiality agreement.",
      },
      {
        q: "What if I already have a concept or recipe?",
        a: "We start where you are: recipe development, standardisation, trials or scale-up.",
      },
      {
        q: "Can you help with pilot production?",
        a: "Yes, including lab trials, pilot runs and small-batch manufacturing support, or briefing a co-packer.",
      },
      {
        q: "Do you develop export-ready products?",
        a: "Yes. Formulations, labels and testing are adapted to US FDA, EU, GCC and APEDA requirements.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "shelfLife",
        label: "Shelf-life Improvement",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Shelf-life Improvement",
      },
      {
        key: "reverse",
        label: "Reverse Formulation",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Reverse Formulation",
      },
      {
        key: "process",
        label: "Process Development",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Process Development",
      },
    ],
  },

  // S16 · Turn Your Concept Into a Market-Ready Product
  form: {
    heading: "Turn Your Concept Into a Market-Ready Product",
    title: ["Turn Your Concept Into", "a Market-Ready Product"],
    text: "Share your product idea, target consumer and launch timeline. A food technologist will review it and suggest the fastest route to a launch-ready recipe.",
    button: "Discuss Your Product Idea",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

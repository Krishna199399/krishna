// 09 · Product Reformulation & Improvement: exact content from approved markdown document.
// Note: 301 redirect from /existing-product-fine-tuning-enhancement/ -> /product-reformulation/ (configure on hosting layer).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const reformulationData: ServicePageData = {
  page: {
    key: "reformulation" as ServiceKey,
    slug: "product-reformulation",
    title: "Food Product Reformulation & Recipe Standardisation - C2Ex",
    description:
      "Improve an existing food or beverage product: sugar and salt reduction, clean label, taste, texture, cost and recipe standardisation and scaling.",
    keywords: [
      "product reformulation",
      "recipe standardization",
      "recipe scaling",
      "sugar reduction",
      "food reformulation",
      "recipe optimization",
      "formulation optimization",
      "clean label food products",
      "product quality improvement",
      "salt reduction in food",
    ],
    breadcrumb: ["Home", "Services", "Product Development & Formulation", "Product Reformulation & Improvement"],
    serviceType: "Product Reformulation & Improvement",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Product Development & Formulation",
    h1: { top: "Food Product Reformulation", accent: "& Recipe Improvement" },
    sub: "Your product sells, but it could sell better. C2Ex fixes taste, texture, consistency, cost and label issues in existing food, beverage and nutraceutical products — without losing the customers you already have.",
    proof: [
      "Sugar, salt and fat reduction",
      "Clean-label and cost optimisation",
      "Recipe standardisation for consistent batches",
    ],
    primary: "Improve My Product",
    secondary: "WhatsApp a Food Technologist",
    motifs: ["jar", "flask", "gear"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Product Reformulation Services
  intro: {
    heading: "Our Product Reformulation Services",
    story: [
      "Consumer preferences change fast. Products that once sold well may now need ",
      { mark: "better taste, nutrition, shelf life or cost" },
      " to stay competitive, or ",
      { mark: "a new label to meet regulations" },
      ". ",
    ],
    resolve: "C2Ex fine-tunes and reformulates existing food, beverage and nutraceutical products to fix the problem you can measure:",
    richBody: [
      "a taste complaint, an inconsistent batch, a high cost per unit, a label that no longer fits. We keep what customers already like, change only what needs changing, validate the new version before you switch production, and support the relaunch. For a brand-new product, see ",
      { text: "food product development", to: "npd" },
      ".",
    ],
  },

  // S4 · When Should an Existing Product Be Reformulated?
  who: {
    heading: "When Should an Existing Product Be Reformulated?",
    split: 4,
    items: [
      { icon: "bowl", text: "Repeat purchase or ratings are falling, with taste or texture complaints" },
      { icon: "gear", text: "Batches vary between shifts, plants or co-packers" },
      { icon: "crate", text: "Ingredient costs have squeezed margins" },
      { icon: "leaf", text: "You want less sugar, salt or fat, or a protein or fortification claim" },
      { icon: "carton", text: "A regulation, buyer or export market requires a label change" },
      { icon: "jar", text: "Shelf life is too short for your distribution" },
    ],
  },

  // S5 · Areas of Product Improvement
  componentCards: {
    heading: "Areas of Product Improvement",
    split: 3,
    items: [
      {
        title: "Recipe Standardisation and Scaling",
        icon: "gear",
        text: "Kitchen or small-batch recipes turned into weight-based formulas with fixed process parameters and QC checks, scaled from 10 kg to 1,000 kg batches without changing the product.",
      },
      {
        title: "Sugar, Salt and Ingredient Reduction",
        icon: "bean",
        text: "Sugar reduction with fibres, polyols, natural sweeteners or flavour modulation; salt reduction with mineral salts and flavour boosters; fat reduction that keeps mouthfeel.",
      },
      {
        title: "Clean-label Formulation",
        icon: "leaf",
        text: "Artificial colours, flavours, preservatives and stabilisers replaced with recognisable ingredients where possible.",
      },
      {
        title: "Taste, Texture and Quality Improvement",
        icon: "bowl",
        text: "Flavour profile, aroma, mouthfeel, crunch, viscosity and appearance improved using sensory panels and consumer feedback.",
      },
      {
        title: "Nutritional Fortification",
        icon: "flask",
        text: "Vitamins, minerals, protein and functional ingredients added for health-focused, diabetic-friendly or plant-based positioning.",
      },
      {
        title: "Cost and Shelf-life Optimisation",
        icon: "jar",
        text: [
          "Cheaper equivalent ingredients, simpler processing and less wastage; natural preservatives, packaging and process adjustments with stability studies (see ",
          { text: "shelf-life improvement", to: "shelfLife" },
          ").",
        ],
      },
    ],
  },

  // S6 · Product Reformulation Process
  processSteps: {
    heading: "Product Reformulation Process",
    split: 2,
    steps: [
      { name: "Baseline review", text: ["current recipe, process, costs, complaints and test data."] as Rich, width: 100 },
      { name: "Objectives", text: ["measurable targets (for example 30% less sugar at the same liking score)."] as Rich, width: 84 },
      { name: "Trials", text: ["bench-scale reformulations."] as Rich, width: 68 },
      { name: "Evaluation", text: ["sensory comparison with the current product, costing and nutrition."] as Rich, width: 52 },
      { name: "Validation", text: ["shelf-life and ", { text: "lab tests", to: "lab" }, " on the chosen version."] as Rich, width: 36 },
      { name: "Scale-up and relaunch", text: ["pilot run, updated SOPs, label inputs and relaunch support."] as Rich, width: 22 },
    ],
  },

  // S7 · Validation and Key Deliverables
  deliverables: {
    heading: "Validation and Key Deliverables",
    split: 2,
    label: "Validation and Key Deliverables",
    icon: "jar",
    columns: ["Deliverable", "What you receive"],
    rows: [
      { name: "Reformulated recipe", detail: "Weight-based formula and ingredient specifications" },
      { name: "SOP", detail: "Process steps, parameters, QC checkpoints" },
      { name: "Sensory report", detail: "Comparison with the current product and target" },
      { name: "Cost comparison", detail: "Old vs new cost per unit" },
      { name: "Test results", detail: "Nutrition and shelf-life data via qualified third-party labs" },
      { name: "Label inputs", detail: "Updated nutrition panel, ingredients, claims check" },
    ],
    items: [],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us what is wrong with your product —",
    accent: "taste, cost, consistency, sugar or shelf life.",
    button: "Improve My Product",
  },

  // S9 · Product Categories and Industries We Serve
  industries: {
    heading: "Product Categories and Industries We Serve",
    split: 4,
    items: [
      { name: "Snacks & namkeen", icon: "chili" },
      { name: "Bakery", icon: "wheat" },
      { name: "Dairy products and drinks", icon: "carton" },
      { name: "Juices & functional beverages", icon: "bottle" },
      { name: "RTE & RTC", icon: "jar" },
      { name: "Sauces & spreads", icon: "bowl" },
      { name: "Protein powders & nutraceuticals", icon: "flask" },
      { name: "Fortified and plant-based foods", icon: "leaf" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Reformulation works alongside ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", ",
      { text: "lab testing", to: "lab" },
      ", ",
      { text: "reverse formulation", to: "reverse" },
      " and ",
      { text: "manufacturing process optimisation", to: "optimisation" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Product Reformulation?
  why: {
    heading: "Why Choose C2Ex for Product Reformulation?",
    split: 4,
    items: [
      // [Verify] omitted pending verification: "Food scientists and nutritionists with 20+ years of combined experience"
      "Every change measured: sensory scores, cost per unit and test data",
      "We change only what needs changing, so loyal customers stay",
      "Indian and export label compliance checked before relaunch",
      "Support from trials and testing to relaunch",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission]:
  // "Herbal energy drink, mid-sized beverage brand: low repeat sales traced to taste. C2Ex rebalanced flavour and sweetness, ran shelf-life extension trials, cut ingredient cost by about 15% and supported US FDA and EU documentation. The new version achieved about 40% higher consumer acceptance and entered new markets."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Why do existing products need reformulation?",
        a: "Consumer preferences, trends, costs and regulations change. Reformulation keeps a product relevant, competitive and compliant.",
      },
      {
        q: "What is recipe standardisation?",
        a: "Turning a recipe into a fixed, weight-based formula with defined process steps and quality checks, so every batch tastes and performs the same.",
      },
      {
        q: "Can taste improve without increasing cost?",
        a: "Often yes. Sensory improvement and cost optimisation are worked on together.",
      },
      {
        q: "Can sugar be reduced without changing taste?",
        a: "Often by 20–30% with little noticeable difference, using sweeteners, fibres and flavour work. Larger cuts usually need repositioning as \"less sugar\".",
      },
      {
        q: "What if my product faces regulatory rejection?",
        a: "We redesign the formulation and documentation to meet FSSAI, US FDA or export requirements.",
      },
      {
        q: "Do you help with the relaunch?",
        a: "Yes: positioning, label updates and marketing-claim compliance.",
      },
      {
        q: "How long does reformulation take?",
        a: "Typically 1–3 months, depending on the product and shelf-life validation.",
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
        key: "lab",
        label: "Lab Testing Assistance",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Lab Testing Assistance",
      },
      {
        key: "optimisation",
        label: "Process Optimisation",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Process Optimisation",
      },
    ],
  },

  // S16 · Don't Let Your Product Fall Behind
  form: {
    heading: "Don't Let Your Product Fall Behind",
    title: ["Don't Let Your", "Product Fall Behind"],
    text: "Tell us the product and the problem. We will suggest a reformulation plan and timeline.",
    button: "Improve My Product",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const beverageData: ConsultantPageData = {
  page: {
    key: "beverage",
    slug: "food-consultants/beverage",
    title: "Beverage Consultants for Product & Plant Projects | C2Ex",
    description:
      "Explore beverage consulting for product development, formulation, manufacturing plant planning, feasibility and project execution with C2Ex.",
    keywords: [
      "beverage consultant",
      "beverage consultants",
      "beverage industry consultants",
      "beverage manufacturing consultants",
      "beverage business consultant",
      "beverage processing consultant",
      "beverage technology consultant",
      "beverage product development consultant",
      "beverage formulation consultant",
      "beverage plant consultant",
      "beverage manufacturing project consultant",
    ],
    breadcrumb: ["Home", "Food Consultants", "Beverage Consultants"],
    serviceType: "Beverage consulting and manufacturing project support",
    claudeSearch:
      "Layer 2 beverage consulting page for C2Ex Consultants in India. Covers beverage product development, formulation, RTD/functional/dairy/plant-based categories, process and pack selection, co-packer vs own plant planning, and related service links.",
  },
  hero: {
    eyebrow: "Food Consultants › Beverage",
    h1: { top: "Beverage Consultants", accent: "for Product Development", tail: "& Manufacturing" },
    text: "C2Ex works as beverage consultants for startups, brands and manufacturers. We help you develop a drink that tastes right and stays stable, then plan the process, packaging and plant to produce it at a profit, from first sample to first commercial batch.",
    primary: "Discuss Your Beverage Project",
    secondary: "WhatsApp an Expert",
    tags: [
      "Juices & nectars",
      "Iced tea & cold coffee",
      "Functional & energy drinks",
      "Protein beverages",
      "Flavoured milk & plant milks",
      "Carbonated & RTD drinks",
    ],
  },
  scope: {
    eyebrow: "Beverage Consulting",
    heading: "Beverage Consulting Services for Businesses",
    text: [
      "A good beverage consultant starts with one fact: a beverage succeeds or fails on three things: a formula people want to buy again, a process that keeps it safe and stable on the shelf, and a production setup that keeps cost per bottle under control. Most beverage problems come from treating these separately. A recipe that works in a kitchen separates in the bottle. A great product launches in the wrong pack. A plant is bought before the shelf-life route is fixed. As beverage industry consultants and beverage manufacturing consultants, C2Ex handles product and plant together, so the drink, the pack, the process and the investment are planned as one project.",
    ],
  },
  audience: {
    heading: "Who Needs Beverage Consultants?",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    imgAlt: "Bottled beverages prepared for retail launch",
    motif: "bottle",
    items: [
      {
        who: "Beverage startups",
        text: "with a concept for a juice, functional drink, flavoured milk or plant-based beverage.",
        icon: "cup",
      },
      {
        who: "Brands using co-packers",
        text: "that want better margins, a new variant or their own production line.",
        icon: "bottle",
      },
      {
        who: "Food and dairy manufacturers",
        text: "adding beverages to an existing plant.",
        icon: "factory",
      },
      {
        who: "Investors",
        text: "planning a ready-to-drink (RTD), juice or plant-based beverage unit, who need a beverage business consultant to test the numbers first.",
        icon: "crate",
      },
      {
        who: "Manufacturers with product issues",
        text: "such as sedimentation, flavour loss, short shelf life or high cost, who need a beverage processing consultant to find the root cause.",
        icon: "flask",
      },
    ],
  },
  pillars: {
    heading: "Our Beverage Consulting Capabilities",
    items: [
      {
        icon: "cup",
        title: "Beverage Product Development",
        text: [
          "We take a beverage idea through concept, prototypes, sensory trials, shelf-life validation and scale-up to production. You get a product that is ready for a factory or co-packer, with specifications, process parameters and test reports. See ",
          { text: "beverage product development consultants", consultant: "beverageNpd" },
          ".",
        ],
      },
      {
        icon: "flask",
        title: "Beverage Formulation and Improvement",
        text: [
          "We create or improve the formula itself: ingredients, sweetness, acidity, stabilisers and flavour, including reverse formulation of a benchmark drink. Our beverage technology consultant team also fixes recipes that separate, lose colour or cost too much to make. See ",
          { text: "beverage formulation consultants", consultant: "beverageFormulation" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Beverage Manufacturing Plant Setup",
        text: [
          "Working as a beverage plant consultant, we plan water treatment, processing, filling and packing lines, utilities and capacity, then support funding and execution. As your beverage manufacturing project consultant, we stay through installation and trial runs. See ",
          { text: "beverage plant setup consultants", consultant: "beveragePlant" },
          ".",
        ],
      },
    ],
  },
  categories: {
    eyebrow: "Preservation, Pack & Line",
    heading: "Beverage Categories and Manufacturing Requirements",
    intro:
      "Each beverage type needs a different preservation route, pack and line. These are the categories we support. The category decides most of the plant budget, so we fix it before any machinery discussion.",
    motif: "bottle",
    // Source team note preserved mentally: all three categories retained without leaking `[Team: ...]` note.
    items: [
      {
        icon: "bottle",
        title: "Ready-to-Drink Beverages",
        text: [
          "Juices and nectars, iced tea, cold coffee, flavoured water and carbonated drinks. Shelf life usually comes from hot fill, aseptic filling, pasteurisation or carbonation, each with its own equipment. See ",
          { text: "RTD beverage plant setup", to: "rtd" },
          ".",
        ],
      },
      {
        icon: "flask",
        title: "Functional and Nutritional Beverages",
        text: [
          "Protein drinks, electrolyte and energy drinks, fortified and herbal beverages. Ingredient stability, label claims and Food Safety and Standards Authority of India (FSSAI) rules matter as much as taste, so vitamins, proteins and botanicals are tested for stability early.",
        ],
      },
      {
        icon: "carton",
        title: "Other Beverage Categories",
        text: [
          "Flavoured milk and dairy drinks, plant-based milks (almond, oat, soy) and packaged drinking water. Dairy-based drinks link closely with our ",
          { text: "dairy consultants", consultant: "dairy" },
          ".",
        ],
      },
    ],
  },
  process: {
    heading: "From Beverage Concept to Commercial Production",
    steps: [
      {
        name: "Brief and benchmark",
        text: ["target consumer, price point, pack and any reference product."],
      },
      {
        name: "Formulation and prototypes",
        text: ["bench samples refined through tasting rounds."],
      },
      {
        name: "Stability and shelf life",
        text: [
          "accelerated and real-time tests, with ",
          { text: "lab testing assistance", to: "lab" },
          ".",
        ],
      },
      {
        name: "Process and pack selection",
        text: ["hot fill, aseptic, retort or cold chain, matched to the product."],
      },
      {
        name: "Pilot and scale-up",
        text: ["batch trials on production-like equipment."],
      },
      {
        name: "Plant or co-packer route",
        text: [
          "own plant with a ",
          { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
          ", or a co-packer transfer pack.",
        ],
      },
    ],
    outro:
      "You can enter at any step. Many clients start with formulation and add plant planning once sales prove demand; others arrive with a fixed product and need only the plant.",
  },
  servicesDir: {
    heading: "Related Beverage Consulting Services",
    intro:
      "Each requirement below has a dedicated service page with scope, deliverables and FAQs. Most beverage projects use two or three of these together.",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      { requirement: "New beverage recipe", services: [{ label: "Food Product Development", to: "npd" }] },
      { requirement: "Match a benchmark drink", services: [{ label: "Reverse Formulation Development", to: "reverse" }] },
      { requirement: "Fix taste, cost or stability", services: [{ label: "Product Reformulation & Improvement", to: "reformulation" }] },
      { requirement: "Longer shelf life", services: [{ label: "Shelf-life Improvement", to: "shelfLife" }] },
      { requirement: "Labels and stability reports", services: [{ label: "Lab Testing Assistance", to: "lab" }] },
      { requirement: "FSSAI and export compliance", services: [{ label: "Certifications & Licensing Assistance", to: "certification" }] },
      { requirement: "New beverage plant", services: [{ label: "RTD Beverage Plant Setup", to: "rtd" }] },
      { requirement: "Custom filling or processing machines", services: [{ label: "Machine Customization & Design", to: "machine" }] },
      {
        requirement: "Bank loan and full project",
        services: [
          { label: "Bankable DPR", to: "dpr" },
          { label: "Turnkey Project Execution", to: "turnkey" },
        ],
      },
    ],
    alsoSee: [
      { label: "Food Consultants", key: "food" },
      { label: "Dairy Consultants", key: "dairy" },
      { label: "Nutraceutical Consultants", key: "nutraceutical" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Beverage Consulting?",
    // Omitted "[Add verified figures: beverage projects completed...]" placeholder until verified figures are provided.
    items: [
      "Product and plant under one team, so the formula is designed for the process and pack you will actually use.",
      "Shelf-life thinking from the first sample, not after launch.",
      "Honest advice on own plant versus co-packer, based on your volumes.",
      "Beverage technologists and plant engineers working on the same brief, so nothing is lost between the lab and the line.",
      "Testing, licensing and funding support available in one place.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Beverage Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Beverage Consultants"],
    items: [
      {
        q: "What does a beverage consultant do?",
        a: "A beverage consultant helps a business develop drinks and produce them commercially. This includes formulation, shelf-life work, process and pack selection, compliance, plant planning and support during scale-up and launch.",
      },
      {
        q: "When should a business hire a beverage consultant?",
        a: "Before you fix the formula, pack or plant. Early decisions on preservation route and packaging decide cost and shelf life, and are expensive to change after machines or packaging stock are bought.",
      },
      {
        q: "Can you develop a beverage for a co-packer?",
        a: "Yes. We develop the formula and hand over ingredient specifications, process parameters and quality checks so a co-packer can produce it consistently. We can also help you evaluate and brief co-packers.",
      },
      // [Verify] omitted pending team confirmation: "How long does beverage development take?" — "Usually 2–4 months from brief to a validated product. ... [Verify with team]"
      {
        q: "Do you help set up a beverage plant?",
        a: "Yes. We plan capacity, water treatment, processing and filling lines, utilities and layout, prepare the DPR for funding and support vendor selection, installation and trials through our beverage plant setup service.",
        richA: [
          "Yes. We plan capacity, water treatment, processing and filling lines, utilities and layout, prepare the DPR for funding and support vendor selection, installation and trials through our ",
          { text: "beverage plant setup service", consultant: "beveragePlant" },
          ".",
        ],
      },
      {
        q: "Can you improve an existing beverage?",
        a: "Yes. We fix issues such as sedimentation, colour or flavour loss, short shelf life or high ingredient cost through reformulation, better stabiliser systems and process changes, while keeping the taste your customers know.",
      },
    ],
  },
  form: {
    eyebrow: "Tell us about your beverage",
    heading: ["Discuss Your", "Beverage Project"],
    text: "Tell us your beverage idea or product, target market, pack and stage. Share a sample or benchmark product if you have one. Our team will call within one working day and suggest whether to start with product development, formulation or plant planning.",
    button: "Discuss Your Beverage Project",
    replyNote: "Our team replies within one working day.",
    categoryLabel: "Beverage type",
    choice: {
      name: "requirement",
      label: "Requirement",
      options: ["Product development", "Formulation", "Plant setup"],
      initial: "",
    },
    stages: [
      "Just exploring ideas",
      "Have an idea to validate",
      "Need feasibility / DPR",
      "Developing a product",
      "Ready to set up a plant",
      "Existing plant: new line or expansion",
    ],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your beverage project",
  },
};

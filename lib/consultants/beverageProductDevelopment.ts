import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const beverageProductDevelopmentData: ConsultantPageData = {
  page: {
    key: "beverageNpd",
    parent: "beverage",
    slug: "food-consultants/beverage/product-development",
    title: "Beverage Product Development Consultants | C2Ex",
    description:
      "Develop beverage products with C2Ex consulting support for product concepts, formulation, testing, process development and manufacturing readiness.",
    keywords: [
      "beverage product development consultant",
      "beverage product development consultants",
      "beverage product development services",
      "new beverage product development",
      "beverage R&D consultant",
      "beverage innovation consultant",
      "new drink development",
      "beverage product development for startups",
      "beverage product development for manufacturers",
      "beverage product development company",
    ],
    breadcrumb: [
      "Home",
      "Food Consultants",
      "Beverage Consultants",
      "Beverage Product Development Consultants",
    ],
    serviceType: "Beverage product development consulting",
    claudeSearch:
      "Layer 3 specialist consultant page for C2Ex Beverage Product Development Consultants in India. Covers full beverage R&D journey from concept brief, sensory prototyping, lab testing and shelf-life validation to pilot scale-up and co-packer/plant transfer packs.",
  },
  hero: {
    eyebrow: "Beverage Consultants › Product Development",
    h1: { top: "Beverage Product", accent: "Development", tail: "Consultants" },
    text: "C2Ex works as beverage product development consultants for startups and manufacturers. We take your drink from concept to a tested, shelf-stable product that a factory or co-packer can produce consistently, covering formulation, sensory trials, testing, process and scale-up.",
    primary: "Discuss Your Beverage Idea",
    secondary: "WhatsApp an Expert",
    tags: [
      "Startups & brands",
      "Sensory & prototyping",
      "Shelf-life validation",
      "Pilot scale-up & SOPs",
      "Technology transfer pack",
      "Co-packer or own plant",
    ],
  },
  scope: {
    eyebrow: "Full R&D Journey",
    heading: "Beverage Product Development Services",
    text: [
      "A beverage product development consultant knows that new beverage product development is more than a good recipe. The drink must taste the same in every batch, survive its shelf life without separating or losing flavour, fit its pack and price, and meet labelling rules. Our beverage research and development (R&D) work covers that whole journey: defining the concept, building and refining prototypes, validating shelf life and safety, choosing the process, and scaling up to production. If you only need the formula itself, see our ",
      { text: "beverage formulation consultants", consultant: "beverageFormulation" },
      " page.",
    ],
  },
  audience: {
    heading: "Who Needs Beverage Product Development Consultants?",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    imgAlt: "Ready-to-drink bottled beverage formulations developed for commercial production",
    motif: "cup",
    items: [
      {
        who: "Startups",
        text: "with a drink idea but no in-house R&D team. Our beverage product development for startups keeps batch sizes and budgets small until the concept is proven.",
        icon: "cup",
      },
      {
        who: "Brands",
        text: "launching a new variant, a sugar-free range or a functional line, and needing a beverage innovation consultant to test ideas quickly.",
        icon: "flask",
      },
      {
        who: "Manufacturers",
        text: "adding beverages to an existing food or dairy plant. Beverage product development for manufacturers is designed around the equipment you already have.",
        icon: "factory",
      },
      {
        who: "Co-packers",
        text: "developing products for client brands.",
        icon: "bottle",
      },
    ],
  },
  pillars: {
    eyebrow: "Concept to Production",
    heading: "Our Beverage Product Development Process",
    singleCol: true,
    items: [
      {
        icon: "bowl",
        title: "Product Concept and Requirement Assessment",
        text: [
          "Acting as your beverage R&D consultant, we define the target consumer, price point, pack, shelf-life goal, claims and any benchmark product, so development has clear targets from day one.",
        ],
      },
      {
        icon: "flask",
        title: "Formulation and Prototype Development",
        text: [
          "New drink development really happens here: bench samples are built and refined through tasting rounds, with every change recorded.",
        ],
        subItems: [
          {
            title: "Ingredient Selection",
            text: [
              "Juices and concentrates, sweeteners, acids, stabilisers, flavours, colours and functional ingredients, chosen for taste, stability, cost and label.",
            ],
          },
          {
            title: "Taste and Sensory Evaluation",
            text: [
              "Structured tasting panels compare prototypes against the brief and benchmark until the profile is fixed.",
            ],
          },
        ],
      },
      {
        icon: "jar",
        title: "Product Testing and Validation",
        text: [
          "Nutrition values, microbiological safety and accelerated and real-time shelf-life studies, coordinated through ",
          { text: "lab testing assistance", to: "lab" },
          " and ",
          { text: "shelf-life improvement", to: "shelfLife" },
          ".",
        ],
      },
      {
        icon: "gear",
        title: "Scale-up and Manufacturing Readiness",
        text: [
          "Pilot batches, process parameters and standard operating procedures (SOPs), so the factory product matches the lab sample. We also flag any equipment the chosen process needs before you commit to a plant or co-packer. See ",
          { text: "process development", to: "process" },
          ".",
        ],
      },
    ],
  },
  considerations: {
    eyebrow: "Technical & Commercial Fit",
    heading: "Key Considerations in Beverage Product Development",
    motif: "bottle",
    items: [
      {
        label: "Preservation route",
        text: ["hot fill, aseptic, pasteurisation, carbonation or cold chain decides ingredients, pack and shelf life."],
      },
      {
        label: "Stability",
        text: ["protein drinks, pulpy juices and plant-based milks often separate without the right stabiliser system."],
      },
      {
        label: "Cost per unit",
        text: ["ingredient and pack costs must fit the retail price after trade margins."],
      },
      {
        label: "Regulations",
        text: ["Food Safety and Standards Authority of India (FSSAI) standards, labels and any health claims must be checked early."],
      },
      {
        label: "Packaging compatibility",
        text: ["acidic or carbonated drinks, light-sensitive vitamins and hot-filled products each need the right bottle, cap and barrier."],
      },
      {
        label: "Scale-up gaps",
        text: ["mixing order, heating time and holding steps behave differently at 1,000 litres than at 1 litre, so pilot batches are essential."],
      },
      {
        label: "Supply reliability",
        text: ["every ingredient needs at least one approved alternative supplier to avoid stoppages later."],
      },
    ],
  },
  deliverables: {
    eyebrow: "Production Handover Pack",
    heading: "Product Development Deliverables",
    intro:
      "Unlike a beverage product development company that hands over only a recipe, we deliver a complete, production-ready package that your own team or co-packer can use without us:",
    items: [
      "Final formula with ingredient specifications and approved suppliers",
      "Process flow and critical parameters",
      "Sensory and shelf-life test reports",
      "Nutrition values for the label",
      "Pilot batch report and production SOPs",
      "Technology transfer pack for your plant or co-packer",
      "Packaging specification and recommended pack format",
      "Cost sheet per unit, so you can confirm the retail price before launch",
    ],
  },
  servicesDir: {
    heading: "Related Beverage Consulting Services",
    colLeft: "Need",
    colRight: "Service",
    rows: [
      {
        requirement: "Full product development across food and beverage",
        services: [{ label: "Food Product Development", to: "npd" }],
      },
      {
        requirement: "Improve an existing drink",
        services: [{ label: "Product Reformulation & Improvement", to: "reformulation" }],
      },
      {
        requirement: "Extend or prove shelf life",
        services: [{ label: "Shelf-life Improvement", to: "shelfLife" }],
      },
      {
        requirement: "Label values and safety tests",
        services: [{ label: "Lab Testing Assistance", to: "lab" }],
      },
      {
        requirement: "Turn the recipe into a factory process",
        services: [{ label: "Process Development & Improvement", to: "process" }],
      },
    ],
    afterNote: [
      "Back to ",
      { text: "Beverage Consultants", consultant: "beverage" },
      ". Need only the recipe? See ",
      { text: "beverage formulation consultants", consultant: "beverageFormulation" },
      ". Planning your own line? See ",
      { text: "beverage plant setup consultants", consultant: "beveragePlant" },
      ".",
    ],
  },
  trust: {
    heading: "Why Choose C2Ex?",
    // Omitted "[Add verified figures: beverages developed and 1–2 named examples with client permission.]" placeholder cleanly.
    items: [
      "Food technologists who design the formula for the process and pack you will actually use.",
      "Shelf-life and testing planned from the first prototype.",
      "You own the final formula and documents.",
      "Advice on own plant versus co-packer, based on your launch volumes.",
      "Regular review points, so you approve each stage before the next one starts.",
      "Packaging, labelling and cost checked alongside taste, so there are no surprises at launch.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Beverage Product Development",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Beverage Product Development"],
    items: [
      // [Verify] omitted pending team confirmation: "How long does beverage product development take?" — "Usually 2–4 months... [Verify with team]"
      {
        q: "What is the difference between product development and formulation?",
        a: "Product development covers the full journey from concept to production readiness, including testing, process and scale-up. Formulation focuses only on the recipe: ingredients, ratios, taste, texture and functional properties.",
      },
      {
        q: "How many prototypes will I get?",
        a: "Typically three to five rounds of samples, refined after each tasting, until the taste, colour and texture match the brief. The exact number of rounds is agreed upfront in the written proposal.",
      },
      {
        q: "How is shelf life confirmed?",
        a: "Through accelerated tests for an early estimate and real-time tests for confirmation. At set intervals we check taste, appearance, microbiology and key quality parameters in the final pack you will sell.",
      },
      {
        q: "Who owns the formula?",
        a: "You do. The final formula, specifications and development documents are handed over to you under the agreement, and confidentiality is protected throughout the project and after it ends.",
      },
      {
        q: "Can the product be made by a co-packer?",
        a: "Yes. We prepare ingredient specifications, process parameters and quality checks so a co-packer can produce consistent batches. We can also help shortlist co-packers and attend the first production run.",
      },
    ],
  },
  form: {
    eyebrow: "Share your drink idea",
    heading: ["Discuss Your", "Beverage Idea"],
    text: "Share your beverage concept, target consumer, pack, budget and timeline. If you have a benchmark drink, mention it. Our team will call within one working day and outline the development plan and the first step.",
    button: "Discuss Your Beverage Idea",
    replyNote: "Our team replies within one working day.",
    hideStage: true,
    hideLocation: true,
    showCategory: true,
    categoryLabel: "Beverage type",
    extraField: { name: "benchmark", label: "Benchmark product (optional)" },
    timelineLabel: "Target launch date",
    investmentLabel: "Budget",
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your beverage idea",
  },
};

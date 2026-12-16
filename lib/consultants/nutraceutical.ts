import type { ConsultantPageData } from "./types";
import { asset } from "../site";

export const nutraceuticalData: ConsultantPageData = {
  page: {
    key: "nutraceutical",
    slug: "food-consultants/nutraceutical",
    title: "Nutraceutical Consultants for Product & Manufacturing | C2Ex",
    description:
      "C2Ex offers nutraceutical consulting for product development, formulation, testing, manufacturing planning and project requirements.",
    keywords: [
      "nutraceutical consultant",
      "nutraceutical consultants",
      "nutraceutical manufacturing consultants",
      "nutraceutical industry consultants",
      "nutraceutical product development consultants",
      "nutraceutical formulation consultants",
      "nutraceutical business consultant",
      "nutraceutical manufacturing project consultant",
      "nutraceutical product development services",
    ],
    breadcrumb: ["Home", "Food Consultants", "Nutraceutical Consultants"],
    serviceType: "Nutraceutical consulting and manufacturing support",
    claudeSearch:
      "Layer 2 nutraceutical consulting page for C2Ex Consultants in India. Covers protein, herbal, functional and fortified formulation, FSSAI and AYUSH regulatory alignment, third-party lab testing, GMP plant or co-packer setup, and DPR support.",
  },
  hero: {
    eyebrow: "Food Consultants › Nutraceutical",
    h1: { top: "Nutraceutical", accent: "Consultants", tail: "for Product Development & Manufacturing" },
    text: "C2Ex works as nutraceutical consultants for brands and manufacturers developing protein, herbal, functional and fortified products. We help you build a formula that works, test it, prepare the licensing path and plan manufacturing, whether through your own unit or a contract manufacturer.",
    primary: "Discuss Your Product",
    secondary: "WhatsApp an Expert",
    tags: [
      "Protein powders",
      "Capsules & tablets",
      "Gummies",
      "Herbal & Ayurvedic blends",
      "Functional drinks",
      "Fortified foods",
    ],
  },
  scope: {
    eyebrow: "Nutraceutical Consulting",
    heading: "Nutraceutical Consulting Services",
    text: [
      "A nutraceutical consultant works where food meets health. Nutraceuticals sit between the two, and that brings two extra demands: the formula must deliver what the label says, and the label must stay within what regulations allow. A good nutraceutical product balances active ingredients, taste, stability and cost, and backs every claim with tests. As nutraceutical industry consultants, C2Ex helps you develop the formulation, validate it through laboratory testing, understand the licensing route under the Food Safety and Standards Authority of India (FSSAI) nutraceutical and health supplement rules, and plan production. We support your compliance work; approvals are granted by the authorities, not by us.",
    ],
  },
  audience: {
    heading: "Who Needs Nutraceutical Consultants?",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    imgAlt: "Functional food and nutraceutical ingredients prepared for testing",
    motif: "flask",
    items: [
      {
        who: "Startups and direct-to-consumer (D2C) brands",
        text: "launching protein powders, gummies, herbal blends or functional drinks.",
        icon: "flask",
      },
      {
        who: "Fitness, wellness and Ayurveda brands",
        text: "moving from a reseller model to their own formulations, often looking for a nutraceutical business consultant to plan the range.",
        icon: "leaf",
      },
      {
        who: "Food manufacturers",
        text: "adding fortified or functional products to an existing range.",
        icon: "jar",
      },
      {
        who: "Contract manufacturers",
        text: "that need new formulations for clients.",
        icon: "factory",
      },
      {
        who: "Brands with existing products",
        text: "facing taste complaints, stability issues or cost pressure.",
        icon: "gear",
      },
      {
        who: "Exporters",
        text: "that need formulations and documents aligned with buyer-country rules.",
        icon: "crate",
      },
    ],
  },
  pillars: {
    heading: "Nutraceutical Product and Manufacturing Support",
    items: [
      {
        icon: "flask",
        title: "Product Development and Formulation",
        text: [
          "Our nutraceutical formulation consultants and nutraceutical product development consultants develop new formulations or match a benchmark product through reverse formulation, choosing active ingredients, carriers, flavours and dosage format to meet your target claim, taste and price. Our nutraceutical product development services end with a validated formula and full specifications. See ",
          { text: "food product development", to: "npd" },
          " and ",
          { text: "reverse formulation", to: "reverse" },
          ".",
        ],
      },
      {
        icon: "jar",
        title: "Product Testing and Validation",
        text: [
          "We plan nutritional, microbiological, heavy-metal and active-content tests through qualified third-party testing labs, and run stability studies to support shelf life. Test results feed directly into the label values and claims. See ",
          { text: "lab testing assistance", to: "lab" },
          " and ",
          { text: "shelf-life improvement", to: "shelfLife" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Manufacturing and Plant Planning",
        text: [
          "As nutraceutical manufacturing consultants, we prepare a technology transfer pack for contract manufacturing. For your own unit, our nutraceutical manufacturing project consultant team plans blending, granulation, encapsulation or filling lines, clean areas and a Good Manufacturing Practice (GMP) layout. See ",
          { text: "food processing plant setup", to: "plant" },
          ".",
        ],
      },
    ],
  },
  categories: {
    eyebrow: "Formulation, Quality & Compliance",
    heading: "Important Considerations in Nutraceutical Product Development",
    motif: "flask",
    items: [
      {
        icon: "bean",
        title: "Ingredient Selection and Formulation",
        text: [
          "Active ingredient source, dose, bioavailability and interactions decide whether the product works. Taste masking is often the hardest part, especially for protein and herbal products. Format matters too: a powder, capsule, gummy or drink each limits which ingredients and doses are practical.",
        ],
      },
      {
        icon: "flask",
        title: "Product Quality and Testing",
        text: [
          "Every batch must match the label for active content and stay within contaminant limits. Stability over the claimed shelf life must be proven, not assumed. Moisture, heat and light can reduce vitamins and active compounds, so packaging is part of the quality plan.",
        ],
      },
      {
        icon: "carton",
        title: "Manufacturing and Compliance Requirements",
        text: [
          "Category, permitted ingredients, claims and labelling follow FSSAI nutraceutical regulations; Ministry of AYUSH rules apply to some herbal and Ayurvedic products. GMP practices and documentation matter for both own plants and contract manufacturing. See ",
          { text: "certifications and licensing assistance", to: "certification" },
          ".",
        ],
      },
    ],
  },
  process: {
    heading: "From Product Concept to Manufacturing Readiness",
    steps: [
      {
        name: "Brief",
        text: ["target consumer, claim, format, price point and any benchmark."],
      },
      {
        name: "Regulatory check",
        text: ["category, permitted ingredients and label limits."],
      },
      {
        name: "Formulation",
        text: ["lab samples refined through taste and texture trials."],
      },
      {
        name: "Testing and stability",
        text: ["label values, safety tests and shelf-life study."],
      },
      {
        name: "Scale-up",
        text: ["pilot batches and manufacturing documents."],
      },
      {
        name: "Production route",
        text: [
          "contract manufacturer handover or own plant with a ",
          { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
          ".",
        ],
      },
    ],
    outro:
      "Regulatory checks happen at step 2, not after launch, because a non-permitted ingredient or claim found late means reformulating and retesting from the start.",
  },
  servicesDir: {
    heading: "Related Nutraceutical Consulting Services",
    intro:
      "Each service below has its own page with scope and deliverables. Most nutraceutical projects combine formulation, testing and licensing support, and add manufacturing planning once the product is proven.",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      { requirement: "New nutraceutical formula", services: [{ label: "Food Product Development", to: "npd" }] },
      { requirement: "Match a benchmark product", services: [{ label: "Reverse Formulation Development", to: "reverse" }] },
      { requirement: "Improve taste, cost or clean label", services: [{ label: "Product Reformulation & Improvement", to: "reformulation" }] },
      { requirement: "Stability and shelf life", services: [{ label: "Shelf-life Improvement", to: "shelfLife" }] },
      { requirement: "Label values and safety tests", services: [{ label: "Lab Testing Assistance", to: "lab" }] },
      { requirement: "FSSAI, AYUSH, GMP support", services: [{ label: "Certifications & Licensing Assistance", to: "certification" }] },
      {
        requirement: "Own manufacturing unit",
        services: [
          { label: "Food Processing Plant Setup", to: "plant" },
          { label: "Bankable DPR", to: "dpr" },
        ],
      },
    ],
    alsoSee: [
      { label: "Food Consultants", key: "food" },
      { label: "Beverage Consultants", key: "beverage" },
      { label: "Essential Oil & Extract Consultants", key: "essentialOil" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Nutraceutical Consulting?",
    // Omitted "[Add verified figures: nutraceutical products developed and 1–2 named examples with client permission.]" placeholder cleanly.
    items: [
      "Food technologists who balance efficacy, taste, stability and cost in the same formula.",
      "Testing planned with qualified third-party labs from the start, so label claims are backed by data.",
      "Clear explanation of our role in compliance: we prepare and support, authorities approve.",
      "One team that can carry the product into manufacturing, either with your contract manufacturer or in your own unit.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Nutraceutical Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Nutraceutical Consultants"],
    items: [
      {
        q: "What does a nutraceutical consultant do?",
        a: "A nutraceutical consultant helps brands develop, test and manufacture health-focused food products. This includes formulation, ingredient selection, lab testing, shelf-life studies, regulatory guidance and planning for contract or own manufacturing.",
      },
      {
        q: "Can you develop a product similar to an existing brand?",
        a: "Yes. Through reverse formulation we analyse a benchmark product's label, composition and sensory profile, then build a comparable or improved formula. We do not copy proprietary trade secrets, brand names or trademarks.",
      },
      {
        q: "Which tests does a nutraceutical product need?",
        a: "Usually nutritional values for the label, active ingredient content, microbiological safety, heavy metals and a stability study. The exact test list depends on the product category, format, ingredients and the claims printed on the pack.",
      },
      {
        q: "Do you handle FSSAI nutraceutical licensing?",
        a: "We guide category selection, permitted ingredients, labelling and documentation, and support the application and any queries. Final approval is always granted by FSSAI or the relevant authority, not by C2Ex.",
      },
      {
        q: "Can you work with my contract manufacturer?",
        a: "Yes. We provide the formula, ingredient specifications, process parameters and quality checks so your contract manufacturer can produce consistent batches. We can also attend pilot batches at their facility.",
      },
      // [Verify] omitted pending team confirmation: "How long does nutraceutical product development take?" — "Typically 2–4 months ... [Verify with team]"
    ],
  },
  form: {
    eyebrow: "Tell us about your product",
    heading: ["Discuss Your", "Nutraceutical Product"],
    text: "Tell us your product idea, target claim, format and stage. If you have a benchmark product, an existing formula or a contract manufacturer in mind, mention it. Our team will call within one working day and suggest the right starting point.",
    button: "Discuss Your Product",
    replyNote: "Our team replies within one working day.",
    showCategory: false,
    hideLocation: true,
    investmentLabel: "Budget",
    extraSelect: {
      name: "format",
      label: "Product format",
      options: ["Powder", "Capsule", "Tablet", "Gummy", "Drink", "Other"],
      initial: "",
    },
    choice: {
      name: "requirement",
      label: "Requirement",
      options: ["New product", "Reformulation", "Testing", "Manufacturing"],
      initial: "",
    },
    stages: [
      "Just exploring ideas",
      "Have an idea to validate",
      "Need formulation & trials",
      "Ready for testing & compliance",
      "Looking for contract manufacturer / plant",
    ],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your nutraceutical product",
  },
};

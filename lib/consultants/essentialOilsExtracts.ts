import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const essentialOilsExtractsData: ConsultantPageData = {
  page: {
    key: "essentialOil",
    slug: "food-consultants/essential-oils-extracts",
    title: "Essential Oil & Extract Consultants | C2Ex Consulting",
    description:
      "C2Ex supports essential oil and extract processing projects with technical consulting, extraction plant planning, feasibility and project development.",
    keywords: [
      "essential oil consultant",
      "essential oil consultants",
      "essential oil extraction consultants",
      "essential oil processing consultants",
      "essential oil manufacturing consultants",
      "essential oil plant consultants",
      "extraction process consultants",
      "botanical extract processing consultants",
      "natural extract processing consultants",
      "oleoresin extraction consultants",
    ],
    breadcrumb: ["Home", "Food Consultants", "Essential Oil & Extract Consultants"],
    serviceType: "Essential oil and extract processing consulting",
    claudeSearch:
      "Layer 2 essential oil and extract consulting page for C2Ex Consultants in India. Covers crop and yield assessment, steam distillation, cold press, solvent and CO₂ extraction, GC-MS testing, plant planning, DPR and turnkey project execution.",
  },
  hero: {
    eyebrow: "Food Consultants › Essential Oils & Extracts",
    h1: { top: "Essential Oil & Extract", accent: "Consultants", tail: "for Processing Projects" },
    text: "C2Ex works as essential oil consultants for growers, Farmer Producer Organisations (FPOs) and investors planning extraction projects. We assess your raw material, choose the right extraction method, plan the distillation or extraction unit and help you reach buyers with oil that meets their quality specifications.",
    primary: "Discuss Your Project",
    secondary: "WhatsApp an Expert",
    tags: [
      "Steam distillation",
      "Cold press",
      "Solvent & CO₂ extraction",
      "Lemongrass, mint & rose",
      "Spice oils",
      "GC-MS quality testing",
    ],
  },
  scope: {
    eyebrow: "Essential Oil Consulting",
    heading: "Essential Oil and Extract Consulting Services",
    // [Team] editorial confirmation note omitted cleanly from published body.
    text: [
      "Essential oil profit depends on three links: a steady supply of the right raw material, an extraction method that gives good yield and quality for that material, and buyers who trust your oil's purity. Weakness in any one link breaks the project. A still sized for peak harvest stands idle for months. A method chosen for low cost damages a delicate oil. As essential oil extraction consultants and essential oil processing consultants, C2Ex plans all three links together, from crop and yield assessment to plant design, quality testing and market entry. Our scope covers steam-distilled and cold-pressed oils and selected solvent and CO₂ extraction projects.",
    ],
  },
  audience: {
    heading: "Who Needs Essential Oil Consultants?",
    img: asset("img/1608571423902-eed4a5ad8108.jpg"),
    imgAlt: "Essential oil dropper bottle and aromatic botanicals",
    motif: "drop",
    // Omitted "Spice and herb processors... [Verify scope]" pending team scope verification.
    items: [
      {
        who: "Farmers and FPOs",
        text: "growing aromatic crops such as lemongrass, mint, citronella, rose or tulsi.",
        icon: "wheat",
      },
      {
        who: "Investors",
        text: "planning a distillation or extraction unit near a raw-material belt.",
        icon: "factory",
      },
      {
        who: "Aromatherapy, cosmetic and wellness brands",
        text: "wanting their own oil supply, or natural extract processing consultants for a specific ingredient.",
        icon: "drop",
      },
      {
        who: "Existing distillers",
        text: "looking to improve yield, quality or capacity.",
        icon: "gear",
      },
    ],
    outro:
      "The first question is always the same: what raw material do you have, how much, and for how many months a year?",
  },
  pillars: {
    heading: "Extraction and Processing Project Capabilities",
    items: [
      {
        icon: "wheat",
        title: "Raw Material and Opportunity Assessment",
        text: [
          "We check crop availability, oil content, harvest season and price, then match the right oil and market to your supply. A crop with low oil content or an unstable price is flagged before any money is spent on equipment. See ",
          { text: "market research", to: "research" },
          " and ",
          { text: "market feasibility study", to: "feasibility" },
          ".",
        ],
      },
      {
        icon: "flask",
        title: "Extraction Process and Technology Planning",
        // Omitted "Botanical extract processing consultants on our team handle selected herb and spice extracts [Verify scope]." pending scope confirmation.
        text: [
          "Steam distillation for most herbs, leaves and spices; cold press for citrus peels and seeds; solvent or supercritical CO₂ extraction for delicate flowers and premium extracts. As extraction process consultants, we fix batch cycle, yields, energy use and quality parameters, and run trial distillations where needed. See ",
          { text: "process development", to: "process" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Essential Oil Plant Setup and Machinery",
        text: [
          "Working as essential oil plant consultants and essential oil manufacturing consultants, we plan stills, boilers, condensers, separators, storage and filling, plus pressure vessels and solvent recovery where needed. See ",
          { text: "essential oil extraction plant setup", to: "essentialOil" },
          " and ",
          { text: "machine design", to: "machine" },
          ".",
        ],
      },
    ],
  },
  categories: {
    eyebrow: "Extraction Fundamentals",
    heading: "Key Considerations in Extraction Projects",
    motif: "drop",
    items: [
      {
        icon: "leaf",
        title: "Raw Material Processing",
        text: [
          "Oil content varies widely, from a few percent in some herbs to a tiny fraction in rose. Distance from farm to still, drying and storage affect both yield and quality.",
        ],
      },
      {
        icon: "drop",
        title: "Extraction Technology",
        text: [
          "The method must suit the material: heat-sensitive oils need gentle handling, while oleoresins need solvents and recovery systems that bring extra safety and capital cost.",
        ],
      },
      {
        icon: "gear",
        title: "Plant and Equipment Planning",
        text: [
          "A plant sized for the season and able to switch between crops stays busy longer. Buyers check composition by gas chromatography–mass spectrometry (GC-MS) and other parameters, so quality testing is part of the plant plan. See ",
          { text: "lab testing assistance", to: "lab" },
          ".",
        ],
      },
    ],
  },
  process: {
    heading: "From Project Concept to Processing Facility",
    intro: "An extraction project moves from raw material to market in six steps. You can start with us at any step.",
    steps: [
      {
        name: "Raw material and buyer study",
        text: ["crops, volumes, oil yield, harvest calendar and target buyers."],
      },
      {
        name: "Technology selection",
        text: ["method, capacity, batch plan and trial distillation if needed."],
      },
      {
        name: "Feasibility and DPR",
        text: [
          "a ",
          { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
          " for loans and schemes.",
        ],
      },
      {
        name: "Plant design",
        text: ["layout, still sizing, utilities and machinery specifications."],
      },
      {
        name: "Installation and trials",
        text: ["commissioning, yield trials, quality checks and operator training."],
      },
      {
        name: "Market entry",
        text: [
          "packaging, documentation and buyer requirements, or full ",
          { text: "turnkey project execution", to: "turnkey" },
          ".",
        ],
      },
    ],
  },
  servicesDir: {
    heading: "Related Extraction and Processing Services",
    intro:
      "Each service below has its own page. Extraction projects usually combine a market study, the plant setup service and a DPR for funding.",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      {
        requirement: "New extraction or distillation unit",
        services: [{ label: "Essential Oil Extraction Plant Setup", to: "essentialOil" }],
      },
      {
        requirement: "Drying, grading and primary processing of crops",
        services: [{ label: "Primary Processing Plant Setup", to: "primary" }],
      },
      {
        requirement: "Custom stills or extraction equipment",
        services: [{ label: "Machine Customization & Design", to: "machine" }],
      },
      {
        requirement: "Process parameters and yield improvement",
        services: [{ label: "Process Development & Improvement", to: "process" }],
      },
      {
        requirement: "Buyer and price study",
        services: [
          { label: "Market Research & Market Survey", to: "research" },
          { label: "Market Feasibility Study", to: "feasibility" },
        ],
      },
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
      { label: "Agro-processing Consultants", key: "agro" },
      { label: "Nutraceutical Consultants", key: "nutraceutical" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Essential Oil Projects?",
    // Omitted "[Add verified figures: extraction projects completed, crops handled and 1–2 named examples with client permission.]" placeholder cleanly.
    items: [
      [
        "Farm-to-oil view: cultivation planning through our ",
        { text: "Smart Agriculture team", href: "https://c2exconsulting.com/agricultural-project-consultants-india/" },
        " and extraction under one roof.",
      ],
      "Technology chosen for your raw material, not one method for everything.",
      "Quality testing and buyer specifications built into the plan.",
      "Plants sized for the harvest season and, where possible, for more than one crop.",
      "Clear scope: we say upfront which oils and extracts we can deliver, and which we cannot.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Essential Oil Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Essential Oil Consultants"],
    items: [
      {
        q: "What does an essential oil consultant do?",
        a: "An essential oil consultant helps plan and run extraction projects. This covers raw-material and yield assessment, choice of extraction method, plant and equipment design, quality testing, project reports and support to reach buyers.",
      },
      {
        q: "How much does an essential oil unit cost?",
        a: "Small steam distillation units can start at about ₹20–40 lakh, while export-focused plants may need ₹3–5 crore, and CO₂ extraction plants more. A feasibility study gives the exact figure for your crop and capacity.",
      },
      {
        q: "Which extraction method is best?",
        a: "It depends on the raw material. Steam distillation suits most herbs, leaves and spices; cold press suits citrus and seeds; solvent or CO₂ extraction suits delicate flowers and premium extracts.",
      },
      {
        q: "Can one plant process more than one crop?",
        a: "Often yes. A steam distillation unit can handle several crops across seasons if still size, cleaning between batches and storage are planned for it from the start. This improves utilisation and payback.",
      },
      {
        q: "Do you help find buyers for the oil?",
        a: "We study buyer requirements and prices, plan quality testing and documentation, and guide market entry for domestic and export buyers. Final sales always depend on your oil quality and commercial terms.",
      },
      // [Verify scope with team] omitted pending confirmation: "Do you work on oleoresins and botanical extracts?"
    ],
  },
  form: {
    eyebrow: "Share your crop and capacity",
    heading: ["Discuss Your", "Extraction Project"],
    text: "Tell us your crop or raw material, any yield or quality data you already have, quantity per season, location and target market. Our team will call within one working day, review your raw material and recommend the most suitable extraction route and plant size.",
    button: "Discuss Your Extraction Project",
    replyNote: "Our team replies within one working day.",
    companyLabel: "Company or FPO (optional)",
    extraField: { name: "crop", label: "Crop or raw material" },
    showCategory: true,
    categoryLabel: "Quantity per season",
    investmentLabel: "Planned investment",
    locationLabel: "State",
    hideLocation: false,
    stages: [
      "Just exploring ideas",
      "Have a budget, no fixed idea",
      "Have an idea to validate",
      "Need feasibility / DPR",
      "Ready to set up a plant",
      "Existing business, new line",
    ],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your extraction project",
  },
};

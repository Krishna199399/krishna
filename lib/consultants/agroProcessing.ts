import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const agroProcessingData: ConsultantPageData = {
  page: {
    key: "agro",
    slug: "food-consultants/agro-processing",
    title: "Agro-processing Consultants for Value Addition Projects | C2Ex",
    description:
      "C2Ex supports agro-processing projects through opportunity assessment, agricultural value addition, feasibility, processing plant planning and execution.",
    keywords: [
      "agro-processing consultant",
      "agro-processing consultants",
      "agricultural processing consultants",
      "agricultural value addition consultants",
      "agro-based industry consultants",
      "agro-industrial project consultants",
      "agricultural processing project consultants",
      "agribusiness consultant",
      "agricultural business consultant",
      "agro-processing project consultant",
    ],
    breadcrumb: ["Home", "Food Consultants", "Agro-processing Consultants"],
    serviceType: "Agro-processing and agricultural value addition consulting",
    claudeSearch:
      "Layer 2 agro-processing consultant page for C2Ex Consultants in India. Covers agricultural value addition, primary processing, food and ingredient processing, crop and market study, feasibility, PMFME and AIF funding, DPR and turnkey project execution.",
  },
  hero: {
    eyebrow: "Food Consultants › Agro-processing",
    h1: { top: "Agro-processing", accent: "Consultants", tail: "for Agricultural Value Addition" },
    text: "C2Ex works as agro-processing consultants for farmers, Farmer Producer Organisations (FPOs), agri businesses and investors. We help you turn crops into graded, processed and branded products, choosing the right product, plant size and funding route so the unit earns well beyond harvest-time prices.",
    primary: "Discuss Your Crop",
    secondary: "WhatsApp an Expert",
    tags: [
      "Primary processing",
      "FPOs & cooperatives",
      "PMFME & AIF schemes",
      "Spices, grains & millets",
      "Fruits & vegetables",
      "Cold-pressed oils & powders",
    ],
  },
  scope: {
    eyebrow: "Agro-processing Consulting",
    heading: "Agro-processing Consulting Services",
    text: [
      "Raw produce sells at the lowest price of the year, at harvest, to whoever is buying. Processing changes that. Even simple steps such as cleaning, grading, drying and packing let a farmer group store produce, sell later and reach better buyers. Further processing into flours, powders, oils, pulps or ready products adds more value again. But an agro-processing unit only pays when the product has a market, the plant matches the crop volume and season, and the funding is planned well. As agricultural value addition consultants and agricultural processing consultants, C2Ex plans all four together. Our focus is processing and value addition, not general farming advice; cultivation planning is handled by our ",
      { text: "Smart Agriculture team", href: "https://c2exconsulting.com/agricultural-project-consultants-india/" },
      " where needed.",
    ],
  },
  audience: {
    heading: "Who Needs Agro-processing Consultants?",
    img: asset("img/1500382017468-9049fed747ef.jpg"),
    imgAlt: "Agricultural farmland crops harvested for sorting and value addition",
    motif: "wheat",
    items: [
      {
        who: "FPOs and cooperatives",
        text: "setting up primary processing or common facilities.",
        icon: "wheat",
      },
      {
        who: "Progressive farmers and plantation owners",
        text: "wanting to process their own crops.",
        icon: "leaf",
      },
      {
        who: "Agri startups and aggregators",
        text: "building processed product brands and needing a clear plan for sourcing, processing and selling.",
        icon: "crate",
      },
      {
        who: "Investors",
        text: "planning agro-based industries near a raw-material belt, who need agro-based industry consultants to test the idea first.",
        icon: "factory",
      },
      {
        who: "Exporters",
        text: "moving from raw commodity trade to processed products.",
        icon: "bowl",
      },
      {
        who: "Women self-help groups (SHGs) and rural enterprises",
        text: "starting small processing units under government programmes.",
        icon: "bean",
      },
    ],
  },
  pillars: {
    heading: "Agricultural Processing and Value Addition Capabilities",
    items: [
      {
        icon: "bowl",
        title: "Agricultural Business Opportunity Assessment",
        text: [
          "We study your crops, volumes and season, then identify which processed products buyers will pay more for. As an agribusiness consultant and agricultural business consultant, we also check margins, working capital and the right business structure. See ",
          { text: "business opportunity identification", to: "opportunity" },
          " and ",
          { text: "market research", to: "research" },
          ".",
        ],
      },
      {
        icon: "flask",
        title: "Raw Material Processing and Value Addition",
        text: [
          "We match each crop to its value-addition route and process, from cleaning and grading to milling, drying and extraction. Each route is tested for yield, cost and shelf life before it goes into the plan. See ",
          { text: "agricultural and raw-material value addition", to: "agri" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Processing Plant and Project Development",
        text: [
          "As agro-industrial project consultants, we size and design the plant, plan storage and utilities, prepare the Detailed Project Report (DPR) and scheme applications, and support execution. See ",
          { text: "primary processing plant setup", to: "primary" },
          ".",
        ],
      },
    ],
  },
  categories: {
    eyebrow: "Value-Addition Levels",
    heading: "Opportunities in Agricultural Processing",
    motif: "wheat",
    items: [
      {
        icon: "wheat",
        title: "Primary Processing",
        text: [
          "Cleaning, sorting, grading, drying, storage and packing of grains, pulses, spices, fruits and vegetables. Lowest investment and fastest return; often the first step for FPOs, because it improves price without needing a consumer brand.",
        ],
      },
      {
        icon: "bowl",
        title: "Food and Ingredient Processing",
        text: [
          "Flour and dal milling, spice powders, millet products, dehydrated fruits and vegetables, pulps and cold-pressed oils, sold as ingredients or consumer packs.",
        ],
      },
      {
        icon: "drop",
        title: "Agricultural Waste and By-product Utilisation",
        // Trimmed "or by-products for feed and other uses" per [Team: include only by-product routes C2Ex actively supports.]
        text: [
          "Using peels, husks and residues for value, such as essential oils from aromatic waste, where the volume and buyers justify it.",
        ],
      },
    ],
  },
  process: {
    heading: "Planning an Agro-processing Project",
    intro: "Our agricultural processing project consultants follow five steps, so the product is chosen before the plant is designed.",
    steps: [
      {
        name: "Crop and market study",
        text: ["what you grow, how much, when, and who buys what."],
      },
      {
        name: "Product choice",
        text: ["the best-margin product for your volume and budget."],
      },
      {
        name: "Feasibility",
        text: [
          "a ",
          { text: "market feasibility study", to: "feasibility" },
          " and ",
          { text: "techno-economic feasibility study", to: "tev" },
          ".",
        ],
      },
      {
        name: "DPR and funding",
        text: [
          "a ",
          { text: "bankable DPR", to: "dpr" },
          " and applications under the PM Formalisation of Micro Food Processing Enterprises (PMFME) scheme, the Agriculture Infrastructure Fund (AIF) and state schemes via ",
          { text: "government schemes and subsidy", to: "schemes" },
          ".",
        ],
      },
      {
        name: "Plant setup and launch",
        text: [
          "layout, machinery, installation, trials and buyer linkage, or full ",
          { text: "turnkey project execution", to: "turnkey" },
          ".",
        ],
      },
    ],
    outro: "As your agro-processing project consultant, we stay involved until the first batches reach buyers.",
  },
  servicesDir: {
    heading: "Related Agricultural Value Addition Services",
    intro:
      "Each service below has its own page. Most agro-processing projects start with an opportunity or market study and then move to feasibility, funding and plant setup.",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      {
        requirement: "Turn crops into higher-value products",
        services: [{ label: "Agricultural & Raw-material Value Addition", to: "agri" }],
      },
      {
        requirement: "Cleaning, grading, milling or drying unit",
        services: [{ label: "Primary Processing Plant Setup", to: "primary" }],
      },
      {
        requirement: "Which agri business to start",
        services: [{ label: "Business Opportunity Identification", to: "opportunity" }],
      },
      {
        requirement: "Buyers, prices and demand",
        services: [
          { label: "Market Research & Market Survey", to: "research" },
          { label: "Market Feasibility Study", to: "feasibility" },
        ],
      },
      {
        requirement: "Technical and financial check",
        services: [{ label: "Techno-Economic Feasibility Study", to: "tev" }],
      },
      {
        requirement: "Loan and subsidy",
        services: [
          { label: "Bankable DPR", to: "dpr" },
          { label: "Government Schemes & Subsidy Consulting", to: "schemes" },
        ],
      },
      {
        requirement: "One team for the full project",
        services: [{ label: "Turnkey Project Execution", to: "turnkey" }],
      },
    ],
    alsoSee: [
      { label: "Food Consultants", key: "food" },
      { label: "Essential Oil & Extract Consultants", key: "essentialOil" },
      { label: "Food Processing Consultants", key: "processing" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Agro-processing Consulting?",
    // Omitted "Practical experience with FPO structures... [Verify]" and "[Add verified figures: ...]" pending verification.
    items: [
      "Farm and factory in one team: cultivation planning and processing.",
      "Product chosen for the market first, then the plant.",
      "Funding planned from day one under PMFME, AIF and state schemes.",
      "Projects sized for the crop season, so the plant is not idle half the year.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Agro-processing Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Agro-processing Consultants"],
    items: [
      {
        q: "What does an agro-processing consultant do?",
        a: "An agro-processing consultant helps turn agricultural produce into processed, higher-value products. This covers crop and market assessment, product selection, plant planning, funding, licences and support through setup and launch.",
      },
      {
        q: "Which agro-processing business is most profitable?",
        a: "It depends on your crop, volume and buyers. Spice powders, millet products, dehydrated produce and essential oils are common options, but a market study for your region should decide, not a general list.",
      },
      {
        q: "Can FPOs get subsidy for a processing unit?",
        a: "Yes, subject to current scheme guidelines and eligibility. PMFME supports common infrastructure for groups and AIF offers interest subvention on post-harvest infrastructure loans. Approval always rests with the scheme authority.",
      },
      {
        q: "How much does an agro-processing unit cost?",
        a: "A primary processing centre can start in the lakhs, while secondary and consumer-product plants with packing lines cost more. The DPR works out the real figure for your crop, capacity and location.",
      },
      {
        q: "Do you help sell the processed products?",
        a: "Yes. We plan packaging, labelling and branding and guide buyer linkages for retail, institutional and export channels. Final sales always depend on your product quality, pricing and commercial terms.",
      },
      {
        q: "Do you provide farming or cultivation advice?",
        a: "This page covers processing and value addition. Where cultivation planning is needed to secure raw material, our Smart Agriculture and agricultural project consultants support it as a separate service with its own scope.",
        richA: [
          "This page covers processing and value addition. Where cultivation planning is needed to secure raw material, our ",
          {
            text: "Smart Agriculture and agricultural project consultants",
            href: "https://c2exconsulting.com/agricultural-project-consultants-india/",
          },
          " support it as a separate service with its own scope.",
        ],
      },
    ],
  },
  form: {
    eyebrow: "Tell us about your harvest",
    heading: ["Discuss Your", "Agro-processing Project"],
    text: "Tell us your crop, quantity per season, location and whether you are a farmer, FPO or company. Our team will call within one working day, review your crop and volumes, and suggest the best value-added product to start with.",
    button: "Discuss Your Agro-processing Project",
    replyNote: "Our team replies within one working day.",
    companySelect: {
      name: "organisationType",
      label: "Organisation type",
      options: ["Farmer", "FPO", "Company", "Investor"],
      initial: "",
    },
    extraField: { name: "crop", label: "Crop" },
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
    noteLabel: "A short note about your agro-processing project",
  },
};

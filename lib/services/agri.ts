// 24 · Agricultural & Raw-material Value Addition Consulting: exact content from approved markdown document.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const agriData: ServicePageData = {
  page: {
    key: "agri" as ServiceKey,
    slug: "agricultural-value-addition",
    title: "Agricultural Value Addition for FPOs & Agri Businesses - C2Ex",
    description:
      "Turn raw crops into higher-value products: crop-to-product mapping, primary processing, grading, drying, milling, packing, FPO projects, DPR and PMFME/AIF funding.",
    keywords: [
      "agricultural value addition",
      "value addition in agriculture",
      "agro processing business",
      "value added agricultural products",
      "FPO processing unit",
      "primary processing centre",
      "spice processing unit",
      "millet processing",
      "fruit and vegetable processing",
      "post-harvest management",
    ],
    breadcrumb: [
      "Home",
      "Services",
      "Growth, Expansion & Optimization",
      "Agricultural & Raw-material Value Addition Consulting",
    ],
    serviceType: "Agricultural and raw-material value addition consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Growth, Expansion & Optimization · Farm to product",
    h1: { top: "Agricultural & Raw-material", accent: "Value Addition for FPOs", tail: "& Agri Businesses" },
    sub: "Stop selling at harvest prices. C2Ex helps farmer groups and agri businesses turn crops into graded, processed and branded products, with the plant, funding and buyers planned together.",
    // [Verify] before publishing: "2,000+ acres of agri projects"
    proof: [
      "Cultivation and processing under one team",
      "PMFME, AIF and state scheme support",
    ],
    primary: "Discuss Your Crop",
    secondary: "WhatsApp an Expert",
    motifs: ["wheat", "fruit", "chili"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Why Value Addition Pays
  intro: {
    heading: "Why Value Addition Pays",
    story: [
      "Raw produce sells at the ",
      { mark: "lowest price of the year, at harvest" },
      ", to whoever is buying. ",
    ],
    resolve: "Even simple steps (cleaning, grading, drying, packing) let a farmer group store, sell later and reach better buyers.",
    richBody: [
      "Processing into powders, oils, pulps or ready products adds more value again. But value addition only pays when the product has a market, the plant matches the crop volume and season, and the project is funded sensibly. C2Ex plans all four together: crop, product, plant and buyers.",
    ] as Rich,
  },

  // S5a · Crop-to-Product Opportunities
  cropMatrix: {
    heading: "Crop-to-Product Opportunities",
    split: 2,
    columns: ["Crop group", "Value-added products"],
    items: [
      {
        group: "Spices (turmeric, ginger, chilli, pepper)",
        products: [
          "Cleaned and graded spice, powders, blends, oleoresins, ",
          { text: "essential oils", to: "essentialOil" },
        ] as Rich,
        icon: "chili",
        img: img("1596040033229-a9821ebd058d"),
        alt: "Spices (turmeric, ginger, chilli, pepper)",
      },
      {
        group: "Millets and grains",
        products: ["Cleaned and polished grain, flours, flakes, ready mixes, snacks"] as Rich,
        icon: "wheat",
        img: img("1610348725531-843dff563e2c"),
        alt: "Millets and grains",
      },
      {
        group: "Fruits",
        products: [
          "Pulp, juices, dehydrated fruit, jams, ",
          { text: "RTD beverages", to: "rtd" },
        ] as Rich,
        icon: "fruit",
        img: img("1547592180-85f173990554"),
        alt: "Fruits",
      },
      {
        group: "Vegetables",
        products: ["Dehydrated vegetables, frozen vegetables, pastes, pickles"] as Rich,
        icon: "leaf",
        img: img("1512621776951-a57141f2eefd"),
        alt: "Vegetables",
      },
      {
        group: "Pulses and oilseeds",
        products: ["Dal milling, cold-pressed oils, protein flours"] as Rich,
        icon: "bean",
        img: img("1574323347407-f5e1ad6d020b"),
        alt: "Pulses and oilseeds",
      },
      {
        group: "Aromatic and medicinal plants",
        products: ["Essential oils, dried herbs, extracts"] as Rich,
        icon: "drop",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Aromatic and medicinal plants",
      },
      {
        group: "Milk",
        products: [{ text: "Dairy products", to: "dairy" }] as Rich,
        icon: "carton",
        img: img("1550583724-b2692b85b150"),
        alt: "Milk",
      },
    ],
  },

  // S5b · Levels of Value Addition
  factors: {
    heading: "Levels of Value Addition",
    split: 2,
    items: [
      {
        icon: "wheat",
        title: "Primary Processing",
        text: "Cleaning, sorting, grading, drying, storage and packing. Lowest investment, fastest return; often the first step for FPOs.",
      },
      {
        icon: "flask",
        title: "Secondary Processing",
        text: "Milling, powdering, pulping, extraction and dehydration into ingredients.",
      },
      {
        icon: "bowl",
        title: "Tertiary Processing",
        text: [
          "Consumer products: ready mixes, snacks, beverages and branded packs. See ",
          { text: "RTE & RTC plants", to: "rte" },
          ".",
        ] as Rich,
      },
    ],
  },

  // S5c · Our Agri Value Addition Services
  partnerServices: {
    heading: "Our Agri Value Addition Services",
    split: 3,
    items: [
      {
        icon: "bowl",
        title: "Crop and Market Assessment",
        text: [
          "Volumes, season, quality and which products buyers will pay more for. See ",
          { text: "market research", to: "research" },
          ".",
        ] as Rich,
      },
      {
        icon: "flask",
        title: "Product and Process Selection",
        text: "Products matched to the crop and market, with the right processing route.",
      },
      {
        icon: "factory",
        title: "Plant Planning",
        text: [
          "Capacity for the season, layout, machinery, drying and storage, utilities. Full builds via ",
          { text: "turnkey execution", to: "turnkey" },
          ".",
        ] as Rich,
      },
      {
        icon: "crate",
        title: "DPR and Funding",
        text: [
          { text: "Bankable DPR", to: "dpr" },
          " and applications under ",
          { text: "government schemes", to: "schemes" },
          ".",
        ] as Rich,
      },
      {
        icon: "carton",
        title: "Quality, Licences and Certifications",
        text: [
          "FSSAI, grading standards, organic and export certifications. See ",
          { text: "certifications", to: "certification" },
          ".",
        ] as Rich,
      },
      {
        icon: "leaf",
        title: "Branding and Market Linkage",
        text: "Packaging, brand and buyer connections for institutional, retail and export channels.",
      },
    ],
  },

  // S5d · Funding for Agri Processing Projects
  fundingRoutes: {
    heading: "Funding for Agri Processing Projects",
    split: 3,
    intro: "Common routes (check current guidelines before applying; schemes change):",
    items: [
      {
        name: "PMFME",
        // [check status at publish time]: "; scheme period extended to September 2026"
        text: "35% credit-linked subsidy up to ₹10 lakh per micro unit; group common infrastructure for FPOs, SHGs and cooperatives up to ₹3 crore.",
        icon: "wheat",
      },
      {
        name: "AIF (Agriculture Infrastructure Fund)",
        text: "3% interest subvention on loans up to ₹2 crore for up to 7 years, with credit guarantee, for post-harvest and primary processing infrastructure.",
        icon: "crate",
      },
      {
        name: "PMKSY",
        text: "grants for larger agro-processing and cold chain projects.",
        icon: "factory",
      },
      {
        text: "State agri-processing policies and NABARD support.",
        icon: "leaf",
      },
    ],
    // [Add "last checked: <date>" line on publish.]
    footer: [
      "Details: ",
      { text: "Government schemes & subsidies", to: "schemes" },
      ".",
    ] as Rich,
  },

  // S6 · How We Work
  processSteps: {
    heading: "How We Work",
    split: 1,
    steps: [
      { name: "Crop and market study", text: ["what you grow, how much, and who buys what."] as Rich, width: 100 },
      { name: "Product choice", text: ["best-margin product for your volume and budget."] as Rich, width: 82 },
      { name: "DPR and funding", text: ["project report and scheme applications."] as Rich, width: 64 },
      { name: "Plant setup", text: ["layout, machinery, installation and trials."] as Rich, width: 44 },
      { name: "Market launch", text: ["packaging, licences and buyer linkages."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "wheat",
    items: [
      "Crop and market assessment",
      "Product recommendation with margins",
      "Process flow",
      "Machinery list and layout",
      "DPR",
      "Scheme application file",
      "Licence checklist",
      "Buyer and channel plan",
    ],
  },

  // S4 · Who We Work With (after S7 per page structure)
  who: {
    heading: "Who We Work With",
    split: 2,
    afterDeliverables: true,
    items: [
      { icon: "wheat", text: "FPOs and farmer cooperatives" },
      { icon: "bean", text: "SHGs" },
      { icon: "leaf", text: "Progressive farmers and plantation owners" },
      { icon: "crate", text: "Agri startups and aggregators" },
      { icon: "factory", text: "Exporters building their own processing" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us your crop, quantity per season and location.",
    accent: "We'll suggest the best value-added product.",
    button: "Discuss Your Crop",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Spices", icon: "chili" },
      { name: "Millets & grains", icon: "wheat" },
      { name: "Fruits & vegetables", icon: "fruit" },
      { name: "Pulses & oilseeds", icon: "bean" },
      { name: "Aromatic & medicinal plants", icon: "drop" },
      { name: "Dairy", icon: "carton" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise
  expertise: {
    heading: "Our Expertise",
    split: 1,
    text: [
      "Value addition links to ",
      { text: "Smart Agriculture", href: "https://c2exconsulting.com/agricultural-project-consultants-india/" },
      " for cultivation planning, ",
      { text: "primary processing plants", to: "primary" },
      ", ",
      { text: "essential oil extraction", to: "essentialOil" },
      ", the ",
      { text: "bankable DPR", to: "dpr" },
      " and ",
      { text: "schemes and subsidy", to: "schemes" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Agri Value Addition?
  why: {
    heading: "Why Choose C2Ex for Agri Value Addition?",
    split: 3,
    items: [
      "Farm and factory in one team: cultivation planning and processing",
      "Product chosen for the market first, then the plant",
      "Funding planned from day one (PMFME, AIF, state schemes)",
      "Projects sized for the crop season, so the plant isn't idle half the year",
    ],
  },

  // S12 · Case Studies
  // [Use the Smart Agriculture projects with a processing angle: 1,000-acre ginger project, hydroponic turmeric, 200-acre damask rose (all Verify: confirm whether processing was part of the scope, and get client permission). Add one FPO processing project if available.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is value addition in agriculture?",
        a: "Changing a raw crop into a product buyers pay more for, by cleaning, grading, drying, processing, packing or branding it.",
      },
      {
        q: "Which agri value addition business is most profitable?",
        a: "It depends on your crop, volume and market. Spice powders, millet products, dehydrated fruits and vegetables and essential oils are common options; a market study decides.",
      },
      {
        q: "How much does an agro processing unit cost?",
        a: "A primary processing centre can start in the lakhs; secondary and consumer-product plants cost more. The DPR gives the real figure for your crop and capacity.",
      },
      {
        q: "Can an FPO get a subsidy for a processing unit?",
        a: "Yes. PMFME supports group common infrastructure and AIF gives interest subvention on post-harvest infrastructure loans, subject to current guidelines.",
      },
      {
        q: "Do you help with selling the products?",
        a: "Yes: packaging, branding and buyer linkages for retail, institutional and export channels.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        href: "https://c2exconsulting.com/agricultural-project-consultants-india/",
        label: "Smart Agriculture",
        icon: "leaf",
        img: img("1500382017468-9049fed747ef"),
        alt: "Smart Agriculture",
      },
      {
        key: "essentialOil",
        label: "Essential Oil Extraction",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Essential Oil Extraction",
      },
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Government Schemes & Subsidy",
      },
    ],
  },

  // S16 · Earn More from Every Harvest
  form: {
    heading: "Earn More from Every Harvest",
    title: ["Earn More from", "Every Harvest"],
    text: "Tell us your crop, quantity, location and whether you are an FPO, farmer or company.",
    button: "Discuss Your Crop",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

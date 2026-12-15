// 15 · Food Processing Plant Setup: exact content from approved markdown document.
// Note: Configure host-level 301 redirect from /all-kinds-of-food-processing-units/ -> /food-processing-plant-setup/ at deploy time.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const plantSetupData: ServicePageData = {
  page: {
    key: "plant" as ServiceKey,
    slug: "food-processing-plant-setup",
    title: "Food Processing Plant Setup in India - C2Ex",
    description:
      "Set up a food processing unit with one team: product and capacity planning, plant layout, machinery, utilities, licences, DPR and subsidy, through commissioning.",
    keywords: [
      "food processing unit",
      "food processing plant setup",
      "food processing plant",
      "food processing unit setup",
      "food processing plant cost",
      "food processing plant layout",
      "food processing plant design",
      "food factory design",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "Food Processing Plant Setup"],
    serviceType: "Food processing plant setup and manufacturing project consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development · Setup • Engineering • Technical Execution",
    h1: { top: "Food Processing", accent: "Plant Setup", tail: "in India" },
    sub: "From an empty plot to your first commercial batch. C2Ex plans capacity, process, layout, machinery, utilities, licences and funding for your food processing unit, and coordinates installation and commissioning.",
    // [Verify count] before publishing project numbers elsewhere.
    proof: [
      "One team from DPR to commissioning",
      "RTE/RTC, beverage, dairy, bakery, nutraceutical and agro units",
      "Projects across India and abroad",
    ],
    primary: "Discuss Your Plant Project",
    secondary: "Download the Plant Setup Checklist",
    // [Confirm] replace "#deliverables" with the PDF URL once the Plant Setup Checklist file is provided.
    secondaryHref: "#deliverables",
    motifs: ["factory", "gear", "crate"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our Food Processing Plant Setup Services
  intro: {
    heading: "Our Food Processing Plant Setup Services",
    story: [
      "India's food processing industry is growing on consumer demand, exports and government support, but setting up a unit means getting dozens of decisions right in the right order: product mix, capacity, technology, land, building, layout, machinery, utilities, hygiene, licences, funding and people. An early mistake — ",
      { mark: "a layout that fails a hygiene inspection" },
      ", or ",
      { mark: "a machine that cannot reach rated output" },
      " — ",
      { mark: "costs months and lakhs later" },
      ". ",
    ],
    resolve: "C2Ex brings these under one roof.",
    richBody: [
      "Our food technologists, engineers and project managers plan the project as one system, specify the plant, coordinate vendors and contractors, and stay until your first commercial batches run to specification, whether you are a first-time entrepreneur or a growing brand.",
    ] as Rich,
  },

  // S5a · Types of Food Processing Units We Support
  categories: {
    heading: "Types of Food Processing Units We Support",
    split: 4,
    intro: "Six unit types we set up:",
    items: [
      {
        title: "RTE & RTC",
        icon: "bowl",
        img: img("1568901346375-23c9450c58cd"),
        alt: "RTE & RTC food manufacturing unit",
        text: ["Frozen foods, snacks, curries, instant mixes, retort meals — ", { text: "RTE & RTC plants", to: "rte" }] as Rich,
      },
      {
        title: "RTD & beverages",
        icon: "bottle",
        img: img("1622597467836-f3285f2131b8"),
        alt: "RTD and beverage processing line",
        text: ["Juices, flavoured, herbal and functional drinks; PET, glass or Tetra Pak — ", { text: "RTD beverage plants", to: "rtd" }] as Rich,
      },
      {
        title: "Dairy & milk",
        icon: "carton",
        img: img("1550583724-b2692b85b150"),
        alt: "Dairy and milk processing unit",
        text: ["Milk, cheese, curd, yoghurt, ghee, butter, flavoured milk; UHT, aseptic — ", { text: "Dairy plants", to: "dairy" }] as Rich,
      },
      {
        title: "Bakery & confectionery",
        icon: "wheat",
        img: img("1509440159596-0249088772ff"),
        alt: "Bakery and confectionery processing",
        text: ["Bread, biscuits, cakes, chocolates; clean-label, gluten-free, fortified (This page)"] as Rich,
      },
      {
        title: "Nutraceuticals & supplements",
        icon: "flask",
        img: img("1579722821273-0f6c7d44362f"),
        alt: "Nutraceuticals and supplements manufacturing",
        text: ["Extracts, powders, capsules, gummies, herbal formulations; AYUSH, FSSAI, US FDA/EFSA (This page)"] as Rich,
      },
      {
        title: "Agro, fruit & vegetable",
        icon: "fruit",
        img: img("1547592180-85f173990554"),
        alt: "Agro, fruit and vegetable processing",
        text: ["Pulping, dehydration, freeze-drying, canning, IQF; pickles, sauces, ketchup — ", { text: "Primary processing", to: "primary" }] as Rich,
      },
      {
        title: "Essential oils & extracts",
        icon: "drop",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Essential oil and botanical extraction plant",
        text: ["Spice, herb, citrus and flower oils — ", { text: "Essential oil plants", to: "essentialOil" }] as Rich,
      },
    ],
  },

  // S5b · Selecting the Right Product and Manufacturing Category
  categoryCallout: {
    heading: "Selecting the Right Product and Manufacturing Category",
    split: 4,
    text: [
      "The product decides almost everything else: process, hygiene zoning, machinery, utilities and licence category. If you are still choosing, start with ",
      { text: "business opportunity identification", to: "opportunity" },
      " or a ",
      { text: "market feasibility study", to: "feasibility" },
      ".",
    ] as Rich,
  },

  // S5c · Food Processing Plant Setup Requirements
  factors: {
    heading: "Food Processing Plant Setup Requirements",
    split: 4,
    items: [
      {
        icon: "crate",
        title: "Land and Infrastructure",
        text: "Land for plant, storage, utilities, effluent treatment and expansion; zoning and industrial-area rules; access for raw material and dispatch.",
      },
      {
        icon: "factory",
        title: "Plant Layout and Utilities",
        text: "One-way flow from raw material to finished goods, separated high-care and low-care zones, personnel and material entries, drainage and ventilation; power with backup, water treatment, steam, refrigeration, compressed air and ETP.",
      },
      {
        icon: "gear",
        title: "Processing Technology and Machinery",
        text: [
          "Technology matched to product and scale; machinery specified for capacity, materials and automation; custom equipment from our ",
          { text: "machine design team", to: "machine" },
          ".",
        ] as Rich,
      },
      {
        icon: "bowl",
        title: "Production Capacity",
        text: "Design capacity from the demand forecast, shift plan and realistic utilisation, with room to add lines.",
      },
    ],
  },

  // S5d · Project Investment and Cost Considerations
  reportChapters: {
    heading: "Project Investment and Cost Considerations",
    split: 3,
    columns: ["Cost head", "What it includes"],
    items: [
      { section: "Land and site development", covers: "Land or lease, levelling, fencing, roads" },
      { section: "Civil works", covers: "Factory building, cold rooms, stores, flooring and finishes" },
      { section: "Plant and machinery", covers: "Process equipment, packaging lines, installation" },
      { section: "Utilities", covers: "Power, boiler, water treatment, refrigeration, ETP" },
      { section: "Pre-operative costs", covers: "Design, approvals, trial runs, training" },
      { section: "Working capital margin", covers: "Raw material, packaging and stock for the first months" },
    ],
    note: [
      "Indicatively, a small RTE or RTC unit may start around ₹25–50 lakh; large dairy or nutraceutical plants run into crores. The exact figure comes from the ",
      { text: "TEV study", to: "tev" },
      " and ",
      { text: "bankable DPR", to: "dpr" },
      "; ",
      { text: "government schemes", to: "schemes" },
      " can lower it.",
    ] as Rich,
  },

  // S5e · Licences and Compliance Requirements
  complianceCallout: {
    heading: "Licences and Compliance Requirements",
    split: 2,
    text: [
      "FSSAI licence, factory licence, pollution control consents, fire NOC, building approvals, legal metrology and, for exports, APEDA and buyer certifications. The layout is planned to meet these from day one. See ",
      { text: "certifications and licensing", to: "certification" },
      ".",
    ] as Rich,
  },

  // S5f · One Partner for Everything: End-to-End Plant Services
  partnerServices: {
    heading: "One Partner for Everything: End-to-End Plant Services",
    split: 4,
    items: [
      {
        to: "dpr",
        title: "Feasibility Studies & Detailed Project Reports",
        text: "Market analysis, financial projections and bank loan documentation",
      },
      {
        to: "schemes",
        title: "Government Subsidies & Grant Assistance",
        text: "MoFPI, PMFME, APEDA, MSME schemes and cluster programmes",
      },
      {
        to: "certification",
        title: "Licensing & Certifications",
        text: "FSSAI, ISO, HACCP, Halal, AYUSH, GMP and export documentation",
      },
      {
        to: "process",
        title: "Process Development & Optimisation",
        text: "Product formulation, SOPs, scale-up and consistent quality",
      },
      {
        to: "machine",
        title: "Machinery Customisation & Plant Layout Design",
        text: "Equipment set up for efficiency and compliance",
      },
      {
        to: "shelfLife",
        title: "Shelf-life Improvement & Quality Enhancement",
        text: "Preservative-free solutions, packaging selection and stability studies",
      },
      {
        to: "lab",
        title: "Lab Testing Assistance",
        text: "Third-party labs for nutritional, microbiological and stability tests",
      },
    ],
  },

  // S6 · Food Processing Plant Setup Process
  processSteps: {
    heading: "Food Processing Plant Setup Process",
    split: 3,
    steps: [
      { name: "Concept and feasibility", text: ["product, capacity, location and budget confirmed."] as Rich, width: 100 },
      { name: "DPR and funding", text: ["bankable DPR, bank loan and scheme applications."] as Rich, width: 89 },
      { name: "Design", text: ["process flow, layout, utilities and machinery specifications."] as Rich, width: 78 },
      { name: "Approvals", text: ["building, pollution, factory and FSSAI."] as Rich, width: 67 },
      { name: "Procurement", text: ["vendor evaluation, quotation comparison and orders."] as Rich, width: 56 },
      { name: "Construction and installation", text: ["civil, utility and machinery coordination."] as Rich, width: 45 },
      { name: "Trials and commissioning", text: ["trial runs, product validation and staff training."] as Rich, width: 34 },
      { name: "Handover", text: ["SOPs, QC system and support for the first batches."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Project Deliverables
  deliverables: {
    heading: "Key Project Deliverables",
    split: 2,
    label: "Plant Setup Deliverables",
    icon: "factory",
    items: [
      "Process flow and mass balance",
      "Plant layout and utility plan",
      "Machinery list, specifications and vendor comparison",
      "Project schedule and budget",
      "Approval and licence checklist",
      "Commissioning report, SOPs and training records",
    ],
  },

  // S4 · Who Needs Plant Setup Support? (positioned after S7 per page structure)
  who: {
    heading: "Who Needs Plant Setup Support?",
    split: 3,
    afterDeliverables: true,
    items: [
      { icon: "bean", text: "First-time investors" },
      { icon: "factory", text: "MSMEs moving from job work to their own plant" },
      { icon: "wheat", text: "FPOs and cooperatives" },
      { icon: "carton", text: "Brands moving from co-packers to in-house production" },
      { icon: "crate", text: "Exporters building compliant facilities" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Planning a plant? Download the plant setup checklist or talk to a project manager.",
    secondaryButton: "Download",
    secondaryHref: "#deliverables",
    button: "Discuss Your Plant Project",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC", icon: "jar" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery & confectionery", icon: "wheat" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Fruits & vegetables", icon: "fruit" },
      { name: "Spices", icon: "chili" },
      { name: "Edible oils", icon: "drop" },
      { name: "Frozen foods", icon: "crate" },
      { name: "Essential oils", icon: "leaf" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "Plant setup brings together ",
      { text: "the DPR", to: "dpr" },
      ", ",
      { text: "schemes", to: "schemes" },
      ", ",
      { text: "machine design", to: "machine" },
      ", ",
      { text: "licensing", to: "certification" },
      " and, for one accountable partner, ",
      { text: "turnkey project execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Plant Setup?
  why: {
    heading: "Why Choose C2Ex for Plant Setup?",
    split: 3,
    items: [
      "Food technologists and engineers design the plant around the product",
      "Layouts planned for FSSAI and buyer audits from the start",
      "Funding, schemes and approvals run in parallel with design, saving months",
      "Independent vendor evaluation protects your budget",
      "Solutions for startups and large units, including export-ready products",
    ],
  },

  // S12 · Relevant Plant Projects / Case Studies
  // [Verify + client permission before publishing]
  // Draft example from document:
  // "A frozen paratha and RTC snacks unit in Karnataka wanted to expand capacity and enter retail exports. C2Ex prepared a bankable DPR for MoFPI subsidy approval, supported FSSAI licensing and shelf-life testing, and guided the move to retort packaging for longer export shelf life. Result: subsidies secured and exports to the UAE and Singapore started within a year."
  caseStudies: [],

  // S13: hidden until verified figures exist
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How much does it cost to set up a food processing unit in India?",
        a: "It depends on product, capacity and technology. A small RTE or RTC unit may start around ₹25–50 lakh; larger dairy or nutraceutical plants can cost several crores.",
      },
      {
        q: "Does the government provide subsidies for food processing units?",
        a: "Often yes, through PMFME, PMKSY, AIF or state policies, subject to eligibility and current scheme status.",
      },
      {
        q: "How long does it take to set up a food processing plant?",
        a: "Typically 6–12 months from DPR to commissioning, depending on scale, approvals and funding.",
      },
      {
        q: "Do you provide licensing support for new units?",
        a: "Yes: FSSAI, factory licence, pollution consents, ISO, HACCP, AYUSH and export certifications.",
      },
      // [Confirm whether C2Ex supplies machinery directly.]
      {
        q: "Can C2Ex help with customised machinery?",
        a: "Yes. We specify, evaluate and customise machines and lines, and coordinate installation and commissioning.",
      },
      {
        q: "How much land do I need?",
        a: "It depends on capacity and product. Small units can run in industrial sheds; larger plants need space for utilities, storage, ETP and expansion.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
      {
        key: "turnkey",
        img: img("1581092160607-ee22621dd758"),
        alt: "Turnkey Project Execution",
      },
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1500382017468-9049fed747ef"),
        alt: "Government Schemes & Subsidy",
      },
    ],
  },

  // S16 · Start Your Food Processing Journey
  form: {
    heading: "Start Your Food Processing Journey",
    title: ["Start Your Food", "Processing Journey"],
    text: "With C2Ex, your food processing plan becomes a bankable, sustainable and profitable plant. Share your product, capacity, location and budget. We will outline the plant, the investment range and the fastest route to commissioning.",
    button: "Discuss Your Plant Project",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

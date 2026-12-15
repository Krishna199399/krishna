// 21 · Turnkey Project Execution: exact content from approved markdown document.
// Note: Configure host-level 301 redirect from /end-to-end-food-consulting-services/ -> /food-project-execution/ at deploy time.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const turnkeyData: ServicePageData = {
  page: {
    key: "turnkey" as ServiceKey,
    slug: "food-project-execution",
    title: "Turnkey Food Processing Project Execution - C2Ex",
    description:
      "One team from idea to commissioning: feasibility, DPR, funding, layout, machinery, licences, installation, trials and launch for food, beverage and nutraceutical plants.",
    keywords: [
      "turnkey food processing plant",
      "turnkey project execution",
      "food factory setup",
      "food processing unit setup",
      "greenfield food plant",
    ],
    breadcrumb: ["Home", "Services", "Plant & Project Development", "Turnkey Project Execution"],
    serviceType: "Turnkey food processing plant setup and project execution consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Plant & Project Development · Food, beverage & nutraceutical",
    h1: { top: "Turnkey Food Processing", accent: "Plant Setup & Project", tail: "Execution in India" },
    sub: "One accountable team from idea to first production. C2Ex runs feasibility, DPR, funding, layout, machinery, licences, installation, trials and launch, so you are not managing ten vendors alone.",
    // [Verify] before publishing: "250+ projects"
    proof: [
      "Single point of contact, stage-wise deliverables",
      "Subsidy and bank loan support built in",
    ],
    primary: "Plan Your Plant With Us",
    secondary: "WhatsApp an Expert",
    motifs: ["factory", "gear", "crate"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Seamless Project Execution from Idea to Market Launch
  intro: {
    heading: "Seamless Project Execution from Idea to Market Launch",
    story: [
      "Most first-time food plants run late and over budget for the same reasons: ",
      { mark: "the DPR doesn't match the layout" },
      ", ",
      { mark: "machinery is bought before the process is fixed" },
      ", ",
      { mark: "licences start too late" },
      ", and nobody owns the whole timeline. ",
    ],
    resolve: "C2Ex removes those gaps.",
    richBody: [
      "One team plans the product, process, plant and paperwork together, manages vendors and approvals, and stays until your first commercial batch is out and the line is stable. You get stage-wise deliverables, a single contact and clear decisions at each gate.",
    ] as Rich,
  },

  // S5a · What Turnkey Means at C2Ex (and What It Does Not)
  // [Confirm with the team whether C2Ex also takes civil construction or machinery supply under its own contract.]
  responsibilitySplit: {
    heading: "What Turnkey Means at C2Ex (and What It Does Not)",
    split: 5,
    columns: ["We handle", "You keep"],
    rows: [
      {
        left: "Feasibility, DPR, funding and subsidy files",
        right: "Land, ownership and final investment decisions",
        icon: "crate",
      },
      {
        left: "Process design, layout, utilities, machinery specs and vendor evaluation",
        right: "Purchase orders and payments to vendors (we evaluate and recommend)",
        icon: "gear",
      },
      {
        left: "Licences, certifications and compliance documentation",
        right: "Statutory signatures as the owner",
        icon: "carton",
      },
      {
        left: "Installation supervision, trials, SOPs and training",
        right: "Hiring your team (we help define roles)",
        icon: "factory",
      },
      {
        left: "Product development and shelf-life validation",
        right: "Brand ownership",
        icon: "flask",
      },
    ],
  },

  // S5b · Our End-to-End Project Execution Services
  partnerServices: {
    heading: "Our End-to-End Project Execution Services",
    split: 3,
    items: [
      {
        icon: "crate",
        title: "Project Planning and Feasibility",
        text: [
          "Market and opportunity assessment, product portfolio, technical and financial feasibility, ",
          { text: "bankable DPR", to: "dpr" },
          ".",
        ] as Rich,
      },
      {
        icon: "carton",
        title: "Licensing, Certifications and Compliance",
        text: [
          "FSSAI, ISO, HACCP, GMP, AYUSH where applicable, and export certifications. See ",
          { text: "certifications", to: "certification" },
          ".",
        ] as Rich,
      },
      {
        icon: "gear",
        title: "Plant Design and Machinery",
        text: [
          "Process flow, hygienic layout, utilities, machinery specifications, vendor evaluation and ",
          { text: "custom machines", to: "machine" },
          ".",
        ] as Rich,
      },
      {
        icon: "flask",
        title: "Product Development",
        text: [
          "Formulation, pilot trials and ",
          { text: "shelf-life validation", to: "shelfLife" },
          " via ",
          { text: "new product development", to: "npd" },
          ".",
        ] as Rich,
      },
      {
        icon: "leaf",
        title: "Government Subsidy and Funding",
        text: [
          "PMFME, PMKSY, AIF and state schemes, plus bank loan files. See ",
          { text: "schemes and subsidies", to: "schemes" },
          ".",
        ] as Rich,
      },
      {
        icon: "factory",
        title: "Installation, Commissioning and Trials",
        text: "Installation supervision, trial runs, SOPs, operator training and early production support.",
      },
      {
        icon: "bowl",
        title: "Branding, Packaging and Market Launch",
        text: [
          "Packaging, labelling compliance and ",
          { text: "go-to-market support", to: "research" },
          ".",
        ] as Rich,
      },
    ],
  },

  // S5c · Plants We Set Up
  plantLinks: {
    heading: "Plants We Set Up",
    split: 2,
    items: [
      {
        to: "rtd",
        title: "RTD beverage plants",
        img: img("1622597467836-f3285f2131b8"),
        alt: "RTD beverage plants",
      },
      {
        to: "rte",
        title: "RTE & RTC food plants",
        img: img("1568901346375-23c9450c58cd"),
        alt: "RTE & RTC food plants",
      },
      {
        to: "essentialOil",
        title: "Essential oil extraction plants",
        img: img("1608571423902-eed4a5ad8108"),
        alt: "Essential oil extraction plants",
      },
      {
        to: "dairy",
        title: "Dairy plants",
        img: img("1550583724-b2692b85b150"),
        alt: "Dairy plants",
      },
      {
        to: "agri",
        prefix: "Spice, millet, fruit and vegetable processing via ",
        title: "agri value addition",
        img: img("1547592180-85f173990554"),
        alt: "Spice, millet, fruit and vegetable processing via agri value addition",
      },
      {
        to: "expansion",
        title: "Plant expansion of existing units",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Plant expansion of existing units",
      },
    ],
  },

  // S6 · Turnkey Project Execution Process and Timeline
  // [Verify with team before publishing] Typical total: 9–18 months for a small to mid-size greenfield plant.
  processSteps: {
    heading: "Turnkey Project Execution Process and Timeline",
    split: 3,
    steps: [
      { name: "Discovery call and scoping", count: "week 1", text: ["product, capacity, location, budget."] as Rich, width: 100 },
      { name: "Feasibility and DPR", count: "3–6 weeks", text: ["market, technical and financial plan."] as Rich, width: 89 },
      { name: "Funding", count: "parallel", text: ["bank loan and subsidy applications."] as Rich, width: 78 },
      { name: "Engineering", count: "4–8 weeks", text: ["process flow, layout, utilities, machinery specifications."] as Rich, width: 67 },
      { name: "Approvals", count: "parallel", text: ["FSSAI, pollution control, factory and building permissions."] as Rich, width: 56 },
      { name: "Procurement and construction", count: "3–8 months", text: ["vendor evaluation, civil and installation supervision."] as Rich, width: 45 },
      { name: "Commissioning and trials", count: "2–4 weeks", text: ["trial batches, validation, SOPs and training."] as Rich, width: 34 },
      { name: "Launch and handover", text: ["first commercial production and 30–90 days of support."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Deliverables at Each Stage
  deliverables: {
    heading: "Key Deliverables at Each Stage",
    split: 3,
    label: "Turnkey Deliverables",
    icon: "factory",
    items: [
      "Feasibility report",
      "Bankable DPR",
      "Subsidy and loan files",
      "Process flow diagrams",
      "Plant layout and utility plan",
      "Machinery specifications and vendor comparison",
      "Licence file",
      "Commissioning report",
      "SOPs and training records",
      "Project timeline with weekly status",
    ],
  },

  // S4 · Who Our Turnkey Service Is For (after S7 per page structure)
  who: {
    heading: "Who Our Turnkey Service Is For",
    split: 4,
    afterDeliverables: true,
    items: [
      { icon: "bean", text: "First-time entrepreneurs with land and capital but no plant experience" },
      { icon: "wheat", text: "FPOs and cooperatives setting up processing" },
      { icon: "crate", text: "NRIs and investors who cannot be on site daily" },
      { icon: "carton", text: "Existing brands moving from contract manufacturing to their own plant" },
      { icon: "factory", text: "MSMEs adding a new line" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Have land, a budget or a product idea?",
    accent: "Share it and get a first-call plan of what your project needs.",
    button: "Plan Your Plant With Us",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Food processing", icon: "bowl" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Essential oils", icon: "drop" },
      { name: "Agri processing", icon: "factory" },
      { name: "Bakery & snacks", icon: "wheat" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "Turnkey execution brings every C2Ex service together: ",
      { text: "market research", to: "research" },
      ", ",
      { text: "feasibility", to: "feasibility" },
      ", the ",
      { text: "bankable DPR", to: "dpr" },
      ", ",
      { text: "schemes and subsidy", to: "schemes" },
      ", ",
      { text: "machine customisation", to: "machine" },
      " and ",
      { text: "certifications", to: "certification" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for End-to-End Execution?
  why: {
    heading: "Why Choose C2Ex for End-to-End Execution?",
    split: 3,
    // ["proven track record" only with a verified number]
    items: [
      "One accountable team and one contact from concept to commercial production",
      "Food technologists, engineers, finance and compliance people on the same project",
      "Network of machinery vendors, labs and certification bodies; vendor-neutral recommendations",
      "Stage gates with fixed deliverables, so you always know what has been done",
      "Subsidy and funding built into the plan from day one",
    ],
  },

  // S12 · Case Study
  // [Verify + client permission before publishing]
  // Draft example from document:
  // "A Karnataka-based client planned an RTE and RTC manufacturing unit. C2Ex handled feasibility, the DPR, subsidy, plant design, machinery, licensing and commissioning. Result: plant commissioned in 12 months, with exports to the UAE."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What does turnkey or end-to-end food plant setup include?",
        a: "Feasibility, DPR, funding, process and layout design, machinery specifications and vendor evaluation, licences, installation supervision, trials, SOPs, training and launch support.",
      },
      {
        q: "How long does it take to set up a food processing plant?",
        a: "A small to mid-size greenfield plant usually takes 9–18 months from DPR to commercial production, depending on approvals, civil work and machinery lead times.",
      },
      {
        q: "How much does a food processing plant cost?",
        a: "It depends on product and capacity: small units can start from ₹25–50 lakh, while automated or export plants run into crores. The DPR gives the real number.",
      },
      {
        q: "Can you help with subsidies and bank loans?",
        a: "Yes. Funding files are prepared alongside the DPR so subsidy and loan timelines match the project.",
      },
      {
        q: "Do you work with existing plants?",
        a: "Yes, for expansion, new lines and upgrades. See plant expansion.",
        richA: ["Yes, for expansion, new lines and upgrades. See ", { text: "plant expansion", to: "expansion" }, "."],
      },
      // [Confirm with team]
      {
        q: "Do you supply machinery?",
        a: "We specify, evaluate vendors and supervise installation; purchases are made by you directly.",
      },
      {
        q: "Do you support after launch?",
        a: "Yes: early production support, troubleshooting and optional retainers.",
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
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1500382017468-9049fed747ef"),
        alt: "Government Schemes & Subsidy",
      },
      {
        key: "machine",
        label: "Machine Customisation",
        img: img("1581092160607-ee22621dd758"),
        alt: "Machine Customisation",
      },
    ],
  },

  // S16 · Execute Your Food & Beverage Project with Confidence
  form: {
    heading: "Execute Your Food & Beverage Project with Confidence",
    title: ["Execute Your Food & Beverage", "Project with Confidence"],
    text: "Partner with C2Ex for seamless execution from idea to market launch. Tell us the product, capacity, location, budget and target launch date.",
    button: "Plan Your Plant With Us",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

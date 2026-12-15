// 05 · Bankable Detailed Project Report (DPR): exact content from approved markdown document (URL kept per "(keep)").
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const dprData: ServicePageData = {
  page: {
    key: "dpr" as ServiceKey,
    slug: "bankable-detailed-project-report-consultants-india",
    title: "Bankable DPR – Project Report for Bank Loan - C2Ex",
    description:
      "Bank-ready detailed project reports for food processing, dairy, beverage and agri units: market, technical plan, project cost, CMA data and projections.",
    keywords: [
      "detailed project report",
      "project report for bank loan",
      "CMA report",
      "DPR preparation",
      "bankable project report",
      "detailed project report for bank loan",
      "project report for PMEGP",
      "project report for Mudra loan",
      "DPR for PMFME",
      "detailed project report for food processing unit",
    ],
    breadcrumb: ["Home", "Services", "Feasibility & Investment Planning", "Bankable Detailed Project Report"],
    serviceType: "Bankable Detailed Project Report (DPR) preparation consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Feasibility & Investment Planning",
    h1: { top: "Bankable Detailed Project Report", accent: "(DPR) for Food Processing", tail: "Projects" },
    sub: "Get a DPR your bank can appraise and your subsidy application can rely on. C2Ex prepares detailed project reports for food, dairy, beverage, nutraceutical and agri units — market, technical plan, project cost, CMA data and projections in one document.",
    // [Verify] before publishing: "200+ DPRs prepared"
    proof: [
      "Formats aligned to bank and MoFPI scheme requirements",
      "Support through lender queries after submission",
    ],
    primary: "Get Your DPR Scoped",
    secondary: "Download the DPR Document Checklist",
    // [Confirm] replace "#documents" with the PDF URL once the DPR Document Checklist file is provided.
    secondaryHref: "#documents",
    motifs: ["carton", "crate", "factory"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Bankable DPR Preparation Services
  intro: {
    heading: "Our Bankable DPR Preparation Services",
    // [The dairy product lines under "Banks & Financial Institutions" in the old copy were a paste error and are removed.]
    story: [
      "A detailed project report is the document a bank, NBFC, investor or scheme authority uses to decide whether to fund your project. A bankable DPR is your business blueprint: it shows the project is ",
      { mark: "technically feasible" },
      ", ",
      { mark: "financially viable" },
      " and aligned with regulations. Its demand, cost and revenue assumptions are realistic, its machinery and civil costs are ",
      { mark: "backed by quotations" },
      ", and ",
    ],
    resolve: "its ratios meet lender norms.",
    richBody: [
      "C2Ex prepares DPRs for new food processing units, expansions and scheme applications, for banks and financial institutions, government subsidy bodies and investors. Food technologists write the technical sections; our financial team builds the projections and CMA data. We prepare the report and support you through queries; the loan or subsidy decision rests with the bank or authority.",
    ] as Rich,
  },

  // S4 · When Do You Need a Detailed Project Report?
  who: {
    heading: "When Do You Need a Detailed Project Report?",
    split: 4,
    items: [
      { icon: "crate", text: "Applying for a term loan or working capital from a bank or NBFC" },
      {
        icon: "leaf",
        text: [
          "Applying for a subsidy under PMFME, PMKSY, PMEGP, state food processing policies or the Agriculture Infrastructure Fund (see ",
          { text: "government schemes", to: "schemes" },
          ")",
        ] as Rich,
      },
      { icon: "bean", text: "Raising equity from investors" },
      { icon: "factory", text: "Getting board approval for an expansion" },
      { icon: "carton", text: "Applying for land in an industrial area or food park" },
      { icon: "gear", text: "Building a roadmap for growth that the team can execute" },
    ],
  },

  // S5a · Key Components of a Bankable DPR
  componentCards: {
    heading: "Key Components of a Bankable DPR",
    split: 4,
    items: [
      {
        icon: "bean",
        title: "Project Background and Business Overview",
        text: "Executive summary, promoter profile, business model, products, capacity, unit size, location and objectives.",
      },
      {
        icon: "bowl",
        title: "Market and Technical Assessment",
        text: [
          "Industry trends, demand–supply gap, competitors and pricing; process flow, technology, raw materials and manpower. A separate ",
          { text: "techno-economic feasibility study", to: "tev" },
          ", if done, is built in.",
        ] as Rich,
      },
      {
        icon: "factory",
        title: "Plant, Machinery and Infrastructure",
        text: "Machinery list with specifications and quotations, layout, civil works, utilities and effluent treatment.",
      },
      {
        icon: "crate",
        title: "Project Cost and Means of Finance",
        text: "CAPEX by head, pre-operative costs, contingency and working-capital margin, matched against promoter contribution, term loan and expected subsidy.",
      },
      {
        icon: "carton",
        title: "Financial Projections and CMA Data",
        text: "Projected P&L, balance sheet and cash flow for 5–10 years; OPEX, revenue forecast, DSCR, break-even, IRR and payback; CMA data in the bank's format where required.",
      },
      {
        icon: "leaf",
        title: "Risk Assessment, Subsidy Mapping and Compliance",
        text: "Key risks and mitigation; scheme eligibility (MoFPI, APEDA, state schemes); FSSAI, HACCP, ISO and GMP requirements; implementation schedule.",
      },
    ],
  },

  // S5b · DPR for Bank Loans and Government Schemes
  reportChapters: {
    heading: "DPR for Bank Loans and Government Schemes",
    split: 4,
    columns: ["Use", "What is different"],
    items: [
      {
        section: "Bank term loan",
        covers: "Bank's CMA format, DSCR and security cover, collateral details",
      },
      {
        section: "PMFME (micro units)",
        covers: "Simpler report; eligible project cost; minimum 10% promoter contribution; credit-linked to a bank loan",
      },
      {
        section: "PMKSY (MoFPI)",
        covers: "Detailed technical and financial appraisal; eligible cost heads; grant-in-aid on reimbursement",
      },
      {
        section: "PMEGP / Mudra",
        covers: "Smaller-project format with employment and repayment plan",
      },
      {
        section: "Investor pitch",
        covers: "Market opportunity, growth plan and returns highlighted",
      },
    ],
    note: ["Scheme rules change; we confirm current guidelines before drafting."] as Rich,
  },

  // S5c · Food Processing Units We Prepare DPRs For
  unitMatrix: {
    heading: "Food Processing Units We Prepare DPRs For",
    split: 4,
    columns: ["Unit", "Typical DPR focus"],
    items: [
      { unit: "RTE & RTC", focus: "Retort or freezing line, recipe scale-up, cold chain", icon: "bowl" },
      { unit: "RTD beverages", focus: "Filling line, packaging format (PET, glass, Tetra Pak), shelf life", icon: "bottle" },
      { unit: "Dairy", focus: "Milk procurement, chilling, pasteurisation/UHT, product mix", icon: "carton" },
      { unit: "Bakery & confectionery", focus: "Line design, yield, clean-label products", icon: "wheat" },
      { unit: "Nutraceuticals", focus: "Formulation, AYUSH/FSSAI compliance, stability", icon: "flask" },
      { unit: "Fruit, vegetable & agro", focus: "Pulping, dehydration, IQF, cold storage, exports", icon: "fruit" },
    ],
  },

  // S6 · Our DPR Preparation Process
  processSteps: {
    heading: "Our DPR Preparation Process",
    split: 3,
    steps: [
      { name: "Consultation and requirement gathering", text: ["goals, product, capacity, location and funding route."] as Rich, width: 100 },
      { name: "Market research and data collection", text: ["industry data, competitor benchmarks and buyer insights."] as Rich, width: 84 },
      { name: "Technical drafting", text: ["process, machinery, layout and utilities."] as Rich, width: 68 },
      { name: "Costing and financial modelling", text: ["project cost, means of finance, projections and CMA."] as Rich, width: 52 },
      { name: "Bank and scheme alignment", text: ["format checked against the lender and scheme guidelines."] as Rich, width: 36 },
      { name: "Final DPR and support", text: ["submission-ready DPR and help with bank or authority queries."] as Rich, width: 22 },
    ],
  },

  // S6b · Documents and Information Required
  documents: {
    heading: "Documents and Information Required",
    split: 3,
    id: "documents",
    items: [
      { icon: "bean", text: "Promoter KYC, PAN, Aadhaar and profile; company registration documents" },
      { icon: "factory", text: "Land ownership or lease documents, or details of the proposed site" },
      { icon: "gear", text: "Machinery and civil quotations" },
      { icon: "crate", text: "Last 2–3 years' financial statements and ITRs (existing businesses)" },
      { icon: "carton", text: "Udyam registration and existing licences" },
      { icon: "bowl", text: "Product details, capacity and target markets" },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "carton",
    items: [
      "Bankable DPR (PDF + editable Word)",
      "Financial model and CMA data (Excel)",
      "Machinery and project cost schedule",
      "Scheme eligibility note",
      "Responses to lender or authority queries",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Not sure what documents you need?",
    accent: "Download the DPR document checklist.",
    secondaryButton: "Download",
    secondaryHref: "#documents",
    button: "Get Your DPR Scoped",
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
      { name: "Fruit & vegetable processing", icon: "fruit" },
      { name: "Spices", icon: "chili" },
      { name: "Essential oils", icon: "drop" },
      { name: "Cold storage", icon: "crate" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "After the DPR, C2Ex can file your ",
      { text: "scheme application", to: "schemes" },
      ", set up the plant — ",
      { text: "food processing", to: "plant" },
      ", ",
      { text: "dairy", to: "dairy" },
      ", ",
      { text: "RTD beverage", to: "rtd" },
      " or ",
      { text: "RTE & RTC", to: "rte" },
      " — or run the whole build as a ",
      { text: "turnkey project", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Your DPR?
  why: {
    heading: "Why Choose C2Ex for Your DPR?",
    split: 3,
    // [Verify] before publishing: "200+ DPRs prepared for food, FMCG, beverage and nutraceutical projects"
    items: [
      "Technical sections written by food technologists and engineers, so the bank's technical team finds what it looks for",
      "Costs backed by quotations, not round numbers",
      "Formats aligned to bank CMA norms and MoFPI and APEDA guidelines",
      "Support continues after submission, and the same team can deliver the plant",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission]:
  // "Beverage startup, Karnataka: the founder needed a DPR for a MoFPI subsidy application and a bank loan. C2Ex delivered the DPR with market analysis, financial projections and a subsidy eligibility assessment. Result: a ₹2.5 crore loan and state subsidy approval."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How long does it take to prepare a DPR?",
        a: "Typically 3–6 weeks, depending on project size, complexity and how quickly documents and quotations are shared.",
      },
      {
        q: "What is a bankable DPR?",
        a: "A DPR prepared to the standard a lender needs to appraise and fund a project: realistic assumptions, cost quotations and ratios such as DSCR that meet lending norms.",
      },
      {
        q: "What is CMA data and do I need it?",
        a: "Credit Monitoring Arrangement data is a set of financial statements in the bank's format for assessing working capital and term loans. Most banks ask for it with larger loans; we prepare it with the DPR when needed.",
      },
      {
        q: "Can C2Ex prepare DPRs for government subsidies?",
        a: "Yes, including PMFME, PMKSY, PMEGP and state schemes. We confirm current guidelines before drafting.",
      },
      {
        q: "Do you support after submitting the DPR?",
        a: "Yes. We answer bank and authority queries and revise the DPR if they ask.",
      },
      {
        q: "Is a DPR only for large companies?",
        a: "No. We prepare DPRs for startups, micro units and large plants.",
      },
      {
        q: "Does a DPR guarantee loan or subsidy approval?",
        a: "No. Approval depends on the bank or authority, your credit profile and scheme eligibility. A good DPR removes avoidable rejections and delays.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1500382017468-9049fed747ef"),
        alt: "Government Schemes & Subsidy",
      },
      {
        key: "tev",
        label: "Techno-Economic Feasibility",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Techno-Economic Feasibility",
      },
      {
        key: "plant",
        label: "Food Processing Plant Setup",
        img: img("1581092160607-ee22621dd758"),
        alt: "Food Processing Plant Setup",
      },
    ],
  },

  // S16 · Start Your Bankable DPR
  form: {
    heading: "Start Your Bankable DPR",
    title: ["Start Your", "Bankable DPR"],
    text: "Share your project details and funding route. We will tell you which documents to collect and give you a timeline and quote.",
    button: "Get Your DPR Scoped",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

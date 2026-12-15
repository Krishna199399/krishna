// 04 · Techno-Economic Feasibility (TEV): exact content from approved markdown document.
// Note: Configure host-level 301 redirect from /techno-economical-feasibility-study/ -> /techno-economic-feasibility/ at deploy time.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const tevData: ServicePageData = {
  page: {
    key: "tev" as ServiceKey,
    slug: "techno-economic-feasibility",
    title: "Techno-Economic Feasibility Study (TEV Report) - C2Ex",
    description:
      "TEV reports for food, dairy, beverage and agri projects: technology, capacity, machinery, project cost, IRR, payback and risk, prepared to lender standards.",
    keywords: [
      "techno economic feasibility report",
      "techno economic feasibility study",
      "TEV report",
      "techno economic viability report",
      "TEFR",
      "technical feasibility study",
      "techno economic analysis",
      "techno economic assessment",
      "TEV report in banking",
    ],
    breadcrumb: ["Home", "Services", "Feasibility & Investment Planning", "Techno-Economic Feasibility Study"],
    serviceType: "Techno-economic feasibility (TEV) reports for food, dairy, beverage and agri projects",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Feasibility & Investment Planning",
    h1: { top: "Techno-Economic Feasibility", accent: "Study (TEV) for Food Projects", tail: "in India" },
    sub: "Prove your food project works on the shop floor and on the balance sheet. C2Ex assesses process, capacity, machinery, utilities, project cost and returns in one TEV report that lenders and investors can appraise.",
    proof: [
      "Food technologists + process engineers + financial modelling",
      "CAPEX, OPEX, IRR, NPV, payback and break-even",
      "Sensitivity and risk analysis included",
    ],
    primary: "Discuss Your TEV Study",
    secondary: "WhatsApp an Expert",
    motifs: ["gear", "factory", "crate"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our Techno-Economic Feasibility Study Services
  intro: {
    heading: "Our Techno-Economic Feasibility Study Services",
    story: [
      "A techno-economic feasibility study answers two questions together: can this plant be built and run with the ",
      { mark: "chosen technology" },
      ", and will it earn enough to ",
    ],
    resolve: "repay the investment?",
    richBody: [
      "C2Ex evaluates the process, capacity, machinery, site, utilities and raw-material logistics, then prices every element and models the returns. Banks, NBFCs and investors use the TEV report to appraise a project before sanction, so we prepare it to that standard, with every assumption stated.",
    ] as Rich,
  },

  // S4 · What Is a Techno-Economic Feasibility Study?
  definition: {
    heading: "What Is a Techno-Economic Feasibility Study?",
    split: 4,
    text: [
      "A techno-economic feasibility (TEV or TEFR) study is an independent assessment that combines technical feasibility — can we build and run it? — with economic feasibility — is it financially viable? It answers four questions: can the project be implemented, what will it cost and return, what risks or regulatory limits apply, and is the technology scalable? It differs from a ",
      { text: "market feasibility study", to: "feasibility" },
      ", which tests demand, and from a ",
      { text: "bankable DPR", to: "dpr" },
      ", the full lender document that often includes TEV findings.",
    ] as Rich,
  },

  // S5a · Technical Feasibility Assessment
  categories: {
    heading: "Technical Feasibility Assessment",
    split: 2,
    items: [
      {
        title: "Manufacturing Process and Technology",
        icon: "flask",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Manufacturing Process and Technology",
        text: ["Process flow, technology options (for example retort vs freezing, batch vs continuous), yields, losses and technology risk."] as Rich,
      },
      {
        title: "Plant Capacity and Machinery",
        icon: "gear",
        img: img("1581092160607-ee22621dd758"),
        alt: "Plant Capacity and Machinery",
        text: [
          "Rated vs achievable capacity, utilisation ramp-up, machinery list and specifications, vendor options. Custom equipment is checked with our ",
          { text: "machine design team", to: "machine" },
          ".",
        ] as Rich,
      },
      {
        title: "Land, Infrastructure and Utilities",
        icon: "factory",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Land, Infrastructure and Utilities",
        text: ["Site suitability, built-up area, power, water, steam, refrigeration, effluent treatment and statutory clearances."] as Rich,
      },
      {
        title: "Raw Materials and Logistics",
        icon: "crate",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Raw Materials and Logistics",
        text: ["Sourcing radius, seasonality, storage needs, inbound and outbound logistics cost."] as Rich,
      },
    ],
  },

  // S5b · Economic and Financial Feasibility Assessment
  factors: {
    heading: "Economic and Financial Feasibility Assessment",
    split: 3,
    items: [
      {
        icon: "factory",
        title: "Project Cost and Capital Investment",
        text: "Land, building, plant and machinery, utilities, pre-operative expenses, contingencies and margin money for working capital.",
      },
      {
        icon: "carton",
        title: "Operating Costs and Revenue Projections",
        text: "Raw material, packaging, power, labour, maintenance, selling costs and revenue at realistic utilisation.",
      },
      {
        icon: "crate",
        title: "Financial Viability and Risk Assessment",
        text: "Profitability, cash flow, DSCR, IRR, NPV, payback and break-even, with sensitivity to price, cost and capacity changes, plus regulatory and environmental compliance.",
      },
    ],
  },

  // S5c · Key Components of a TEV Report
  reportChapters: {
    heading: "Key Components of a TEV Report",
    split: 3,
    columns: ["Section", "What it covers"],
    items: [
      { section: "Project overview", covers: "Promoter, product, capacity, location, objectives" },
      { section: "Market summary", covers: "Demand and pricing assumptions" },
      { section: "Technical assessment", covers: "Process, technology, capacity, machinery, layout" },
      { section: "Site and utilities", covers: "Land, building, power, water, steam, effluent" },
      { section: "Raw materials", covers: "Sources, cost, seasonality, storage" },
      { section: "Project cost", covers: "CAPEX by head, contingencies, working capital" },
      { section: "Means of finance", covers: "Promoter equity, term loan, subsidy" },
      { section: "Financial analysis", covers: "P&L, cash flow, balance sheet, DSCR, IRR, NPV, payback, break-even" },
      { section: "Sensitivity and risk", covers: "Price, cost and capacity scenarios; mitigation" },
      { section: "Regulatory and environment", covers: "Licences, clearances, compliance" },
      { section: "Conclusion", covers: "Technical and economic viability opinion" },
    ],
  },

  // S6 · TEV Study Process and Required Documents
  processSteps: {
    heading: "TEV Study Process and Required Documents",
    split: 3,
    steps: [
      { name: "Kick-off", text: ["project brief, promoter details, existing quotations."] as Rich, width: 100 },
      { name: "Technical review", text: ["process, capacity, machinery and site, with a site visit where needed."] as Rich, width: 84 },
      { name: "Cost estimation", text: ["CAPEX and OPEX from vendor quotes and benchmarks."] as Rich, width: 68 },
      { name: "Financial modelling", text: ["projections, ratios and sensitivity analysis."] as Rich, width: 52 },
      { name: "Draft and review", text: ["draft shared, queries resolved."] as Rich, width: 36 },
      { name: "Final report and lender support", text: ["final TEV report and answers to lender queries."] as Rich, width: 22 },
    ],
    note: "Documents usually required: promoter KYC and profile, land or lease papers, machinery quotations, civil estimate, past financials (existing units) and any market data you hold.",
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "TEV Report",
    icon: "gear",
    items: [
      "TEV report (PDF) and financial model (Excel)",
      "Machinery and utility schedule",
      "Sensitivity and risk analysis",
      "Clear recommendations on location, capacity and equipment",
      "Answers to lender or investor queries",
    ],
  },

  // S7b · Who Requires a TEV Study? (food focus only per editorial note)
  whoRequires: {
    heading: "Who Requires a TEV Study?",
    split: 3,
    items: [
      { icon: "crate", text: ["Banks and NBFCs before term-loan sanction"] as Rich },
      { icon: "bean", text: ["Investors and PE funds"] as Rich },
      { icon: "gear", text: ["Promoters comparing technology options"] as Rich },
      { icon: "factory", text: ["Food, dairy, beverage and agri-processing units"] as Rich },
      { icon: "wheat", text: ["FPOs and government-funded project proposals"] as Rich },
      { icon: "bowl", text: ["Existing units planning ", { text: "expansion", to: "expansion" }, "."] as Rich },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Prove your project works on paper before the bank asks.",
    button: "Discuss Your TEV Study",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Food processing", icon: "bowl" },
      { name: "Dairy", icon: "carton" },
      { name: "Beverages", icon: "bottle" },
      { name: "RTE & RTC", icon: "jar" },
      { name: "Bakery", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "Cold chain", icon: "crate" },
      { name: "Essential oils", icon: "drop" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "The TEV links your ",
      { text: "market feasibility", to: "feasibility" },
      " to the ",
      { text: "bankable DPR", to: "dpr" },
      ", ",
      { text: "scheme applications", to: "schemes" },
      " and ",
      { text: "plant setup", to: "plant" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for TEV Studies?
  why: {
    heading: "Why Choose C2Ex for TEV Studies?",
    split: 3,
    items: [
      "Technical depth: food technologists and process engineers assess the plant, not only accountants.",
      "Costs built from real vendor quotes and project experience.",
      "Lender-ready format with sensitivity analysis.",
      "Independent view: we flag weak assumptions before the bank does.",
    ],
  },

  // S12 / S13: hidden until verified figures/case studies exist
  caseStudies: [],
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is a TEV report in banking?",
        a: "A techno-economic viability report that banks use to appraise a project's technical soundness and financial returns before sanctioning a term loan.",
      },
      {
        q: "What is the difference between a TEV report and a DPR?",
        a: "A TEV report assesses technical and economic viability. A DPR is the complete project document for a lender or scheme and often uses the TEV findings.",
      },
      // [Verify C2Ex empanelments]
      {
        q: "Do banks require an independent TEV study?",
        a: "Many banks ask for one for larger term loans or new technology, sometimes from a consultant on their panel. Check whether your bank needs a panel consultant.",
      },
      {
        q: "Which financial ratios are in a TEV report?",
        a: "Typically DSCR, IRR, NPV, payback period, break-even point and sensitivity results.",
      },
      // [Verify] duration before publishing:
      // { q: "How long does a TEV study take?", a: "Usually 3–6 weeks, depending on project size and how quickly quotations and site data arrive." },
      {
        q: "Can a TEV study be done for an expansion?",
        a: "Yes. We assess the existing plant, the capacity gap and the incremental investment and returns.",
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
        key: "feasibility",
        img: img("1581092160562-40aa08e78837"),
        alt: "Market Feasibility Study",
      },
      {
        key: "schemes",
        label: "Government Schemes & Subsidy",
        img: img("1500382017468-9049fed747ef"),
        alt: "Government Schemes & Subsidy",
      },
    ],
  },

  // S16 · Discuss Your TEV Requirement
  form: {
    heading: "Discuss Your TEV Requirement",
    title: ["Discuss Your TEV", "Requirement"],
    text: "Share your project, capacity and lender. We will confirm the scope, documents needed and timeline.",
    button: "Discuss Your TEV Study",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

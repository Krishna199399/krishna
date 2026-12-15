// 03 · Market Feasibility Study: exact content from approved markdown document.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const feasibilityData: ServicePageData = {
  page: {
    key: "feasibility" as ServiceKey,
    slug: "market-feasibility-study",
    title: "Market Feasibility Study for Food Projects - C2Ex",
    description:
      "Check demand, competition, pricing and risk before you invest. C2Ex prepares market feasibility and pre-feasibility reports for food and beverage projects.",
    keywords: [
      "feasibility study",
      "feasibility report",
      "market feasibility study",
      "market feasibility analysis",
      "business feasibility study",
      "pre feasibility report",
      "market demand analysis",
      "project feasibility study",
      "feasibility study for food business",
    ],
    breadcrumb: ["Home", "Services", "Feasibility & Investment Planning", "Market Feasibility Study"],
    serviceType: "Market feasibility and pre-feasibility reports for food and beverage projects",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Feasibility & Investment Planning",
    h1: { top: "Market Feasibility Study", accent: "for Food & Manufacturing", tail: "Projects" },
    sub: "Know whether your product will sell — at what volume, price and margin — before you buy land or machinery. C2Ex delivers a clear go, refine or stop recommendation backed by market data.",
    proof: [
      "Demand, competition, pricing and channel analysis in one report",
      "Clear go / no-go inputs",
      "Feeds directly into your TEV and bankable DPR",
    ],
    primary: "Discuss Your Feasibility Study",
    secondary: "Download the Feasibility Checklist",
    // [Confirm] replace "#deliverables" with the PDF URL once the Feasibility Checklist file is provided.
    secondaryHref: "#deliverables",
    motifs: ["crate", "factory", "bean"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our Market Feasibility Study Services
  intro: {
    heading: "Our Market Feasibility Study Services",
    story: [
      "A market feasibility study tells you whether there is enough demand, at the right price, for the product you plan to make, in the place you plan to sell it. It answers three questions: ",
      { mark: "is this the right market to enter" },
      ", ",
      { mark: "is there real demand for the product" },
      ", and ",
    ],
    resolve: "what are the risks and barriers to entry?",
    richBody: [
      "C2Ex studies the target customers, competitors, price points, distribution routes and raw-material access for your project, then tests your sales plan against that evidence. You get a recommendation — proceed, change the plan, or stop — and the market assumptions your bank and investors will ask for. The engineering and financial depth belongs to a ",
      { text: "techno-economic feasibility study", to: "tev" },
      "; the full lender document is the ",
      { text: "bankable DPR", to: "dpr" },
      ".",
    ] as Rich,
  },

  // S4 · When Does a Business Need a Market Feasibility Study?
  who: {
    heading: "When Does a Business Need a Market Feasibility Study?",
    split: 4,
    items: [
      { icon: "factory", text: "Before investing in a new plant, product line or brand" },
      { icon: "crate", text: "Before entering a new state, city or export market" },
      { icon: "bean", text: "When a bank or investor questions your sales projections" },
      { icon: "carton", text: "Before franchising or adding a channel such as modern trade or e-commerce" },
      { icon: "bowl", text: "When two or three project options need comparing on market strength" },
    ],
  },

  // S5a · Key Areas Covered in a Market Feasibility Study
  categories: {
    heading: "Key Areas Covered in a Market Feasibility Study",
    split: 4,
    items: [
      {
        title: "Market Demand and Customer Assessment",
        icon: "bowl",
        img: img("1512621776951-a57141f2eefd"),
        alt: "Market Demand and Customer Assessment",
        text: ["Current and projected demand, target segments, buying frequency, pack and price preferences, and the demand–supply gap in your region."] as Rich,
      },
      {
        title: "Competitor and Pricing Analysis",
        icon: "jar",
        img: img("1604908176997-125f25cc6f3d"),
        alt: "Competitor and Pricing Analysis",
        text: ["Who sells what, at what price, through which channel, and where the gaps are, shown as a price ladder with your product on it."] as Rich,
      },
      {
        title: "Product and Market Potential",
        icon: "flask",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Product and Market Potential",
        text: ["Whether your product's features, claims and pack format match what buyers want, and realistic market share in years 1–3."] as Rich,
      },
      {
        title: "Sales and Revenue Opportunities",
        icon: "carton",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Sales and Revenue Opportunities",
        text: ["Channel mix, distributor and retailer margins, sales ramp-up and the revenue range the market can support."] as Rich,
      },
      {
        title: "Location, Raw Material and Route to Market",
        icon: "factory",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Location, Raw Material and Route to Market",
        text: ["Distance to raw material and buyers, logistics cost and state-level advantages."] as Rich,
      },
    ],
  },

  // S5b · Market Feasibility Study vs Business Feasibility Study
  comparison: {
    heading: "Market Feasibility Study vs Business Feasibility Study",
    split: 4,
    columns: ["Point", "Market feasibility", "Business / techno-economic feasibility"],
    rows: [
      {
        point: "Main question",
        left: "Will the product sell, at what volume and price?",
        right: "Can the project be built and run profitably?",
      },
      {
        point: "Focus",
        left: "Demand, customers, competitors, pricing, channels",
        right: "Technology, capacity, machinery, cost, returns",
      },
      {
        point: "Typical output",
        left: "Demand estimate, price range, go/no-go market view",
        right: "Project cost, IRR, payback, break-even",
      },
      {
        point: "Used for",
        left: "Early decision, investor pitch, input to DPR",
        right: "Bank appraisal, investment approval",
      },
    ],
    note: "Many projects start with a short desk-based pre-feasibility study (2–3 weeks) and move to a full study only if early signs are good.",
  },

  // S6 · Market Feasibility Study Process
  processSteps: {
    heading: "Market Feasibility Study Process",
    split: 3,
    steps: [
      { name: "Scope definition", text: ["product, location, target markets and the decision to make."] as Rich, width: 100 },
      {
        name: "Data collection",
        text: [
          "secondary research plus checks with buyers, distributors and suppliers through our ",
          { text: "market research team", to: "research" },
          ".",
        ] as Rich,
        width: 82,
      },
      { name: "Analysis", text: ["demand estimate, competition, pricing and channel economics."] as Rich, width: 64 },
      { name: "Risk assessment", text: ["what could reduce demand or margin, and how to reduce each risk."] as Rich, width: 44 },
      { name: "Recommendation and debrief", text: ["go, refine or stop, with next steps."] as Rich, width: 24 },
    ],
  },

  // S7 · What Does a Market Feasibility Report Include?
  deliverables: {
    heading: "What Does a Market Feasibility Report Include?",
    split: 4,
    label: "Market Feasibility Report",
    icon: "crate",
    items: [
      "Executive summary and recommendation",
      "Market size, growth and demand–supply gap",
      "Target customer profile",
      "Competitive landscape and price benchmarking",
      "Pricing strategy and positioning",
      "Location and distribution feasibility",
      "Sales forecast with assumptions",
      "SWOT and risk assessment",
      "Indicative investment and return range",
      "Debrief call with your team or lender",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Test your idea before you buy land or machinery.",
    button: "Discuss Your Feasibility Study",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC foods", icon: "jar" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "Fruits & vegetables", icon: "fruit" },
      { name: "Edible oils", icon: "drop" },
      { name: "Frozen foods", icon: "crate" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "A positive result moves straight into a ",
      { text: "techno-economic feasibility study", to: "tev" },
      ", ",
      { text: "bankable DPR", to: "dpr" },
      ", ",
      { text: "government scheme applications", to: "schemes" },
      " and ",
      { text: "plant setup", to: "plant" },
      ", handled by the same team. Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Your Feasibility Study?
  why: {
    heading: "Why Choose C2Ex for Your Feasibility Study?",
    split: 4,
    items: [
      "Food-industry focus: category margins, shelf life and distribution realities are built in.",
      "Real market data from primary checks, not only desk reports.",
      "An honest recommendation, including \"don't do it\" when the data says so.",
      "Assumptions that carry into your TEV, DPR and bank appraisal without rework.",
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
        q: "What is a market feasibility study?",
        a: "An assessment of whether a product can sell in a chosen market at a volume and price that makes the business viable, covering demand, customers, competition, pricing, distribution and risks.",
      },
      {
        q: "What is the difference between a feasibility study and a pre-feasibility study?",
        a: "A pre-feasibility study is a quicker, mostly desk-based screen. A full feasibility study adds primary research and detailed analysis, and is what lenders and investors rely on.",
      },
      {
        q: "What information do I need to provide?",
        a: "Your product idea, planned capacity, location, target markets and any data you have on buyers or competitors.",
      },
      // [Verify] duration before publishing:
      // { q: "How long does it take?", a: "Typically 3–6 weeks for a full study and 2–3 weeks for a pre-feasibility." },
      {
        q: "Will a bank accept a market feasibility report?",
        a: "Banks usually need a full DPR. The feasibility study provides its market section and demand assumptions.",
      },
      {
        q: "What does a feasibility study cost?",
        a: "It depends on product complexity, number of markets and primary research. We quote after a scoping call.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "tev",
        label: "Techno-Economic Feasibility",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Techno-Economic Feasibility",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
      {
        key: "research",
        label: "Market Research",
        img: img("1581092160562-40aa08e78837"),
        alt: "Market Research",
      },
    ],
  },

  // S16 · Discuss Your Market Feasibility Requirement
  form: {
    heading: "Discuss Your Market Feasibility Requirement",
    title: ["Discuss Your Market", "Feasibility Requirement"],
    text: "Tell us the product, location and target market. We will confirm scope, timeline and cost within one working day.",
    button: "Discuss Your Feasibility Study",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

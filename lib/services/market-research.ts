// 02 · Market Research & Market Survey: exact content from approved markdown document.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const marketResearchData: ServicePageData = {
  page: {
    key: "research" as ServiceKey,
    slug: "market-research-consultants-india",
    title: "Food & FMCG Market Research Company in India - C2Ex",
    description:
      "Market research and market surveys for food, beverage and FMCG businesses: market sizing, consumer research, competitor and pricing analysis. Talk to C2Ex.",
    keywords: [
      "market research companies in India",
      "market research company",
      "market survey company India",
      "market research agency India",
      "market research for startups",
      "product market research",
      "primary market research",
      "FMCG market research",
      "food industry market research",
    ],
    breadcrumb: ["Home", "Services", "Opportunity & Market Research", "Market Research & Market Survey"],
    serviceType: "Market research and market surveys for food, beverage and FMCG businesses",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Opportunity & Market Research",
    h1: { top: "Food & FMCG Market Research", accent: "and Market Survey", tail: "in India" },
    sub: "Get market evidence before you invest or launch. C2Ex sizes your market, surveys buyers and distributors, and benchmarks competitors and prices for food, beverage, dairy and nutraceutical products.",
    proof: [
      "Primary surveys + secondary research",
      "Food technologists read the data, not just analysts",
      "Findings tied to product, pricing and plant decisions",
    ],
    primary: "Discuss Your Research Need",
    secondary: "WhatsApp an Expert",
    motifs: ["bowl", "carton", "flask"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    logos: [],
  },

  // S3 · Our Market Research Services
  intro: {
    heading: "Our Market Research Services",
    story: [
      "C2Ex is a market research company that works only in food, beverage, FMCG, dairy, nutraceutical and agri sectors. Our researchers know how products move from ",
      { mark: "factory to distributor to shelf" },
      ", what drives ",
      { mark: "shelf price" },
      ", and ",
    ],
    resolve: "which claims buyers trust.",
    richBody: [
      "Each study is designed around a business decision — which product to launch, which market to enter, what price to set — so you get findings you can act on. Market research establishes the evidence; a ",
      { text: "market feasibility study", to: "feasibility" },
      " then uses it to judge whether a specific project is viable.",
    ] as Rich,
  },

  // S4 · Market Research for Startups, Investors and Manufacturers
  who: {
    heading: "Market Research for Startups, Investors and Manufacturers",
    split: 4,
    items: [
      {
        icon: "bean",
        text: "Startup / first-time founder",
        question: "Is there room for my product?",
        detail: "Category scan, consumer survey, competitor price ladder",
      },
      {
        icon: "crate",
        text: "Investor / lender",
        question: "Is the demand in this project realistic?",
        detail: "Market sizing, demand validation, buyer interviews",
      },
      {
        icon: "factory",
        text: "Existing manufacturer",
        question: "Which new product or market should we add?",
        detail: "Category trends, distributor survey, export scan",
      },
      {
        icon: "carton",
        text: "Exporter",
        question: "Which country and buyer segment fits?",
        detail: "Import data, buyer requirements, compliance needs",
      },
    ],
  },

  // S5a · Types of Market Research We Undertake
  categories: {
    heading: "Types of Market Research We Undertake",
    split: 4,
    items: [
      {
        title: "Industry and Market Assessment",
        icon: "factory",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Industry and Market Assessment",
        text: ["Market size, growth, demand–supply gaps, regional demand, trade flows and regulatory trends for your category."] as Rich,
      },
      {
        title: "Consumer and Customer Research",
        icon: "bowl",
        img: img("1512621776951-a57141f2eefd"),
        alt: "Consumer and Customer Research",
        text: ["Surveys and interviews with consumers, retailers, HoReCa buyers and distributors on needs, buying behaviour, pack sizes and willingness to pay."] as Rich,
      },
      {
        title: "Competitor Research",
        icon: "crate",
        img: img("1604908176997-125f25cc6f3d"),
        alt: "Competitor Research",
        text: ["Competitor mapping, product and pack benchmarking, price ladders, channel presence and positioning gaps."] as Rich,
      },
      {
        title: "Product and Category Research",
        icon: "flask",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Product and Category Research",
        text: [
          "Concept tests, claim and ingredient trends, pack preferences and sensory feedback that feed into ",
          { text: "food product development", to: "npd" },
          ".",
        ] as Rich,
      },
      {
        title: "Pricing and Distribution Research",
        icon: "carton",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Pricing and Distribution Research",
        text: ["Trade margins, distributor terms, modern trade and e-commerce listing needs, and route-to-market options."] as Rich,
      },
    ],
  },

  // S5b · Our Market Research Methodology
  factors: {
    heading: "Our Market Research Methodology",
    split: 2,
    items: [
      {
        icon: "bowl",
        title: "Primary Research",
        text: "Structured questionnaires, phone and field surveys, and in-depth interviews with distributors, retailers, institutional buyers and suppliers. Sample size is set by the decision and the budget.",
      },
      {
        icon: "crate",
        title: "Secondary Research",
        text: "Government statistics, industry reports, trade data, company filings, e-commerce listings and scheme data.",
      },
      {
        icon: "flask",
        title: "Data Analysis and Market Validation",
        text: "Primary findings cross-checked against secondary data; market estimates built on stated assumptions, with weak evidence flagged.",
      },
    ],
  },

  // S5c · Why Market Research Matters for Business Decisions
  decisionImpact: {
    heading: "Why Market Research Matters for Business Decisions",
    split: 4,
    text: [
      "Good research changes what you build. It can shift a product from a 1 kg pack to a 200 g pack, move a launch from modern trade to HoReCa, or show that a crowded category needs a functional claim to stand out. It validates ideas before launch, sets prices on real demand, and gives banks and investors evidence behind the demand figures in your ",
      { text: "techno-economic feasibility study", to: "tev" },
      " and DPR.",
    ] as Rich,
  },

  // S6 · How Our Market Research Process Works
  processSteps: {
    heading: "How Our Market Research Process Works",
    split: 3,
    steps: [
      { name: "Objective setting", text: ["the decision the research must support."] as Rich, width: 100 },
      { name: "Research design", text: ["questions, sample plan, geography and timeline."] as Rich, width: 82 },
      { name: "Data collection", text: ["primary surveys and secondary research."] as Rich, width: 64 },
      { name: "Analysis", text: ["market estimates, segmentation, competitor and price analysis."] as Rich, width: 44 },
      { name: "Report and debrief", text: ["findings, recommendations and a walk-through with your team."] as Rich, width: 24 },
    ],
  },

  // S7 · Key Components of a Market Research Report
  deliverables: {
    heading: "Key Components of a Market Research Report",
    split: 4,
    label: "Market Research Report",
    icon: "bowl",
    items: [
      "Executive summary answering your business question",
      "Market size and growth estimate with assumptions",
      "Customer and consumer insights",
      "Competitor landscape and price benchmark",
      "Distribution and channel analysis",
      "Opportunities, risks and next steps",
      "Questionnaire and data summary (annexure)",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Need evidence before you launch or invest?",
    accent: "Get a research plan with scope and cost.",
    button: "Discuss Your Research Need",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC foods", icon: "jar" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery & confectionery", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "Fruits & vegetables", icon: "fruit" },
      { name: "Edible oils", icon: "drop" },
      { name: "Frozen foods", icon: "crate" },
      { name: "Organic foods", icon: "leaf" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 3,
    text: [
      "Research feeds every later stage: ",
      { text: "business opportunity identification", to: "opportunity" },
      ", ",
      { text: "market feasibility", to: "feasibility" },
      ", ",
      { text: "product development", to: "npd" },
      " and the ",
      { text: "bankable DPR", to: "dpr" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Market Research?
  why: {
    heading: "Why Choose C2Ex for Market Research?",
    split: 4,
    items: [
      "Food-sector specialists: the people designing the survey understand processing, packaging and shelf life.",
      "Primary research with real buyers and distributors, not only desk reports.",
      "Plain-language reports tied to a decision, with no jargon.",
      "Findings flow straight into feasibility, DPR and product development.",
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
        q: "What is the difference between primary and secondary market research?",
        a: "Primary research collects new data directly from consumers, buyers or suppliers through surveys and interviews. Secondary research uses existing data such as government statistics, trade data and industry reports. Most decisions need both.",
      },
      {
        q: "How much does market research cost in India?",
        a: "It depends on the number of cities, sample size and depth of analysis. A focused desk study costs far less than a multi-city field survey. We quote after a short scoping call.",
      },
      // [Verify] sample size & duration ranges before publishing:
      // { q: "What sample size do you use?", a: "It depends on the decision and the segments to compare. Consumer surveys often use a few hundred responses; trade research may use 30–60 in-depth interviews." },
      // { q: "How long does a market research study take?", a: "Usually 3–6 weeks, depending on geography and primary research." },
      {
        q: "Is market research the same as a feasibility study?",
        a: "No. Market research gathers evidence on demand, customers and competitors. A feasibility study uses that evidence to judge whether a specific project can succeed.",
      },
      {
        q: "Do you research export markets?",
        a: "Yes, including import data, buyer requirements and target-country compliance.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "feasibility",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Market Feasibility Study",
      },
      {
        key: "opportunity",
        img: img("1574323347407-f5e1ad6d020b"),
        alt: "Business Opportunity Identification",
      },
      {
        key: "npd",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Food Product Development",
      },
    ],
  },

  // S16 · Discuss Your Market Research Requirement
  form: {
    heading: "Discuss Your Market Research Requirement",
    title: ["Discuss Your Market", "Research Requirement"],
    text: "Share your product, target market and the decision you need to make. We will propose a research plan with scope, timeline and cost.",
    button: "Discuss Your Research Need",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

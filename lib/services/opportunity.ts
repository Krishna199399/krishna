// 01 · Business Opportunity Identification: final page content (from the approved content document).
// Edit copy here; the page components only handle layout and motion.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData, ShowcaseConfig } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const page = {
  key: "opportunity" as ServiceKey,
  slug: "identification-on-new-business-opportunity",
  title: "Food Business Opportunity Identification - C2Ex",
  description:
    "Find a food, beverage or agri business that fits your budget, raw material and market. C2Ex screens and validates ideas before you invest. Book a call.",
  keywords: [
    "business opportunity identification", "food business ideas", "agri business ideas",
    "food processing business ideas", "profitable food business ideas",
    "new business opportunities in India", "business idea validation",
  ],
  breadcrumb: ["Home", "Services", "Research & Opportunity", "Business Opportunity Identification"],
  serviceType: "Food & agri business opportunity identification",
  searchSummary:
    "Service page for C2Ex Consulting's food and agri business opportunity identification in India. Visitors explore an interactive decision lens narrowing food business ideas by investment, demand and raw material fit, compare opportunities by investment range, follow the five-step validation process and send a qualified enquiry. Warm paper background with hand-drawn food line art and food photography.",
};

// S1
export const hero = {
  eyebrow: "Research & Opportunity",
  h1: { top: "Food & Agri Business", accent: "Opportunity Identification", tail: "in India" },
  sub: "Not sure which food business to start? We match your investment, location and raw-material access to food processing, beverage and agri opportunities with real demand, then validate the best one before you commit.",
  // [Verify] "20+ years of combined industry experience" before going live.
  proof: [
    "Food technologists and project managers in-house",
    "From idea to DPR and plant setup with one team",
  ],
  primary: "Discuss Your Business Idea",
  secondary: "WhatsApp an Expert",
};

// Hero illustration: an example screening run. Illustrative only, not client data.
export const board = {
  profile: ["₹50 lakh budget", "Karnataka", "Millet belt nearby"],
  phases: ["Long list", "Screening", "Shortlist", "Recommendation"],
  options: [
    { name: "Juice / RTD line", icon: "bottle", score: 41, note: "Over budget" },
    { name: "Millet snacks", icon: "wheat", score: 88, note: "" },
    { name: "Frozen foods", icon: "crate", score: 38, note: "Cold-chain cost" },
    { name: "Spice blends", icon: "chili", score: 81, note: "" },
    { name: "Essential oils", icon: "drop", score: 46, note: "No crop nearby" },
    { name: "Paneer & curd", icon: "carton", score: 76, note: "" },
    { name: "Pickles & sauces", icon: "jar", score: 58, note: "Crowded market" },
    { name: "Flour mill", icon: "factory", score: 52, note: "Thin margin" },
    { name: "Dehydrated fruit", icon: "citrus", score: 63, note: "Seasonal supply" },
    { name: "Protein blends", icon: "flask", score: 55, note: "Compliance load" },
  ] as { name: string; icon: MotifName; score: number; note: string }[],
  next: "next, a feasibility study",
  caption: "Illustrative screening for an example investor profile.",
};

// S2: add approved logos as { src: asset("clients/x.png"), alt: "…" }. The logo row stays hidden while empty.
export const clients = {
  heading: "Clients We Work With",
  text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
  logos: [] as { src: string; alt: string }[],
};

// S3
export const intro = {
  heading: "Our Services – Food Business Opportunity Identification",
  lead: "Most new food ventures fail on the choice of business, not on execution.",
  story: [
    "An investor picks a product because it is popular, then finds ",
    { mark: "the raw material is seasonal" }, ", ", { mark: "the market is crowded" }, ", or ", { mark: "the plant costs twice the plan" },
    ". ",
  ] as (string | { mark: string })[],
  resolve: "C2Ex prevents that.",
  body:
    "We start with your investment range, land or location, skills and goals, and work out which food, beverage, nutraceutical or agri-processing businesses fit. We then screen each option on demand, competition, raw materials, investment and margin, and hand you a shortlist with a clear recommendation and the next study to run.",
};

// S4
export const who = {
  heading: "Who Should Explore a New Business Opportunity?",
  items: [
    { icon: "bean", text: "First-time entrepreneurs and NRIs planning to invest in India" },
    { icon: "wheat", text: "Farmers, FPOs and landowners who want to process their own produce" },
    { icon: "factory", text: "Existing manufacturers looking for a new product line or diversification" },
    { icon: "crate", text: "Investors comparing several food sectors before committing capital" },
  ] as { icon: MotifName; text: string }[],
};

// S5a
export const categories = {
  heading: "Food Manufacturing Business Opportunities Across Categories",
  items: [
    {
      title: "Food Processing Opportunities", icon: "bowl",
      img: img("1596040033229-a9821ebd058d"), alt: "Spices and seasonings ready for processing",
      text: ["Ready-to-eat and ready-to-cook foods, frozen snacks, bakery, spice blends, millet products, pickles and sauces — branded products with repeat demand. See ", { text: "RTE & RTC plant setup", to: "rte" }, "."] as Rich,
    },
    {
      title: "Beverage and FMCG Opportunities", icon: "bottle",
      img: img("1622597467836-f3285f2131b8"), alt: "Row of cold-pressed juices in glass jars",
      text: ["Juices, functional drinks, flavoured milk, plant-based drinks and packaged snacks. Margins depend heavily on packaging format, cold chain and distribution reach."] as Rich,
    },
    {
      title: "Agriculture-based Business Opportunities", icon: "wheat",
      img: img("1500382017468-9049fed747ef"), alt: "Farmland ready for harvest",
      text: ["Primary processing (flour, dal, rice, spices, dehydration), essential oils and crop-based value addition, suited to FPOs, landowners and investors near a raw-material belt. See ", { text: "agricultural value addition", to: "agri" }, "."] as Rich,
    },
    {
      title: "Nutraceutical and Functional Foods", icon: "flask",
      img: img("1579722821273-0f6c7d44362f"), alt: "Functional food ingredients",
      text: ["Protein blends, herbal extracts, fortified foods and supplements, where formulation and compliance decide success."] as Rich,
    },
  ] as { title: string; icon: MotifName; img: string; alt: string; text: Rich }[],
};

// S5b
export const factors = {
  heading: "How to Identify the Right Business Opportunity",
  intro: "We test every idea against four factors before we recommend it.",
  items: [
    { icon: "bowl", title: "Market Demand and Competition", text: "Category size, growth, buyer segments, leading competitors and price points — whether there is room for a new brand." },
    { icon: "wheat", title: "Raw Material Availability", text: "Local supply, seasonality, price swings and quality — these decide plant utilisation and cost." },
    { icon: "factory", title: "Investment and Infrastructure Requirements", text: "Plant, machinery, utilities and working capital — keeping the idea within your budget." },
    { icon: "crate", title: "Regional and Export Potential", text: "State incentives, One District One Product items and export demand — the subsidy and market upside." },
  ] as { icon: MotifName; title: string; text: string }[],
};

// S5c
export const investment = {
  heading: "Business Opportunities by Investment Capacity",
  columns: ["Investment range", "Typical opportunities", "Who it suits"],
  tiers: [
    { range: "Under ₹25 lakh", ops: "Spice grinding, small bakery, pickles, batter, millet snacks", who: "First-time founders, SHGs, micro units" },
    { range: "₹25 lakh–₹1 crore", ops: "RTC mixes, small dairy (paneer, curd), dehydration, essential-oil distillation", who: "MSMEs, FPOs" },
    { range: "₹1–5 crore", ops: "Juice/RTD line, frozen foods, flour or dal mill, retort meals", who: "Established investors" },
    { range: "Above ₹5 crore", ops: "Large dairy, milk powder, multi-line food parks, export units", who: "Corporates, investor groups" },
  ],
  note: ["Ranges are indicative. The exact figure comes from a ", { text: "techno-economic feasibility study", to: "tev" }, "."] as Rich,
};

// S6
export const processSteps = {
  heading: "How C2Ex Evaluates and Validates Business Ideas",
  steps: [
    { name: "Discovery call", text: ["budget, location, land, skills, risk appetite and goals."] as Rich, count: "Your profile", width: 100 },
    { name: "Long list", text: ["8–12 options that fit your profile."] as Rich, count: "8–12 options", width: 84 },
    { name: "Screening", text: ["each option scored on demand, competition, raw material, investment and margin."] as Rich, count: "Scored on 5 factors", width: 66 },
    { name: "Validation", text: ["desk research plus checks with buyers, distributors or suppliers for the top 2–3 ideas, using our ", { text: "market research team", to: "research" }, "."] as Rich, count: "Top 2–3", width: 40 },
    { name: "Recommendation", text: ["one preferred opportunity, its risks, and the next step — usually a ", { text: "market feasibility study", to: "feasibility" }, " or a ", { text: "bankable DPR", to: "dpr" }, "."] as Rich, count: "1 opportunity", width: 18 },
  ],
};

// S7
export const deliverables = {
  heading: "Key Deliverables – From Business Idea to Project Planning",
  items: [
    "Opportunity shortlist with scores for each option",
    "Preliminary assessment of the top opportunity: market, raw material, indicative investment, margin drivers",
    "Applicable government schemes for your profile and state",
    "Risk list with how to reduce each risk",
    "Recommended next study and project roadmap",
  ],
};

// S8
export const midCta = { text: "Have a budget but no fixed idea?", accent: "Get a shortlist built around you.", button: "Discuss Your Business Idea" };

// S9
export const industries = {
  heading: "Industries We Serve",
  items: [
    { name: "Food processing", icon: "bowl" }, { name: "RTE & RTC foods", icon: "jar" },
    { name: "Beverages", icon: "bottle" }, { name: "Dairy", icon: "carton" },
    { name: "Bakery", icon: "wheat" }, { name: "Spices & seasonings", icon: "chili" },
    { name: "Fruits & vegetables", icon: "fruit" }, { name: "Edible oils", icon: "drop" },
    { name: "Frozen foods", icon: "crate" }, { name: "Nutraceuticals", icon: "flask" },
    { name: "Essential oils", icon: "leaf" }, { name: "Agri-processing", icon: "factory" },
  ] as { name: string; icon: MotifName }[],
};

// S10
export const expertise = {
  heading: "Our Expertise – End-to-End Consulting Services",
  text: "Opportunity identification is the first step. Once the idea is fixed, the same team carries it through research, reports, product, plant and approvals, so nothing is lost between stages. Explore all our services:",
};

// S11
export const why = {
  heading: "Why Choose C2Ex for Opportunity Identification?",
  items: [
    "We recommend against ideas that do not fit, even if it means a smaller engagement.",
    "Food technologists and project engineers check technical reality, not just market charts.",
    "Central and state scheme knowledge makes subsidy fit part of the choice.",
    "One team carries the chosen idea through DPR, approvals and plant setup.",
  ],
};

// S12: publish only once an approved case study exists. Leave empty to hide the section.
export const caseStudies: { title: string; profile: string; compared: string; chosen: string; outcome: string }[] = [];

// S13: show only verified figures. Leave empty to hide the section.
export const numbers: { value: string; label: string }[] = [];

// S14
export const faqs = {
  heading: "Frequently Asked Questions",
  items: [
    { q: "How do I find the right food business to start in India?", a: "Match the business to your budget, location and raw-material access first, then check demand and competition. A structured screening of 8–12 options usually narrows it to one or two strong choices." },
    { q: "Which food processing business is most profitable?", a: "There is no single answer. Margins depend on product, scale, branding and raw-material cost. Value-added categories such as RTC mixes, spice blends and dairy products often earn better margins than commodity processing, but only when demand and sourcing fit." },
    { q: "What information do you need from me?", a: "Your investment range, preferred location or land, raw materials you can access, your experience, and whether you want a domestic or export business." },
    // [Verify] duration before going live:
    // { q: "How long does opportunity identification take?", a: "Typically 2–4 weeks, depending on how many options are validated with primary research." },
    { q: "What happens after an opportunity is selected?", a: "Usually a market feasibility study or a DPR, followed by scheme applications and plant setup." },
    { q: "Can farmers and FPOs use this service?", a: "Yes. We often help FPOs and landowners choose a processing business based on the crops they already grow." },
  ],
};

export const showcase: ShowcaseConfig = {
  mode: "radar",
  contextPills: ["₹50 lakh budget", "Karnataka", "Millet belt nearby"],
  phases: ["Explore", "Stress-test", "Shortlist", "Recommend"],
  constellation: [
    { label: "Millet snacks", icon: "wheat", tag: "High local fit" },
    { label: "Spice blends", icon: "chili", tag: "Repeat demand" },
    { label: "Paneer & curd", icon: "carton", tag: "Daily pull" },
    { label: "Dehydrated fruit", icon: "citrus" },
    { label: "Pickles & sauces", icon: "jar" },
    { label: "Protein blends", icon: "flask" },
  ],
  radar: {
    axes: ["Market demand", "Raw material", "Capex fit", "Margin potential", "Scheme upside"],
    scores: [88, 92, 85, 84, 90],
    tradeoffs: [
      { label: "Frozen foods", reason: "Cold-chain cost exceeds budget" },
      { label: "Juice / RTD line", reason: "Line capex over ₹50L" },
      { label: "Essential oils", reason: "Crop unavailable nearby" },
    ],
  },
  shortlist: [
    {
      title: "Millet snacks",
      tag: "Top local crop match",
      img: img("1509440159596-0249088772ff"),
      alt: "Grain and millet food processing",
      icon: "wheat",
    },
    {
      title: "Spice blends",
      tag: "Strong brandable margin",
      img: img("1596040033229-a9821ebd058d"),
      alt: "Spices and seasonings",
      icon: "chili",
    },
    {
      title: "Paneer & curd",
      tag: "Consistent regional pull",
      img: img("1550583724-b2692b85b150"),
      alt: "Fresh dairy processing",
      icon: "carton",
    },
  ],
  spotlight: {
    badge: "Recommended Direction",
    title: "Value-Added Millet Snacks",
    metric: "Fits ₹50L capex · PMFME eligible",
    img: img("1574323347407-f5e1ad6d020b"),
    alt: "Raw grain and millet snacks production",
    summary: "Strongest match across local millet sourcing, regional retail demand, and modular extrusion/roasting capex.",
    pathway: ["Opportunity fit", "Feasibility study", "Bankable DPR"],
  },
  caption: "Illustrative visual walkthrough for an example investor profile.",
};

// S15
export const related = {
  eyebrow: "Next in your project",
  heading: "Related Services",
  intro: "Once you pick the right opportunity, these engagements carry it cleanly from market validation to execution.",
  items: [
    {
      key: "research",
      img: img("1581092160562-40aa08e78837"),
      alt: "Market research and analysis",
      stage: "Next logical step · Validation",
      whyNext: "Confirm real buyer pull, distributor margins, and competitive pricing before locking capex.",
      text: "Size the market, map competitors and talk to buyers before you commit.",
    },
    {
      key: "feasibility",
      img: img("1486406146926-c627a92ad1ab"),
      alt: "Planning a food business",
      stage: "Stage 02 · Viability",
      whyNext: "Pressure-test capacity, unit economics, and break-even timelines for the shortlisted business.",
      text: "Test whether the chosen product can sell at the volume and price your plan needs.",
    },
    {
      key: "agri",
      img: img("1509440159596-0249088772ff"),
      alt: "Grain and bakery products",
      stage: "Sector pathway · Crop value",
      whyNext: "Ideal if you already control farm produce or FPO supply and want higher-margin SKUs.",
      text: "Turn the crops you already grow into higher-value processed products.",
    },
  ] as { key: ServiceKey; img: string; alt: string; text: string; stage?: string; whyNext?: string }[],
};

// S16
export const form = {
  eyebrow: "Start with an honest view",
  noteLabel: "A short note about your idea",
  heading: "Discuss Your Business Idea",
  text: "Tell us your budget, location and what you want to build. Our team will call within one working day with an honest view of where to start.",
  stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
  investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
  timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
  replyNote: "Our team replies within one working day.",
};

export const opportunityData: ServicePageData = {
  page,
  hero,
  showcase,
  clients,
  intro,
  who,
  categories,
  factors,
  investment: {
    ...investment,
    columns: investment.columns as [string, string, string],
  },
  processSteps,
  deliverables: {
    ...deliverables,
    label: "Opportunity report",
    icon: "bean",
  },
  midCta,
  industries,
  expertise,
  why,
  caseStudies,
  numbers,
  faqs: {
    ...faqs,
    eyebrow: "Questions investors ask",
    title: ["Frequently Asked", "Questions"],
  },
  related,
  form,
};

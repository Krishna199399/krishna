// 22 · Plant Expansion & Capacity Enhancement: exact content from approved markdown document.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const expansionData: ServicePageData = {
  page: {
    key: "expansion" as ServiceKey,
    slug: "plant-expansion",
    title: "Food Plant Expansion & Capacity Enhancement - C2Ex",
    description:
      "Grow output without a new factory: bottleneck study, line balancing, new lines, layout re-design, machinery upgrades, licence changes and expansion funding.",
    keywords: [
      "food plant expansion",
      "capacity enhancement",
      "production capacity increase",
      "food factory expansion",
      "add new production line",
      "plant debottlenecking",
      "brownfield food plant",
      "expansion DPR",
      "food plant upgrade",
    ],
    breadcrumb: ["Home", "Services", "Growth, Expansion & Optimization", "Plant Expansion & Capacity Enhancement"],
    serviceType: "Food plant expansion and capacity enhancement consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Growth, Expansion & Optimization · For running plants",
    h1: { top: "Food Plant Expansion", accent: "& Capacity Enhancement" },
    sub: "Get more output from the plant you already run, or add the next line without stopping production. C2Ex finds the real bottleneck, plans the cheapest route to your target capacity and manages the change.",
    proof: [
      "Bottleneck study before any capex",
      "Expansions planned around running production",
      "Expansion DPR and funding support",
    ],
    primary: "Plan Your Expansion",
    secondary: "WhatsApp an Expert",
    motifs: ["crate", "factory", "gear"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · When Your Plant Can't Keep Up with Demand
  intro: {
    heading: "When Your Plant Can't Keep Up with Demand",
    story: [
      "Orders are growing but the plant is stuck: ",
      { mark: "overtime is permanent" },
      ", ",
      { mark: "one machine holds up the whole line" },
      ", and the obvious answer seems to be a bigger factory. ",
    ],
    resolve: "Often it isn't.",
    richBody: [
      "Many plants can gain significant output by fixing one bottleneck, rebalancing a line or adding a shift-friendly layout, before spending on new buildings. When a new line or site really is needed, it should be planned around current production, licences and cash flow. C2Ex studies your plant, compares the options with numbers, and executes the one that pays back fastest.",
    ] as Rich,
  },

  // S4 · Signs Your Plant Is Ready to Expand
  who: {
    heading: "Signs Your Plant Is Ready to Expand",
    split: 4,
    items: [
      { icon: "gear", text: "Utilisation above roughly 80% for months" },
      { icon: "crate", text: "Orders refused or delayed" },
      { icon: "factory", text: "Permanent overtime" },
      { icon: "carton", text: "A buyer asking for volumes or certifications you can't meet" },
      { icon: "jar", text: "Plans for a new product or pack format" },
      { icon: "bowl", text: "Moving from contract manufacturing to your own line" },
    ],
  },

  // S5a · Debottleneck, Add a Line or Build New?
  // [Costs and timelines are indicative; confirm ranges with the team.]
  routeMatrix: {
    heading: "Debottleneck, Add a Line or Build New?",
    split: 4,
    columns: ["Route", "When it fits", "Typical cost and time"],
    items: [
      {
        route: "Debottlenecking",
        fits: "One step limits the line",
        costTime: ["Low; weeks"] as Rich,
        level: 22,
        icon: "gear",
        img: img("1581092160607-ee22621dd758"),
        alt: "Debottlenecking",
      },
      {
        route: "Line balancing and automation",
        fits: "Labour-heavy steps, uneven flow",
        costTime: ["Low–medium; 1–3 months"] as Rich,
        level: 42,
        icon: "flask",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Line balancing and automation",
      },
      {
        route: "New line in existing building",
        fits: "Space and utilities available",
        costTime: ["Medium; 3–8 months"] as Rich,
        level: 62,
        icon: "crate",
        img: img("1565608087341-404b25492fee"),
        alt: "New line in existing building",
      },
      {
        route: "Brownfield extension",
        fits: "More space needed on the same site",
        costTime: ["Medium–high; 6–12 months"] as Rich,
        level: 82,
        icon: "factory",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Brownfield extension",
      },
      {
        route: "New plant (greenfield)",
        fits: "Site is maxed out or market moved",
        costTime: ["High; see ", { text: "turnkey execution", to: "turnkey" }] as Rich,
        level: 100,
        icon: "bean",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "New plant (greenfield)",
      },
    ],
  },

  // S5b · Our Plant Expansion Services
  partnerServices: {
    heading: "Our Plant Expansion Services",
    split: 2,
    items: [
      {
        icon: "crate",
        title: "Capacity and Bottleneck Study",
        text: "Measure actual throughput per step, downtime, changeovers and yield to find what really limits output.",
      },
      {
        icon: "flask",
        title: "Line Balancing and Process Improvement",
        // [final URL of page 23]
        text: [
          "Rebalance steps, cut changeovers and losses. See ",
          { text: "process optimisation", to: "optimisation" },
          ".",
        ] as Rich,
      },
      {
        icon: "factory",
        title: "Layout Re-design and Utilities",
        text: "New flow, hygiene zoning and utility upgrades (steam, power, refrigeration, water, ETP) sized for the new capacity.",
      },
      {
        icon: "gear",
        title: "Machinery Upgrade and New Lines",
        text: [
          "Specifications, vendor evaluation, ",
          { text: "custom machines", to: "machine" },
          ", installation planned around running shifts.",
        ] as Rich,
      },
      {
        icon: "leaf",
        title: "Expansion DPR and Funding",
        text: [
          { text: "Expansion DPR", to: "dpr" },
          " for term loans; ",
          { text: "schemes", to: "schemes" },
          " that support expansion and modernisation.",
        ] as Rich,
      },
      {
        icon: "carton",
        title: "Licence and Certification Updates",
        text: [
          "FSSAI licence modification, pollution consent, factory licence and buyer audits for the new capacity. See ",
          { text: "certifications", to: "certification" },
          ".",
        ] as Rich,
      },
    ],
  },

  // S6 · Plant Expansion Process
  processSteps: {
    heading: "Plant Expansion Process",
    split: 2,
    steps: [
      { name: "Plant visit and data collection", text: ["output, downtime, layout and utilities."] as Rich, width: 100 },
      { name: "Bottleneck analysis", text: ["where capacity is lost."] as Rich, width: 84 },
      { name: "Options and payback", text: ["routes compared on cost, time and risk."] as Rich, width: 68 },
      { name: "Expansion plan and DPR", text: ["chosen route, budget and funding."] as Rich, width: 52 },
      { name: "Execution", text: ["procurement, installation and approvals with minimum disruption."] as Rich, width: 36 },
      { name: "Ramp-up", text: ["trials, SOP updates, training and capacity verification."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "crate",
    items: [
      "Capacity and bottleneck report",
      "Options comparison with payback",
      "Revised layout",
      "Machinery and utility specifications",
      "Expansion DPR",
      "Licence change checklist",
      "Ramp-up plan",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Share your current output and target capacity.",
    accent: "We'll tell you whether you need a fix, a line or a new plant.",
    button: "Plan Your Expansion",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Food processing", icon: "bowl" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery & snacks", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Essential oils", icon: "drop" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise
  expertise: {
    heading: "Our Expertise",
    split: 1,
    text: [
      "Expansion projects draw on ",
      { text: "process optimisation", to: "optimisation" },
      ", ",
      { text: "machine customisation", to: "machine" },
      ", the ",
      { text: "expansion DPR", to: "dpr" },
      ", ",
      { text: "schemes", to: "schemes" },
      " and ",
      { text: "certifications", to: "certification" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Plant Expansion?
  why: {
    heading: "Why Choose C2Ex for Plant Expansion?",
    split: 3,
    items: [
      "We study before we spend: capex only where the data shows it pays",
      "Plans built around running production, so you don't lose orders during the change",
      "Process, engineering, finance and compliance in one team",
      "Vendor-neutral machinery advice",
    ],
  },

  // S12 · Case Study
  // [Add one real expansion project: before/after output, cost, payback, downtime. Verify + client permission. Leave the section out until one is ready.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "How do I increase production capacity in my food plant?",
        a: "Start with a bottleneck study. Fixing the slowest step, balancing the line or cutting changeovers often adds output before any new machine is needed.",
      },
      {
        q: "Should I expand my existing plant or build a new one?",
        a: "Expand while space, utilities and licences allow; build new when the site is maxed out or a new market needs a different location. Compare both on cost and payback.",
      },
      {
        q: "Can expansion be done without stopping production?",
        a: "Usually yes, with phased installation, weekend or shutdown windows and temporary flows.",
      },
      {
        q: "Do I need a new FSSAI licence when I expand?",
        a: "Typically you modify the existing licence for new capacity or products; larger changes may move you to a different licence category.",
      },
      {
        q: "Is funding available for plant expansion?",
        a: "Term loans and some schemes support expansion and modernisation; an expansion DPR supports the application.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "optimisation",
        label: "Process Optimisation",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Process Optimisation",
      },
      {
        key: "machine",
        label: "Machine Customisation",
        img: img("1581092160607-ee22621dd758"),
        alt: "Machine Customisation",
      },
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1486406146926-c627a92ad1ab"),
        alt: "Bankable DPR",
      },
    ],
  },

  // S16 · Grow Output Without Guesswork
  form: {
    heading: "Grow Output Without Guesswork",
    title: ["Grow Output", "Without Guesswork"],
    text: "Tell us your product, current output, target capacity and timeline.",
    button: "Plan Your Expansion",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

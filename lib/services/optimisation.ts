// 23 · Manufacturing Process Improvement & Optimisation: exact content from approved markdown document.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const optimisationData: ServicePageData = {
  page: {
    key: "optimisation" as ServiceKey,
    slug: "manufacturing-optimisation",
    title: "Manufacturing Process Optimisation – Yield, Cost & Waste - C2Ex",
    description:
      "Cut waste, raise yield and lower cost per kg in your running food plant: yield and loss audits, energy savings, line efficiency (OEE), quality consistency and SOPs.",
    keywords: [
      "food process optimisation",
      "process optimization food industry",
      "yield improvement",
      "reduce production cost food plant",
      "food waste reduction",
      "OEE food manufacturing",
      "energy saving food processing",
      "food manufacturing efficiency",
    ],
    breadcrumb: [
      "Home",
      "Services",
      "Growth, Expansion & Optimization",
      "Manufacturing Process Improvement & Optimisation",
    ],
    serviceType: "Manufacturing Process Improvement & Optimisation",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Growth, Expansion & Optimization · For running plants",
    h1: { top: "Manufacturing", accent: "Process Improvement", tail: "& Optimisation" },
    sub: "Make more saleable product from the same raw material, energy and hours. C2Ex audits your line, finds where yield, time and money are lost, and fixes it with measured results.",
    proof: [
      "Yield and loss audit on your own data",
      "Food technologists and engineers on the floor",
      "Results tracked before and after",
    ],
    primary: "Book a Plant Audit",
    secondary: "WhatsApp an Expert",
    motifs: ["gear", "crate", "factory"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Where Your Margin Is Leaking
  intro: {
    heading: "Where Your Margin Is Leaking",
    story: [
      "In most food plants the loss is not in one place. A little ",
      { mark: "yield is lost at peeling or trimming" },
      ", some at overfilling, some in rework, some as ",
      { mark: "energy wasted on steam and refrigeration" },
      ", and ",
    ],
    resolve: "hours go to changeovers and breakdowns.",
    richBody: [
      "Each looks small; together they decide whether the plant makes money. C2Ex measures every step of your process, ranks the losses by value, and fixes the biggest ones first: process parameters, line flow, equipment settings, SOPs and operator training.",
    ] as Rich,
  },

  // S5a · What We Optimise
  componentCards: {
    heading: "What We Optimise",
    split: 2,
    items: [
      {
        icon: "crate",
        title: "Yield and Raw-material Losses",
        text: "Mass balance per step, trimming and processing losses, overfilling and rework.",
      },
      {
        icon: "gear",
        title: "Line Efficiency (OEE)",
        text: "Downtime, changeovers, speed losses and line balance.",
      },
      {
        icon: "drop",
        title: "Energy and Utilities",
        text: "Steam, refrigeration, compressed air, water and power use per kg.",
      },
      {
        icon: "flask",
        title: "Quality Consistency",
        text: [
          "Process parameters, CCP control and variation that causes rejects and complaints. Shelf-life issues go to ",
          { text: "shelf-life improvement", to: "shelfLife" },
          ".",
        ] as Rich,
      },
      {
        icon: "carton",
        title: "SOPs and Training",
        text: "Standard operating procedures, shift checklists and operator training so gains last.",
      },
    ],
  },

  // S5b · Process Development vs Process Optimisation
  comparison: {
    heading: "Process Development vs Process Optimisation",
    split: 3,
    columns: ["", "Process development", "Process optimisation"],
    columnLinks: [undefined, "process", undefined],
    rows: [
      {
        point: "Starting point",
        left: "New product or new plant",
        right: "Running line",
      },
      {
        point: "Goal",
        left: "Design a process that works at scale",
        right: "Improve yield, cost, speed and consistency",
      },
      {
        point: "Main output",
        left: "Process flow, parameters, scale-up",
        right: "Loss audit, fixes, measured savings",
      },
    ],
  },

  // S6 · Our Optimisation Process
  processSteps: {
    heading: "Our Optimisation Process",
    split: 2,
    steps: [
      { name: "Baseline", text: ["collect production, yield, downtime and energy data."] as Rich, width: 100 },
      { name: "Plant audit", text: ["on-floor study of each step."] as Rich, width: 84 },
      { name: "Loss ranking", text: ["losses valued in rupees and ranked."] as Rich, width: 68 },
      { name: "Improvement plan", text: ["quick wins and capex items with payback."] as Rich, width: 52 },
      { name: "Implementation", text: ["trials, parameter changes, SOPs and training."] as Rich, width: 36 },
      { name: "Verification", text: ["before/after results measured and reported."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "gear",
    items: [
      "Baseline report",
      "Mass balance and loss map",
      "Ranked improvement plan with payback",
      "Revised process parameters",
      "Updated SOPs",
      "Training records",
      "Before/after results report",
    ],
  },

  // S4 · Who This Is For (after S7 per page structure)
  who: {
    heading: "Who This Is For",
    split: 3,
    afterDeliverables: true,
    items: [
      { icon: "crate", text: "Plants with rising costs and flat prices" },
      { icon: "flask", text: "Plants with high rejects or customer complaints" },
      { icon: "factory", text: ["Owners preparing to ", { text: "expand", to: "expansion" }, " who want to fix the current line first"] as Rich },
      { icon: "gear", text: "New plants that haven't reached design output" },
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Start with a plant audit.",
    accent: "Share your product, line and the problem you see most.",
    button: "Book a Plant Audit",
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
      { name: "Fruit & vegetable processing", icon: "fruit" },
      { name: "Nutraceuticals", icon: "flask" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise
  expertise: {
    heading: "Our Expertise",
    split: 1,
    text: [
      "Optimisation connects to ",
      { text: "process development", to: "process" },
      ", ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", ",
      { text: "lab testing", to: "lab" },
      ", ",
      { text: "machine customisation", to: "machine" },
      " and ",
      { text: "plant expansion", to: "expansion" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Process Optimisation?
  why: {
    heading: "Why Choose C2Ex for Process Optimisation?",
    split: 4,
    items: [
      "Food technologists and engineers on the plant floor, not only on spreadsheets",
      "Decisions from your own data, losses valued in rupees",
      "Quick wins first, capex only when it pays back",
      "Gains locked in with SOPs and training",
    ],
  },

  // S12 · Case Study
  // [Add one real optimisation project with before/after yield, cost per kg or OEE. Verify + client permission. Leave the section out until one is ready.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is process optimisation in the food industry?",
        a: "Improving a running process so it gives more saleable product, at lower cost and consistent quality, from the same inputs.",
      },
      {
        q: "How do you reduce production cost in a food plant?",
        a: "Measure losses at each step, then fix the largest: yield losses, overfilling, rework, downtime and energy use.",
      },
      {
        q: "What is OEE?",
        a: "Overall equipment effectiveness: availability × performance × quality. It shows how much of a line's potential output you actually get.",
      },
      {
        q: "How long does an optimisation project take?",
        a: "An audit takes days to a few weeks; quick wins show within weeks, larger changes over a few months.",
      },
      {
        q: "Do we need to stop production?",
        a: "No. Audits run during normal production; trials are scheduled with your team.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "process",
        label: "Process Development",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Process Development",
      },
      {
        key: "expansion",
        label: "Plant Expansion",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Plant Expansion",
      },
      {
        key: "shelfLife",
        label: "Shelf-life Improvement",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Shelf-life Improvement",
      },
    ],
  },

  // S16 · Get More from the Plant You Already Have
  form: {
    heading: "Get More from the Plant You Already Have",
    title: ["Get More from the Plant", "You Already Have"],
    text: "Tell us your product, line and biggest problem.",
    button: "Book a Plant Audit",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

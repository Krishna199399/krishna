// 11 · Process Development & Improvement: exact content from approved markdown document.
// Note for the team: New page (confirm service scope before publishing; [Verify] timeline FAQ omitted).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const processDevData: ServicePageData = {
  page: {
    key: "process" as ServiceKey,
    slug: "process-development",
    title: "Food Process Development & Scale-Up - C2Ex",
    description:
      "Design the process that makes your food product at scale: process flow, parameters, unit operations, pilot trials, scale-up and SOPs by C2Ex engineers.",
    keywords: [
      "food process development",
      "food processing technology",
      "food processing methods",
      "process development in food manufacturing",
      "food process scale-up",
      "process flow chart for food processing",
    ],
    breadcrumb: ["Home", "Services", "Process & Technology Development", "Process Development & Improvement"],
    serviceType: "Process Development & Improvement",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Process & Technology Development",
    h1: { top: "Food Process Development", accent: "& Scale-Up", tail: "for Manufacturing Businesses" },
    sub: "A great recipe still needs a process that works at 500 kg an hour. C2Ex designs the process flow, operating parameters and equipment logic that turn your product into consistent, safe, commercial production.",
    proof: [
      "Food technologists + process engineers",
      "Pilot trials before capital spend",
      "SOPs, CCPs and equipment specs handed over",
    ],
    primary: "Discuss Your Process",
    secondary: "WhatsApp an Engineer",
    motifs: ["gear", "factory", "flask"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Process Development Services
  intro: {
    heading: "Our Process Development Services",
    story: [
      "Product development decides what goes into a product. Process development decides how it is made: which unit operations, in what order, at what temperatures, times, pressures and speeds, on which equipment. A well-designed process gives the ",
      { mark: "same product every batch" },
      ", at the ",
      { mark: "planned yield and cost" },
      ", with ",
    ],
    resolve: "food safety controlled.",
    richBody: [
      "C2Ex develops processes for new products, new lines and technology changes, and proves them in pilot trials before you commit to machinery. Fixing an existing factory's efficiency is a separate service: see ",
      { text: "manufacturing process optimisation", to: "optimisation" },
      ".",
    ],
  },

  // S4 · When Does a Manufacturer Need Process Development?
  who: {
    heading: "When Does a Manufacturer Need Process Development?",
    split: 4,
    items: [
      { icon: "flask", text: "A new product is moving from kitchen or lab to commercial production" },
      { icon: "factory", text: "A new plant or line is planned and the process must be fixed before machinery is ordered" },
      { icon: "gear", text: "A batch process must become continuous, or capacity must scale several times" },
      { icon: "jar", text: "A new technology is being adopted, such as retort, freeze-drying, HPP or aseptic filling" },
      { icon: "carton", text: "A buyer or certification requires a documented, validated process" },
    ],
  },

  // S5a · Key Areas of Process Development
  componentCards: {
    heading: "Key Areas of Process Development",
    split: 3,
    items: [
      {
        title: "Process Flow Development",
        icon: "crate",
        text: "Step-by-step flow from receiving to dispatch, with mass balance, yields and losses at each step.",
      },
      {
        title: "Processing Parameters and Technology Selection",
        icon: "gear",
        text: "Temperatures, times, pressures, moisture targets and line speeds; technology choice (for example tray vs spray drying, retort vs freezing) by product, scale and cost.",
      },
      {
        title: "Equipment and Production Line Integration",
        icon: "factory",
        text: [
          "Equipment types and capacities matched to the flow, line balancing and layout inputs, with our ",
          { text: "machine design team", to: "machine" },
          " for special equipment.",
        ],
      },
      {
        title: "Food Safety and Quality Controls",
        icon: "carton",
        text: "Hazard analysis, critical control points, in-process checks and QC parameters, ready for HACCP.",
      },
      {
        title: "Trials, Validation and Scale-up",
        icon: "flask",
        text: "Lab and pilot trials, parameter tuning, validation batches and the scale-up plan.",
      },
    ],
  },

  // S5b · Process Development for Different Food Categories
  unitMatrix: {
    heading: "Process Development for Different Food Categories",
    split: 4,
    columns: ["Category", "Typical process questions we solve"],
    items: [
      {
        unit: "RTE / retort meals",
        focus: "Thermal process (F0) design, fill weights, pouch handling",
        icon: "jar",
      },
      {
        unit: "Frozen foods",
        focus: "Blanching, forming, IQF vs blast freezing, glazing",
        icon: "crate",
      },
      {
        unit: "Beverages",
        focus: "Blending, homogenisation, pasteurisation/UHT, hot-fill vs cold-fill",
        icon: "bottle",
      },
      {
        unit: "Dairy",
        focus: "Standardisation, heat treatment, fermentation, coagulation",
        icon: "carton",
      },
      {
        unit: "Powders and mixes",
        focus: "Drying, milling, blend uniformity, moisture control",
        icon: "wheat",
      },
      {
        unit: "Snacks and bakery",
        focus: "Mixing, sheeting, frying/baking profiles, seasoning",
        icon: "chili",
      },
      {
        unit: "Essential oils and extracts",
        focus: "Distillation or extraction parameters, separation, purification",
        icon: "drop",
      },
    ],
  },

  // S6 · Our Process Development Methodology
  processSteps: {
    heading: "Our Process Development Methodology",
    split: 2,
    steps: [
      { name: "Brief", text: ["product, target capacity, quality specs and constraints."] as Rich, width: 100 },
      { name: "Process mapping", text: ["draft flow, mass balance and parameter ranges."] as Rich, width: 84 },
      { name: "Trials", text: ["lab and pilot trials to fix parameters."] as Rich, width: 68 },
      { name: "Validation", text: ["repeat batches at target settings; quality and safety checks."] as Rich, width: 52 },
      { name: "Scale-up", text: ["equipment sizing and line design inputs."] as Rich, width: 36 },
      { name: "Handover", text: ["documentation, SOPs and operator guidance."] as Rich, width: 22 },
    ],
  },

  // S7 · Key Technical Deliverables
  deliverables: {
    heading: "Key Technical Deliverables",
    split: 1,
    label: "Key Technical Deliverables",
    icon: "gear",
    items: [
      "Process flow diagram with mass balance",
      "Parameter sheet for each step",
      "Equipment list with capacities and specifications",
      "CCP and QC plan",
      "SOPs and batch records",
      "Pilot trial report and scale-up plan",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Moving from kitchen or lab to factory?",
    accent: "Talk to an engineer before you buy machinery.",
    button: "Discuss Your Process",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC", icon: "jar" },
      { name: "Frozen foods", icon: "crate" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery & snacks", icon: "wheat" },
      { name: "Powders & instant mixes", icon: "bowl" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Essential oils", icon: "drop" },
      { name: "Agro-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Process development sits between ",
      { text: "food product development", to: "npd" },
      " and ",
      { text: "plant setup", to: "plant" },
      ", and supports ",
      { text: "plant expansion", to: "expansion" },
      " and ",
      { text: "machine design", to: "machine" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Process Development?
  why: {
    heading: "Why Choose C2Ex for Process Development?",
    split: 4,
    items: [
      "Food scientists and engineers design product quality and machinery together",
      "Pilot trials reduce the risk of buying the wrong equipment",
      "Documentation ready for FSSAI, HACCP and buyer audits",
      "The same team can take the process into plant setup and commissioning",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Add 1–2 verified examples, e.g. scaling an RTC mix or retort meal: starting point, parameters fixed, result. Publish without this section until approved.]
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "What is the difference between product development and process development?",
        a: "Product development creates the recipe and specifications. Process development designs how the product is made at scale: steps, parameters, equipment and controls.",
      },
      {
        q: "Why are pilot trials needed?",
        a: "Lab results often change at scale. Pilot trials fix parameters and reveal problems before you buy full-size machinery.",
      },
      {
        q: "Can you develop a process for a product I already make?",
        a: "Yes, when you are changing technology, scaling up or moving plants. To improve efficiency on an existing line, see manufacturing process optimisation.",
      },
      {
        q: "What documents do I receive?",
        a: "Process flow with mass balance, parameter sheets, equipment list, CCP and QC plan, SOPs and a trial report.",
      },
      // [Verify] omitted pending verification: "How long does process development take?" — "Typically 6–16 weeks, depending on complexity and trials."
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "npd",
        label: "Food Product Development",
        img: img("1532187863486-abf9dbad1b69"),
        alt: "Food Product Development",
      },
      {
        key: "machine",
        label: "Machine Customization & Design",
        img: img("1581091226825-a6a2a5aee158"),
        alt: "Machine Customization & Design",
      },
      {
        key: "plant",
        label: "Food Processing Plant Setup",
        img: img("1581092160607-ee22621dd758"),
        alt: "Food Processing Plant Setup",
      },
    ],
  },

  // S16 · Discuss Your Process Development Requirement
  form: {
    heading: "Discuss Your Process Development Requirement",
    title: ["Discuss Your Process", "Development Requirement"],
    text: "Tell us the product, target capacity and the technology you are considering. An engineer will review it and suggest next steps.",
    button: "Discuss Your Process",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

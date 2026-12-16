import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const processingData: ConsultantPageData = {
  page: {
    key: "processing",
    slug: "food-consultants/food-processing",
    title: "Food Processing Consultants | C2Ex Consulting",
    description:
      "C2Ex provides food processing consulting for manufacturing projects, plant setup, process development, feasibility studies and project execution.",
    keywords: [
      "food processing consultants",
      "food processing consultant",
      "food processing industry consultants",
      "food processing consultants in India",
      "food manufacturing consultants",
      "food processing plant consultants",
      "food factory consultants",
      "food production consultants",
      "food processing project consultants",
      "food processing plant design consultants",
      "food manufacturing project consultants",
      "food production technology consultants",
    ],
    breadcrumb: ["Home", "Food Consultants", "Food Processing Consultants"],
    serviceType: "Food processing manufacturing consulting",
    claudeSearch:
      "Sector consultant page for C2Ex Food Processing Consultants in India. Covers plant planning, process development, machinery selection and layout for RTE/RTC, snacks, bakery, spices, flour and dal mills, frozen foods and fruits and vegetables.",
  },
  hero: {
    eyebrow: "Food Consultants › Food Processing",
    h1: { top: "Food Processing", accent: "Consultants", tail: "for Manufacturing Businesses" },
    text: "C2Ex works as food processing consultants for businesses that are planning, building, expanding or improving a food manufacturing unit. Our food technologists and engineers turn your product and budget into a workable process, plant layout, machinery plan and bankable project.",
    primary: "Discuss Your Project",
    secondary: "WhatsApp an Expert",
    tags: [
      "Ready-to-eat (RTE) & RTC",
      "Snacks",
      "Bakery",
      "Spices",
      "Flour & dal milling",
      "Frozen foods",
      "Fruit & vegetable processing",
    ],
  },
  scope: {
    eyebrow: "Food Processing Consulting",
    heading: "Food Processing Consulting for New and Existing Businesses",
    text: [
      "Food processing consultants solve one core problem: turning raw material into a safe, consistent product at a cost that leaves a margin. For a new unit, that means choosing the right process, sizing the plant, selecting machinery and getting licences and funding in place before money is spent. For an existing unit, that means finding where yield, time and money are lost, then fixing it or adding capacity without stopping production. As food processing industry consultants, C2Ex covers both. We work across ready-to-eat (RTE) and ready-to-cook (RTC) foods, snacks, bakery, spices, flour and dal milling, frozen foods and fruit and vegetable processing, from the first feasibility study to the first commercial batch.",
    ],
  },
  audience: {
    heading: "Who Needs Food Processing Consultants?",
    img: asset("img/1581092160607-ee22621dd758.jpg"),
    imgAlt: "Food processing machinery and manufacturing floor",
    motif: "factory",
    items: [
      {
        who: "First-time manufacturers",
        text: "setting up a food factory and looking for food factory consultants who can produce a plan that a bank and an equipment vendor will both accept.",
        icon: "factory",
      },
      {
        who: "Brands using contract manufacturers",
        text: "that now want their own plant for margin and quality control.",
        icon: "crate",
      },
      {
        who: "Running plants",
        text: "facing low yield, frequent breakdowns, rejects or permanent overtime.",
        icon: "gear",
      },
      {
        who: "Manufacturers adding a product line",
        text: "such as frozen snacks, retort meals or ready mixes.",
        icon: "bowl",
      },
      {
        who: "Investors and lenders",
        text: "who need an independent technical view of a food processing project before releasing funds.",
        icon: "bean",
      },
    ],
    outro:
      "Most of our clients are looking for food processing consultants in India who can stay with the project after the report is delivered, not just write it.",
  },
  pillars: {
    heading: "Food Processing Plant and Manufacturing Consulting",
    intro:
      "As food manufacturing consultants, we cover the three areas that decide whether a plant works on paper and on the floor.",
    items: [
      {
        icon: "factory",
        title: "Food Processing Plant Planning and Setup",
        text: [
          "Working as food processing plant consultants, we size the plant to your market and raw material, plan land, buildings, utilities and hygiene zoning, and prepare the licence path. For full plant projects, see ",
          { text: "food processing plant setup", to: "plant" },
          " and, for cleaning, grading, milling and drying units, ",
          { text: "primary processing plant setup", to: "primary" },
          ". Ready-to-eat projects are covered under ",
          { text: "RTE & RTC plant setup", to: "rte" },
          ".",
        ],
      },
      {
        icon: "flask",
        title: "Processing Technology and Process Development",
        text: [
          "We turn a lab or kitchen recipe into a repeatable industrial process: process flow, critical control points, time and temperature parameters, trials and standard operating procedures (SOPs). Our food production technology consultants also test new equipment or methods, such as retort, freezing or extrusion, before you invest. See ",
          { text: "process development", to: "process" },
          ".",
        ],
      },
      {
        icon: "gear",
        title: "Machinery, Layout and Production Capacity",
        text: [
          "The right machine depends on product, capacity and budget, not on what a vendor has in stock.",
        ],
        subItems: [
          {
            title: "Machinery Selection and Customisation",
            text: [
              "We write equipment specifications, compare vendors and design custom machines where standard equipment falls short. See ",
              { text: "machine design", to: "machine" },
              ".",
            ],
          },
          {
            title: "Plant Layout and Production Flow",
            text: [
              "Our food processing plant design consultants plan one-way material flow, separate raw and finished areas, and balance the line so no single machine limits output.",
            ],
          },
        ],
      },
    ],
  },
  challenges: {
    heading: "Common Challenges in Food Processing Projects",
    items: [
      {
        title: "Plant built before the process is fixed.",
        text: ["Machinery bought early often does not match the final product, which forces costly changes."],
      },
      {
        title: "Capacity mismatch.",
        text: ["A plant sized on hope runs at low utilisation, while one sized too small cannot meet orders."],
      },
      {
        title: "Hidden losses.",
        text: [
          "Trimming, overfilling, rework and energy waste quietly reduce margins in running plants. See ",
          { text: "manufacturing process optimisation", to: "optimisation" },
          ".",
        ],
      },
      {
        title: "Funding and approvals out of sync.",
        text: ["Loans, subsidies and licences started late delay commissioning by months."],
      },
      {
        title: "Weak hygiene design.",
        text: [
          "Mixed raw and cooked areas, poor drainage or hard-to-clean equipment cause audit failures and recalls that are expensive to fix after construction.",
        ],
      },
    ],
  },
  process: {
    heading: "From Project Evaluation to Manufacturing Execution",
    intro:
      "As food processing project consultants, we follow a fixed sequence so each decision is made with the right information.",
    steps: [
      {
        name: "Requirement assessment",
        text: ["product, capacity, location, budget and stage, plus raw-material availability and target buyers."],
      },
      {
        name: "Feasibility",
        text: [
          "a ",
          { text: "techno-economic feasibility study", to: "tev" },
          " to confirm the project works technically and financially.",
        ],
      },
      {
        name: "Project report and funding",
        text: [
          "a ",
          { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
          " for loans and schemes.",
        ],
      },
      {
        name: "Engineering",
        text: ["process flow, layout, utilities and machinery specifications, ready for vendor quotes."],
      },
      {
        name: "Execution",
        text: [
          "vendor evaluation, installation supervision, trials and SOPs, or full ",
          { text: "turnkey project execution", to: "turnkey" },
          ".",
        ],
      },
    ],
    outro:
      "Our food manufacturing project consultants stay involved until the first commercial batch meets specification.",
  },
  servicesDir: {
    heading: "Food Processing Consulting Services Offered by C2Ex",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      { requirement: "Set up a new food processing unit", services: [{ label: "Food Processing Plant Setup", to: "plant" }] },
      {
        requirement: "Flour, dal, rice, spice or dehydration unit",
        services: [{ label: "Primary Processing Plant Setup", to: "primary" }],
      },
      {
        requirement: "Ready-to-eat or ready-to-cook plant",
        services: [{ label: "RTE & RTC Manufacturing Plant Setup", to: "rte" }],
      },
      {
        requirement: "Scale up or standardise a process",
        services: [{ label: "Process Development & Improvement", to: "process" }],
      },
      {
        requirement: "Special or custom machines",
        services: [{ label: "Machine Customization & Design", to: "machine" }],
      },
      {
        requirement: "More output from a running plant",
        services: [{ label: "Plant Expansion & Capacity Enhancement", to: "expansion" }],
      },
      {
        requirement: "Lower cost, higher yield",
        services: [{ label: "Manufacturing Process Improvement & Optimisation", to: "optimisation" }],
      },
      {
        requirement: "Feasibility and bank loan",
        services: [
          { label: "Techno-Economic Feasibility", to: "tev" },
          { label: "Bankable DPR", to: "dpr" },
        ],
      },
      {
        requirement: "One team for the full project",
        services: [{ label: "Turnkey Project Execution", to: "turnkey" }],
      },
    ],
    alsoSee: [
      { label: "Food Consultants", key: "food" },
      { label: "Beverage Consultants", key: "beverage" },
      { label: "Agro-processing Consultants", key: "agro" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Food Processing Consulting?",
    // Verified-only rule: omitted "[Add verified figures: number of food processing projects...]" editorial placeholder until verified figures are supplied.
    items: [
      "Food technologists and engineers on the same project, so the recipe, the process and the machinery fit together.",
      "Vendor-neutral machinery advice, based on your product and capacity.",
      "Experience with both new units and running plants, so we understand production pressures as well as project planning.",
      "Practical food production consultants who work on the floor during trials, not only on reports.",
      "Feasibility, DPR and scheme support built into the plan, not added at the end.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Food Processing Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Food Processing Consultants"],
    items: [
      {
        q: "What do food processing consultants do?",
        a: "They help businesses plan, set up and improve food manufacturing units. This covers process design, plant layout, machinery selection, capacity planning, licences, project reports and support during installation and trial production.",
      },
      {
        q: "How do you decide the right production capacity?",
        a: "We start from realistic sales volume, raw-material availability and shift pattern, then size each step so no machine becomes a bottleneck. Capacity is checked against cost and payback in the feasibility study.",
      },
      {
        q: "Do you help with machinery selection?",
        a: "Yes. We prepare specifications, compare vendors on quality, price, after-sales service and spares, and design custom machines where standard equipment does not fit. We do not push a particular supplier.",
      },
      {
        q: "Can you prepare a DPR for a bank loan?",
        a: "Yes. We prepare bankable DPRs with project cost, means of finance, financial projections and the technical details that lenders and scheme agencies ask for. Loan approval always remains the lender's decision.",
      },
      {
        q: "Can you improve an existing food processing plant?",
        a: "Yes. We study yield, downtime, rejects and energy use, then recommend practical fixes, process changes or capacity expansion. Most audits run during normal production, so the line does not need to stop.",
      },
      {
        q: "Can C2Ex manage the full project?",
        a: "Yes. Through turnkey project execution, one team handles feasibility, design, approvals, vendor coordination, installation and trials until your first commercial batch, so you have a single point of responsibility for the project.",
      },
    ],
  },
  form: {
    eyebrow: "Tell us about your project",
    heading: ["Discuss Your", "Food Processing Project"],
    text: "Tell us your product, target capacity, location and budget. If you already have land, machinery quotes or a draft report, mention that too. Our team will call within one working day with a clear first step for your food processing project.",
    button: "Discuss Your Project",
    replyNote: "Our team replies within one working day.",
    stages: ["New plant", "Expansion", "Improvement"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your project",
  },
};

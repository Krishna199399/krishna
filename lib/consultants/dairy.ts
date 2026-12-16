import { asset } from "../site";
import type { ConsultantPageData } from "./types";

export const dairyData: ConsultantPageData = {
  page: {
    key: "dairy",
    slug: "food-consultants/dairy",
    title: "Dairy Consultants for Processing & Plant Projects | C2Ex",
    description:
      "C2Ex supports dairy businesses with processing plant planning, product development, technical consulting, feasibility studies and project execution.",
    keywords: [
      "dairy consultant",
      "dairy consultants",
      "dairy consultants in India",
      "dairy processing consultants",
      "dairy industry consultants",
      "dairy plant consultants",
      "milk processing consultants",
      "dairy manufacturing consultants",
      "dairy business consultant",
      "dairy project consultant",
      "dairy technology consultant",
    ],
    breadcrumb: ["Home", "Food Consultants", "Dairy Consultants"],
    serviceType: "Dairy processing and manufacturing plant consulting",
    claudeSearch:
      "Layer 2 dairy consultant page for C2Ex Consultants in India. Covers milk supply and cold-chain planning, dairy product development (paneer, curd, ghee, UHT, ice cream), machinery and CIP requirements, LPD costing, licensing and DPR.",
  },
  hero: {
    eyebrow: "Food Consultants › Dairy",
    h1: { top: "Dairy Consultants", accent: "for Dairy Processing", tail: "Businesses" },
    // [Verify] omitted pending team verification: ", guided by a dairy specialist with 35+ years in the sector"
    text: "C2Ex works as dairy consultants for entrepreneurs, cooperatives and processors across India. We plan milk processing and value-added dairy plants around your milk supply and products, and support product development, compliance, funding and execution.",
    primary: "Discuss Your Dairy Project",
    secondary: "WhatsApp a Dairy Expert",
    tags: [
      "Packaged milk & UHT",
      "Paneer & curd",
      "Ghee",
      "Flavoured milk & lassi",
      "Ice cream",
      "Milk powder",
      "A2, organic & high-protein dairy",
    ],
  },
  scope: {
    eyebrow: "Dairy Consulting",
    heading: "Dairy Consulting Services for New and Existing Businesses",
    text: [
      "Every dairy consultant learns early that dairy is the least forgiving food business. Raw milk spoils within hours without chilling, hygiene failures carry serious risk, and cold chain costs decide margins. A dairy project therefore starts with milk, not machines: how much milk you can collect, of what quality, from how far, and at what price. As dairy processing consultants and dairy industry consultants, C2Ex designs the plant, product mix and cold chain around that supply. For new units we take you from feasibility to commissioning. For running dairies we help add products such as paneer, curd, ghee or flavoured milk, improve yield, or expand capacity.",
    ],
  },
  audience: {
    heading: "Who Needs Dairy Consultants?",
    img: asset("img/1550583724-b2692b85b150.jpg"),
    imgAlt: "Milk and value-added dairy production",
    motif: "carton",
    items: [
      {
        who: "Dairy farmers and cooperatives",
        text: "moving from selling raw milk to packaged milk and products.",
        icon: "wheat",
      },
      {
        who: "Farmer Producer Organisations (FPOs) and milk collection businesses",
        text: "planning a bulk milk chiller or mini dairy.",
        icon: "leaf",
      },
      {
        who: "Entrepreneurs",
        text: "entering packaged milk, paneer, curd, ghee or ice cream.",
        icon: "carton",
      },
      {
        who: "Existing dairies",
        text: "adding lines, improving yield or expanding capacity.",
        icon: "factory",
      },
      {
        who: "Investors",
        text: "evaluating premium, A2, organic or export dairy projects, who need a dairy business consultant to check demand and payback.",
        icon: "crate",
      },
    ],
    outro:
      "Whatever the starting point, as your dairy project consultant we begin the first conversation with milk: daily volume, season, quality and collection distance.",
  },
  pillars: {
    heading: "Dairy Processing and Manufacturing Consulting",
    items: [
      {
        icon: "flask",
        title: "Dairy Product and Process Development",
        text: [
          "We develop and standardise products such as flavoured milk, probiotic curd, paneer, ghee, lassi and high-protein or lactose-free variants, with process parameters that hold quality batch after batch. Our dairy technology consultant also helps improve yield, texture and shelf life of existing products. See ",
          { text: "food product development", to: "npd" },
          " and ",
          { text: "process development", to: "process" },
          ".",
        ],
      },
      {
        icon: "factory",
        title: "Dairy Plant Planning and Setup",
        text: [
          "As dairy plant consultants, we size the plant in litres per day, plan reception, chilling, processing, packing and cold storage, and design hygienic zoning and utilities. See ",
          { text: "dairy plant setup", to: "dairy" },
          ".",
        ],
      },
      {
        icon: "gear",
        title: "Machinery and Production Requirements",
        text: [
          "Equipment, utilities and filling lines sized around daily milk intake, product mix and chilling load.",
        ],
        subItems: [
          {
            title: "Milk Processing",
            text: [
              "As milk processing consultants, we plan reception and testing, chillers and silos, clarifiers and separators, homogenisers, plate pasteurisers and, for long-life milk, ultra-high temperature (UHT) systems.",
            ],
          },
          {
            title: "Dairy Product Manufacturing",
            text: [
              "Our dairy manufacturing consultants plan paneer and curd vats, ghee boilers, ice cream freezers and hardening rooms, and, for large projects, evaporators and spray dryers for milk powder. Special requirements go to our ",
              { text: "machine design", to: "machine" },
              " team.",
            ],
          },
          {
            title: "Processing and Packaging Requirements",
            text: [
              "Pouch, cup, bottle and carton filling, clean-in-place (CIP) systems, refrigeration (ammonia or glycol), steam, soft water and effluent treatment.",
            ],
          },
        ],
      },
    ],
  },
  challenges: {
    eyebrow: "Project Fundamentals",
    heading: "Key Considerations in Dairy Processing Projects",
    items: [
      {
        title: "Milk supply and quality",
        text: ["collection routes, chilling within hours, and testing at reception for fat, solids-not-fat (SNF) and adulterants."],
      },
      {
        title: "Product mix",
        text: ["liquid milk has thin margins; value-added products usually decide profitability."],
      },
      {
        title: "Cold chain",
        text: ["chilled storage, insulated vehicles and distribution reach set your market radius."],
      },
      {
        title: "Hygiene and compliance",
        text: [
          "CIP, Hazard Analysis and Critical Control Points (HACCP), Food Safety and Standards Authority of India (FSSAI) dairy standards and pollution control consent. See ",
          { text: "certifications and licensing", to: "certification" },
          ".",
        ],
      },
      {
        title: "Testing",
        text: [
          "an in-house lab plus external tests for labels and shelf life. See ",
          { text: "lab testing assistance", to: "lab" },
          ".",
        ],
      },
    ],
  },
  process: {
    heading: "Dairy Project Planning and Execution Process",
    intro: "A dairy project moves in a fixed order, because each step depends on the one before it.",
    steps: [
      {
        name: "Milk supply and market study",
        text: ["volumes, procurement model, seasonal variation and target products."],
      },
      {
        name: "Feasibility",
        text: [
          "a ",
          { text: "techno-economic feasibility study", to: "tev" },
          " to check capacity, cost and payback.",
        ],
      },
      {
        name: "DPR and funding",
        text: [
          "a ",
          { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
          " and support under applicable dairy and food processing schemes.",
        ],
      },
      {
        name: "Design and approvals",
        text: ["process flow, layout, cold chain, machinery and licences."],
      },
      {
        name: "Execution",
        text: [
          "vendor evaluation, installation, trials, standard operating procedures (SOPs) and operator training, or full ",
          { text: "turnkey project execution", to: "turnkey" },
          ".",
        ],
      },
    ],
    outro: "You can engage us for a single step, such as the DPR, or for the whole project.",
  },
  servicesDir: {
    heading: "Related Dairy Consulting Services",
    colLeft: "Requirement",
    colRight: "Service",
    rows: [
      { requirement: "New milk or dairy products plant", services: [{ label: "Dairy Plant Setup", to: "dairy" }] },
      { requirement: "New dairy product or variant", services: [{ label: "Food Product Development", to: "npd" }] },
      { requirement: "Standardise or scale a dairy process", services: [{ label: "Process Development & Improvement", to: "process" }] },
      { requirement: "Custom dairy equipment", services: [{ label: "Machine Customization & Design", to: "machine" }] },
      { requirement: "Nutrition labels and shelf-life tests", services: [{ label: "Lab Testing Assistance", to: "lab" }] },
      {
        requirement: "FSSAI, HACCP and export approvals",
        services: [{ label: "Certifications & Licensing Assistance", to: "certification" }],
      },
      {
        requirement: "Feasibility and bank loan",
        services: [
          { label: "Techno-Economic Feasibility", to: "tev" },
          { label: "Bankable DPR", to: "dpr" },
        ],
      },
      { requirement: "One team for the full project", services: [{ label: "Turnkey Project Execution", to: "turnkey" }] },
    ],
    alsoSee: [
      { label: "Food Consultants", key: "food" },
      { label: "Beverage Consultants", key: "beverage" },
      { label: "Food Processing Consultants", key: "processing" },
    ],
  },
  trust: {
    heading: "Why Choose C2Ex for Dairy Consulting?",
    // Omitted "[Krishna H S — Verify]: A dairy specialist with 35+ years..." and "[Add verified figures: ...]" pending verification.
    items: [
      "Plants designed around your milk supply, not a standard template.",
      "Product, process, cold chain and finance planned together.",
      "Support for both new dairy units and running plants that want new products or more capacity.",
      "Scheme-ready project reports for dairy and food processing funding.",
    ],
  },
  faqs: {
    heading: "Frequently Asked Questions About Dairy Consultants",
    eyebrow: "Questions clients ask",
    title: ["Frequently Asked Questions", "About Dairy Consultants"],
    items: [
      {
        q: "What does a dairy consultant do?",
        a: "A dairy consultant helps businesses plan and run dairy processing projects. This covers milk procurement planning, product mix, plant design, machinery, cold chain, licences, project reports and support through installation and trial production.",
      },
      {
        q: "How much does a dairy plant cost in India?",
        a: "A 5,000–10,000 litres per day unit may cost about ₹50 lakh to ₹1.5 crore, while large automated plants can cost ₹5–25 crore, depending on products and automation. A feasibility study gives the real figure.",
      },
      {
        q: "Which licences does a dairy plant need?",
        a: "Usually an FSSAI licence, pollution control consent, factory licence, fire and electrical approvals, and local permissions. Export plants need additional registrations and buyer audits. We guide the process; the authorities grant approvals.",
      },
      {
        q: "Can you help add new dairy products to an existing plant?",
        a: "Yes. We develop products such as paneer, curd, ghee or flavoured milk, check how they fit your milk supply, plan the extra equipment and update SOPs and licences for the new line.",
      },
      {
        q: "Do you prepare DPRs for dairy projects?",
        a: "Yes. We prepare bankable DPRs with milk procurement plans, project cost, product mix and financial projections for loans and scheme applications. Approval always remains with the lender or the scheme agency.",
      },
      {
        q: "Can C2Ex manage a dairy project from start to finish?",
        a: "Yes. Through turnkey project execution, one team handles feasibility, design, approvals, vendor coordination, installation, trials and operator training until regular production starts, giving you a single point of responsibility.",
      },
    ],
  },
  form: {
    eyebrow: "Tell us about your milk supply",
    heading: ["Discuss Your", "Dairy Project"],
    text: "Looking for dairy consultants in India for a new plant or an expansion? Tell us your milk supply, location, target products and budget. Our dairy team will call within one working day, review your milk supply and outline the right first step.",
    button: "Discuss Your Dairy Project",
    replyNote: "Our team replies within one working day.",
    companyLabel: "Company or cooperative (optional)",
    extraField: { name: "milkVolume", label: "Daily milk volume" },
    categoryLabel: "Target products",
    locationLabel: "State",
    stages: [
      "Just exploring ideas",
      "Have an idea to validate",
      "Need feasibility / DPR",
      "Developing a product",
      "Ready to set up a plant",
      "Existing plant: new line or expansion",
    ],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    noteLabel: "A short note about your dairy project",
  },
};

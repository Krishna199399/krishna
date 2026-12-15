// 12 · Machine Customization & Design: exact content from approved markdown document.
// Note: 301 redirect from /machine-customization-design-development/ -> /machine-design/ (configure on hosting layer).
// [Team: confirm whether C2Ex fabricates in-house or designs and works with partner fabricators; maintenance & timeline FAQ comments preserved below.]
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const machineData: ServicePageData = {
  page: {
    key: "machine" as ServiceKey,
    slug: "machine-design",
    title: "Food Processing Machine Design & Customisation - C2Ex",
    description:
      "Custom food processing machines and line modifications: requirement study, specifications, automation (PLC/SCADA), vendor coordination and commissioning.",
    keywords: [
      "food processing machine",
      "custom machine design",
      "food processing equipment design",
      "food processing machine manufacturer",
      "food processing equipment manufacturer",
      "special purpose machine manufacturer",
      "process equipment design",
      "machine design and development",
      "custom machinery manufacturers",
    ],
    breadcrumb: ["Home", "Services", "Process & Technology Development", "Machine Customization & Design"],
    serviceType: "Machine Customization & Design",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Process & Technology Development",
    h1: { top: "Custom Food Processing", accent: "Machine Design &", tail: "Customisation Services" },
    sub: "When standard machines don't fit your product, capacity or space, C2Ex specifies, designs and customises the equipment you need — and coordinates fabrication, installation and trials with trusted manufacturers.",
    proof: [
      "Process-first machine specifications",
      "Food-grade, hygienic design",
      "PLC, SCADA and IoT automation options",
    ],
    primary: "Discuss Your Machine Requirement",
    secondary: "WhatsApp an Engineer",
    motifs: ["gear", "factory", "crate"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Machine Customisation and Design Services
  intro: {
    heading: "Our Machine Customisation and Design Services",
    story: [
      "Off-the-shelf food machinery is built for average products. ",
      { mark: "Sticky batters, fragile snacks, viscous sauces" },
      ", ",
      { mark: "precise powder dosing" },
      " or ",
      { mark: "a tight factory floor" },
      " often need something different. ",
    ],
    resolve: "C2Ex starts from your product and process, defines exactly what the machine must do, then designs a new machine or modifies an existing one.",
    richBody: [
      "We prepare specifications and drawings, select fabrication partners, review the build, and support installation and acceptance trials — so you get equipment that fits your process, rather than a process bent to fit a machine.",
    ],
  },

  // S4 · When Is Customised Food Processing Machinery Required?
  who: {
    heading: "When Is Customised Food Processing Machinery Required?",
    split: 4,
    items: [
      { icon: "jar", text: "Your product has unusual handling needs (sticky, fragile, viscous, abrasive, hot-fill)" },
      { icon: "crate", text: "Standard machines are too big, too small or too slow for your capacity" },
      { icon: "gear", text: "Existing machines cause wastage, inconsistency or high labour cost" },
      { icon: "factory", text: "New equipment must fit an existing line or tight space" },
      { icon: "flask", text: "A new technology needs a pilot machine before full-scale investment" },
    ],
  },

  // S5a · What We Design, Customise and Automate
  componentCards: {
    heading: "What We Design, Customise and Automate",
    split: 4,
    items: [
      {
        title: "Machine Customisation",
        icon: "gear",
        text: "Modifying existing machines for efficiency, capacity, speed and output consistency, and adding automation and controls.",
      },
      {
        title: "New Machine Design and Development",
        icon: "factory",
        text: "Product-specific equipment designed for space and energy efficiency, using food-grade, export-compliant materials.",
      },
      {
        title: "Automation and Process Integration",
        icon: "crate",
        text: "Semi- and fully automatic systems, PLC, SCADA and IoT controls, and automation that reduces labour dependency.",
      },
      {
        title: "Prototyping and Pilot Machinery",
        icon: "flask",
        text: "Small-scale prototypes and pilot machines for R&D and trials, designed to scale to full production.",
      },
      {
        title: "Installation, Commissioning and Optimisation",
        icon: "carton",
        // [Confirm whether maintenance is offered directly.]
        text: "Installation and commissioning support, troubleshooting, upgrades and continuous improvement.",
      },
    ],
  },

  // S5b · Types of Machinery and Equipment Requirements
  unitMatrix: {
    heading: "Types of Machinery and Equipment Requirements",
    split: 4,
    columns: ["Area", "Examples"],
    items: [
      {
        unit: "Preparation",
        focus: "Washing, peeling, cutting, grading and sorting",
        icon: "wheat",
      },
      {
        unit: "Processing",
        focus: "Mixers, kettles, cookers, fryers, extruders, dryers, distillation units",
        icon: "gear",
      },
      {
        unit: "Thermal and preservation",
        focus: "Pasteurisers, retorts, blanchers, freezing tunnels",
        icon: "jar",
      },
      {
        unit: "Dosing and filling",
        focus: "Powder and liquid fillers, auger and volumetric dosing",
        icon: "bottle",
      },
      {
        unit: "Packaging",
        focus: "Sealers, nitrogen flushing, MAP and vacuum packing",
        icon: "carton",
      },
      {
        unit: "Handling and automation",
        focus: "Conveyors, elevators, PLC/SCADA controls, sensors",
        icon: "factory",
      },
    ],
  },

  // S5c · Machine Design Considerations
  factors: {
    heading: "Machine Design Considerations",
    split: 2,
    afterUnitMatrix: true,
    items: [
      {
        icon: "bowl",
        title: "Product and Processing Requirements",
        text: "Product properties, temperature and time profiles, hygiene class and cleaning method (CIP or manual).",
      },
      {
        icon: "crate",
        title: "Capacity and Production Output",
        text: "Target output per hour, shifts, changeover time and future expansion.",
      },
      {
        icon: "gear",
        title: "Materials and Operating Conditions",
        text: "Food-grade stainless steel (SS 304/316), seals and contact materials; moisture, heat and corrosion exposure.",
      },
      {
        icon: "factory",
        title: "Integration with Existing Equipment",
        text: "Line speed matching, footprint, utilities, controls and operator safety.",
      },
    ],
  },

  // S6 · Machine Design and Development Process
  processSteps: {
    heading: "Machine Design and Development Process",
    split: 3,
    steps: [
      {
        name: "Requirement study",
        text: [
          "product, process, capacity, space and budget, with ",
          { text: "process development", to: "process" },
          " where needed.",
        ] as Rich,
        width: 100,
      },
      { name: "Concept and specification", text: ["functional specification, concept layout and options."] as Rich, width: 88 },
      { name: "Detailed design", text: ["drawings, materials, controls and safety features."] as Rich, width: 76 },
      { name: "Fabrication coordination", text: ["partner selection, quotes and build review."] as Rich, width: 64 },
      { name: "Factory acceptance", text: ["test with your product before dispatch where possible."] as Rich, width: 52 },
      { name: "Installation and commissioning", text: ["site installation, trials and operator training."] as Rich, width: 40 },
      { name: "Optimisation", text: ["fine-tuning after production starts."] as Rich, width: 28 },
    ],
  },

  // S7 · Key Design and Technical Deliverables
  deliverables: {
    heading: "Key Design and Technical Deliverables",
    split: 3,
    label: "Key Design and Technical Deliverables",
    icon: "gear",
    items: [
      "Functional specification",
      "General arrangement drawings and layout integration",
      "Material and component specifications",
      "Vendor brief and quote comparison",
      "Acceptance criteria and test protocol",
      "Commissioning report and operating guidance",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us the step you want to fix or automate",
    accent: "and your target output.",
    button: "Discuss Your Machine Requirement",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC", icon: "jar" },
      { name: "Bakery & confectionery", icon: "wheat" },
      { name: "Dairy", icon: "carton" },
      { name: "RTD beverages", icon: "bottle" },
      { name: "Nutraceuticals & supplements", icon: "flask" },
      { name: "Spices & primary processing", icon: "chili" },
      { name: "Essential oils", icon: "drop" },
      { name: "Packaging lines", icon: "crate" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Machine design ties into ",
      { text: "process development", to: "process" },
      ", ",
      { text: "plant setup", to: "plant" },
      ", ",
      { text: "plant expansion", to: "expansion" },
      " and ",
      { text: "turnkey execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Machine Design?
  why: {
    heading: "Why Choose C2Ex for Machine Design?",
    split: 4,
    items: [
      "Designed from your product and process — no one-size-fits-all machines",
      "Energy-efficient, cost-effective, hygienic design",
      "Built to FSSAI, GMP, US FDA and CE expectations",
      "Independent vendor selection and build review protect your budget",
      "Pilot-to-production path for startups",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing]:
  // "A nutraceutical manufacturer needed a custom powder blending and filling line with precise dosing. C2Ex designed a semi-automatic, dust-free machine integrated with nitrogen-flush packing. Result: product loss down 18%, output up 25%, longer shelf life, and international expansion within 6 months."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Do you build machines from scratch or only customise?",
        a: "Both: new custom machines and modifications of existing equipment.",
      },
      // [Team to confirm.] omitted: "Does C2Ex manufacture the machines?" — "We design and specify the machines and coordinate fabrication with qualified partners, with build review and acceptance testing."
      {
        q: "Can you design machines for small-scale startups?",
        a: "Yes. Pilot and small-batch machines can be designed to scale up later.",
      },
      {
        q: "Do you provide automation?",
        a: "Yes: PLC controls, SCADA monitoring, IoT sensors and automated dosing.",
      },
      {
        q: "Are the machines compliant with food safety standards?",
        a: "Designs follow FSSAI, GMP, HACCP, US FDA and CE expectations, with food-grade contact materials.",
      },
      // [Verify] omitted: "How long does custom machine development take?" — "Usually 8–20 weeks from specification to commissioning."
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
        key: "plant",
        label: "Food Processing Plant Setup",
        img: img("1581092160607-ee22621dd758"),
        alt: "Food Processing Plant Setup",
      },
      {
        key: "expansion",
        label: "Plant Expansion",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Plant Expansion",
      },
    ],
  },

  // S16 · Build Smarter Machines with C2Ex
  form: {
    heading: "Build Smarter Machines with C2Ex",
    title: ["Build Smarter Machines", "with C2Ex"],
    text: "With C2Ex, your machinery is not just equipment — it is a competitive advantage. Tell us the product, the step you want to improve or automate, and your target output. An engineer will suggest options.",
    button: "Discuss Your Machine Requirement",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

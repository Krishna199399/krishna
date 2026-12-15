// Consultant page 01 · Food Consultants (Layer 1 · main consultant hub): final page content
// from the approved content document. Edit copy here; components only handle layout and motion.
import { asset, type ConsultantKey, type MotifName, type Rich, type ServiceKey } from "../site";

const img = (id: string) => asset(`img/${id}.jpg`);

export const page = {
  slug: "food-consultants",
  title: "Food Consultants in India | C2Ex Consulting",
  description:
    "Looking for food consultants? C2Ex supports food businesses with market research, feasibility, product development, manufacturing and project consulting.",
  keywords: [
    "food consultant", "food consultants", "food consultant in India", "food and beverage consultant",
    "food business consultant", "food industry consultant", "food consultancy services",
  ],
  breadcrumb: ["Home", "Food Consultants"],
};

// 1 · Hero
export const hero = {
  eyebrow: "Food Consultants",
  eyebrowTail: "Food, beverage, dairy, nutraceutical and agri-processing",
  h1: { top: "Food Consultants", accent: "for Food & Beverage", tail: "Businesses" },
  text: "C2Ex is a team of food consultants for entrepreneurs, startups and manufacturers in India. We help you choose the right business, develop the product, plan the plant and complete the project, with food technologists, engineers and finance specialists working as one team.",
  primary: "Discuss Your Requirement",
  secondary: "WhatsApp an Expert",
};

// Hero illustration: the one team, and the four things it does (words from the hero text).
export const heroArt = {
  team: ["Food technologists", "Engineers", "Finance specialists"],
  steps: [
    { label: "Choose the right business", icon: "bean", img: img("1574323347407-f5e1ad6d020b"), alt: "Wheat grain, a raw material for a food business" },
    { label: "Develop the product", icon: "flask", img: img("1532187863486-abf9dbad1b69"), alt: "Samples being prepared in a food testing lab" },
    { label: "Plan the plant", icon: "factory", img: img("1581092160562-40aa08e78837"), alt: "Engineer drawing up equipment and layout plans" },
    { label: "Complete the project", icon: "crate", img: img("1581092160607-ee22621dd758"), alt: "Engineers commissioning processing equipment" },
  ] as { label: string; icon: MotifName; img: string; alt: string }[],
};

// 2 · Scope
export const scope = {
  heading: "Food Consulting Services for Every Stage of Business",
  lead: "A food consultant gives a food business the right help at the right stage, and each stage needs something different.",
  // Sentences 2–4 of the paragraph, one card each: "<when>, you need <need>"
  stages: [
    { when: "Before investment", need: "proof of demand and numbers that work.", covers: "Business evaluation", icon: "bean" },
    { when: "During development", need: "a recipe that scales and a shelf life buyers accept.", covers: "Product and process development", icon: "flask" },
    { when: "During setup", need: "the right machinery, licences and funding.", covers: "Manufacturing projects", icon: "factory" },
  ] as { when: string; need: string; covers: string; icon: MotifName }[],
  body: [
    // The three sentences before this one are rendered as the stage cards above ("Before investment, you need …").
    "As a food consulting company offering complete food consultancy services, C2Ex covers all three stages: business evaluation, product and process development, and manufacturing projects. You can bring us in for one step, such as a ",
    { text: "bankable Detailed Project Report (DPR)", to: "dpr" },
    ", or for the whole journey through ",
    { text: "turnkey project execution", to: "turnkey" },
    ".",
  ] as Rich,
};

// 3 · Audience
export const audience = {
  heading: "Who Needs Food Consultants?",
  intro: "Clients usually come to us at a decision point:",
  img: img("1610348725531-843dff563e2c"),
  items: [
    { who: "First-time entrepreneurs and NRIs", text: "who have capital and a goal but no fixed product or plant plan yet.", icon: "bean" },
    { who: "Startups and D2C brands", text: "with a product idea that must be developed, tested and made compliant.", icon: "jar" },
    { who: "Farmers, Farmer Producer Organisations (FPOs) and agri businesses", text: "that want to process their own crops instead of selling raw produce.", icon: "wheat" },
    { who: "Existing manufacturers", text: "adding a new product line, moving from contract manufacturing to their own plant, or expanding capacity.", icon: "factory" },
    { who: "Investors and lenders", text: "who need independent food industry advisory, a technical and financial view of a food project, before committing funds.", icon: "crate" },
  ] as { who: string; text: string; icon: MotifName }[],
  outro: "If you are looking for a food consultant in India but are not sure which service you need yet,",
  outroLink: "start with a short discovery call.",
  outroTail: "We will tell you where to begin.",
};

// 4 · Industry hubs (H2 + 6 H3)
export const segments = {
  heading: "Food Industry Segments Covered",
  intro:
    "Food is not one industry. A dairy plant, a beverage line and an essential oil unit have very different processes, risks and rules. Our food industry consultants work in six segments, so you get a food sector consultant who already knows your category. Choose the one closest to your project to see the consulting support that applies to it. Each segment page explains its own challenges, process and related services in more detail.",
  items: [
    {
      key: "processing", tags: ["RTE & RTC", "Snacks", "Bakery", "Spices", "Mills", "Frozen"],
      img: img("1565608087341-404b25492fee"), alt: "Cooks preparing food on a commercial production line",
      text: "For ready-to-eat (RTE) and ready-to-cook (RTC) foods, snacks, bakery, spices, flour and dal mills, and frozen foods. Our food manufacturing consultant team covers plant setup, process development, machinery, layout and production capacity, for new units and for running plants that need more output.",
      link: "food processing consultants",
    },
    {
      key: "beverage", tags: ["Juices", "RTD", "Functional", "Plant-based"],
      img: img("1622597467836-f3285f2131b8"), alt: "Bottled cold-pressed juices",
      text: "For juices, ready-to-drink (RTD) beverages, functional drinks and plant-based beverages. Covers beverage product development, formulation, shelf life and manufacturing plant setup, and links to three specialist pages for brands that already know exactly what they need.",
      link: "beverage consultants",
    },
    {
      key: "dairy", tags: ["Milk", "Paneer & curd", "Ghee", "Ice cream", "Milk powder"],
      img: img("1550583724-b2692b85b150"), alt: "Milk and dairy products",
      text: "For milk processing, paneer, curd, ghee, ice cream and milk powder. Covers dairy plant planning, product and process development, machinery, cold chain and licensing support, for dairy entrepreneurs, cooperatives and private processors.",
      link: "dairy consultants",
    },
    {
      key: "nutraceutical", tags: ["Protein blends", "Herbal", "Fortified", "Supplements"],
      img: img("1579722821273-0f6c7d44362f"), alt: "Functional food and nutraceutical ingredients",
      text: "For protein blends, herbal and functional products, fortified foods and health supplements. Covers formulation, ingredient selection, testing, licensing support and manufacturing planning, whether you make products yourself or through a contract manufacturer.",
      link: "nutraceutical consultants",
    },
    {
      key: "essentialOil", tags: ["Steam-distilled", "Cold-pressed", "Extracts"],
      img: img("1608571423902-eed4a5ad8108"), alt: "Amber dropper bottle of essential oil",
      text: "For steam-distilled and cold-pressed essential oils and selected extracts. Covers raw-material and market assessment, choice of extraction technology, yield planning, and plant and machinery setup for processing projects.",
      link: "essential oil and extract consultants",
    },
    {
      key: "agro", tags: ["FPOs", "Primary processing", "Value addition", "By-products"],
      img: img("1500382017468-9049fed747ef"), alt: "Farmland with crops ready for processing",
      text: "For farmers, FPOs and agri businesses that want to add value to crops instead of selling raw produce. Covers opportunity selection, primary processing, value-added products, by-product use and scheme-linked project planning.",
      link: "agro-processing consultants",
    },
  ] as { key: ConsultantKey; tags: string[]; img: string; alt: string; text: string; link: string }[],
  // Industry segment dropdown in the form (section 9).
  formOptions: ["Food processing", "Beverage", "Dairy", "Nutraceutical", "Essential oil and extract", "Agro-processing"],
};

// 5 · Capabilities (H2 + table)
export const capabilities = {
  heading: "Consulting Capabilities Across the Business Lifecycle",
  intro: "C2Ex offers 24 food consulting services, grouped by the stage of your business. Each one has its own page with full detail.",
  columns: ["Stage", "What we help you decide or build", "Services"],
  rows: [
    { stage: "Opportunity & research", decide: "Which food business to start and whether the market wants it", services: ["opportunity", "research"], icon: "bean" },
    { stage: "Feasibility & funding", decide: "Whether the project works technically and financially, and how to fund it", services: ["feasibility", "tev", "dpr", "schemes"], icon: "crate" },
    { stage: "Product & compliance", decide: "A product that tastes right, lasts and meets regulations", services: ["npd", "certification"], icon: "flask" },
    { stage: "Plant & execution", decide: "A working plant, from layout to first commercial batch", services: ["plant", "turnkey"], icon: "factory" },
  ] as { stage: string; decide: string; services: ServiceKey[]; icon: MotifName }[],
  // Display names where the document's wording differs from the catalogue name.
  labels: { research: "Market Research & Market Survey", tev: "Techno-Economic Feasibility Study", certification: "Certifications & Licensing Assistance" } as Partial<Record<ServiceKey, string>>,
  // Copy edit: the document's sentence ("…also offers specialist services such as … are linked…") had two verbs.
  note: "Specialist services from our food technology consultant team, such as reverse formulation, shelf-life improvement, machine design, lab testing, plant expansion and process optimisation, are linked from the relevant industry pages above.",
  specialist: ["reverse", "shelfLife", "machine", "lab", "expansion", "optimisation"] as ServiceKey[],
};

// 6 · Process
export const process = {
  heading: "How C2Ex Consulting Engagements Work",
  intro: "Every engagement follows the same five steps, so you always know what happens next:",
  steps: [
    { name: "Enquiry", text: "you share your idea, product or project through the form, a call or WhatsApp." },
    { name: "Requirement assessment", text: "a short discovery call to understand your budget, location, stage and goal. We tell you honestly which service fits, or whether you need us at all." },
    { name: "Proposal", text: "a written scope with deliverables, timeline and fees, so there are no surprises." },
    { name: "Planning and delivery", text: "the assigned team works through the scope, with regular updates and review points at each stage." },
    { name: "Handover and next step", text: "you receive the reports, files or working plant, plus a clear recommendation on what to do next." },
  ],
  outro: "Most clients start with one service and continue with the next stage once the first result is in hand.",
};

// 7 · Trust
export const trust = {
  heading: "Why Work with C2Ex Consulting?",
  items: [
    { title: "One team across the whole journey.", text: "Food technologists, engineers and finance specialists work together, so the product, the plant and the DPR match each other. You get food business advisory and technical work from the same people." },
    { title: "Honest advice.", text: "We recommend against ideas that do not fit your budget or market, even if it means a smaller engagement." },
    { title: "Practical scheme knowledge.", text: "We build PM Formalisation of Micro Food Processing Enterprises (PMFME), Pradhan Mantri Kisan SAMPADA Yojana (PMKSY), Agriculture Infrastructure Fund (AIF) and state scheme fit into the plan from day one, instead of applying as an afterthought." },
  ],
  schemes: ["PMFME", "PMKSY", "AIF", "State schemes"],
  // "Proof, not promises." Hidden until C2Ex supplies verified figures: years in business, projects completed,
  // clients served, and 1–2 named examples with client permission. Never fill with estimates.
  proof: [] as { value: string; label: string }[],
  proofTitle: "Proof, not promises.",
};

// 8 · FAQ
export const faqs = {
  heading: "Frequently Asked Questions About Food Consultants",
  items: [
    { q: "What does a food consultant do?", a: "A food consultant helps a business make and execute decisions about food products and manufacturing. This includes choosing a business, research and feasibility, product development, licensing, plant design, funding and project management." },
    { q: "When should a business hire food consultants?", a: "Hire food consultants before a major commitment: choosing a product, buying land or machinery, applying for a bank loan, launching a new product or expanding a plant. Early advice usually costs far less than fixing a wrong decision." },
    { q: "What types of food businesses can benefit from consulting?", a: "Food processing, beverages, dairy, nutraceuticals, essential oils and agri-processing businesses all benefit. Clients range from first-time entrepreneurs, startups and FPOs to established manufacturers adding new product lines, moving to their own plant or expanding capacity." },
    { q: "Do food consultants help with manufacturing plant setup?", a: "Yes. C2Ex plans the process, layout, machinery, utilities and licences, prepares the DPR, supports funding, supervises installation and stays through trial production. See our food processing plant setup service for details." },
    { q: "Can food consultants assist with product development and formulation?", a: "Yes. Our food technologists develop new recipes, improve existing products, match benchmark products through reverse formulation and validate shelf life with lab tests. We then scale the recipe so your factory or co-packer can produce it consistently." },
    { q: "How can a business get started with C2Ex?", a: "Share your idea, product or project through the form or WhatsApp. A team member will call within one working day, understand your stage, budget and goal, and suggest the right first step before any fee is discussed." },
  ],
};

// 9 · CTA + form
export const cta = {
  heading: ["Discuss Your", "Food Business Requirement"] as [string, string],
  text: "Whether you need a food business consultant for a new idea or a food and beverage consultant for an existing plant, tell us what you want to build, your budget range and where you are today. Our team will call within one working day and suggest the right starting point, even if that is a single study rather than a full project.",
  button: "Discuss Your Requirement",
  replyNote: "Our team replies within one working day.",
  stages: ["Just exploring ideas", "Have an idea to validate", "Need feasibility / DPR", "Developing a product", "Ready to set up a plant", "Existing plant: new line or expansion"],
  investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
  timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
};

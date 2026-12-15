// 13 · Lab Testing Assistance: exact content from approved markdown document.
// Note: URL kept as /lab-testing-assistance/. [Team: confirm] lab-ownership statements omitted into comments below.
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const labData: ServicePageData = {
  page: {
    key: "lab" as ServiceKey,
    slug: "lab-testing-assistance",
    title: "Food Lab Testing Assistance – Test Planning and Lab Coordination - C2Ex",
    description:
      "Know which food tests you need and get them done right: nutrition, microbiology, pesticide, heavy metal and water testing via qualified third-party labs, with report review.",
    keywords: [
      "food testing lab",
      "food testing laboratory",
      "food testing services",
      "water testing lab",
      "food testing lab near me",
      "food testing lab Bangalore",
      "nutritional analysis",
      "food sample testing",
      "food safety testing",
      "milk testing lab",
      "nutrition label testing",
      "pesticide residue testing",
    ],
    breadcrumb: ["Home", "Services", "Process & Technology Development", "Lab Testing Assistance"],
    serviceType: "Lab Testing Assistance",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Process & Technology Development",
    h1: { top: "Food Lab Testing Assistance", accent: "for Food, Beverage", tail: "& Nutraceutical Businesses" },
    sub: "Not sure which tests your product needs — or what the report means? C2Ex selects the right tests, coordinates sampling with qualified third-party laboratories, and explains the results and next steps for labels, licences and exports.",
    proof: [
      "Test plans for FSSAI labels, shelf life and export",
      "Coordination with qualified third-party labs",
      "Plain-language report interpretation",
    ],
    primary: "Plan My Product Testing",
    secondary: "WhatsApp a Food Technologist",
    motifs: ["flask", "jar", "bottle"],
  },

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Food Lab Testing Assistance Services
  intro: {
    heading: "Our Food Lab Testing Assistance Services",
    // [Team: confirm] omitted pending verification: "C2Ex does not run its own testing laboratory."
    story: [
      "We act as your technical coordinator: we decide which tests your product actually needs, choose a lab qualified for those tests, guide ",
      { mark: "sample collection and dispatch" },
      ", handle documentation, and ",
    ],
    resolve: "review the report with you.",
    richBody: [
      "This saves money on unnecessary tests, avoids rejected samples, and turns test numbers into decisions — a corrected label, a process change, or a document for your licence or buyer. We check that the chosen lab can perform each required parameter.",
    ],
  },

  // S4 · When Is Product Testing Required?
  who: {
    heading: "When Is Product Testing Required?",
    split: 3,
    items: [
      { icon: "carton", text: "Before launch, for the nutrition label and FSSAI" },
      { icon: "jar", text: "To set or confirm shelf life" },
      { icon: "crate", text: "For export buyers and target-country limits" },
      { icon: "gear", text: "For certification audits" },
      { icon: "flask", text: "After a complaint, failed batch or raw-material change" },
      { icon: "drop", text: "For periodic product and water monitoring" },
    ],
  },

  // S5a · Types of Food and Product Testing
  componentCards: {
    heading: "Types of Food and Product Testing",
    split: 3,
    items: [
      {
        title: "Microbiological Testing",
        icon: "flask",
        text: "Total plate count, yeast and mould, coliforms, E. coli, Salmonella, Listeria and other pathogens; water, environmental swabs and hygiene validation.",
      },
      {
        title: "Chemical and Nutritional Analysis",
        icon: "bowl",
        text: "Energy, protein, fat, carbohydrate, sugars, fibre, sodium, vitamins and minerals for nutrition labels; moisture, pH, acidity, peroxide value; preservatives and additives.",
      },
      {
        title: "Contaminant and Residue Testing",
        icon: "bean",
        text: "Pesticide residues, heavy metals (lead, arsenic, cadmium, mercury), mycotoxins (aflatoxins), allergens and toxicology.",
      },
      {
        title: "Nutraceutical and Herbal Testing",
        icon: "leaf",
        text: "Phytochemicals (alkaloids, flavonoids, tannins), bioactive markers (curcumin, lycopene, resveratrol) and AYUSH compliance tests.",
      },
      {
        title: "Shelf-life, Packaging and Water Testing",
        icon: "jar",
        text: "Shelf-life and stability studies, food-contact migration, packaging strength, and process and drinking water testing.",
      },
    ],
  },

  // S5b · Testing Requirements by Product Category
  unitMatrix: {
    heading: "Testing Requirements by Product Category",
    split: 3,
    columns: ["Product", "Typical tests"],
    items: [
      {
        unit: "Packaged foods and snacks",
        focus: "Nutrition panel, moisture, peroxide value, microbiology, aflatoxin (nuts)",
        icon: "chili",
      },
      {
        unit: "Dairy",
        focus: "Fat, SNF, adulterants, microbiology, antibiotic residues",
        icon: "carton",
      },
      {
        unit: "Beverages and juices",
        focus: "Brix, acidity, preservatives, microbiology, heavy metals",
        icon: "bottle",
      },
      {
        unit: "Spices",
        focus: "Moisture, volatile oil, pesticide residues, microbiology, aflatoxin",
        icon: "wheat",
      },
      {
        unit: "Nutraceuticals",
        focus: "Active markers, heavy metals, microbiology, label claims",
        icon: "flask",
      },
      {
        unit: "Packaged drinking water",
        focus: "Parameters of the applicable BIS standard",
        icon: "drop",
      },
      {
        unit: "Export products",
        focus: "Target-country residue and microbiology limits",
        icon: "crate",
      },
    ],
  },

  // S5c · How to Select the Right Food Testing Laboratory
  fundingRoutes: {
    heading: "How to Select the Right Food Testing Laboratory",
    split: 4,
    items: [
      { icon: "flask", text: "Check the lab can perform each required test (not just the lab name)" },
      { icon: "carton", text: "Use FSSAI-notified labs for regulatory samples where required" },
      { icon: "gear", text: "Confirm method, sample quantity, turnaround and report format" },
      { icon: "crate", text: "For exports, confirm the buyer accepts the lab's reports" },
    ],
  },

  // S6 · Sample Submission and Testing Process
  processSteps: {
    heading: "Sample Submission and Testing Process",
    split: 3,
    steps: [
      { name: "Requirement assessment", text: ["purpose and test list."] as Rich, width: 100 },
      { name: "Lab selection and quote", text: ["suitable lab chosen for the tests."] as Rich, width: 84 },
      { name: "Sampling guidance", text: ["quantity, packing, labelling, chain of custody and cold chain."] as Rich, width: 68 },
      { name: "Testing", text: ["at the lab."] as Rich, width: 52 },
      { name: "Report review", text: ["results checked against limits and your label."] as Rich, width: 36 },
      {
        name: "Action plan",
        text: ["label corrections, ", { text: "reformulation", to: "reformulation" }, ", process changes or retests."] as Rich,
        width: 22,
      },
    ],
  },

  // S6b · Understanding Test Reports and Results
  decisionImpact: {
    heading: "Understanding Test Reports and Results",
    split: 3,
    afterProcess: true,
    text: [
      "A report lists each parameter, method, result, unit and sometimes the limit. We compare results with FSSAI and buyer limits, check nutrition values against your label within allowed tolerances, and explain any failure: its likely cause, how serious it is and what to fix.",
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "flask",
    items: [
      "Test plan",
      "Lab recommendation and sampling instructions",
      "Report review note with pass/fail and label implications",
      "Corrective action recommendations",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Tell us your product and why you need testing.",
    accent: "We will send a test plan and lab options.",
    button: "Plan My Product Testing",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "Packaged foods", icon: "carton" },
      { name: "Dairy", icon: "carton" },
      { name: "Beverages", icon: "bottle" },
      { name: "Spices", icon: "chili" },
      { name: "Bakery", icon: "wheat" },
      { name: "RTE & RTC", icon: "jar" },
      { name: "Nutraceuticals & herbal products", icon: "flask" },
      { name: "Packaged drinking water", icon: "drop" },
      { name: "Agri-products for export", icon: "crate" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Testing supports ",
      { text: "shelf-life improvement", to: "shelfLife" },
      ", ",
      { text: "certifications and licensing", to: "certification" },
      ", ",
      { text: "reverse formulation", to: "reverse" },
      " and ",
      { text: "product reformulation", to: "reformulation" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Lab Testing Assistance?
  why: {
    heading: "Why Choose C2Ex for Lab Testing Assistance?",
    split: 4,
    items: [
      "Access to third-party testing labs across India, chosen per test",
      "You test only what is needed, which saves cost",
      "End-to-end documentation and correct sampling, so results are not rejected",
      "Fast, transparent reporting with food technologists interpreting results",
      "FSSAI, AYUSH, ISO and export requirements covered",
    ],
  },

  // S12 · Relevant Testing Support / Case Studies
  // [Verify + client permission before publishing]:
  // "A ready-to-drink beverage startup in Maharashtra needed nutrition label testing and stability analysis before entering retail. C2Ex arranged testing in third-party labs, supplied the nutrition compliance reports for FSSAI and ran shelf-life tests to support the expiry date on the label. Result: launch across modern retail chains in India within 6 months."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Why is lab testing important for food and nutraceutical products?",
        a: "It protects consumers and supports regulatory compliance and accurate labelling, which are needed for approvals and market entry.",
      },
      // [Team to confirm.] omitted: "Does C2Ex have its own testing lab?" — "We coordinate testing with qualified third-party labs and review the results."
      {
        q: "How do you choose the right lab?",
        a: "We choose a lab that can perform each test your product needs, accepted by the relevant authority or buyer, with suitable turnaround time and cost.",
      },
      {
        q: "How long does lab testing take?",
        a: "Basic nutrition and microbiology tests usually take about 7–10 days; residue tests may take longer; shelf-life studies run for weeks to months.",
      },
      {
        q: "Do you provide export-compliant testing?",
        a: "Yes, for US FDA, EU, Halal and other buyer requirements.",
      },
      {
        q: "Can startups get testing done?",
        a: "Yes, with a lean test plan that covers what is legally and commercially needed.",
      },
      {
        q: "Will you help interpret lab reports?",
        a: "Yes. We explain each result, compare it with limits and your label, and recommend corrections.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "shelfLife",
        label: "Shelf-life Improvement",
        img: img("1556911220-e15b29be8c8f"),
        alt: "Shelf-life Improvement",
      },
      {
        key: "certification",
        label: "Certifications & Licensing",
        img: img("1586528116311-ad8dd3c8310d"),
        alt: "Certifications & Licensing",
      },
      {
        key: "reverse",
        label: "Reverse Formulation",
        img: img("1579722821273-0f6c7d44362f"),
        alt: "Reverse Formulation",
      },
    ],
  },

  // S16 · Get Your Products Tested with Confidence
  form: {
    heading: "Get Your Products Tested with Confidence",
    title: ["Get Your Products", "Tested with Confidence"],
    text: "With C2Ex, your products don't just meet standards, they hold up to every buyer and regulator check. Tell us the product and why you need testing — label, licence, shelf life, export or a complaint. We will send a test plan and lab options.",
    button: "Plan My Product Testing",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

// 06 · Government Schemes & Subsidy Consulting: exact content from approved markdown document.
// Note: consolidates /government-schemes-subsidies-food-industry-india/ and /central-govt-schemes-grants/ -> /schemes-subsidies/ (configure server/host 301 redirects).
import { asset, type MotifName, type Rich, type ServiceKey } from "../site";
import type { ServicePageData } from "./types";

const img = (id: string) => asset(`img/${id}.jpg`);

export const schemesData: ServicePageData = {
  page: {
    key: "schemes" as ServiceKey,
    slug: "schemes-subsidies",
    title: "Food Processing Subsidy & Govt Schemes (PMFME, PMKSY) - C2Ex",
    description:
      "Find the right food processing scheme — PMFME, PMKSY, AIF, PMEGP and state subsidies — and apply with a compliant DPR. Eligibility check by C2Ex.",
    keywords: [
      "PMFME scheme",
      "PMEGP scheme",
      "PMKSY scheme",
      "food processing subsidy",
      "Agriculture Infrastructure Fund",
      "subsidy for food processing unit",
      "PMFME subsidy",
      "PMEGP subsidy",
      "MoFPI scheme",
      "food processing scheme",
      "credit linked capital subsidy",
    ],
    breadcrumb: ["Home", "Services", "Feasibility & Investment Planning", "Government Schemes & Subsidy Consulting"],
    serviceType: "Government Schemes & Subsidy Consulting",
  },

  // S1 · Hero
  hero: {
    eyebrow: "Feasibility & Investment Planning",
    h1: { top: "Government Schemes & Subsidy", accent: "for Food Processing", tail: "in India" },
    sub: "Lower your project cost with the right central and state scheme. C2Ex checks your eligibility, prepares the scheme-compliant DPR and documents, files the application and follows up until sanction — with no false promises.",
    proof: [
      "PMFME, PMKSY, AIF, PMEGP and state food processing policies",
      "DPR + application + follow-up in one team",
      "Scheme facts reviewed and dated",
    ],
    primary: "Check My Scheme Eligibility",
    secondary: "Download the Scheme Checklist",
    // [Confirm] replace "#documents" with downloadable checklist URL when provided.
    secondaryHref: "#documents",
    motifs: ["leaf", "wheat", "carton"],
  },

  // S1b · Notice (under hero)
  heroNotice:
    "Scheme information last reviewed: 12 December 2026. Scheme rules, limits and deadlines change; we confirm the current guidelines before every application.",

  // S2 · Clients We Work With
  clients: {
    heading: "Clients We Work With",
    text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
    // [6–10 client logos, with client approval and descriptive alt text]
    logos: [],
  },

  // S3 · Our Government Schemes and Subsidy Support Services
  intro: {
    heading: "Our Government Schemes and Subsidy Support Services",
    story: [
      "India's central and state governments support food processing, dairy, beverages, essential oils and agro-industries through capital subsidies, grants-in-aid, interest subvention and credit guarantees. These schemes encourage entrepreneurship, rural development, food infrastructure and exports. Getting the benefit is the hard part: ",
      { mark: "finding the scheme that fits" },
      ", ",
      { mark: "meeting its eligibility and cost rules" },
      ", and ",
    ],
    resolve: "preparing documents that pass scrutiny.",
    richBody: [
      "C2Ex maps your project to applicable schemes, prepares the ",
      { text: "bankable DPR", to: "dpr" },
      " and documents, files the application and coordinates with banks and departments until sanction and release. Support levels vary by scheme, location and applicant (see the table below). We do not guarantee approval or an amount; the authority decides. We make sure your application is complete, eligible and well presented.",
    ],
  },

  // S5a · Government Schemes for Food Processing Businesses (table + 3 H3 cards)
  schemeMatrix: {
    heading: "Government Schemes for Food Processing Businesses",
    split: 4,
    columns: ["Scheme", "Who it suits", "Support (as published)", "Status to check"],
    items: [
      {
        scheme: "PMFME",
        href: "https://pmfme.mofpi.gov.in/",
        suffix: " (MoFPI)",
        suits: "Micro units, SHGs, FPOs, cooperatives",
        support:
          "35% credit-linked capital subsidy, up to ₹10 lakh per unit; up to ₹3 crore for group common infrastructure; branding and marketing support; ODOP focus; min. 10% promoter contribution",
        status: "Extended to September 2026; five-year continuation proposed — confirm",
        icon: "leaf",
      },
      {
        scheme: "PMKSY",
        href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2227546",
        suffix: " (MoFPI)",
        suits: "Medium and large units, cold chain, agro-processing clusters, unit creation/expansion",
        support:
          "Grants-in-aid on reimbursement, generally 35% of eligible cost, 50% in difficult areas and for SC/ST, FPOs, SHGs, with component ceilings",
        status: "Outlay approved for 2021–26; confirm open components",
        icon: "factory",
      },
      {
        scheme: "Agriculture Infrastructure Fund",
        href: "https://myscheme.gov.in/schemes/aif",
        suits: "Post-harvest, primary processing, storage, FPOs",
        support: "3% a year interest subvention on loans up to ₹2 crore for up to 7 years + credit guarantee",
        status: "Runs to 2029–30",
        icon: "wheat",
      },
      {
        scheme: "PMEGP (KVIC)",
        suits: "First-generation micro enterprises",
        // [Verify rates] omitted until verified
        support: "Margin-money subsidy",
        status: "Check KVIC portal",
        icon: "crate",
      },
      // [Verify current schemes] omitted pending verification: "MSME / Startup India / Stand-Up India"
      {
        scheme: "APEDA",
        suits: "Export-oriented units",
        support: "Export infrastructure, quality and lab support, market development, trade fairs",
        status: "Check APEDA",
        icon: "carton",
      },
      // [Verify] omitted pending verification: "AYUSH / NABARD / dairy schemes"
    ],
  },

  factors: {
    items: [
      {
        icon: "leaf",
        title: "PMFME and PMEGP",
        text: "For micro units and first-time founders: spice grinding, bakery, pickles, millet products, small dairy. Products matching your district's ODOP item get priority under PMFME.",
      },
      {
        icon: "factory",
        title: "PMKSY and MoFPI Schemes",
        text: "For larger units creating or expanding processing capacity, cold chains and agro-processing clusters. The grant is paid on reimbursement, so the financing plan must cover the full cost first.",
      },
      {
        icon: "wheat",
        title: "Agriculture Infrastructure Fund",
        text: [
          "For farm-gate and post-harvest infrastructure — sorting, grading, primary processing, warehouses, cold storage. It lowers interest cost rather than giving a capital grant. See ",
          { text: "primary processing plant setup", to: "primary" },
          ".",
        ],
      },
      // [Verify each before listing.] omitted: "Other Relevant Central and State Schemes" (APEDA, NABARD-linked, dairy NDDB/AHIDF, AYUSH)
    ],
  },

  // S5b · Schemes Based on Industry and Project Type
  unitMatrix: {
    heading: "Schemes Based on Industry and Project Type",
    split: 4,
    columns: ["Project type", "Schemes usually explored"],
    items: [
      {
        unit: "Micro unit (spices, bakery, pickles)",
        focus: "PMFME, PMEGP, state micro-enterprise schemes",
        icon: "chili",
      },
      {
        unit: "New medium/large processing plant",
        focus: "PMKSY, state food processing policy",
        icon: "factory",
      },
      {
        unit: "Primary processing, storage, FPO projects",
        focus: "AIF, PMFME (groups), state agri schemes",
        icon: "wheat",
      },
      {
        unit: "Dairy plant",
        focus: ["Dairy schemes, AIF, state policy (see ", { text: "dairy plant setup", to: "dairy" }, ")"],
        icon: "carton",
      },
      {
        unit: "Export-oriented unit",
        focus: "APEDA, state export incentives",
        icon: "crate",
      },
      {
        unit: "FPO agri value addition",
        focus: ["PMFME common infrastructure, AIF (see ", { text: "agri value addition", to: "agri" }, ")"],
        icon: "leaf",
      },
    ],
  },

  // S5c · State Government Subsidies and Incentives
  complianceCallout: {
    heading: "State Government Subsidies and Incentives",
    split: 3,
    // [Verify] omitted: "C2Ex has worked with state frameworks in Karnataka, Maharashtra, Goa, Gujarat, Telangana and Tamil Nadu [Verify], and checks the current policy for your state before applying."
    text: [
      "Each state has its own food processing or industrial policy, usually offering capital investment subsidy, interest subsidy on term loans, electricity duty and stamp duty concessions, and extra benefits for women entrepreneurs, SC/ST promoters and backward regions.",
    ],
  },

  // S5d · Eligibility Criteria and Project Requirements
  decisionImpact: {
    heading: "Eligibility Criteria and Project Requirements",
    split: 4,
    text: [
      "Most schemes check: applicant type (individual, firm, company, LLP, FPO, SHG, cooperative); unit size and project cost; promoter contribution; bank-loan linkage; eligible and ineligible cost heads (land is usually ineligible); location; and licences such as ",
      { text: "FSSAI and Udyam", to: "certification" },
      ".",
    ],
  },

  // S5e · Documents Required for Scheme Applications
  documents: {
    heading: "Documents Required for Scheme Applications",
    split: 3,
    id: "documents",
    beforeProcess: true,
    items: [
      { icon: "bean", text: "Applicant KYC, PAN, Aadhaar, bank details" },
      { icon: "crate", text: "Company/FPO registration" },
      { icon: "carton", text: "Udyam and FSSAI" },
      { icon: "leaf", text: "Land documents or lease" },
      { icon: "flask", text: "Scheme-format DPR" },
      { icon: "gear", text: "Machinery and civil quotations" },
      { icon: "factory", text: "Bank sanction or in-principle letter (credit-linked schemes)" },
      { icon: "bowl", text: "Past financial statements (existing units)" },
    ],
  },

  // S6 · Our Scheme Support Process
  processSteps: {
    heading: "Our Scheme Support Process",
    split: 3,
    steps: [
      { name: "Eligibility and scheme mapping", text: ["project review and a shortlist of applicable central and state schemes."] as Rich, width: 100 },
      { name: "DPR and documentation", text: ["scheme-compliant DPR, financials and supporting documents."] as Rich, width: 82 },
      { name: "Application filing", text: ["online and offline submission on the scheme portal."] as Rich, width: 64 },
      { name: "Liaison and follow-up", text: ["answers to bank and department queries."] as Rich, width: 48 },
      { name: "Sanction and claim support", text: ["inspections, release or reimbursement claims, and post-sanction reporting."] as Rich, width: 32 },
    ],
  },

  // S7 · Key Deliverables
  deliverables: {
    heading: "Key Deliverables",
    split: 1,
    label: "Key Deliverables",
    icon: "leaf",
    items: [
      "Scheme eligibility report",
      "Scheme-compliant DPR and cost schedules",
      "Complete application file",
      "Query responses and follow-up log",
    ],
  },

  // S8 · Mid-page CTA
  midCta: {
    text: "Not sure which scheme fits your project?",
    accent: "Get an eligibility check.",
    button: "Check My Scheme Eligibility",
  },

  // S9 · Industries We Serve
  industries: {
    heading: "Industries We Serve",
    split: 1,
    items: [
      { name: "RTE & RTC", icon: "jar" },
      { name: "Beverages", icon: "bottle" },
      { name: "Dairy", icon: "carton" },
      { name: "Bakery", icon: "wheat" },
      { name: "Spices", icon: "chili" },
      { name: "Fruit & vegetable processing", icon: "fruit" },
      { name: "Cold chain", icon: "crate" },
      { name: "Essential oils", icon: "drop" },
      { name: "Nutraceuticals", icon: "flask" },
      { name: "Agri-processing", icon: "factory" },
    ] as { name: string; icon: MotifName }[],
  },

  // S10 · Our Expertise – End-to-End Consulting Services
  expertise: {
    heading: "Our Expertise – End-to-End Consulting Services",
    split: 4,
    text: [
      "Scheme support connects the ",
      { text: "DPR", to: "dpr" },
      " to ",
      { text: "plant setup", to: "plant" },
      ", ",
      { text: "licensing", to: "certification" },
      " and ",
      { text: "turnkey execution", to: "turnkey" },
      ". Explore all our services:",
    ] as Rich,
  },

  // S11 · Why Choose C2Ex for Scheme Support?
  why: {
    heading: "Why Choose C2Ex for Scheme Support?",
    split: 4,
    items: [
      "One team prepares the DPR and the application, so the two always match.",
      "Food technologists confirm the technical and cost heads the scheme will check.",
      // [Verify] omitted pending verification: "Experience with MoFPI, APEDA and state schemes across several states [Verify]."
      "Clear advice: we tell you when a project does not qualify.",
    ],
  },

  // S12 · Relevant Projects / Case Studies
  // [Verify + client permission before publishing; separate "sanctioned" from "disbursed" and confirm percentages]:
  // "RTC food startup, Belagavi, Karnataka: C2Ex prepared a subsidy-compliant DPR, filed the application under MoFPI PMKSY and coordinated with the bank and authorities. Result: subsidy approved within 4 months; 35% capital subsidy sanctioned; over ₹1.2 crore saved on project cost."
  // "Food processing unit, Karnataka: application under PMKSY – Creation of Food Processing & Preservation Capacity. Result: 40% capital subsidy secured, lowering project cost and improving ROI."
  caseStudies: [],

  // S13 · Fuelling Your Business Ambitions with Our Driving Force (hidden until figures are verified)
  numbers: [],

  // S14 · Frequently Asked Questions
  faqs: {
    heading: "Frequently Asked Questions",
    title: ["Frequently Asked", "Questions"],
    items: [
      {
        q: "Which industries are eligible for food processing subsidies?",
        a: "RTE, RTC, beverages, dairy, cold chain, agro-processing, essential oils and nutraceutical projects are eligible under different schemes, subject to each scheme's rules.",
      },
      {
        q: "What subsidy is available for a food processing unit?",
        a: "It depends on unit size, location and scheme. PMFME offers 35% of eligible cost up to ₹10 lakh for micro units; PMKSY offers grants-in-aid generally at 35% of eligible cost for larger units. State policies can add more.",
      },
      {
        q: "Is the PMFME scheme still open?",
        a: "PMFME was extended to September 2026, and a five-year continuation has been proposed. Check the official portal or ask us for current status before applying.",
      },
      {
        q: "Who is eligible for central food processing subsidies?",
        a: "Individuals, proprietorships, partnerships, LLPs, private companies, FPOs, SHGs and cooperatives, depending on the scheme.",
      },
      {
        q: "How long does subsidy approval take?",
        a: "Usually several months, depending on the scheme, the bank and document readiness. Disbursement can take longer than approval.",
      },
      {
        q: "Can you help with both central and state subsidies?",
        a: "Yes. Some state policies allow benefits alongside central schemes; others limit combined support. We check the rules for your state.",
      },
      {
        q: "Do you guarantee subsidy approval?",
        a: "No. Approval depends on the authority. We make the application complete and compliant so it is not rejected for avoidable reasons.",
      },
    ],
  },

  // S15 · Related Services
  related: {
    heading: "Related Services",
    items: [
      {
        key: "dpr",
        label: "Bankable DPR",
        img: img("1581092160562-40aa08e78837"),
        alt: "Bankable DPR",
      },
      {
        key: "plant",
        label: "Food Processing Plant Setup",
        img: img("1581092160607-ee22621dd758"),
        alt: "Food Processing Plant Setup",
      },
      {
        key: "agri",
        label: "Agri Value Addition",
        img: img("1574323347407-f5e1ad6d020b"),
        alt: "Agri Value Addition",
      },
    ],
  },

  // S16 · Check Your Scheme Eligibility
  form: {
    heading: "Check Your Scheme Eligibility",
    title: ["Check Your", "Scheme Eligibility"],
    text: "Tell us your product, location, project cost and applicant type. We will tell you which schemes fit and what you need to apply.",
    button: "Check My Scheme Eligibility",
    stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
    investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
    timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
    replyNote: "Our team replies within one working day.",
  },
};

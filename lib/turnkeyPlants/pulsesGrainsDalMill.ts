import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const pulsesGrainsDalMillData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/pulses-grains-dal-mill-plant-setup",
    plantCode: "PLANT 18",
    categoryLabel: "Ingredients",
    breadcrumbTitle: "Pulses, Grains & Dal Mill Plant",
    metaTitle: "Pulses, Grains & Dal Mill Plant Setup Cost - C2Ex",
    metaDescription:
      "Planning a dal mill or pulses processing plant? See indicative setup cost, dehusking and splitting machinery, capacity in TPH, yield and project steps.",
    keywords: [
      "dal mill plant setup",
      "pulses processing plant",
      "grain processing unit",
      "dal mill plant cost",
      "dal mill business investment",
      "dal mill machinery",
      "dal mill capacity per hour",
      "turnkey dal mill plant",
    ],
    serviceType: "turnkey dal mill plant",
    claudeSearch:
      "Planning a dal mill or pulses processing plant? See indicative setup cost, dehusking and splitting machinery, capacity in TPH, yield and project steps.",
    img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
    imgAlt: "Pulses, Grains & Dal Mill Plant Setup",
    icon: "wheat",
  },
  hero: {
    h1Top: "Pulses, Grains & Dal Mill Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Dal is a daily staple, and a well-run dal mill makes money on small margins and high volume. The difference between profit and loss is usually yield: how much clean dal you get from each tonne of whole pulses. This page explains the plant options, machinery and indicative investment. C2Ex helps traders, FPOs and agri businesses plan pulses processing plants.",
    ctaLabel: "Discuss Your Dal Mill Project",
  },
  productFamilies: {
    heading: "What Can a Pulses & Grain Plant Make?",
    split: 3,
    items: [
      {
        name: "Split dal",
        desc: "toor, moong, urad, masoor, chana dal.",
      },
      {
        name: "Cleaned and polished whole pulses",
        desc: "for retail and export.",
      },
      {
        name: "Besan and dal flours",
        desc: "with an added milling line.",
      },
      {
        name: "Grain cleaning and grading",
        desc: "wheat, rice and other grains.",
      },
    ],
    closingNote:
      "Each pulse behaves differently. Toor and urad are harder to dehusk than moong or masoor. A good plant handles several pulses with the right settings.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "250–500 kg/hour",
        basis: "1–2 shifts, mini dal mill",
        bestFor: "FPOs, rural enterprises",
      },
      {
        tier: "Medium-scale",
        capacity: "1–2 tonnes/hour",
        basis: "2 shifts, full cleaning, sorting, polishing",
        bestFor: "Regional millers",
      },
      {
        tier: "Large-scale",
        capacity: "5 tonnes/hour and above",
        basis: "Automated, colour sorting, packing",
        bestFor: "Large brands, exporters",
      },
    ],
    footnote:
      "Capacity is on whole pulse input. Dal recovery is commonly 65–80%, depending on pulse and process.",
  },
  investment: {
    heading: "Dal Mill Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–70 lakh" },
      { tier: "Medium-scale", amount: "₹2–5 crore" },
      { tier: "Large-scale", amount: "₹10 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Mill shed, raw and finished godowns" },
      { component: "Machinery", covers: "Cleaning, pitting, conditioning, dehusking, splitting, grading" },
      { component: "Utilities", covers: "Power, dust collection, drying yard or dryer" },
      { component: "Installation", covers: "Erection, elevator and conveyor alignment" },
      { component: "Pre-operative", covers: "Licences, DPR, trial milling" },
      { component: "Working capital", covers: "Pulse stocks bought at harvest, bags, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get a Dal Mill Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for a Dal Mill",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Pre-cleaner and destoner", role: "Removes dust, stones", selection: "Throughput" },
      { name: "Pitting or emery roller", role: "Scratches husk for easier removal", selection: "Pulse type" },
      { name: "Conditioning and drying system", role: "Oil and water treatment, drying", selection: "Dry vs. wet method" },
      { name: "Dehusker and splitter", role: "Removes husk, splits grain", selection: "Recovery rate" },
      { name: "Grader and aspirator", role: "Separates dal, husk and brokens", selection: "Grades required" },
      { name: "Polisher", role: "Gives finish", selection: "Market preference" },
      { name: "Colour sorter (optional)", role: "Removes discoloured grains", selection: "Premium markets" },
    ],
    summaryNote:
      "Essential: cleaning, pitting, conditioning, dehusking, splitting and grading. Polishers and colour sorters are added for premium and export markets.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Dal Milling Process",
    split: 2,
    steps: [
      "Receiving",
      "cleaning",
      "size grading",
      "pitting",
      "oil and water conditioning",
      "drying",
      "dehusking",
      "splitting",
      "aspiration and grading",
      "polishing",
      "sorting",
      "packing.",
    ],
    marginNote:
      "What matters most: conditioning and drying, which decide how cleanly the husk comes off and how much dal breaks. Better recovery directly improves profit.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–5,000 sq. ft. for a small mill, plus godowns." },
      { label: "Power", value: "roughly 30–75 kW connected load." },
      { label: "Drying", value: "sun-drying yard or mechanical dryer." },
      { label: "Dust control", value: "cyclones and good ventilation." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Whole pulses are 85–90% of your cost, so buying well matters more than anything else. Husk, chuni and brokens are sold as cattle feed. A small mill typically needs 5–8 people per shift.",
  },
  locations: {
    heading: "Where to Set Up a Pulses, Grains & Dal Mill in India",
    split: 5,
    body: [
      "Dal and grain mills should sit close to growing belts and mandis. States worth comparing include ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      ", ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      " and ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and local permissions.",
      "Pollution control consent, where applicable.",
      "APMC or mandi registration for trading, as required by your state.",
      "Legal Metrology registration for packed dal.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How a Dal Mill Project Moves",
    split: 4,
    steps: [
      "Pulse and market study",
      "feasibility",
      "DPR",
      "machinery and layout",
      "procurement",
      "installation",
      "trial milling and production.",
    ],
    timelineNote: "Small mills often take 3–5 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Which pulses are grown or traded near you?",
      "Bulk trade or branded packs?",
      "Do you have money to stock up at harvest?",
      "What recovery do current mills in your area achieve?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up a Dal Mill",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [
        { text: "Primary processing plant setup", to: "primary" },
        " and ",
        { text: "manufacturing optimisation", to: "optimisation" },
        " for better recovery",
      ],
      [
        { text: "Bankable DPR", to: "dpr" },
        " and ",
        { text: "government scheme support", to: "schemes" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Dal Mill Plant Setup",
    headingSplit: ["FAQs About Dal Mill", "Plant Setup"],
    items: [
      {
        q: "How much does a mini dal mill cost?",
        a: "A small dal mill of 250–500 kg per hour typically needs ₹25–70 lakh excluding land. Conditioning, drying and grading equipment drive the range. A DPR confirms the right figure for your pulses.",
      },
      {
        q: "What is the dal recovery percentage?",
        a: "Commonly 65–80% of whole pulse weight, depending on the pulse, its quality and the milling method. Every percentage point of recovery has a big effect on profit. Better conditioning and drying are the main ways to improve it.",
      },
      {
        q: "Dry method or wet method?",
        a: "The dry method uses oil and sun or mechanical drying; the wet method soaks pulses first. The choice depends on pulse type, local practice and the finish your buyers want.",
      },
      {
        q: "Can one mill process all pulses?",
        a: "Usually yes, with machine adjustments. Toor and urad need more conditioning than moong or masoor. Plan for changeovers and cleaning. Experienced operators make a big difference to recovery.",
      },
      {
        q: "What happens to husk and brokens?",
        a: "They are sold as cattle feed or used as fuel. These by-products add meaningful revenue, so include them in your financial plan. Brokens can also go into besan or other products.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Dal Mill?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still exploring?", action: "Explore Pulses Processing Opportunities" },
      { lead: "Want numbers first?", action: "Get a Dal Mill Investment Assessment" },
      { lead: "Running a mill?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Dal Mill Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "Millet processing plant",
        slug: "turnkey-food-plant-setup/millet-processing-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
      {
        label: "Protein extraction plant",
        slug: "turnkey-food-plant-setup/protein-extraction-plant-setup",
        img: asset("img/1579722821273-0f6c7d44362f.jpg"),
        icon: "flask",
        live: true,
      },
      {
        label: "Edible oil plant",
        slug: "turnkey-food-plant-setup/edible-oil-plant-setup",
        img: asset("img/1608571423902-eed4a5ad8108.jpg"),
        icon: "drop",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const rtcFoodData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
    plantCode: "PLANT 04",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "RTC Food Plant",
    metaTitle: "RTC Food Plant Setup: Cost, Retort & Machinery - C2Ex",
    metaDescription:
      "Planning a ready-to-cook food plant? See indicative cost and machinery for premixes, retort meals, canned and freeze-dried foods, plus licences and locations.",
    keywords: [
      "ready to cook food plant setup",
      "RTC food manufacturing plant",
      "retort pouch food plant",
      "instant premix plant",
      "RTC food plant cost",
      "retort food business investment",
      "retort machine for food",
      "premix manufacturing machine",
      "turnkey RTC food plant",
    ],
    serviceType: "turnkey RTC food plant",
    claudeSearch:
      "Planning a ready-to-cook food plant? See indicative cost and machinery for premixes, retort meals, canned and freeze-dried foods, plus licences and locations.",
    img: asset("img/1547592180-85f173990554.jpg"),
    imgAlt: "RTC Food Plant Setup",
    icon: "bowl",
  },
  hero: {
    h1Top: "RTC Food Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Idli and dosa premixes, retort pouch curries, canned foods and freeze-dried meals all save time in the kitchen, at home, in hotels and on the move. They also demand strict process control, because many must stay safe for months at room temperature. This page covers RTC product lines, machinery, locations and indicative investment. C2Ex helps entrepreneurs and food brands plan and build these plants.",
    ctaLabel: "Discuss Your RTC Food Plant Project",
  },
  productFamilies: {
    heading: "What Can an RTC Food Plant Make?",
    split: 3,
    items: [
      {
        name: "Dry premixes",
        desc: "idli, dosa, upma, poha, khichdi, gravy and soup premixes.",
      },
      {
        name: "Retort meals",
        desc: "dal, rajma, curries, biryani and pulao in retort pouches or trays.",
      },
      {
        name: "Canned foods",
        desc: "vegetables, pulses, curries and fruit in cans.",
      },
      {
        name: "Freeze-dried foods",
        desc: "meals, fruits and vegetables for travel, defence and export.",
      },
      {
        name: "Instant products",
        desc: "instant soups, noodles and dehydrated meals.",
      },
    ],
    closingNote:
      "Dry premixes need roasting, blending and packing. Retort and canned foods need cooking, filling, sealing and sterilisation. Freeze drying is a separate, high-value line. Your product choice decides most of the investment.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "500 kg–1 tonne/day",
        basis: "1 shift, batch roasting and blending, or one batch retort",
        bestFor: "Startups, FPOs, D2C brands",
      },
      {
        tier: "Medium-scale",
        capacity: "3–8 tonnes/day",
        basis: "2 shifts, continuous roasting, multiple retorts, auto packing",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "20 tonnes/day and above",
        basis: "Automated retort, canning or freeze-drying lines",
        bestFor: "National brands, institutional and export supply",
      },
    ],
    footnote:
      "Retort cycle time and freeze-dryer batch size set real output for those lines.",
  },
  investment: {
    heading: "RTC Food Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹80 lakh–5 crore (with retort)" },
      { tier: "Medium-scale", amount: "₹3–8 crore" },
      { tier: "Large-scale", amount: "Up to ₹30 crore" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      {
        component: "Building",
        covers: "Hygienic zoning for dry, cooking, filling and post-retort areas",
      },
      {
        component: "Machinery",
        covers: "Roasting, blending, cooking kettles, fillers, sealers, retorts, seamers, freeze dryers",
      },
      {
        component: "Utilities",
        covers: "Boiler, chilled water, compressed air, power",
      },
      { component: "Installation", covers: "Erection, heat-penetration trials" },
      { component: "Pre-operative", covers: "Licences, DPR, shelf-life validation" },
      { component: "Working capital", covers: "Ingredients, pouches, cans, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Dry-premix-only plants sit at the lower end; retort, canning and freeze drying sit higher. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an RTC Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for RTC Food Manufacturing",
    split: 3,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      {
        name: "Roaster, pulveriser and ribbon blender",
        role: "Make dry premixes",
        selection: "Batch size",
      },
      {
        name: "Steam-jacketed kettles",
        role: "Cook curries and gravies",
        selection: "Batch size, stirring",
      },
      {
        name: "Pouch filler and sealer",
        role: "Fills and seals retort pouches",
        selection: "Fill accuracy, seal strength",
      },
      {
        name: "Retort (sterilizer)",
        role: "Sterilises sealed pouches, trays and cans",
        selection: "Water spray vs. steam-air",
      },
      {
        name: "Can filler and seamer",
        role: "Fills and seals cans",
        selection: "Can size",
      },
      {
        name: "Freeze dryer",
        role: "Removes water at low temperature",
        selection: "Batch size, product",
      },
      {
        name: "Packing machine",
        role: "Packs premixes and cartons",
        selection: "Pack format",
      },
    ],
    summaryNote:
      "Essential for premixes: roaster, grinder, blender and packing. For retort and canned foods: kettles, filling, sealing or seaming, retort and boiler. The retort is the heart of a shelf-stable plant.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "RTC Food Manufacturing Process",
    split: 2,
    flows: [
      {
        label: "Premixes:",
        steps: ["cleaning", "roasting", "grinding", "sifting", "blending", "packing."],
      },
      {
        label: "Retort and canned:",
        steps: [
          "preparation",
          "cooking",
          "filling",
          "sealing or seaming",
          "retort sterilisation",
          "cooling",
          "inspection",
          "cartoning.",
        ],
      },
      {
        label: "Freeze-dried:",
        steps: ["cooking or preparation", "freezing", "freeze drying", "packing under nitrogen."],
      },
    ],
    marginNote:
      "What matters most: moisture control in premixes, validated time-temperature processes for retort and canned foods, and seal integrity.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      { label: "Space", value: "about 2,000–6,000 sq. ft. for a small unit, depending on lines." },
      { label: "Power", value: "roughly 40–100 kW connected load; freeze dryers add more." },
      { label: "Steam", value: "a boiler for kettles and retorts." },
      { label: "Layout", value: "separate dry, cooking, filling and post-retort zones." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Inputs include rice, rava, pulses, millets, vegetables, spices, oil, retort pouches and cans. Packaging, fuel and power are big cost drivers along with ingredients. A small unit typically needs 8–15 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an RTC Food Plant in India",
    split: 5,
    body: [
      "RTC plants work best close to grain, pulse and vegetable supply and to their main markets. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Tamil Nadu", path: "locations/india/tamil-nadu" },
      ", ",
      { text: "Andhra Pradesh", path: "locations/india/andhra-pradesh" },
      ", ",
      { text: "Maharashtra", path: "locations/india/maharashtra" },
      " and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ". Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence for the product category.",
      "Factory licence and boiler registration.",
      "Fire NOC and pollution control consent.",
      "Legal Metrology registration.",
      "Export registrations and buyer audits, if you plan to export.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an RTC Plant Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "recipe trials",
      "feasibility",
      "DPR",
      "layout and retort or line selection",
      "procurement",
      "installation",
      "heat-penetration trials, shelf-life validation and production.",
    ],
    timelineNote: "Premix units often take 3–5 months; retort plants 6–9 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Premixes, retort meals, canned or freeze-dried foods?",
      "Is your recipe ready for retort, or does it need reformulation?",
      "Can your sales absorb a retort's minimum batch output?",
      "Retail, institutional, travel or export buyers?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an RTC Food Plant",
    split: 6,
    items: [
      [
        { text: "Food product development", to: "npd" },
        " and ",
        { text: "shelf-life validation", to: "shelfLife" },
      ],
      [
        { text: "Techno-economic feasibility", to: "tev" },
        " and a ",
        { text: "bankable DPR", to: "dpr" },
      ],
      [
        "Retort selection and layout through our ",
        { text: "RTE & RTC plant setup service", to: "rte" },
      ],
      [
        { text: "Turnkey project execution", to: "turnkey" },
        " through trials",
      ],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About RTC Food Plant Setup",
    headingSplit: ["FAQs About RTC", "Food Plant Setup"],
    items: [
      {
        q: "How much does a small ready-to-cook food plant cost?",
        a: "A small RTC unit typically needs ₹80 lakh to ₹5 crore excluding land. A dry-premix unit sits at the lower end; adding a retort takes it higher. A DPR confirms your exact figure.",
      },
      {
        q: "What shelf life can retort meals achieve?",
        a: "Many retort pouch meals reach 9–12 months at room temperature. The real figure depends on recipe, process and packaging, and must be validated through testing before launch.",
      },
      {
        q: "Retort pouch or can?",
        a: "Pouches are lighter and heat faster; cans are sturdier and suit some export buyers. Your market and product decide the format.",
      },
      {
        q: "When does freeze drying make sense?",
        a: "For high-value products such as travel meals, defence supply or premium fruit, where light weight and long shelf life justify the higher cost.",
      },
      {
        q: "Can one plant make premixes and retort meals?",
        a: "Yes, with separate dry and wet zones sharing utilities. Plan both in the layout from the start.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your RTC Food Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing products?", action: "Explore RTC Food Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an RTC Plant Investment Assessment" },
      { lead: "Running a food unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey RTC Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTE food plant",
        slug: "turnkey-food-plant-setup/rte-food-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "crate",
        live: true,
      },
      {
        label: "Food dehydration plant",
        slug: "turnkey-food-plant-setup/food-dehydration-plant-setup",
        img: asset("img/1610348725531-843dff563e2c.jpg"),
        icon: "leaf",
        live: true,
      },
      {
        label: "Spice processing and premix plant",
        slug: "turnkey-food-plant-setup/spice-processing-plant-setup",
        img: asset("img/1596040033229-a9821ebd058d.jpg"),
        icon: "chili",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

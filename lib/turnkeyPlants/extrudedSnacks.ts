import { asset } from "../site";
import type { TurnkeyPlantData } from "./types";

export const extrudedSnacksData: TurnkeyPlantData = {
  page: {
    slug: "turnkey-food-plant-setup/extruded-snacks-plant-setup",
    plantCode: "PLANT 01",
    categoryLabel: "Snacks & Bakery",
    breadcrumbTitle: "Extruded Snacks Plant",
    metaTitle: "Extruded Snacks Plant Setup: Cost & Machinery - C2Ex",
    metaDescription:
      "Planning an extruded snacks plant? See indicative cost, extruder line machinery, capacity, raw materials, licences, locations and project steps.",
    keywords: [
      "extruded snacks plant setup",
      "extruded snacks manufacturing plant",
      "corn puff plant",
      "extruded snacks plant cost",
      "puffs business investment",
      "snacks extruder machine",
      "extruded snacks production line",
      "turnkey extruded snacks plant",
    ],
    serviceType: "turnkey extruded snacks plant",
    claudeSearch:
      "Planning an extruded snacks plant? See indicative cost, extruder line machinery, capacity, raw materials, licences, locations and project steps.",
    img: asset("img/1565608087341-404b25492fee.jpg"),
    imgAlt: "Extruded Snacks Plant Setup",
    icon: "bowl",
  },
  hero: {
    h1Top: "Extruded Snacks Plant Setup:",
    h1Accent: "Cost, Machinery, Capacity & Project Planning",
    lead: "Corn puffs, rings, curls, crunchy sticks and cereal shapes are some of the fastest-moving packs in Indian retail. Behind every crisp, airy bite is an extruder working at the right moisture, temperature and pressure. This page shows the products, extrusion line, locations and indicative investment for an extruded snacks plant. C2Ex helps entrepreneurs and snack brands plan and build these plants.",
    ctaLabel: "Discuss Your Extruded Snacks Plant Project",
  },
  productFamilies: {
    heading: "What Can an Extruded Snacks Plant Make?",
    split: 5,
    items: [
      { name: "Direct-expanded puffs", desc: "corn puffs, rings, balls, curls and stars." },
      { name: "Fried extruded snacks", desc: "crunchy sticks and kurkure-style snacks." },
      {
        name: "Pellets (third-generation snacks)",
        desc: "made, dried and sold for frying or puffing later.",
      },
      { name: "Better-for-you puffs", desc: "millet, multigrain, lentil and protein puffs." },
      { name: "Breakfast cereals", desc: "filled pillows and shapes on larger lines." },
    ],
    closingNote:
      "Direct-expanded puffs come off the extruder ready to dry and flavour. Fried snacks add a fryer. Pellets need long drying but travel well. The product decides the extruder type.",
  },
  configurations: {
    heading: "Plant Configurations and Production Capacity",
    split: 3,
    columns: ["Configuration", "Typical capacity", "Basis", "Best for"],
    rows: [
      {
        tier: "Small-scale",
        capacity: "80–150 kg/hour",
        basis: "1 shift, single-screw extruder, batch flavouring",
        bestFor: "Local brands, first-time entrepreneurs",
      },
      {
        tier: "Medium-scale",
        capacity: "250–500 kg/hour",
        basis: "2 shifts, twin-screw extruder, continuous dryer, auto packing",
        bestFor: "Regional brands, private label",
      },
      {
        tier: "Large-scale",
        capacity: "1 tonne/hour and above",
        basis: "Multiple automated lines",
        bestFor: "National brands, cereal makers",
      },
    ],
    footnote:
      "Capacities are finished-product output. Light puffs fill large packs, so packing and storage space grow quickly with volume.",
  },
  investment: {
    heading: "Extruded Snacks Plant Setup Cost",
    split: 3,
    intro: "Indicative project investment, excluding land:",
    columns: ["Configuration", "Indicative project investment"],
    tierRows: [
      { tier: "Small-scale", amount: "₹25–60 lakh" },
      { tier: "Medium-scale", amount: "₹3–5.5 crore" },
      { tier: "Large-scale", amount: "₹8–20 crore onwards" },
    ],
    budgetColumns: ["Component", "What it covers"],
    budgetRows: [
      { component: "Building", covers: "Raw store, extrusion hall, packing, finished goods" },
      {
        component: "Machinery",
        covers: "Mixing, extrusion, drying, flavouring, frying (if any), packing",
      },
      { component: "Utilities", covers: "Power, compressed air, fuel for dryer or fryer" },
      { component: "Installation", covers: "Erection, die trials, operator training" },
      { component: "Pre-operative", covers: "Licences, DPR, recipe trials" },
      { component: "Working capital", covers: "Grits, oil, seasonings, packaging, wages" },
    ],
    assumptions:
      "Assumptions: includes building, machinery, utilities, installation and initial working capital; excludes land and GST. Twin-screw lines sit at the top of each range. Basis: C2Ex planning ranges, December 2026.",
    disclaimerLabel: "Please note:",
    disclaimer:
      "These are indicative planning ranges, not a quotation. Your actual cost depends on capacity, products, location, machinery and automation. We confirm project-specific numbers through a feasibility study or DPR.",
    ctaLabel: "Get an Extruded Snacks Plant Investment Assessment",
  },
  machinery: {
    heading: "Machinery Required for Extruded Snacks Manufacturing",
    split: 4,
    columns: ["Machinery", "What it does", "Selection point"],
    rows: [
      { name: "Mixer and conveyor", role: "Mixes grits with water", selection: "Batch size" },
      {
        name: "Extruder (single or twin screw)",
        role: "Cooks and expands the dough",
        selection: "Product range, recipe flexibility",
      },
      { name: "Dies and cutter", role: "Gives shape and length", selection: "Number of shapes" },
      { name: "Dryer or toaster", role: "Brings moisture down", selection: "Throughput" },
      {
        name: "Flavouring drum with oil and seasoning applicator",
        role: "Coats evenly",
        selection: "Flavour changeover",
      },
      { name: "Packing machine", role: "Weighs, fills, nitrogen-flushes", selection: "Pack size" },
    ],
    summaryNote:
      "Essential: mixer, extruder, dryer, flavouring and packing. A fryer is added for fried snacks; long pellet dryers for third-generation snacks.",
    ctaLabel: "Discuss Machinery & Production Capacity",
  },
  processFlow: {
    heading: "Extruded Snacks Process",
    split: 2,
    steps: [
      "Raw material receiving",
      "mixing with water",
      "extrusion and cutting",
      "drying or toasting",
      "(frying, if needed)",
      "oil and seasoning coating",
      "cooling",
      "quality check",
      "nitrogen-flushed packing",
      "storage.",
    ],
    marginNote:
      "What matters most: grit particle size, moisture before extrusion, extruder temperature and final moisture. Puffs that pick up moisture lose their crunch quickly, so packing must follow fast.",
  },
  utilities: {
    heading: "Factory Space, Power and Utilities",
    split: 3,
    items: [
      {
        label: "Space",
        value: "about 2,500–5,000 sq. ft. for a small unit, with generous finished-goods space.",
      },
      {
        label: "Power",
        value: "roughly 60–120 kW connected load; extruders are power-hungry.",
      },
      { label: "Heating", value: "electric, gas or diesel for dryers and fryers." },
      { label: "Layout", value: "dust control at mixing and seasoning; separate packing room." },
    ],
  },
  rawMaterials: {
    heading: "Raw Materials and Operating Costs",
    split: 3,
    body: "Main inputs are maize grits, rice, millet and pulse flours, edible oil, seasonings and laminated pouches. Power, seasoning and packaging are big cost drivers along with grits. A small unit typically needs 6–10 people per shift.",
  },
  locations: {
    heading: "Where to Set Up an Extruded Snacks Plant in India",
    split: 6,
    body: [
      "Plants benefit from steady maize and grain supply and fast access to retail markets. States worth comparing include ",
      { text: "Karnataka", path: "locations/india/karnataka" },
      ", ",
      { text: "Bihar", path: "locations/india/bihar" },
      " and ",
      { text: "Madhya Pradesh", path: "locations/india/madhya-pradesh" },
      " for maize and grains, and ",
      { text: "Gujarat", path: "locations/india/gujarat" },
      ", ",
      { text: "Uttar Pradesh", path: "locations/india/uttar-pradesh" },
      " and ",
      { text: "Rajasthan", path: "locations/india/rajasthan" },
      " for large snack markets. Each state page lists raw materials, food parks and schemes.",
    ],
  },
  licences: {
    heading: "Licences and Approvals",
    split: 2,
    items: [
      "FSSAI licence.",
      "Factory licence and local permissions.",
      "Fire NOC and pollution control consent, where applicable.",
      "Legal Metrology registration.",
      "GST and Udyam registration.",
    ],
    note: "We verify the current list for your state.",
  },
  projectMoves: {
    heading: "How an Extruded Snacks Project Moves",
    split: 4,
    steps: [
      "Product and market study",
      "recipe and die trials",
      "feasibility",
      "DPR",
      "layout and extruder selection",
      "procurement",
      "installation",
      "trials and production.",
    ],
    timelineNote: "Small units often take 4–6 months.",
  },
  checkBefore: {
    heading: "What to Check Before You Invest",
    split: 4,
    questions: [
      "Direct-expanded puffs, fried snacks or pellets?",
      "Single-screw for one product, or twin-screw for flexibility?",
      "How will you compete on price and shelf presence?",
      "Do you have space for bulky finished goods?",
    ],
  },
  howC2ExHelps: {
    heading: "How C2Ex Helps You Set Up an Extruded Snacks Plant",
    split: 6,
    items: [
      [
        { text: "Business opportunity identification", to: "opportunity" },
        " and ",
        { text: "market feasibility", to: "feasibility" },
      ],
      [{ text: "Food product development", to: "npd" }, " for recipes and seasonings"],
      [{ text: "Bankable DPR", to: "dpr" }, " and ", { text: "government scheme support", to: "schemes" }],
      ["Extruder selection, layout and ", { text: "turnkey project execution", to: "turnkey" }],
    ],
    note: "Vendors supply machinery and civil work; we plan, coordinate and check.",
  },
  faqs: {
    heading: "FAQs About Extruded Snacks Plant Setup",
    headingSplit: ["FAQs About Extruded", "Snacks Plant Setup"],
    items: [
      {
        q: "How much does a small extruded snacks plant cost?",
        a: "A small single-screw line typically needs ₹25–60 lakh excluding land. Twin-screw extruders and automatic packing push the cost higher. A DPR confirms your exact figure.",
      },
      {
        q: "Single-screw or twin-screw extruder?",
        a: "Single-screw extruders are cheaper and suit simple corn puffs. Twin-screw extruders handle more recipes, including millet and protein puffs and cereals. Your product range should decide.",
      },
      {
        q: "Can I make millet or protein puffs?",
        a: "Yes, but these recipes expand differently from corn and usually need recipe trials and often a twin-screw extruder. Product development before buying machinery saves costly mistakes.",
      },
      {
        q: "Why is nitrogen flushing needed?",
        a: "It protects puffs from moisture and oxidation, keeps them crisp and cushions the pack against breakage. It is standard for most retail extruded snacks.",
      },
      {
        q: "Is government support available?",
        a: "Schemes such as PMFME and PMEGP have supported small snack units. Eligibility and benefits change, so we check current guidelines for your project.",
      },
    ],
  },
  readyPlan: {
    heading: "Ready to Plan Your Extruded Snacks Plant?",
    split: 4,
    intro: "Tell us where you are, and we will suggest the right next step.",
    actions: [
      { lead: "Still choosing a product?", action: "Explore Snacks Business Opportunities" },
      { lead: "Want numbers first?", action: "Get an Extruded Snacks Plant Investment Assessment" },
      { lead: "Already running a unit?", action: "Plan Your Plant Expansion" },
      { lead: "Need a bank-ready report?", action: "Discuss Your Feasibility Study & DPR" },
      { lead: "Ready to build?", action: "Discuss Your Turnkey Extruded Snacks Plant Project" },
    ],
    relatedHeading: "Related plant guides:",
    relatedPlants: [
      {
        label: "RTC food plant",
        slug: "turnkey-food-plant-setup/rtc-food-plant-setup",
        img: asset("img/1547592180-85f173990554.jpg"),
        icon: "bowl",
        live: true,
      },
      {
        label: "RTE food plant",
        slug: "turnkey-food-plant-setup/rte-food-plant-setup",
        img: asset("img/1565608087341-404b25492fee.jpg"),
        icon: "crate",
        live: true,
      },
      {
        label: "Animal feed plant",
        slug: "turnkey-food-plant-setup/animal-feed-plant-setup",
        img: asset("img/1574323347407-f5e1ad6d020b.jpg"),
        icon: "wheat",
        live: true,
      },
    ],
    formLabel: "Next step",
  },
};

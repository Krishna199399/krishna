// All homepage copy and imagery lives here, so text can be edited without touching components.

// Photos are bundled in public/img (originally from Unsplash). Relative paths keep the static export portable.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { asset, type ServiceKey } from "./site";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const u = (id: string, _w?: number) => asset(`img/${id}.jpg`);

export const nav = [
  { label: "Who we help", href: "#solutions" },
  { label: "Our approach", href: "#journey" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "About C2Ex", href: "#about" },
];

export const hero = {
  eyebrow: "C2Ex Consulting · Food & manufacturing",
  titleTop: "Build what’s next.",
  titleGrad: "Make it manufacturable.",
  copy:
    "Whether you’re starting a food business, expanding a manufacturing operation or bringing a new product to market, the decisions behind it need to work together. C2Ex helps connect the opportunity, the technical plan and the path to execution.",
  note: "For new projects, growing manufacturers and businesses entering their next category.",
  labels: ["Opportunity", "Product & process", "Manufacturing", "Business growth"],
};

export const marquee = [
  "Fruit & vegetable processing",
  "Grains & bakery",
  "Spices & oils",
  "RTE & frozen foods",
  "Beverages",
  "Dairy & ice cream",
  "Nutraceuticals",
  "Botanical extracts",
  "Agri value addition",
  "Snacks & confectionery",
  "Processing technology",
  "Packaging & cold chain",
];

export const pathways = [
  {
    short: "I'm starting a food business",
    sub: "Turn an idea into a viable product and manufacturing project.",
    title: "Starting a food manufacturing business",
    detail:
      "You have an idea or investment ambition. First, understand the market and product opportunity; then test feasibility, define the project and establish a realistic route into manufacturing.",
    img: u("1547592180-85f173990554"),
    steps: ["Opportunity research", "Market validation", "Feasibility", "Plant planning"],
  },
  {
    short: "I'm expanding my manufacturing business",
    sub: "Add capacity, a production line or a new facility.",
    title: "Expanding an existing manufacturing business",
    detail:
      "You already manufacture and understand your market. The next step may be more capacity, a new line, a larger facility or a better way to produce. C2Ex helps connect the expansion objective with process, machinery and project requirements.",
    img: u("1581091226825-a6a2a5aee158"),
    steps: ["Capacity review", "Line requirements", "Technology selection", "Expansion plan"],
  },
  {
    short: "I'm entering a new market or category",
    sub: "Diversify into a new product segment or industry.",
    title: "Entering a new market or category",
    detail:
      "Your current business is established, but you want to enter a different category or market. Evaluate the opportunity, customer requirements, raw materials, process fit and capabilities needed before committing.",
    img: u("1604908176997-125f25cc6f3d"),
    steps: ["Category research", "Market fit", "Technical assessment", "Entry strategy"],
  },
  {
    short: "I'm developing new products",
    sub: "Build a product pipeline and prepare concepts for scale.",
    title: "Building a new product pipeline",
    detail:
      "You have a product concept, a customer brief or a category opportunity. Develop and refine the product, validate its key characteristics and work through the process and scale-up requirements.",
    img: u("1556911220-e15b29be8c8f"),
    steps: ["Product brief", "Formulation", "Trials & validation", "Scale-up"],
  },
  {
    short: "I need to improve operations",
    sub: "Address production, process, quality or cost challenges.",
    title: "Improving an existing operation",
    detail:
      "You are already producing, but something needs to improve: yield, quality, cost, capacity, consistency or process performance. Start with the actual constraint and define the right technical response.",
    img: u("1581092160562-40aa08e78837"),
    steps: ["Problem diagnosis", "Process review", "Improvement options", "Implementation plan"],
  },
  {
    short: "I'm evaluating a major investment",
    sub: "Understand feasibility, project scope and investment needs.",
    title: "Evaluating a major investment or project",
    detail:
      "You are assessing a significant project and need clarity before making commitments. Bring the market case, technical scope, project requirements and investment assumptions into one structured evaluation.",
    img: u("1486406146926-c627a92ad1ab"),
    steps: ["Project definition", "Feasibility", "Investment planning", "DPR & project scope"],
  },
];

export const journey = {
  stages: [
    { title: "Discover", text: "Find the opportunity and define the business need.", tag: "Market & opportunity" },
    { title: "Evaluate", text: "Test market fit, feasibility and investment assumptions.", tag: "Feasibility & DPR" },
    { title: "Develop", text: "Shape the product, formulation and process route.", tag: "Product & technology" },
    { title: "Establish", text: "Plan the facility, machinery and project requirements.", tag: "Plant & project" },
    { title: "Launch", text: "Prepare for production, readiness and commercialization.", tag: "Production readiness" },
    { title: "Grow", text: "Improve performance, expand and enter new categories.", tag: "Growth & optimization" },
  ],
  branches: [
    "New business journey",
    "Existing manufacturer journey",
    "New product journey",
    "Major project journey",
  ],
};

// `service`: links the card to that service page once the page is live (see lib/site.ts).
export const capabilities: { tag: string; title: string; text: string; foot: string; service?: ServiceKey }[] = [
  { tag: "Intelligence", title: "Market & opportunity research", text: "Understand category potential, customer demand, competition, raw materials and the opportunity behind a project.", foot: "Know what to build", service: "opportunity" },
  { tag: "Investment", title: "Feasibility & project planning", text: "Evaluate project viability, technical and economic requirements, investment considerations and project scope.", foot: "Make informed decisions" },
  { tag: "Product", title: "Product development & formulation", text: "Develop and refine products through formulation, trials, standardization, validation and scale-up planning.", foot: "Turn concepts into products" },
  { tag: "Technology", title: "Process & technology development", text: "Evaluate processing routes, technology choices, production requirements and technical problem-solving.", foot: "Make the process work" },
  { tag: "Project", title: "Plant & manufacturing development", text: "Plan facility requirements, layouts, machinery, utilities, production lines and project implementation.", foot: "Prepare for production" },
  { tag: "Performance", title: "Growth & operational improvement", text: "Explore expansion, diversification, process improvement, productivity, optimization and new growth opportunities.", foot: "Build the next stage" },
];

export const sectorFilters = [
  { key: "all", label: "All categories" },
  { key: "food", label: "Food processing" },
  { key: "beverage", label: "Beverages & dairy" },
  { key: "nutrition", label: "Nutrition & ingredients" },
  { key: "ecosystem", label: "Agri & ecosystem" },
] as const;

export type SectorGroup = Exclude<(typeof sectorFilters)[number]["key"], "all">;

export const sectors: {
  group: SectorGroup; count: string; kicker: string; title: string; text: string; img: string; alt: string;
}[] = [
  { group: "food", count: "Raw materials", kicker: "Fresh & processed", title: "Fruits & vegetable processing", text: "Juices, pulps, purees, dehydrated products, frozen produce and value-added formats.", img: u("1547592180-85f173990554", 800), alt: "Fresh fruits and vegetables" },
  { group: "food", count: "Grain-based", kicker: "Staples & bakery", title: "Grains, cereals & bakery", text: "Flour, cereals, pulses, breakfast products, bakery, biscuits and grain-based foods.", img: u("1509440159596-0249088772ff", 800), alt: "Bakery and grain products" },
  { group: "food", count: "Ingredients", kicker: "Flavour & processing", title: "Spices, oils & seasonings", text: "Cleaning, grading, grinding, extraction, blending, edible oils and specialty ingredients.", img: u("1596040033229-a9821ebd058d", 800), alt: "Spices and seasonings" },
  { group: "food", count: "Convenience", kicker: "Convenience foods", title: "RTE, RTC & frozen foods", text: "Ready meals, frozen snacks, parathas, prepared foods and convenient product formats.", img: u("1568901346375-23c9450c58cd", 800), alt: "Ready-to-eat food" },
  { group: "beverage", count: "Beverages", kicker: "Liquid products", title: "Beverages & concentrates", text: "Fruit drinks, functional beverages, concentrates, premixes, tea, coffee and botanical drinks.", img: u("1544145945-f90425340c7e", 800), alt: "Beverage assortment" },
  { group: "beverage", count: "Dairy", kicker: "Dairy & chilled", title: "Dairy & ice cream", text: "Milk products, fermented dairy, cheese, butter, frozen desserts and dairy-based foods.", img: u("1550583724-b2692b85b150", 800), alt: "Milk and dairy products" },
  { group: "nutrition", count: "Nutrition", kicker: "Specialized products", title: "Nutraceuticals & functional foods", text: "Specialty nutrition, protein products, functional foods and purpose-led formulations.", img: u("1579722821273-0f6c7d44362f", 800), alt: "Functional food ingredients" },
  { group: "nutrition", count: "Specialty", kicker: "Extracts & ingredients", title: "Botanical extracts & ingredients", text: "Essential oils, oleoresins, plant extracts, specialty ingredients and natural products.", img: u("1603909223429-69bb7101f420", 800), alt: "Botanical ingredients" },
  { group: "ecosystem", count: "Agriculture", kicker: "Farm-to-value", title: "Agricultural value addition", text: "Processing opportunities built around crops, regional raw materials and by-product value.", img: u("1500382017468-9049fed747ef", 800), alt: "Agricultural fields" },
  { group: "food", count: "Snacks", kicker: "Consumer products", title: "Snacks & confectionery", text: "Savoury snacks, extruded products, sweets, chocolate and confectionery manufacturing.", img: u("1512621776951-a57141f2eefd", 800), alt: "Prepared food and snacks" },
  { group: "ecosystem", count: "Production", kicker: "Manufacturing ecosystem", title: "Machinery & processing technology", text: "Production lines, equipment selection, process systems, automation and facility requirements.", img: u("1581092160607-ee22621dd758", 800), alt: "Industrial processing machinery" },
  { group: "ecosystem", count: "Infrastructure", kicker: "Beyond the product", title: "Packaging, cold chain & allied sectors", text: "Packaging, storage, cold-chain, animal nutrition and connected processing infrastructure.", img: u("1586528116311-ad8dd3c8310d", 800), alt: "Warehouse and supply chain" },
];

export const approach = {
  eyebrow: "The C2Ex approach",
  title: "Not just a recommendation. A clearer route to execution.",
  copy:
    "Manufacturing decisions are connected. A product choice affects process requirements. Process requirements shape equipment and facility planning. Investment decisions influence the scale and sequence of the project. C2Ex’s role is to help bring these considerations into one project conversation.",
  points: [
    { title: "Start with the requirement", text: "Understand the business objective, project stage and real constraint." },
    { title: "Connect the decisions", text: "Bring market, investment and technical considerations together." },
    { title: "Define the scope", text: "Clarify deliverables, dependencies and the right support required." },
    { title: "Move with purpose", text: "Build a practical path towards development, implementation or growth." },
  ],
};

export const regions = {
  nodes: [
    { title: "Agricultural base", text: "Regional crops & raw materials" },
    { title: "Food clusters", text: "Processing & product categories" },
    { title: "Technical ecosystem", text: "Technology, machinery & expertise" },
    { title: "Market access", text: "Manufacturing, distribution & growth" },
  ],
  principles: [
    { title: "India first", text: "Understand local markets, resources and project realities." },
    { title: "Sector connected", text: "Link raw materials, processing and finished products." },
    { title: "Selective global reach", text: "Explore UAE/GCC and other opportunities with validation." },
    { title: "Capability led", text: "Match each engagement to proven scope and delivery." },
  ],
};

export const faqs = [
  { q: "Can C2Ex help if I am only at the business idea stage?", a: "Yes. The initial discussion can help clarify the opportunity, market questions, product direction, feasibility needs and what should be validated before larger commitments are made." },
  { q: "We already manufacture products. Can C2Ex support expansion?", a: "The project can begin with an existing operation. Requirements may include a new production line, additional capacity, a new product category, diversification, process improvement or facility development." },
  { q: "Can I approach C2Ex for product development alone?", a: "Product development can be a focused requirement. Depending on the product and brief, the discussion may cover formulation, trials, validation, process selection and the route to scale-up." },
  { q: "Does every engagement include turnkey project execution?", a: "No. The scope depends on the project and the specific capabilities and delivery partners required. Deliverables, responsibilities and any partner involvement should be clearly defined before engagement." },
  { q: "What should I bring to the first discussion?", a: "A short description of the business, product or project idea, current stage, target market, broad investment range if known, timeline and the decision or challenge you need help with are useful starting points." },
];

export const requirementOptions = [
  "Starting a food manufacturing business",
  "Expanding an existing business",
  "Entering a new market or category",
  "Developing a new product",
  "Improving manufacturing operations",
  "Evaluating an investment or project",
  "Other / not sure yet",
];

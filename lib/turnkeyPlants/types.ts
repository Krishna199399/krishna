import type { MotifName, Rich } from "../site";

export type TurnkeyPlantData = {
  page: {
    slug: string;
    plantCode: string;
    categoryLabel: string;
    breadcrumbTitle: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    serviceType: string;
    claudeSearch: string;
    img: string;
    imgAlt: string;
    icon: MotifName;
  };
  hero: {
    h1Top: string;
    h1Accent: string;
    lead: string;
    ctaLabel: string;
  };
  productFamilies: {
    heading: string;
    split: number;
    intro?: string;
    items?: { name: string; desc: string }[];
    subSections?: { heading: string; body: string }[];
    closingNote?: string;
  };
  configurations: {
    heading: string;
    split: number;
    columns: [string, string, string, string];
    rows: { tier: string; capacity: string; basis: string; bestFor: string }[];
    footnote: string;
  };
  investment: {
    heading: string;
    split: number;
    intro: string;
    columns: [string, string];
    tierRows: { tier: string; amount: string }[];
    budgetTitle?: string;
    budgetColumns: [string, string];
    budgetRows: { component: string; covers: string }[];
    assumptions: string;
    disclaimerLabel: string;
    disclaimer: string;
    ctaLabel: string;
  };
  machinery: {
    heading: string;
    split: number;
    columns: [string, string, string];
    rows: { name: string; role: string; selection: string }[];
    summaryNote: string;
    ctaLabel: string;
  };
  processFlow: {
    heading: string;
    split: number;
    steps?: string[];
    flows?: { label: string; steps: string[] }[];
    scaleNote?: string;
    marginNote: string;
  };
  utilities: {
    heading: string;
    split: number;
    items: { label: string; value: string }[];
  };
  rawMaterials: {
    heading: string;
    split: number;
    body: string;
  };
  locations?: {
    heading: string;
    split: number;
    body: Rich;
  };
  licences: {
    heading: string;
    split: number;
    items: string[];
    note: string;
  };
  projectMoves: {
    heading: string;
    split: number;
    steps: string[];
    timelineNote: string;
  };
  checkBefore: {
    heading: string;
    split: number;
    questions: string[];
  };
  howC2ExHelps: {
    heading: string;
    split: number;
    items: Rich[];
    note: string;
  };
  faqs: {
    heading: string;
    headingSplit: [string, string];
    items: { q: string; a: string }[];
  };
  readyPlan: {
    heading: string;
    split: number;
    intro: string;
    actions: { lead: string; action: string }[];
    relatedHeading: string;
    relatedPlants: { label: string; slug: string; img?: string; icon?: MotifName; live?: boolean }[];
    formLabel: string;
  };
};

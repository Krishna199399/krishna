import type { MotifName, Rich, ServiceKey } from "../site";

export type ShowcaseMode = "radar" | "pillars" | "lab" | "plant";

export type ShowcaseConfig = {
  mode: ShowcaseMode;
  badge?: string;
  contextPills: string[];
  phases: [string, string, string, string];
  /** Phase 1: floating category/input nodes arranged in an orbital constellation (no table rows). */
  constellation: { label: string; icon: MotifName; tag?: string }[];
  /** Phase 2a: 5-axis SVG polygon radar + trade-off chips (used when numeric scores exist). */
  radar?: {
    axes: [string, string, string, string, string];
    scores: [number, number, number, number, number];
    tradeoffs: { label: string; reason: string }[];
  };
  /** Phase 2b: connected non-numeric methodology/workflow visual (zero invented scores). */
  methodology?: {
    hubLabel: string;
    pillars: { title: string; summary: string; icon: MotifName }[];
  };
  /** Phase 3: 3 fanned editorial photo cards for top shortlisted options / client types. */
  shortlist: {
    title: string;
    tag: string;
    img: string;
    alt: string;
    icon: MotifName;
  }[];
  /** Phase 4: featured dark-ink spotlight card. */
  spotlight: {
    badge: string;
    title: string;
    metric?: string;
    img: string;
    alt: string;
    summary?: string;
    bullets?: string[];
    pathway: string[];
  };
  caption?: string;
};

export type ServicePageData = {
  page: {
    key: ServiceKey;
    slug: string;
    title: string;
    description: string;
    keywords: string[];
    breadcrumb: string[];
    serviceType: string;
    searchSummary?: string;
  };
  hero: {
    eyebrow: string;
    h1: { top: string; accent: string; tail?: string };
    sub: string;
    proof: string[];
    primary: string;
    secondary: string;
    secondaryHref?: string;
    motifs?: [MotifName, MotifName, MotifName];
  };
  heroNotice?: string;
  showcase?: ShowcaseConfig;
  clients?: {
    heading: string;
    text: string;
    logos: { src: string; alt: string }[];
  };
  intro: {
    heading: string;
    eyebrow?: string;
    lead?: string;
    story?: (string | { mark: string })[];
    resolve?: string;
    body?: string;
    richBody?: Rich;
  };
  who?: {
    heading: string;
    split?: number;
    afterDeliverables?: boolean;
    items: { icon: MotifName; text: Rich | string; question?: string; detail?: string }[];
    note?: Rich;
  };
  definition?: {
    heading: string;
    split?: number;
    text: Rich;
  };
  categories?: {
    heading: string;
    split?: number;
    intro?: string;
    items: { title: string; icon: MotifName; img: string; alt: string; text?: Rich; bullets?: string[] }[];
  };
  techMatrix?: {
    heading: string;
    split?: number;
    columns: [string, string, string, string];
    items: { tech: string; products: string; shelfLife: string; storage: string; icon: MotifName }[];
    note?: Rich;
    callout?: { heading: string; text: string };
  };
  categoryCallout?: {
    heading: string;
    split?: number;
    beforeTechMatrix?: boolean;
    text: Rich;
  };
  processMatrix?: {
    heading: string;
    split?: number;
    mode?: "flow" | "tags" | "plain";
    beforeTechMatrix?: boolean;
    columns: [string, string, string];
    items: { unit: string; issues: string; steps: string; icon: MotifName; img?: string; alt?: string }[];
    note?: Rich | string;
  };
  factors?: {
    heading?: string;
    split?: number;
    intro?: string;
    beforeTechMatrix?: boolean;
    afterUnitMatrix?: boolean;
    items: { icon: MotifName; title: string; text: Rich | string }[];
  };
  investment?: {
    heading: string;
    split?: number;
    columns: [string, string, string];
    tiers: { range: string; ops: string; who: string }[];
    note: Rich;
  };
  decisionImpact?: {
    heading: string;
    split?: number;
    afterProcess?: boolean;
    text: Rich;
  };
  reportChapters?: {
    heading: string;
    split?: number;
    columns: [string, string];
    items: { section: string; covers: string }[];
    note?: Rich;
  };
  complianceCallout?: {
    heading: string;
    split?: number;
    text: Rich;
  };
  partnerServices?: {
    heading: string;
    split?: number;
    intro?: string;
    items: { to?: ServiceKey; title: string; text?: Rich | string; bullets?: string[]; icon?: MotifName }[];
  };
  responsibilitySplit?: {
    heading: string;
    split?: number;
    columns: [string, string];
    rows: { left: string; right: string; icon: MotifName }[];
  };
  routeMatrix?: {
    heading: string;
    split?: number;
    columns: [string, string, string];
    items: { route: string; fits: string; costTime: Rich; level: number; icon: MotifName; img: string; alt: string }[];
  };
  cropMatrix?: {
    heading: string;
    split?: number;
    columns: [string, string];
    items: { group: string; products: Rich; icon: MotifName; img: string; alt: string }[];
  };
  componentCards?: {
    heading: string;
    split?: number;
    intro?: string;
    items: { to?: ServiceKey; title: string; text?: Rich | string; bullets?: string[]; icon?: MotifName }[];
    table?: { columns: [string, string]; rows: { left: string; right: string }[] };
    note?: Rich | string;
  };
  schemeMatrix?: {
    heading: string;
    split?: number;
    columns: [string, string, string, string];
    items: {
      scheme: string;
      href?: string;
      suffix?: string;
      suits: string;
      support: string;
      status: string;
      icon: MotifName;
    }[];
  };
  unitMatrix?: {
    heading: string;
    split?: number;
    columns: [string, string];
    items: { unit: string; focus: Rich | string; icon: MotifName }[];
  };
  documents?: {
    heading: string;
    split?: number;
    id?: string;
    beforeProcess?: boolean;
    items: { icon: MotifName; text: Rich | string }[];
  };
  fundingRoutes?: {
    heading: string;
    split?: number;
    intro?: string;
    items: { name?: string; text: Rich | string; icon: MotifName }[];
    footer?: Rich;
  };
  plantLinks?: {
    heading: string;
    split?: number;
    items: { to: ServiceKey; title: string; prefix?: string; img: string; alt: string }[];
  };
  comparison?: {
    heading: string;
    split?: number;
    afterFundingRoutes?: boolean;
    columns: [string, string, string];
    columnLinks?: [ServiceKey?, ServiceKey?, ServiceKey?];
    rows: { point: string; left: string; right: string }[];
    note?: Rich | string;
  };
  processSteps: {
    heading: string;
    split?: number;
    steps: { name: string; text: Rich; count?: string; width: number }[];
    note?: string;
  };
  deliverables: {
    heading: string;
    split?: number;
    label?: string;
    icon?: MotifName;
    items: string[];
    columns?: [string, string];
    rows?: { name: string; detail: string }[];
  };
  whoRequires?: {
    heading: string;
    split?: number;
    items: { icon: MotifName; text: Rich }[];
  };
  midCta: {
    text: string;
    accent?: string;
    button: string;
    secondaryButton?: string;
    secondaryHref?: string;
  };
  industries?: {
    heading: string;
    split?: number;
    items: { name: string; icon: MotifName }[];
  };
  expertise: {
    heading: string;
    split?: number;
    text: Rich | string;
  };
  why: {
    heading: string;
    split?: number;
    items: string[];
  };
  caseStudies?: { title: string; profile: string; compared: string; chosen: string; outcome: string }[];
  numbers?: { value: string; label: string }[];
  faqs: {
    eyebrow?: string;
    heading: string;
    title?: [string, string];
    items: { q: string; a: string; richA?: Rich }[];
  };
  related: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    items: {
      key?: ServiceKey;
      href?: string;
      icon?: MotifName;
      label?: string;
      img: string;
      alt: string;
      text?: string;
      stage?: string;
      whyNext?: string;
    }[];
  };
  form: {
    eyebrow?: string;
    title?: [string, string];
    heading: string;
    text: string;
    button?: string;
    noteLabel?: string;
    stages: string[];
    investment: string[];
    timeline: string[];
    replyNote: string;
  };
};

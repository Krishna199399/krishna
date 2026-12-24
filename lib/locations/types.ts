import type { MotifName, ServiceKey } from "../site";

export type RegionKey = "north" | "south" | "east" | "west" | "central" | "northeast";

export type StateRichSpan =
  | string
  | { bold: string }
  | { italic: string }
  | { text: string; to: ServiceKey }
  | { text: string; path: string }
  | { text: string; href: string };

export type StateRich = StateRichSpan[];

export type StateBlock =
  | { type: "p"; content: StateRich }
  | { type: "ul"; items: StateRich[] }
  | { type: "h3"; text: string }
  | { type: "callout"; tone?: "teal"; content: StateRich };

export type StateTable = {
  headers: string[];
  rows: StateRich[][];
};

export type StateCardItem = {
  state: string;
  slug: string;
  summary: string;
  live: boolean;
};

export type StatePageData = {
  slug: string;
  name: string;
  isUt?: boolean;
  region: RegionKey;
  regionLabel: string;
  heroImage: string;
  heroImageAlt: string;
  icon: MotifName;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1Top: string;
  h1Accent: string;
  lead: StateRich;
  leadSecondary?: StateRich;
  landscape: {
    heading: string;
    blocks: StateBlock[];
  };
  rawMaterials: {
    heading: string;
    intro: StateBlock[];
    table: StateTable;
    outro: StateBlock[];
    ctaLabel: string;
  };
  opportunities: {
    heading: string;
    intro: StateBlock[];
    items: { heading: string; blocks: StateBlock[] }[];
    ctaLabel: string;
  };
  districts: {
    heading: string;
    intro: StateBlock[];
    table: StateTable;
    afterTable: StateBlock[];
    subSections: { heading: string; blocks: StateBlock[] }[];
    ctaLabel: string;
  };
  infrastructure: {
    heading: string;
    intro: StateBlock[];
    table: StateTable;
    outro: StateBlock[];
    ctaLabel: string;
  };
  schemes: {
    heading: string;
    blocks: StateBlock[];
  };
  evaluation: {
    heading: string;
    intro: StateBlock[];
    items: StateRich[];
    outro?: StateBlock[];
    ctaLabel: string;
  };
  c2exSupport: {
    heading: string;
    intro: StateBlock[];
    bullets: StateRich[];
    outro: StateBlock[];
    ctaLabel: string;
  };
  exploreIndia: {
    heading: string;
    blocks: StateBlock[];
    cardLabelPrefix: string;
    cards: StateCardItem[];
  };
  closingPlan: {
    heading: string;
    blocks: StateBlock[];
    ctaLabel: string;
  };
  form: {
    heading: string;
    supportingText: string;
    statePreselect: string;
    exploringOptions: string[];
    buttonLabel: string;
    privacyNote: StateRich;
  };
};

export type IndiaRegionDef = {
  key: RegionKey;
  label: string;
  shortLabel: string;
  summary: string;
  icon: MotifName;
};

export type StateDirectoryEntry = {
  slug: string;
  name: string;
  isUt: boolean;
  region: RegionKey;
  summary: string;
  highlights: string[];
  img: string;
  icon: MotifName;
  live: boolean;
};

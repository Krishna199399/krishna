import type { FormChoice } from "@/components/service/ServiceForm";
import type { ConsultantKey, MotifName, Rich, ServiceKey } from "../site";

export interface ConsultantPageData {
  page: {
    key: Exclude<ConsultantKey, "food">;
    parent?: Exclude<ConsultantKey, "food">;
    slug: string;
    title: string;
    description: string;
    keywords: string[];
    breadcrumb: [string, string, string] | [string, string, string, string];
    serviceType: string;
    claudeSearch: string;
  };
  hero: {
    eyebrow: string;
    h1: { top: string; accent: string; tail?: string };
    text: string;
    primary: string;
    secondary: string;
    tags: string[];
  };
  scope: {
    heading: string;
    eyebrow?: string;
    text: Rich;
  };
  audience: {
    heading: string;
    img: string;
    imgAlt: string;
    motif: MotifName;
    items: {
      who: string;
      text: Rich | string;
      icon: MotifName;
    }[];
    outro?: string;
  };
  pillars: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    singleCol?: boolean;
    items: {
      icon: MotifName;
      title: string;
      text: Rich;
      subItems?: {
        title: string;
        text: Rich;
      }[];
    }[];
  };
  challenges?: {
    eyebrow?: string;
    heading: string;
    items: {
      title: string;
      text: Rich;
    }[];
  };
  considerations?: {
    eyebrow?: string;
    heading: string;
    motif?: MotifName;
    items: {
      label: string;
      text: Rich;
    }[];
  };
  categories?: {
    heading: string;
    intro?: string;
    eyebrow?: string;
    motif?: MotifName;
    items: {
      icon: MotifName;
      title: string;
      text: Rich;
    }[];
  };
  process?: {
    heading: string;
    intro?: string;
    steps: {
      name: string;
      text: Rich;
    }[];
    outro?: string;
  };
  deliverables?: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    items: string[];
  };
  servicesDir: {
    heading: string;
    intro?: string;
    colLeft?: string;
    colRight?: string;
    rows?: {
      requirement: string;
      services: { label: string; to: ServiceKey }[];
    }[];
    pills?: { label: string; to: ServiceKey }[];
    alsoSee?: {
      label: string;
      key: ConsultantKey;
    }[];
    afterNote?: Rich;
  };
  trust: {
    heading: string;
    items: (string | Rich)[];
  };
  faqs: {
    heading: string;
    eyebrow?: string;
    title: [string, string];
    items: {
      q: string;
      a: string;
      richA?: Rich;
    }[];
  };
  form: {
    eyebrow?: string;
    heading: [string, string];
    text: string;
    button: string;
    replyNote: string;
    categoryLabel?: string;
    showCategory?: boolean;
    companyLabel?: string;
    companySelect?: FormChoice;
    locationLabel?: string;
    investmentLabel?: string;
    timelineLabel?: string;
    hideLocation?: boolean;
    hideStage?: boolean;
    hideTimeline?: boolean;
    extraField?: { name: string; label: string };
    extraFields?: { name: string; label: string }[];
    extraSelect?: FormChoice;
    choice?: FormChoice;
    stages?: string[];
    investment: string[];
    timeline: string[];
    noteLabel: string;
  };
}

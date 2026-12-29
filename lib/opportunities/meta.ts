import type { Metadata } from "next";
import { SITE_URL, contact } from "../site";
import {
  APPROVED_OPPORTUNITIES,
  CATEGORY_BY_SLUG,
  INVESTMENT_BAND_BY_SLUG,
  RAW_MATERIAL_BY_SLUG,
  getApprovedForBand,
  getApprovedForCategory,
  getApprovedForRawMaterial,
  getApprovedForState,
  isBandIndexable,
  isCategoryIndexable,
  isRawMaterialIndexable,
  isStateOpportunityIndexable,
} from "./index";
import { resolveStateEntry } from "./mappings";
import type { InvestmentBandKey, OpportunityRecord } from "./types";

const org = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "C2Ex Consulting",
  url: SITE_URL,
  email: contact.email,
  telephone: contact.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 39/3, 1st Floor, Richmond Town, Richmond Road",
    addressLocality: "Bengaluru",
    postalCode: "560025",
    addressCountry: "IN",
  },
};

export const MASTER_OPPORTUNITY_META = {
  title: "Food Business Opportunities in India | C2Ex Consulting",
  description:
    "Discover validated food, beverage, and agri-processing business opportunities across India. Filter by investment range, food category, raw material, and state with C2Ex Consulting.",
  eyebrow: "Business Opportunity Discovery",
  h1Top: "Find a food manufacturing idea",
  h1Accent: "worth exploring.",
  sub: "Explore product-level business opportunities across food and beverage manufacturing. Narrow the list by investment range, category, raw material, or state — then take the next step with C2Ex.",
};

export function buildCatalogueMetadata({
  title,
  description,
  path,
  indexable,
}: {
  title: string;
  description: string;
  path: string;
  indexable: boolean;
}): Metadata {
  const url = `${SITE_URL}/${path.replace(/^\/+|\/+$/g, "")}/`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "C2Ex Consulting",
    },
    other: {
      "claude:search": `${description} Business opportunity catalogue page for C2Ex Consulting in India.`,
    },
  };
}

export function buildCatalogueSchema({
  name,
  description,
  path,
  records,
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  records: OpportunityRecord[];
  breadcrumbs: { name: string; path?: string }[];
}) {
  const url = `${SITE_URL}/${path.replace(/^\/+|\/+$/g, "")}/`;
  return [
    { "@context": "https://schema.org", ...org },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description,
      url,
      ...(records.length > 0
        ? {
            mainEntity: {
              "@type": "ItemList",
              name,
              itemListElement: records.map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: r.title,
                description: r.cardDescription,
              })),
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        ...(b.path !== undefined
          ? { item: b.path ? `${SITE_URL}/${b.path.replace(/^\/+|\/+$/g, "")}/` : `${SITE_URL}/` }
          : {}),
      })),
    },
  ];
}

export function getMasterPageSeo() {
  const indexable = APPROVED_OPPORTUNITIES.length > 0;
  return {
    metadata: buildCatalogueMetadata({
      title: MASTER_OPPORTUNITY_META.title,
      description: MASTER_OPPORTUNITY_META.description,
      path: "business-opportunities",
      indexable,
    }),
    schema: buildCatalogueSchema({
      name: `${MASTER_OPPORTUNITY_META.h1Top} ${MASTER_OPPORTUNITY_META.h1Accent}`,
      description: MASTER_OPPORTUNITY_META.description,
      path: "business-opportunities",
      records: APPROVED_OPPORTUNITIES,
      breadcrumbs: [
        { name: "Home", path: "" },
        { name: "Business Opportunities", path: "business-opportunities" },
      ],
    }),
  };
}

export function getBandPageSeo(bandSlug: InvestmentBandKey) {
  const band = INVESTMENT_BAND_BY_SLUG[bandSlug];
  const records = getApprovedForBand(bandSlug);
  const path = `business-opportunities/by-investment/${bandSlug}`;
  const title = `Food Business Opportunities (${band.heading}) | C2Ex Consulting`;
  const description = `Explore food manufacturing business ideas in India in the ${band.heading} plant investment band. ${band.description}`;
  return {
    band,
    records,
    indexable: isBandIndexable(bandSlug),
    metadata: buildCatalogueMetadata({
      title,
      description,
      path,
      indexable: isBandIndexable(bandSlug),
    }),
    schema: buildCatalogueSchema({
      name: `Food Business Opportunities: ${band.heading}`,
      description,
      path,
      records,
      breadcrumbs: [
        { name: "Home", path: "" },
        { name: "Business Opportunities", path: "business-opportunities" },
        { name: band.heading, path },
      ],
    }),
  };
}

export function getCategoryPageSeo(categorySlug: string) {
  const category = CATEGORY_BY_SLUG[categorySlug];
  if (!category) return null;
  const records = getApprovedForCategory(categorySlug);
  const path = `business-opportunities/category/${categorySlug}`;
  const title = `${category.name} Business Opportunities in India | C2Ex Consulting`;
  const description = `Explore ${category.name.toLowerCase()} manufacturing business opportunities in India. ${category.description}`;
  const indexable = isCategoryIndexable(categorySlug);
  return {
    category,
    records,
    indexable,
    metadata: buildCatalogueMetadata({ title, description, path, indexable }),
    schema: buildCatalogueSchema({
      name: `${category.name} Business Opportunities`,
      description,
      path,
      records,
      breadcrumbs: [
        { name: "Home", path: "" },
        { name: "Business Opportunities", path: "business-opportunities" },
        { name: category.name, path },
      ],
    }),
  };
}

export function getRawMaterialPageSeo(rawSlug: string) {
  const raw = RAW_MATERIAL_BY_SLUG[rawSlug];
  if (!raw) return null;
  const records = getApprovedForRawMaterial(rawSlug);
  const path = `business-opportunities/raw-material/${rawSlug}`;
  const title = `${raw.name} Processing Business Opportunities | C2Ex Consulting`;
  const description = `Explore food manufacturing business opportunities built around ${raw.name.toLowerCase()} in India with investment estimates and regional mapping.`;
  const indexable = isRawMaterialIndexable(rawSlug);
  return {
    raw,
    records,
    indexable,
    metadata: buildCatalogueMetadata({ title, description, path, indexable }),
    schema: buildCatalogueSchema({
      name: `${raw.name} Processing Business Opportunities`,
      description,
      path,
      records,
      breadcrumbs: [
        { name: "Home", path: "" },
        { name: "Business Opportunities", path: "business-opportunities" },
        { name: raw.name, path },
      ],
    }),
  };
}

export function getStateOpportunityPageSeo(stateSlug: string) {
  const state = resolveStateEntry(stateSlug);
  if (!state) return null;
  const records = getApprovedForState(stateSlug);
  const path = `business-opportunities/state/${stateSlug}`;
  const title = `Food Business Opportunities in ${state.name} | C2Ex Consulting`;
  const description = `Discover product-level food processing business opportunities mapped to ${state.name}, linked to regional crops, clusters, and C2Ex plant setup guides.`;
  const indexable = isStateOpportunityIndexable(stateSlug);
  return {
    state,
    records,
    indexable,
    metadata: buildCatalogueMetadata({ title, description, path, indexable }),
    schema: buildCatalogueSchema({
      name: `Food Business Opportunities in ${state.name}`,
      description,
      path,
      records,
      breadcrumbs: [
        { name: "Home", path: "" },
        { name: "Business Opportunities", path: "business-opportunities" },
        { name: state.name, path },
      ],
    }),
  };
}

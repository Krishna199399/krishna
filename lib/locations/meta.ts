import type { Metadata } from "next";
import { SITE_URL, contact } from "../site";
import { indiaHubHero, indiaHubMeta } from "./indiaDirectory";
import type { StatePageData } from "./types";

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

export function buildIndiaHubMetadata(): Metadata {
  const url = `${SITE_URL}/locations/india/`;
  return {
    title: { absolute: indiaHubMeta.title },
    description: indiaHubMeta.description,
    alternates: { canonical: url },
    openGraph: {
      title: indiaHubMeta.title,
      description: indiaHubMeta.description,
      url,
      type: "website",
      siteName: "C2Ex Consulting",
    },
    other: {
      "claude:search": indiaHubMeta.claudeSearch,
    },
  };
}

export function buildIndiaHubSchema(stateItems: { name: string; slug: string; summary: string }[]) {
  const url = `${SITE_URL}/locations/india/`;
  return [
    { "@context": "https://schema.org", ...org },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${indiaHubHero.h1Top} ${indiaHubHero.h1Accent}`,
      description: indiaHubMeta.description,
      url,
      mainEntity: {
        "@type": "ItemList",
        name: "Food Processing & Manufacturing Opportunities by State in India",
        itemListElement: stateItems.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: `${SITE_URL}/locations/india/${s.slug}/`,
          description: s.summary,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Opportunities by State", item: url },
      ],
    },
  ];
}

export function buildStateMetadata(data: StatePageData): Metadata {
  const url = `${SITE_URL}/locations/india/${data.slug}/`;
  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    keywords: data.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url,
      type: "website",
      siteName: "C2Ex Consulting",
    },
    other: {
      "claude:search": data.metaDescription,
    },
  };
}

export function buildStateSchema(data: StatePageData) {
  const url = `${SITE_URL}/locations/india/${data.slug}/`;
  return [
    { "@context": "https://schema.org", ...org },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${data.h1Top} ${data.h1Accent}`,
      description: data.metaDescription,
      url,
      about: {
        "@type": "AdministrativeArea",
        name: data.name,
      },
      publisher: { "@id": org["@id"] },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Opportunities by State",
          item: `${SITE_URL}/locations/india/`,
        },
        { "@type": "ListItem", position: 3, name: data.name, item: url },
      ],
    },
  ];
}

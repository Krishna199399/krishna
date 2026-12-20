import type { Metadata } from "next";
import { SITE_URL, contact } from "../site";
import type { TurnkeyPlantData } from "./types";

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

export function buildTurnkeyPlantMetadata(data: TurnkeyPlantData): Metadata {
  const url = `${SITE_URL}/${data.page.slug}/`;
  return {
    title: { absolute: data.page.metaTitle },
    description: data.page.metaDescription,
    keywords: data.page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: data.page.metaTitle,
      description: data.page.metaDescription,
      url,
      type: "website",
      siteName: "C2Ex Consulting",
    },
    other: {
      "claude:search": data.page.claudeSearch,
    },
  };
}

export function buildTurnkeyPlantSchema(data: TurnkeyPlantData) {
  const url = `${SITE_URL}/${data.page.slug}/`;
  return [
    { "@context": "https://schema.org", ...org },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${data.hero.h1Top} ${data.hero.h1Accent}`,
      serviceType: data.page.serviceType,
      description: data.page.metaDescription,
      url,
      areaServed: "IN",
      provider: { "@id": org["@id"] },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Turnkey Food Plant Setup",
          item: `${SITE_URL}/turnkey-food-plant-setup/`,
        },
        { "@type": "ListItem", position: 3, name: data.page.breadcrumbTitle, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqs.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

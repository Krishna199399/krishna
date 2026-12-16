import type { Metadata } from "next";
import { SITE_URL, consultants, contact } from "../site";
import type { ConsultantPageData } from "./types";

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

export function buildConsultantMetadata(data: ConsultantPageData): Metadata {
  const url = `${SITE_URL}/${data.page.slug}/`;
  return {
    title: { absolute: data.page.title },
    description: data.page.description,
    keywords: data.page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: data.page.title,
      description: data.page.description,
      url,
      type: "website",
      siteName: "C2Ex Consulting",
    },
    other: {
      "claude:search": data.page.claudeSearch,
    },
  };
}

export function buildConsultantSchema(data: ConsultantPageData) {
  const url = `${SITE_URL}/${data.page.slug}/`;
  return [
    { "@context": "https://schema.org", ...org },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: data.hero.h1.top + (data.hero.h1.accent ? ` ${data.hero.h1.accent}` : "") + (data.hero.h1.tail ? ` ${data.hero.h1.tail}` : ""),
      serviceType: data.page.serviceType,
      description: data.page.description,
      url,
      areaServed: "IN",
      provider: { "@id": org["@id"] },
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
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: data.page.parent
        ? [
            { "@type": "ListItem", position: 1, name: data.page.breadcrumb[0], item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: data.page.breadcrumb[1], item: `${SITE_URL}/food-consultants/` },
            {
              "@type": "ListItem",
              position: 3,
              name: data.page.breadcrumb[2],
              item: `${SITE_URL}/${consultants[data.page.parent].path}/`,
            },
            { "@type": "ListItem", position: 4, name: data.page.breadcrumb[3] ?? data.page.breadcrumb[2], item: url },
          ]
        : [
            { "@type": "ListItem", position: 1, name: data.page.breadcrumb[0], item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: data.page.breadcrumb[1], item: `${SITE_URL}/food-consultants/` },
            { "@type": "ListItem", position: 3, name: data.page.breadcrumb[2], item: url },
          ],
    },
  ];
}

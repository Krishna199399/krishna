import type { Metadata } from "next";
import { SITE_URL, contact, services } from "../site";
import type { ServicePageData } from "./types";

export function buildServiceMetadata(data: ServicePageData): Metadata {
  const url = `${SITE_URL}/${data.page.slug}/`;
  return {
    title: data.page.title,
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
    ...(data.page.searchSummary ? { other: { "claude:search": data.page.searchSummary } } : {}),
  };
}

export function buildServiceSchema(data: ServicePageData) {
  const url = `${SITE_URL}/${data.page.slug}/`;
  const org = {
    "@type": "Organization",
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

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: services[data.page.key].name,
      serviceType: data.page.serviceType,
      description: data.page.description,
      url,
      areaServed: "IN",
      provider: org,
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
      itemListElement: data.page.breadcrumb.map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        ...(i === 0 ? { item: `${SITE_URL}/` } : i === data.page.breadcrumb.length - 1 ? { item: url } : {}),
      })),
    },
  ];
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import { Faq, Footer } from "@/components/Closing";
import { Audience, Capabilities, Hero, Process, Scope, Segments, Trust } from "@/components/consultant/FoodSections";
import ClientLogosSection from "@/components/ClientLogos";
import ServiceForm from "@/components/service/ServiceForm";
import { cta, faqs, page, segments } from "@/lib/consultants/food";
import { SITE_URL, contact, consultants } from "@/lib/site";
import "../service.css";
import "../consultant.css";

const url = `${SITE_URL}/${page.slug}/`;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: url },
  openGraph: { title: page.title, description: page.description, url, type: "website", siteName: "C2Ex Consulting" },
  other: {
    "claude:search":
      "Hub page for C2Ex Consulting's food consulting services in India. Visitors see one team of food technologists, engineers and finance specialists take a project from choosing a business to completing the plant, compare six industry segments with photos, follow four stepped lifecycle cards of consulting services, follow the five-step engagement process and send an enquiry. Warm paper background with hand-drawn food line art and food photography.",
  },
};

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

const schema = [
  { "@context": "https://schema.org", ...org },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Food Consulting",
    serviceType: "Food and beverage business consulting",
    description: page.description,
    url,
    areaServed: "IN",
    provider: { "@id": org["@id"] },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Food industry segments",
      itemListElement: segments.items.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: consultants[s.key].name } })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: page.breadcrumb[0], item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.breadcrumb[1], item: url },
    ],
  },
];

export default function FoodConsultantsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv fc">
        <Hero />
        <ClientLogosSection variant="service" />
        <Scope />
        <Audience />
        <Segments />
        <Capabilities />
        <Process />
        <Trust />
        <Faq items={faqs.items} eyebrow="Questions clients ask" title={["Frequently Asked Questions", "About Food Consulting"]} text="" />
        <ServiceForm
          showCategory={false}
          choice={{ name: "segment", label: "Industry segment", options: segments.formOptions, initial: "" }}
          copy={{
            eyebrow: "Tell us where you are today", title: cta.heading, text: cta.text, button: cta.button, replyNote: cta.replyNote,
            stages: cta.stages, investment: cta.investment, timeline: cta.timeline, noteLabel: "A short note about your project",
          }}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

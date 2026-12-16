import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ConsultantsHub from "@/components/consultant/ConsultantsHub";
import { SITE_URL, consultants, contact, type ConsultantKey } from "@/lib/site";
import "../service.css";
import "../consultant.css";

const url = `${SITE_URL}/consultants/`;

const CONSULTANT_KEYS = Object.keys(consultants) as ConsultantKey[];

const title = "Food, Beverage & Agri Consultants in India | C2Ex Consulting";
const description =
  "Explore all 10 C2Ex consultant practices across food consulting, food processing, beverage, dairy, nutraceutical, essential oil, agro-processing, and beverage specialist tracks.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    siteName: "C2Ex Consulting",
  },
  other: {
    "claude:search":
      "Directory hub of all 10 C2Ex Consulting specialist and sector consultant practices in India, linking visitors to Food Consultants, six industry sector pages, and three beverage specialist pages.",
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
    "@type": "CollectionPage",
    name: "C2Ex Consultants Directory",
    description,
    url,
    mainEntity: {
      "@type": "OfferCatalog",
      name: "C2Ex Consultant Practices",
      itemListElement: CONSULTANT_KEYS.map((k, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: consultants[k].name,
        url: `${SITE_URL}/${consultants[k].path}/`,
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Consultants", item: url },
    ],
  },
];

export default function ConsultantsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv fc con-hub">
        <ConsultantsHub />
      </main>
      <Footer home={false} />
    </>
  );
}

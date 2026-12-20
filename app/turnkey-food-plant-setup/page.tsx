import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import PlantDirectory from "@/components/plant/PlantDirectory";
import { plantCategories, plantPageMeta } from "@/lib/plantDirectory";
import { SITE_URL, contact } from "@/lib/site";
import "../service.css";
import "../plant-directory.css";

const url = `${SITE_URL}/${plantPageMeta.slug}/`;

export const metadata: Metadata = {
  title: { absolute: plantPageMeta.title },
  description: plantPageMeta.description,
  alternates: { canonical: url },
  openGraph: {
    title: plantPageMeta.title,
    description: plantPageMeta.description,
    url,
    type: "website",
    siteName: "C2Ex Consulting",
  },
  other: {
    "claude:search":
      "Turnkey food manufacturing plant setup solutions directory across 28 product categories with live search, 6 sector filters, 4 project-planning modules, and enquiry form.",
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
    name: "Turnkey Food Manufacturing Plant Setup",
    description: plantPageMeta.description,
    url,
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Food Manufacturing Plant Categories",
      itemListElement: plantCategories.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        description: p.desc,
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: plantPageMeta.breadcrumb[1], item: url },
    ],
  },
];

export default function TurnkeyFoodPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv pd">
        <PlantDirectory />
      </main>
      <Footer home={false} />
    </>
  );
}

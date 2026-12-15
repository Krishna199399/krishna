import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ServicesHub from "@/components/service/ServicesHub";
import { SITE_URL } from "@/lib/site";
import "../service.css";

const url = `${SITE_URL}/services/`;

export const metadata: Metadata = {
  title: "Food & Agri Consulting Services | C2Ex Consulting",
  description:
    "Explore all 24 C2Ex consulting services across business opportunity research, feasibility, product development, licensing, plant setup, and agri value addition.",
  alternates: { canonical: url },
  openGraph: {
    title: "Food & Agri Consulting Services | C2Ex Consulting",
    description:
      "End-to-end food, beverage, dairy, nutraceutical and agri consulting services from idea validation to turnkey manufacturing setup.",
    url,
    type: "website",
    siteName: "C2Ex Consulting",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header home={false} />
      <main id="top" className="sv">
        <ServicesHub />
      </main>
      <Footer home={false} />
    </>
  );
}

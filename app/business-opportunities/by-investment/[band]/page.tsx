import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OpportunityCatalogueView from "@/components/opportunities/OpportunityCatalogueView";
import { INVESTMENT_BANDS, INVESTMENT_BAND_BY_SLUG } from "@/lib/opportunities";
import { getBandPageSeo } from "@/lib/opportunities/meta";
import type { InvestmentBandKey } from "@/lib/opportunities/types";
import "../../../service.css";
import "../../../plant-directory.css";
import "../../../turnkey-plant.css";
import "../../../opportunities.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return INVESTMENT_BANDS.map((b) => ({ band: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ band: string }>;
}): Promise<Metadata> {
  const { band } = await params;
  if (!INVESTMENT_BAND_BY_SLUG[band as InvestmentBandKey]) return {};
  return getBandPageSeo(band as InvestmentBandKey).metadata;
}

export default async function BusinessOpportunitiesByInvestmentPage({
  params,
}: {
  params: Promise<{ band: string }>;
}) {
  const { band } = await params;
  const bandDef = INVESTMENT_BAND_BY_SLUG[band as InvestmentBandKey];
  if (!bandDef) notFound();

  const seo = getBandPageSeo(band as InvestmentBandKey);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seo.schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv bo">
        <OpportunityCatalogueView
          mode="band"
          basePath={`business-opportunities/by-investment/${band}`}
          eyebrow={`Investment Band · ${bandDef.shortLabel}`}
          h1Top="Food business opportunities in"
          h1Accent={bandDef.heading}
          sub={bandDef.description}
          breadcrumbs={[
            { label: "Home", path: "" },
            { label: "Business Opportunities", path: "business-opportunities" },
            { label: bandDef.heading },
          ]}
          fixedInvestment={band}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

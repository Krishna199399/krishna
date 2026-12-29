import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OpportunityCatalogueView from "@/components/opportunities/OpportunityCatalogueView";
import { RAW_MATERIAL_BY_SLUG, getAllCuratedRawMaterials } from "@/lib/opportunities";
import { getRawMaterialPageSeo } from "@/lib/opportunities/meta";
import "../../../service.css";
import "../../../plant-directory.css";
import "../../../turnkey-plant.css";
import "../../../opportunities.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCuratedRawMaterials().map((rm) => ({ slug: rm.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getRawMaterialPageSeo(slug)?.metadata ?? {};
}

export default async function BusinessOpportunitiesByRawMaterialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = RAW_MATERIAL_BY_SLUG[slug];
  if (!raw?.curated) notFound();

  const seo = getRawMaterialPageSeo(slug);
  if (!seo) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seo.schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv bo">
        <OpportunityCatalogueView
          mode="raw-material"
          basePath={`business-opportunities/raw-material/${slug}`}
          eyebrow="Raw-Material Value Addition"
          h1Top={raw.name}
          h1Accent="processing opportunities."
          sub={`Explore product-level food manufacturing business opportunities built around ${raw.name.toLowerCase()} in India.`}
          breadcrumbs={[
            { label: "Home", path: "" },
            { label: "Business Opportunities", path: "business-opportunities" },
            { label: raw.name },
          ]}
          fixedRawMaterial={slug}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

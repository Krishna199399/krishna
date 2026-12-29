import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OpportunityCatalogueView from "@/components/opportunities/OpportunityCatalogueView";
import { CURATED_OPPORTUNITY_STATES } from "@/lib/opportunities";
import { resolveStateEntry } from "@/lib/opportunities/mappings";
import { getStateOpportunityPageSeo } from "@/lib/opportunities/meta";
import "../../../service.css";
import "../../../plant-directory.css";
import "../../../turnkey-plant.css";
import "../../../opportunities.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return CURATED_OPPORTUNITY_STATES.map((st) => ({ slug: st.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getStateOpportunityPageSeo(slug)?.metadata ?? {};
}

export default async function BusinessOpportunitiesByStatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = resolveStateEntry(slug);
  if (!st) notFound();

  const seo = getStateOpportunityPageSeo(slug);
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
          mode="state"
          basePath={`business-opportunities/state/${slug}`}
          eyebrow={`${st.name} · Opportunity Discovery`}
          h1Top={`Food manufacturing business ideas in`}
          h1Accent={`${st.name}.`}
          sub={`Discover product-level food processing business opportunities mapped to ${st.name}, connected to local raw materials and turnkey plant setup guides.`}
          breadcrumbs={[
            { label: "Home", path: "" },
            { label: "Business Opportunities", path: "business-opportunities" },
            { label: st.name },
          ]}
          fixedState={slug}
          stateLinkSlug={slug}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OpportunityCatalogueView from "@/components/opportunities/OpportunityCatalogueView";
import { CATEGORY_BY_SLUG, OPPORTUNITY_CATEGORIES } from "@/lib/opportunities";
import { getCategoryPageSeo } from "@/lib/opportunities/meta";
import "../../../service.css";
import "../../../plant-directory.css";
import "../../../turnkey-plant.css";
import "../../../opportunities.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return OPPORTUNITY_CATEGORIES.filter((c) => c.curated).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getCategoryPageSeo(slug)?.metadata ?? {};
}

export default async function BusinessOpportunitiesByCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORY_BY_SLUG[slug];
  if (!cat?.curated) notFound();

  const seo = getCategoryPageSeo(slug);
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
          mode="category"
          basePath={`business-opportunities/category/${slug}`}
          eyebrow="Category Opportunity Catalogue"
          h1Top={cat.name}
          h1Accent="business opportunities."
          sub={cat.description}
          breadcrumbs={[
            { label: "Home", path: "" },
            { label: "Business Opportunities", path: "business-opportunities" },
            { label: cat.name },
          ]}
          fixedCategory={slug}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OpportunityCatalogueView from "@/components/opportunities/OpportunityCatalogueView";
import { MASTER_OPPORTUNITY_META, getMasterPageSeo } from "@/lib/opportunities/meta";
import "../service.css";
import "../plant-directory.css";
import "../turnkey-plant.css";
import "../opportunities.css";

const seo = getMasterPageSeo();

export const metadata = seo.metadata;

export default function BusinessOpportunitiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seo.schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv bo">
        <OpportunityCatalogueView
          mode="master"
          basePath="business-opportunities"
          eyebrow={MASTER_OPPORTUNITY_META.eyebrow}
          h1Top={MASTER_OPPORTUNITY_META.h1Top}
          h1Accent={MASTER_OPPORTUNITY_META.h1Accent}
          sub={MASTER_OPPORTUNITY_META.sub}
          breadcrumbs={[
            { label: "Home", path: "" },
            { label: "Business Opportunities" },
          ]}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

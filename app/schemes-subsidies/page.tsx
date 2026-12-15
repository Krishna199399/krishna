import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import SchemesHeroVisual from "@/components/service/SchemesHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { schemesData } from "@/lib/services/schemes";
import "../service.css";

export const metadata = buildServiceMetadata(schemesData);

const schema = buildServiceSchema(schemesData);

export default function SchemesSubsidiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={schemesData}
          heroVisual={
            schemesData.schemeMatrix && schemesData.unitMatrix ? (
              <SchemesHeroVisual
                schemes={schemesData.schemeMatrix}
                projectTypes={schemesData.unitMatrix}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ReformulationHeroVisual from "@/components/service/ReformulationHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { reformulationData } from "@/lib/services/reformulation";
import "../service.css";

export const metadata = buildServiceMetadata(reformulationData);

const schema = buildServiceSchema(reformulationData);

export default function ProductReformulationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={reformulationData}
          heroVisual={
            reformulationData.componentCards ? (
              <ReformulationHeroVisual
                areas={reformulationData.componentCards}
                deliverables={reformulationData.deliverables}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

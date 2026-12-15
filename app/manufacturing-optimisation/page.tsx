import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import OptimisationHeroVisual from "@/components/service/OptimisationHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { optimisationData } from "@/lib/services/optimisation";
import "../service.css";

export const metadata = buildServiceMetadata(optimisationData);

const schema = buildServiceSchema(optimisationData);

export default function ManufacturingOptimisationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={optimisationData}
          heroVisual={
            optimisationData.componentCards && optimisationData.comparison ? (
              <OptimisationHeroVisual
                processSteps={optimisationData.processSteps}
                componentCards={optimisationData.componentCards}
                comparison={optimisationData.comparison}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

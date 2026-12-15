import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import NpdHeroVisual from "@/components/service/NpdHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { npdData } from "@/lib/services/npd";
import "../service.css";

export const metadata = buildServiceMetadata(npdData);

const schema = buildServiceSchema(npdData);

export default function FoodProductDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={npdData}
          heroVisual={
            npdData.categories ? (
              <NpdHeroVisual
                categories={npdData.categories}
                processSteps={npdData.processSteps}
                deliverables={npdData.deliverables}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

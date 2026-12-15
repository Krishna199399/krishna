import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import EssentialOilHeroVisual from "@/components/service/EssentialOilHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { essentialOilData } from "@/lib/services/essentialOil";
import "../service.css";

export const metadata = buildServiceMetadata(essentialOilData);

const schema = buildServiceSchema(essentialOilData);

export default function EssentialOilPlantPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={essentialOilData}
          heroVisual={
            essentialOilData.processMatrix && essentialOilData.techMatrix && essentialOilData.factors?.heading ? (
              <EssentialOilHeroVisual
                processMatrix={essentialOilData.processMatrix}
                techMatrix={essentialOilData.techMatrix}
                techHeading={essentialOilData.factors.heading}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

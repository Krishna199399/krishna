import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import DairyHeroVisual from "@/components/service/DairyHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { dairyData } from "@/lib/services/dairy";
import "../service.css";

export const metadata = buildServiceMetadata(dairyData);

const schema = buildServiceSchema(dairyData);

export default function DairyPlantPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={dairyData}
          heroVisual={
            dairyData.categories && dairyData.processMatrix ? (
              <DairyHeroVisual
                categories={dairyData.categories}
                processMatrix={dairyData.processMatrix}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

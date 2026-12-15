import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import PlantHeroVisual from "@/components/service/PlantHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { plantSetupData } from "@/lib/services/plant-setup";
import "../service.css";

export const metadata = buildServiceMetadata(plantSetupData);

const schema = buildServiceSchema(plantSetupData);

export default function PlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={plantSetupData}
          heroVisual={<PlantHeroVisual data={plantSetupData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

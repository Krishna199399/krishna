import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { herbalExtractEssentialOilData } from "@/lib/turnkeyPlants/herbalExtractEssentialOil";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(herbalExtractEssentialOilData);

const schema = buildTurnkeyPlantSchema(herbalExtractEssentialOilData);

export default function HerbalExtractEssentialOilPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={herbalExtractEssentialOilData} />
      </main>
      <Footer home={false} />
    </>
  );
}

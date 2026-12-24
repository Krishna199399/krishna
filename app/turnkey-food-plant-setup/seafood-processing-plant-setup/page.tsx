import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { seafoodProcessingData } from "@/lib/turnkeyPlants/seafoodProcessing";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(seafoodProcessingData);

const schema = buildTurnkeyPlantSchema(seafoodProcessingData);

export default function SeafoodProcessingPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={seafoodProcessingData} />
      </main>
      <Footer home={false} />
    </>
  );
}

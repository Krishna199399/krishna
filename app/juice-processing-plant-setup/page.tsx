import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { juiceProcessingData } from "@/lib/turnkeyPlants/juiceProcessing";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(juiceProcessingData);

const schema = buildTurnkeyPlantSchema(juiceProcessingData);

export default function JuiceProcessingPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={juiceProcessingData} />
      </main>
      <Footer home={false} />
    </>
  );
}

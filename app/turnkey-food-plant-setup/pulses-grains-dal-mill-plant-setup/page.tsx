import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { pulsesGrainsDalMillData } from "@/lib/turnkeyPlants/pulsesGrainsDalMill";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(pulsesGrainsDalMillData);

const schema = buildTurnkeyPlantSchema(pulsesGrainsDalMillData);

export default function PulsesGrainsDalMillPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={pulsesGrainsDalMillData} />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { spiceProcessingData } from "@/lib/turnkeyPlants/spiceProcessing";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(spiceProcessingData);

const schema = buildTurnkeyPlantSchema(spiceProcessingData);

export default function SpiceProcessingPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={spiceProcessingData} />
      </main>
      <Footer home={false} />
    </>
  );
}

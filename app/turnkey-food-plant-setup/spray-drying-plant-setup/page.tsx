import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { sprayDryingData } from "@/lib/turnkeyPlants/sprayDrying";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(sprayDryingData);

const schema = buildTurnkeyPlantSchema(sprayDryingData);

export default function SprayDryingPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={sprayDryingData} />
      </main>
      <Footer home={false} />
    </>
  );
}

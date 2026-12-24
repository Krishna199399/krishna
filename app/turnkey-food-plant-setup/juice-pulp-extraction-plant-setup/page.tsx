import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { juicePulpData } from "@/lib/turnkeyPlants/juicePulp";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(juicePulpData);

const schema = buildTurnkeyPlantSchema(juicePulpData);

export default function JuicePulpExtractionPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={juicePulpData} />
      </main>
      <Footer home={false} />
    </>
  );
}

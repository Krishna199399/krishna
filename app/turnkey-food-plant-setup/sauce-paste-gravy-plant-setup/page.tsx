import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { saucePasteGravyData } from "@/lib/turnkeyPlants/saucePasteGravy";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(saucePasteGravyData);

const schema = buildTurnkeyPlantSchema(saucePasteGravyData);

export default function SaucePasteGravyPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={saucePasteGravyData} />
      </main>
      <Footer home={false} />
    </>
  );
}

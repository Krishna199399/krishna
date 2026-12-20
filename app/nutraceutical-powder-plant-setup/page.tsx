import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { nutraceuticalPowderData } from "@/lib/turnkeyPlants/nutraceuticalPowder";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(nutraceuticalPowderData);

const schema = buildTurnkeyPlantSchema(nutraceuticalPowderData);

export default function NutraceuticalPowderPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={nutraceuticalPowderData} />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { essentialOilData } from "@/lib/turnkeyPlants/essentialOil";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(essentialOilData);

const schema = buildTurnkeyPlantSchema(essentialOilData);

export default function EssentialOilPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={essentialOilData} />
      </main>
      <Footer home={false} />
    </>
  );
}

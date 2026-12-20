import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { functionalBeverageData } from "@/lib/turnkeyPlants/functionalBeverage";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(functionalBeverageData);

const schema = buildTurnkeyPlantSchema(functionalBeverageData);

export default function FunctionalBeveragePlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={functionalBeverageData} />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { gummiesChocolatesData } from "@/lib/turnkeyPlants/gummiesChocolates";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(gummiesChocolatesData);

const schema = buildTurnkeyPlantSchema(gummiesChocolatesData);

export default function NutraceuticalGummiesCandiesChocolatesPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={gummiesChocolatesData} />
      </main>
      <Footer home={false} />
    </>
  );
}

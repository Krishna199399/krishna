import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { bakeryConfectioneryData } from "@/lib/turnkeyPlants/bakeryConfectionery";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(bakeryConfectioneryData);

const schema = buildTurnkeyPlantSchema(bakeryConfectioneryData);

export default function BakeryConfectioneryPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={bakeryConfectioneryData} />
      </main>
      <Footer home={false} />
    </>
  );
}

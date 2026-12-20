import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { frozenParathaData } from "@/lib/turnkeyPlants/frozenParatha";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(frozenParathaData);

const schema = buildTurnkeyPlantSchema(frozenParathaData);

export default function FrozenParathaPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={frozenParathaData} />
      </main>
      <Footer home={false} />
    </>
  );
}

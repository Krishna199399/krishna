import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { snacksNamkeenData } from "@/lib/turnkeyPlants/snacksNamkeen";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(snacksNamkeenData);

const schema = buildTurnkeyPlantSchema(snacksNamkeenData);

export default function SnacksNamkeenPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={snacksNamkeenData} />
      </main>
      <Footer home={false} />
    </>
  );
}

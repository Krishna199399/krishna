import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { extrudedSnacksData } from "@/lib/turnkeyPlants/extrudedSnacks";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import "../../service.css";
import "../../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(extrudedSnacksData);

const schema = buildTurnkeyPlantSchema(extrudedSnacksData);

export default function ExtrudedSnacksPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={extrudedSnacksData} />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import TurnkeyPlantView from "@/components/plant/TurnkeyPlantView";
import { buildTurnkeyPlantMetadata, buildTurnkeyPlantSchema } from "@/lib/turnkeyPlants/meta";
import { chocolateConfectioneryData } from "@/lib/turnkeyPlants/chocolateConfectionery";
import "../service.css";
import "../turnkey-plant.css";

export const metadata = buildTurnkeyPlantMetadata(chocolateConfectioneryData);

const schema = buildTurnkeyPlantSchema(chocolateConfectioneryData);

export default function ChocolateConfectioneryPlantSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv tp">
        <TurnkeyPlantView data={chocolateConfectioneryData} />
      </main>
      <Footer home={false} />
    </>
  );
}

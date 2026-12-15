import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import { ServicePageView } from "@/components/service/Sections";
import TurnkeyHeroVisual from "@/components/service/TurnkeyHeroVisual";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { turnkeyData } from "@/lib/services/turnkey";
import "../service.css";

export const metadata = buildServiceMetadata(turnkeyData);

const schema = buildServiceSchema(turnkeyData);

export default function TurnkeyProjectExecutionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={turnkeyData}
          heroVisual={<TurnkeyHeroVisual data={turnkeyData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

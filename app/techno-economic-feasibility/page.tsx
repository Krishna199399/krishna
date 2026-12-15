import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import { ServicePageView } from "@/components/service/Sections";
import TevHeroVisual from "@/components/service/TevHeroVisual";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { tevData } from "@/lib/services/tev";
import "../service.css";

export const metadata = buildServiceMetadata(tevData);

const schema = buildServiceSchema(tevData);

export default function TevPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={tevData}
          heroVisual={<TevHeroVisual data={tevData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

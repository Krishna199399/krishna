import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import DprHeroVisual from "@/components/service/DprHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { dprData } from "@/lib/services/dpr";
import "../service.css";

export const metadata = buildServiceMetadata(dprData);

const schema = buildServiceSchema(dprData);

export default function BankableDprPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={dprData}
          heroVisual={<DprHeroVisual data={dprData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

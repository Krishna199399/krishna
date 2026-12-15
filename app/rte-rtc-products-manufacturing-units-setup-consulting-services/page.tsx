import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import RteHeroVisual from "@/components/service/RteHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { rteData } from "@/lib/services/rte";
import "../service.css";

export const metadata = buildServiceMetadata(rteData);

const schema = buildServiceSchema(rteData);

export default function RtePlantPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={rteData}
          heroVisual={<RteHeroVisual data={rteData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

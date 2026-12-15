import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import RtdHeroVisual from "@/components/service/RtdHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { rtdData } from "@/lib/services/rtd";
import "../service.css";

export const metadata = buildServiceMetadata(rtdData);

const schema = buildServiceSchema(rtdData);

export default function RtdBeveragePlantPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={rtdData}
          heroVisual={
            rtdData.categories && rtdData.techMatrix ? (
              <RtdHeroVisual
                categories={rtdData.categories}
                techMatrix={rtdData.techMatrix}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

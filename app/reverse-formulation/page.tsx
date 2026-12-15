import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ReverseHeroVisual from "@/components/service/ReverseHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { reverseData } from "@/lib/services/reverse";
import "../service.css";

export const metadata = buildServiceMetadata(reverseData);

const schema = buildServiceSchema(reverseData);

export default function ReverseFormulationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={reverseData}
          heroVisual={
            reverseData.comparison && reverseData.componentCards ? (
              <ReverseHeroVisual
                comparison={reverseData.comparison}
                methods={reverseData.componentCards}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import LabHeroVisual from "@/components/service/LabHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { labData } from "@/lib/services/lab";
import "../service.css";

export const metadata = buildServiceMetadata(labData);

const schema = buildServiceSchema(labData);

export default function LabTestingAssistancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={labData}
          heroVisual={
            labData.componentCards && labData.unitMatrix ? (
              <LabHeroVisual
                testingTypes={labData.componentCards}
                categories={labData.unitMatrix}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

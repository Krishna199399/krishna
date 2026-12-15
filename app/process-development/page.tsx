import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ProcessDevHeroVisual from "@/components/service/ProcessDevHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { processDevData } from "@/lib/services/process-development";
import "../service.css";

export const metadata = buildServiceMetadata(processDevData);

const schema = buildServiceSchema(processDevData);

export default function ProcessDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={processDevData}
          heroVisual={
            processDevData.unitMatrix ? (
              <ProcessDevHeroVisual
                processSteps={processDevData.processSteps}
                categories={processDevData.unitMatrix}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

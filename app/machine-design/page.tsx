import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import MachineHeroVisual from "@/components/service/MachineHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { machineData } from "@/lib/services/machine";
import "../service.css";

export const metadata = buildServiceMetadata(machineData);

const schema = buildServiceSchema(machineData);

export default function MachineDesignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={machineData}
          heroVisual={
            machineData.unitMatrix && machineData.factors ? (
              <MachineHeroVisual
                equipment={machineData.unitMatrix}
                considerations={machineData.factors}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

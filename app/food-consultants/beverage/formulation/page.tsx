import { Footer } from "@/components/Closing";
import BeverageFormulationHeroVisual from "@/components/consultant/BeverageFormulationHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { beverageFormulationData } from "@/lib/consultants/beverageFormulation";
import "../../../service.css";
import "../../../consultant.css";

export const metadata = buildConsultantMetadata(beverageFormulationData);

const schema = buildConsultantSchema(beverageFormulationData);

export default function BeverageFormulationConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={beverageFormulationData}
          heroVisual={<BeverageFormulationHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

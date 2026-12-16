import { Footer } from "@/components/Closing";
import BeveragePlantHeroVisual from "@/components/consultant/BeveragePlantHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { beveragePlantSetupData } from "@/lib/consultants/beveragePlantSetup";
import "../../../service.css";
import "../../../consultant.css";

export const metadata = buildConsultantMetadata(beveragePlantSetupData);

const schema = buildConsultantSchema(beveragePlantSetupData);

export default function BeveragePlantSetupConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={beveragePlantSetupData}
          heroVisual={<BeveragePlantHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

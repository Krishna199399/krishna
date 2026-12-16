import { Footer } from "@/components/Closing";
import EssentialOilHeroVisual from "@/components/consultant/EssentialOilHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { essentialOilsExtractsData } from "@/lib/consultants/essentialOilsExtracts";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(essentialOilsExtractsData);

const schema = buildConsultantSchema(essentialOilsExtractsData);

export default function EssentialOilExtractConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={essentialOilsExtractsData}
          heroVisual={<EssentialOilHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

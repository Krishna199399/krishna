import { Footer } from "@/components/Closing";
import AgroHeroVisual from "@/components/consultant/AgroHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { agroProcessingData } from "@/lib/consultants/agroProcessing";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(agroProcessingData);

const schema = buildConsultantSchema(agroProcessingData);

export default function AgroProcessingConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={agroProcessingData}
          heroVisual={<AgroHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

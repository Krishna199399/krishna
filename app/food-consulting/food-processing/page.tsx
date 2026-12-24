import { Footer } from "@/components/Closing";
import ProcessingHeroVisual from "@/components/consultant/ProcessingHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { processingData } from "@/lib/consultants/processing";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(processingData);

const schema = buildConsultantSchema(processingData);

export default function FoodProcessingConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={processingData}
          heroVisual={<ProcessingHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

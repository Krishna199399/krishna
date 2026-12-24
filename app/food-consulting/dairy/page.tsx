import { Footer } from "@/components/Closing";
import DairyHeroVisual from "@/components/consultant/DairyHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { dairyData } from "@/lib/consultants/dairy";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(dairyData);

const schema = buildConsultantSchema(dairyData);

export default function DairyConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={dairyData}
          heroVisual={<DairyHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

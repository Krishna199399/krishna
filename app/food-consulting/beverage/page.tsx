import { Footer } from "@/components/Closing";
import BeverageHeroVisual from "@/components/consultant/BeverageHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { beverageData } from "@/lib/consultants/beverage";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(beverageData);

const schema = buildConsultantSchema(beverageData);

export default function BeverageConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={beverageData}
          heroVisual={<BeverageHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

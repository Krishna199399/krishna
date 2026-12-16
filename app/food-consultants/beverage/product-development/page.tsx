import { Footer } from "@/components/Closing";
import BeverageProdDevHeroVisual from "@/components/consultant/BeverageProdDevHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { beverageProductDevelopmentData } from "@/lib/consultants/beverageProductDevelopment";
import "../../../service.css";
import "../../../consultant.css";

export const metadata = buildConsultantMetadata(beverageProductDevelopmentData);

const schema = buildConsultantSchema(beverageProductDevelopmentData);

export default function BeverageProductDevelopmentConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={beverageProductDevelopmentData}
          heroVisual={<BeverageProdDevHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

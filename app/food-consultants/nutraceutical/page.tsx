import { Footer } from "@/components/Closing";
import NutraceuticalHeroVisual from "@/components/consultant/NutraceuticalHeroVisual";
import { ConsultantSegmentView } from "@/components/consultant/SegmentSections";
import Header from "@/components/Header";
import { buildConsultantMetadata, buildConsultantSchema } from "@/lib/consultants/meta";
import { nutraceuticalData } from "@/lib/consultants/nutraceutical";
import "../../service.css";
import "../../consultant.css";

export const metadata = buildConsultantMetadata(nutraceuticalData);

const schema = buildConsultantSchema(nutraceuticalData);

export default function NutraceuticalConsultantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv con">
        <ConsultantSegmentView
          data={nutraceuticalData}
          heroVisual={<NutraceuticalHeroVisual />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

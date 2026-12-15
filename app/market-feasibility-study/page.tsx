import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import FeasibilityHeroVisual from "@/components/service/FeasibilityHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { feasibilityData } from "@/lib/services/feasibility";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import "../service.css";

export const metadata = buildServiceMetadata(feasibilityData);

const schema = buildServiceSchema(feasibilityData);

export default function FeasibilityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={feasibilityData}
          heroVisual={<FeasibilityHeroVisual data={feasibilityData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

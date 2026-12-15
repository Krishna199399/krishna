import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ExpansionHeroVisual from "@/components/service/ExpansionHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { expansionData } from "@/lib/services/expansion";
import "../service.css";

export const metadata = buildServiceMetadata(expansionData);

const schema = buildServiceSchema(expansionData);

export default function PlantExpansionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={expansionData}
          heroVisual={<ExpansionHeroVisual data={expansionData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

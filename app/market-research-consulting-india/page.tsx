import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ResearchHeroVisual from "@/components/service/ResearchHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { marketResearchData } from "@/lib/services/market-research";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import "../service.css";

export const metadata = buildServiceMetadata(marketResearchData);

const schema = buildServiceSchema(marketResearchData);

export default function MarketResearchPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={marketResearchData}
          heroVisual={<ResearchHeroVisual data={marketResearchData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

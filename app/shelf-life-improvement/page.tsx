import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import ShelfLifeHeroVisual from "@/components/service/ShelfLifeHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { shelfLifeData } from "@/lib/services/shelf-life";
import "../service.css";

export const metadata = buildServiceMetadata(shelfLifeData);

const schema = buildServiceSchema(shelfLifeData);

export default function ShelfLifeImprovementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={shelfLifeData}
          heroVisual={
            shelfLifeData.processMatrix && shelfLifeData.comparison ? (
              <ShelfLifeHeroVisual
                factors={shelfLifeData.processMatrix}
                comparison={shelfLifeData.comparison}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import AgriHeroVisual from "@/components/service/AgriHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { agriData } from "@/lib/services/agri";
import "../service.css";

export const metadata = buildServiceMetadata(agriData);

const schema = buildServiceSchema(agriData);

export default function AgriValueAdditionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={agriData}
          heroVisual={<AgriHeroVisual data={agriData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

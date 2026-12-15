import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import PrimaryHeroVisual from "@/components/service/PrimaryHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { primaryData } from "@/lib/services/primary";
import "../service.css";

export const metadata = buildServiceMetadata(primaryData);

const schema = buildServiceSchema(primaryData);

export default function PrimaryProcessingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={primaryData}
          heroVisual={<PrimaryHeroVisual data={primaryData} />}
        />
      </main>
      <Footer home={false} />
    </>
  );
}

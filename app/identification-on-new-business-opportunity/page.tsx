import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { opportunityData } from "@/lib/services/opportunity";
import "../service.css";

export const metadata = buildServiceMetadata(opportunityData);

const schema = buildServiceSchema(opportunityData);

export default function OpportunityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView data={opportunityData} />
      </main>
      <Footer home={false} />
    </>
  );
}

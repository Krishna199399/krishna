import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import CertificationHeroVisual from "@/components/service/CertificationHeroVisual";
import { ServicePageView } from "@/components/service/Sections";
import { buildServiceMetadata, buildServiceSchema } from "@/lib/services/meta";
import { certificationData } from "@/lib/services/certification";
import "../service.css";

export const metadata = buildServiceMetadata(certificationData);

const schema = buildServiceSchema(certificationData);

export default function CertificationsLicensingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header home={false} />
      <main id="top" className="sv">
        <ServicePageView
          data={certificationData}
          heroVisual={
            certificationData.comparison && certificationData.componentCards?.table ? (
              <CertificationHeroVisual
                matrix={certificationData.comparison}
                fssaiTable={certificationData.componentCards.table}
              />
            ) : undefined
          }
        />
      </main>
      <Footer home={false} />
    </>
  );
}

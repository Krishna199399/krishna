import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import IndiaHubView from "@/components/location/IndiaHubView";
import { INDIA_STATES } from "@/lib/locations/indiaDirectory";
import { buildIndiaHubMetadata, buildIndiaHubSchema } from "@/lib/locations/meta";
import "../../service.css";
import "../../plant-directory.css";
import "../../locations.css";

export const metadata = buildIndiaHubMetadata();

const schema = buildIndiaHubSchema(INDIA_STATES);

export default function IndiaLocationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv pd">
        <IndiaHubView />
      </main>
      <Footer home={false} />
    </>
  );
}

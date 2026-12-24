import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";
import StateOpportunityView from "@/components/location/StateOpportunityView";
import { STATE_SLUGS, getStatePage } from "@/lib/locations";
import { buildStateMetadata, buildStateSchema } from "@/lib/locations/meta";
import "../../../service.css";
import "../../../turnkey-plant.css";
import "../../../locations.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return STATE_SLUGS.map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const data = getStatePage(state);
  if (!data) return {};
  return buildStateMetadata(data);
}

export default async function IndiaStatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const data = getStatePage(state);
  if (!data) notFound();

  const schema = buildStateSchema(data);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Header home={false} />
      <main id="top" className="sv tp">
        <StateOpportunityView data={data} />
      </main>
      <Footer home={false} />
    </>
  );
}

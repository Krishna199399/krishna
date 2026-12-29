import type { MetadataRoute } from "next";
import { INDIA_STATES } from "@/lib/locations/indiaDirectory";
import {
  APPROVED_OPPORTUNITIES,
  CURATED_OPPORTUNITY_STATES,
  INVESTMENT_BANDS,
  OPPORTUNITY_CATEGORIES,
  getAllCuratedRawMaterials,
  isBandIndexable,
  isCategoryIndexable,
  isRawMaterialIndexable,
  isStateOpportunityIndexable,
} from "@/lib/opportunities";
import { plantCategories } from "@/lib/plantDirectory";
import { SITE_URL, consultants, services } from "@/lib/site";

export const dynamic = "force-static";

const abs = (path: string) => `${SITE_URL}/${path.replace(/^\/+|\/+$/g, "")}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: string[] = [
    `${SITE_URL}/`,
    abs("services"),
    ...Object.values(services).filter((s) => s.live).map((s) => abs(s.path)),
    abs("consulting"),
    ...Object.values(consultants).filter((c) => c.live).map((c) => abs(c.path)),
    abs("turnkey-food-plant-setup"),
    ...plantCategories.filter((p) => p.live).map((p) => abs(`turnkey-food-plant-setup/${p.slug}`)),
    abs("locations/india"),
    ...INDIA_STATES.filter((s) => s.live).map((s) => abs(`locations/india/${s.slug}`)),
  ];

  // Developer Notes §2 & §10: Add opportunity routes ONLY when approved & indexable
  if (APPROVED_OPPORTUNITIES.length > 0) {
    urls.push(abs("business-opportunities"));
    for (const band of INVESTMENT_BANDS) {
      if (isBandIndexable(band.slug)) {
        urls.push(abs(`business-opportunities/by-investment/${band.slug}`));
      }
    }
    for (const cat of OPPORTUNITY_CATEGORIES) {
      if (isCategoryIndexable(cat.slug)) {
        urls.push(abs(`business-opportunities/category/${cat.slug}`));
      }
    }
    for (const rm of getAllCuratedRawMaterials()) {
      if (isRawMaterialIndexable(rm.slug)) {
        urls.push(abs(`business-opportunities/raw-material/${rm.slug}`));
      }
    }
    for (const st of CURATED_OPPORTUNITY_STATES) {
      if (isStateOpportunityIndexable(st.slug)) {
        urls.push(abs(`business-opportunities/state/${st.slug}`));
      }
    }
  }

  return [...new Set(urls)].map((url) => ({ url }));
}

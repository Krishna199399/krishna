import rawBatch1 from "./data/opportunities_batch1.json";
import { INDIA_STATES } from "../locations/indiaDirectory";
import {
  CATEGORY_BY_SLUG,
  INVESTMENT_BANDS,
  INVESTMENT_BAND_BY_SLUG,
  OPPORTUNITY_CATEGORIES,
  RAW_MATERIAL_BY_SLUG,
  RAW_MATERIAL_TAXONOMY,
  computeInvestmentBands,
  matchesInvestmentBand,
  resolveCategoryDef,
  resolveOpportunityImage,
  resolvePlantUrl,
  resolveRawMaterial,
  resolveServiceUrl,
  resolveStateEntry,
  resolveStateName,
} from "./mappings";
import type {
  InvestmentBandKey,
  OpportunityRecord,
  RawOpportunityJson,
} from "./types";

const MAX_CARD_DESCRIPTION_CHARS = 180;

function normalizeRecord(raw: RawOpportunityJson): OpportunityRecord {
  if (raw.card_description.length > MAX_CARD_DESCRIPTION_CHARS) {
    throw new Error(
      `Opportunity ${raw.opportunity_id} exceeds ${MAX_CARD_DESCRIPTION_CHARS}-char card_description limit (${raw.card_description.length} chars).`
    );
  }

  const cat = resolveCategoryDef(raw.primary_category);
  const plantResolved = resolvePlantUrl(raw.plant_setup.url);

  const canonicalRawSlugs = new Set<string>();
  const rawSynonyms = new Set<string>();
  for (const label of raw.raw_materials) {
    const resolved = resolveRawMaterial(label);
    if (!resolved) {
      throw new Error(`Unmapped raw material "${label}" on ${raw.opportunity_id}`);
    }
    canonicalRawSlugs.add(resolved.slug);
    rawSynonyms.add(resolved.name);
    for (const s of resolved.synonyms) rawSynonyms.add(s);
  }

  const mappedStates = raw.states.map((st) => {
    const res = resolveStateName(st.state);
    return {
      ...res,
      relevanceType: st.relevance_type,
      relevanceLevel: st.relevance_level,
    };
  });

  const mappedServices = raw.services.map((sv) => {
    const res = resolveServiceUrl(sv.url);
    return {
      label: sv.name,
      legacyUrl: sv.url,
      serviceKey: res.serviceKey,
      livePath: res.livePath,
    };
  });

  return {
    opportunityId: raw.opportunity_id,
    status: raw.status,
    researchRecommendation: raw.research_recommendation,
    title: raw.title,
    slug: raw.slug,
    primaryCategory: raw.primary_category,
    primaryCategorySlug: cat.slug,
    categoryIcon: cat.icon,
    secondaryTags: raw.secondary_tags,
    productType: raw.product_type,
    cardDescription: raw.card_description,
    universalCta: "Explore This Idea",
    imageBrief16x9: raw.image_brief_16_9,
    imageUrl: raw.image_url ?? resolveOpportunityImage(raw.opportunity_id, plantResolved.slug),
    rawMaterials: raw.raw_materials,
    canonicalRawMaterialSlugs: [...canonicalRawSlugs],
    rawMaterialSynonyms: [...rawSynonyms],
    processStages: raw.process_stages,
    machineryGroups: raw.machinery_groups,
    plantSetup: {
      title: raw.plant_setup.title,
      slug: plantResolved.slug,
      live: plantResolved.live,
      mappingStatus: raw.plant_setup.mapping_status,
    },
    services: mappedServices,
    states: mappedStates,
    investmentMinInr: raw.investment_min_inr,
    investmentMaxInr: raw.investment_max_inr,
    investmentDisplayRange: raw.investment_display_range,
    investmentStatus: raw.investment_status,
    investmentBands: computeInvestmentBands(raw.investment_min_inr, raw.investment_max_inr),
    investmentNote: raw.investment_note,
    reviewedAt: raw.reviewed_at,
    reviewedBy: raw.reviewed_by,
  };
}

/** Complete normalized Batch 1 dataset (includes unapproved research records for internal preview only). */
export const ALL_OPPORTUNITIES: OpportunityRecord[] = (rawBatch1 as RawOpportunityJson[]).map(normalizeRecord);

export function isLiveStatus(status: OpportunityRecord["status"]): boolean {
  return status === "approved" || status === "published";
}

/** Strictly live approved/published records (returns [] while Batch 1 records are status: "research"). */
export const APPROVED_OPPORTUNITIES: OpportunityRecord[] = ALL_OPPORTUNITIES.filter((r) =>
  isLiveStatus(r.status)
);

export function getOpportunityDataset(includeResearchPreview = false): OpportunityRecord[] {
  return includeResearchPreview ? ALL_OPPORTUNITIES : APPROVED_OPPORTUNITIES;
}

export function getApprovedForBand(bandSlug: string, dataset = APPROVED_OPPORTUNITIES) {
  return dataset.filter((r) => matchesInvestmentBand(r.investmentMinInr, r.investmentMaxInr, bandSlug));
}

export function getApprovedForCategory(categorySlug: string, dataset = APPROVED_OPPORTUNITIES) {
  return dataset.filter((r) => r.primaryCategorySlug === categorySlug);
}

export function getApprovedForRawMaterial(rawSlug: string, dataset = APPROVED_OPPORTUNITIES) {
  return dataset.filter((r) => r.canonicalRawMaterialSlugs.includes(rawSlug));
}

export function getApprovedForState(stateSlug: string, dataset = APPROVED_OPPORTUNITIES) {
  return dataset.filter((r) => r.states.some((st) => st.slug === stateSlug));
}

/** Curated state slugs referenced across opportunities + regional opportunity pages. */
export const CURATED_OPPORTUNITY_STATES = INDIA_STATES.filter((st) =>
  ALL_OPPORTUNITIES.some((r) => r.states.some((s) => s.slug === st.slug))
);

/** Non-empty curated route checks for sitemap & robots gating (Developer Notes §2 & §10). */
export function isBandIndexable(bandSlug: InvestmentBandKey): boolean {
  return Boolean(INVESTMENT_BAND_BY_SLUG[bandSlug]) && getApprovedForBand(bandSlug).length > 0;
}

export function isCategoryIndexable(categorySlug: string): boolean {
  const def = CATEGORY_BY_SLUG[categorySlug];
  return Boolean(def?.curated) && getApprovedForCategory(categorySlug).length > 0;
}

export function isRawMaterialIndexable(rawSlug: string): boolean {
  const def = RAW_MATERIAL_BY_SLUG[rawSlug];
  return Boolean(def?.curated) && getApprovedForRawMaterial(rawSlug).length > 0;
}

export function isStateOpportunityIndexable(stateSlug: string): boolean {
  const st = resolveStateEntry(stateSlug);
  return Boolean(st) && getApprovedForState(stateSlug).length > 0;
}

export function getAllCuratedRawMaterials() {
  return RAW_MATERIAL_TAXONOMY.filter((r) => r.curated);
}

export {
  CATEGORY_BY_SLUG,
  INVESTMENT_BANDS,
  INVESTMENT_BAND_BY_SLUG,
  OPPORTUNITY_CATEGORIES,
  RAW_MATERIAL_BY_SLUG,
  RAW_MATERIAL_TAXONOMY,
};

import type { MotifName, ServiceKey } from "../site";

export type OpportunityStatus = "research" | "approved" | "published" | "archived";

export type ResearchRecommendation = "candidate" | "needs_review";

export type ProductType = "ingredient" | "food_service" | "finished_product" | "intermediate";

export type InvestmentBandKey =
  | "25-lakh-50-lakh"
  | "50-lakh-1-crore"
  | "1-crore-5-crore"
  | "5-crore-plus";

export type InvestmentBandDef = {
  slug: InvestmentBandKey;
  badgeLabel: "25L–50L" | "50L–1Cr" | "1Cr–5Cr" | "5Cr+";
  shortLabel: string;
  heading: string;
  description: string;
  minInr: number;
  maxInr: number;
};

export type PlantMappingStatus = "verified" | "provisional";

export type RelevanceLevel = "high" | "medium" | "low";

export type RawOpportunityJson = {
  opportunity_id: string;
  status: OpportunityStatus;
  research_recommendation: ResearchRecommendation;
  title: string;
  slug: string;
  primary_category: string;
  secondary_tags: string[];
  product_type: ProductType;
  card_description: string;
  universal_cta: string;
  image_brief_16_9: string;
  image_url?: string | null;
  raw_materials: string[];
  process_stages: string[];
  machinery_groups: string[];
  plant_setup: {
    title: string;
    url: string;
    mapping_status: PlantMappingStatus;
  };
  services: {
    name: string;
    url: string;
  }[];
  states: {
    state: string;
    relevance_type: string;
    relevance_level: RelevanceLevel;
  }[];
  investment_min_inr: number;
  investment_max_inr: number;
  investment_display_range: string;
  investment_status: string;
  investment_bands: string[];
  investment_note: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
};

export type OpportunityCategoryDef = {
  slug: string;
  name: string;
  description: string;
  icon: MotifName;
  curated: boolean;
};

export type RawMaterialTaxonomyDef = {
  slug: string;
  name: string;
  synonyms: string[];
  matchesRaw: string[];
  curated: boolean;
};

export type OpportunityPlantRef = {
  title: string;
  slug: string;
  live: boolean;
  mappingStatus: PlantMappingStatus;
};

export type OpportunityServiceRef = {
  label: string;
  legacyUrl: string;
  serviceKey: ServiceKey;
  livePath: string;
};

export type OpportunityStateRef = {
  rawStateName: string;
  slug: string;
  canonicalName: string;
  relevanceType: string;
  relevanceLevel: RelevanceLevel;
};

export type OpportunityRecord = {
  opportunityId: string;
  status: OpportunityStatus;
  researchRecommendation: ResearchRecommendation;
  title: string;
  slug: string;
  primaryCategory: string;
  primaryCategorySlug: string;
  categoryIcon: MotifName;
  secondaryTags: string[];
  productType: ProductType;
  cardDescription: string;
  universalCta: string;
  imageBrief16x9: string;
  imageUrl: string | null;
  rawMaterials: string[];
  canonicalRawMaterialSlugs: string[];
  rawMaterialSynonyms: string[];
  processStages: string[];
  machineryGroups: string[];
  plantSetup: OpportunityPlantRef;
  services: OpportunityServiceRef[];
  states: OpportunityStateRef[];
  investmentMinInr: number;
  investmentMaxInr: number;
  investmentDisplayRange: string;
  investmentStatus: string;
  investmentBands: InvestmentBandKey[];
  investmentNote: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
};

export type LeadDraft = {
  leadId: string;
  fullName: string;
  mobile: string;
  email: string;
  consent: boolean;
  consentTimestamp: string;
  selectedOpportunityIds: string[];
  activeFilters: {
    investment: string;
    category: string;
    state: string;
    rawMaterial: string;
    q: string;
    sort: string;
  };
  landingUrl: string;
  referrer: string;
  utm: Record<string, string>;
  submittedAt: string | null;
  submittedVia: "webhook" | "session-draft" | null;
};

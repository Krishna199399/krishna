import type { ConsultantKey, SegmentConsultantKey } from "../site";

export const CORE_CONSULTANT = {
  key: "food" as Extract<ConsultantKey, "food">,
  badge: "Core Overview",
  summary: "Food technologists, engineers & finance specialists working as one team across all stages",
};

export const CONSULTANT_SPECIALTIES: { key: SegmentConsultantKey; summary: string }[] = [
  { key: "processing", summary: "RTE & RTC, snacks, bakery, spices, mills, frozen" },
  { key: "beverage", summary: "Juices, RTD, functional and plant-based drinks" },
  { key: "dairy", summary: "Milk, paneer & curd, ghee, ice cream, milk powder" },
  { key: "nutraceutical", summary: "Protein blends, herbal, fortified foods, supplements" },
  { key: "essentialOil", summary: "Steam-distilled, cold-pressed oils and extracts" },
  { key: "agro", summary: "FPOs, primary processing, value addition, by-products" },
];

export const BEVERAGE_SPECIALISTS: {
  key: Extract<ConsultantKey, "beverageNpd" | "beverageFormulation" | "beveragePlant">;
  summary: string;
  text: string;
}[] = [
  {
    key: "beverageNpd",
    summary: "Concept to tested, shelf-stable drink",
    text: "Full concept-to-production journey covering prototypes, sensory trials, shelf life and scale-up for startups and manufacturers.",
  },
  {
    key: "beverageFormulation",
    summary: "Recipes, sugar swaps & benchmarks",
    text: "Ingredient selection, new recipes, sugar-reduced or clean-label reformulation and benchmark reverse formulation.",
  },
  {
    key: "beveragePlant",
    summary: "Line speed, utilities, layout & DPR",
    text: "Capacity planning, bottling and processing lines, utilities, feasibility, bankable DPR and execution until trials.",
  },
];

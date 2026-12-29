// Analytics event helpers matching Developer Notes §7 / Automation Technical Spec §10.

export type OpportunityAnalyticsEvent =
  | "opportunity_list_view"
  | "opportunity_filter_apply"
  | "opportunity_search"
  | "opportunity_card_cta"
  | "lead_contact_submit"
  | "opportunity_preview"
  | "opportunity_change"
  | "lead_submit"
  | "lead_draft_resume";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackOpportunityEvent(
  event: OpportunityAnalyticsEvent,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;
  const payload = {
    event,
    event_category: "business_opportunity_discovery",
    page_path: window.location.pathname,
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
  window.dispatchEvent(new CustomEvent("c2ex:analytics", { detail: payload }));
}

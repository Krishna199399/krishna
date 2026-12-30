"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { trackOpportunityEvent } from "@/lib/opportunities/analytics";
import { OPPORTUNITY_PRIVACY_URL } from "@/lib/opportunities/mappings";
import type { LeadDraft, OpportunityRecord } from "@/lib/opportunities/types";
import { pageHref } from "@/lib/site";
import { Arrow, ease } from "../motion";
import { trapOverlayWheel, useLenisLock } from "../SmoothScroll";

export const LEAD_DRAFT_STORAGE_KEY = "c2ex_opportunity_lead_draft_v1";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

type ModalStep = 1 | 2 | "submitted";

export type ActiveFilterSnapshot = {
  investment: string;
  category: string;
  state: string;
  rawMaterial: string;
  q: string;
  sort: string;
};

type OpportunityEnquiryModalProps = {
  open: boolean;
  selectedOpportunity: OpportunityRecord | null;
  allOpportunities: OpportunityRecord[];
  draft: LeadDraft | null;
  activeFilters: ActiveFilterSnapshot;
  onDraftChange: (next: LeadDraft | null) => void;
  onSelectOpportunity: (id: string) => void;
  onCloseWithNotice: (message: string) => void;
  onDismiss: () => void;
};

function readUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const sp = new URLSearchParams(window.location.search);
  const res: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = sp.get(k);
    if (v) res[k] = v;
  }
  return res;
}

function generateLeadId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function loadStoredLeadDraft(): LeadDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(LEAD_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LeadDraft;
    if (!parsed || !parsed.consent || (!parsed.mobile && !parsed.email)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveStoredLeadDraft(draft: LeadDraft | null) {
  if (typeof window === "undefined") return;
  try {
    if (!draft) {
      window.sessionStorage.removeItem(LEAD_DRAFT_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(LEAD_DRAFT_STORAGE_KEY, JSON.stringify(draft));
    }
  } catch {
    // Storage restricted; keep React state only
  }
}

export default function OpportunityEnquiryModal({
  open,
  selectedOpportunity,
  allOpportunities,
  draft,
  activeFilters,
  onDraftChange,
  onSelectOpportunity,
  onCloseWithNotice,
  onDismiss,
}: OpportunityEnquiryModalProps) {
  const [step, setStep] = useState<ModalStep>(1);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [warning, setWarning] = useState("");
  const [abandonWarning, setAbandonWarning] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const prevOpenRef = useRef(false);

  useLenisLock(open);

  useEffect(() => {
    if (!open) {
      prevOpenRef.current = false;
      return;
    }
    const justOpened = !prevOpenRef.current;
    prevOpenRef.current = true;
    setWarning("");
    setAbandonWarning(false);

    if (justOpened) {
      if (draft && (draft.mobile || draft.email) && draft.consent) {
        setFullName(draft.fullName);
        setMobile(draft.mobile);
        setEmail(draft.email);
        setConsent(draft.consent);
        if (selectedOpportunity && !draft.selectedOpportunityIds.includes(selectedOpportunity.opportunityId)) {
          const updated: LeadDraft = {
            ...draft,
            selectedOpportunityIds: [...draft.selectedOpportunityIds, selectedOpportunity.opportunityId],
            activeFilters,
          };
          saveStoredLeadDraft(updated);
          onDraftChange(updated);
        }
        setStep(2);
        trackOpportunityEvent("lead_draft_resume", {
          lead_id: draft.leadId,
          opportunity_id: selectedOpportunity?.opportunityId,
          selected_count: draft.selectedOpportunityIds.length,
        });
        trackOpportunityEvent("opportunity_preview", {
          opportunity_id: selectedOpportunity?.opportunityId,
          title: selectedOpportunity?.title,
        });
      } else {
        setFullName("");
        setMobile("");
        setEmail("");
        setConsent(false);
        setStep(1);
        setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 80);
      }
    }
  }, [open, draft, selectedOpportunity, activeFilters, onDraftChange]);

  useEffect(() => {
    if (!open) return;
    return trapOverlayWheel(modalRef.current, bodyRef.current);
  }, [open, step]);

  const requestClose = () => {
    if (step === 1 && !draft) {
      if (!abandonWarning) {
        setAbandonWarning(true);
        setWarning(
          "Your selected idea is not saved yet. Submit your details to keep this enquiry available and continue exploring."
        );
        return;
      }
      onDismiss();
      return;
    }
    if (draft && step !== "submitted") {
      onCloseWithNotice("Your enquiry draft is saved. You can return to it during this session.");
    }
    onDismiss();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!selectedOpportunity) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanMobile = mobile.trim();
    const cleanEmail = email.trim();

    if (!cleanName || (!cleanMobile && !cleanEmail) || !consent) {
      setAbandonWarning(false);
      setWarning(
        "Please enter your full name, provide at least one contact method (mobile or email), and accept the Privacy Policy consent notice."
      );
      return;
    }

    const nextIds = draft
      ? [...new Set([...draft.selectedOpportunityIds, selectedOpportunity.opportunityId])]
      : [selectedOpportunity.opportunityId];

    const nextDraft: LeadDraft = {
      leadId: draft?.leadId ?? generateLeadId(),
      fullName: cleanName,
      mobile: cleanMobile,
      email: cleanEmail,
      consent: true,
      consentTimestamp: draft?.consentTimestamp ?? new Date().toISOString(),
      selectedOpportunityIds: nextIds,
      activeFilters,
      landingUrl: draft?.landingUrl ?? (typeof window !== "undefined" ? window.location.href : ""),
      referrer: draft?.referrer ?? (typeof document !== "undefined" ? document.referrer : ""),
      utm: draft?.utm ?? readUtmParams(),
      submittedAt: draft?.submittedAt ?? null,
      submittedVia: draft?.submittedVia ?? null,
    };

    saveStoredLeadDraft(nextDraft);
    onDraftChange(nextDraft);
    setWarning("");
    setAbandonWarning(false);
    setStep(2);

    trackOpportunityEvent("lead_contact_submit", {
      lead_id: nextDraft.leadId,
      opportunity_id: selectedOpportunity.opportunityId,
      has_mobile: Boolean(cleanMobile),
      has_email: Boolean(cleanEmail),
    });
    trackOpportunityEvent("opportunity_preview", {
      lead_id: nextDraft.leadId,
      opportunity_id: selectedOpportunity.opportunityId,
      title: selectedOpportunity.title,
    });
  };

  const handleChangeIdea = () => {
    trackOpportunityEvent("opportunity_change", {
      lead_id: draft?.leadId,
      previous_opportunity_id: selectedOpportunity.opportunityId,
    });
    onCloseWithNotice("Your enquiry draft is saved. You can return to it during this session.");
    onDismiss();
  };

  const handleRemoveBasketItem = (id: string) => {
    if (!draft) return;
    const remaining = draft.selectedOpportunityIds.filter((x) => x !== id);
    if (remaining.length === 0) return;
    const updated: LeadDraft = { ...draft, selectedOpportunityIds: remaining };
    saveStoredLeadDraft(updated);
    onDraftChange(updated);
    if (selectedOpportunity.opportunityId === id) {
      onSelectOpportunity(remaining[0]);
    }
  };

  const handleFinalSubmit = async () => {
    if (!draft) return;
    setSubmitting(true);
    const endpoint = process.env.NEXT_PUBLIC_OPPORTUNITY_API_URL;
    const payload: LeadDraft = {
      ...draft,
      activeFilters,
      submittedAt: new Date().toISOString(),
      submittedVia: endpoint ? "webhook" : "session-draft",
    };

    try {
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
    } catch {
      // Fall back to captured session record if endpoint unreachable
    }

    saveStoredLeadDraft(payload);
    onDraftChange(payload);
    setSubmitting(false);
    setStep("submitted");

    trackOpportunityEvent("lead_submit", {
      lead_id: payload.leadId,
      opportunity_ids: payload.selectedOpportunityIds,
      opportunity_count: payload.selectedOpportunityIds.length,
      submitted_via: payload.submittedVia,
    });
  };

  const basketRecords = (draft?.selectedOpportunityIds ?? [selectedOpportunity.opportunityId])
    .map((id) => allOpportunities.find((o) => o.opportunityId === id))
    .filter((x): x is OpportunityRecord => Boolean(x));

  const plantHref = selectedOpportunity.plantSetup.live
    ? pageHref(`turnkey-food-plant-setup/${selectedOpportunity.plantSetup.slug}`)
    : pageHref("turnkey-food-plant-setup");

  const headingText =
    step === 1
      ? "Let’s explore this business idea"
      : step === 2
        ? "Your selected opportunity"
        : "Enquiry details recorded";

  const subText =
    step === 1
      ? "Share your contact details to preview the full opportunity and continue exploring."
      : step === 2
        ? "Review your selected business opportunity, linked plant guide, and relevant C2Ex consulting support."
        : "Your selected opportunities and project notes have been attached to your enquiry.";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="tp-modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) requestClose();
          }}
        >
          <motion.div
            ref={modalRef}
            className={`tp-modal bo-modal${step === 2 ? " bo-modal--wide" : ""}`}
            data-lenis-prevent=""
            role="dialog"
            aria-modal="true"
            aria-labelledby="bo-modal-heading"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.26, ease }}
          >
            <div className="bo-modal-card">
              <div className="bo-modal-head">
                <div className="tp-side-head">
                  <button
                    type="button"
                    className="tp-modal-close"
                    onClick={requestClose}
                    aria-label="Close modal"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                  <span className="tp-side-kicker">{selectedOpportunity.primaryCategory}</span>
                  <h3 id="bo-modal-heading">{headingText}</h3>
                  <p>{subText}</p>
                </div>

                <div className="bo-progress" aria-hidden="true">
                  <span className="is-on" />
                  <span className={step === 2 || step === "submitted" ? "is-on" : ""} />
                </div>
              </div>

              {step === 1 && (
                <form className="bo-modal-form" onSubmit={handleContactSubmit} noValidate>
                  <div ref={bodyRef} className="bo-modal-body tp-side-fields">
                    <label className="field">
                      <input
                        ref={nameInputRef}
                        name="fullName"
                        type="text"
                        placeholder=" "
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setWarning("");
                          setAbandonWarning(false);
                        }}
                        required
                      />
                      <span>Full name *</span>
                    </label>

                    <div className="field-row">
                      <label className="field">
                        <input
                          name="mobile"
                          type="tel"
                          placeholder=" "
                          autoComplete="tel"
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            setWarning("");
                            setAbandonWarning(false);
                          }}
                        />
                        <span>Mobile number</span>
                      </label>
                      <label className="field">
                        <input
                          name="email"
                          type="email"
                          placeholder=" "
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setWarning("");
                            setAbandonWarning(false);
                          }}
                        />
                        <span>Email address</span>
                      </label>
                    </div>

                    <p className="bo-filter-note">
                      Provide at least one reliable contact method (mobile or email). Your details are saved only when you submit this step.
                    </p>

                    <label className="bo-consent-label">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          setWarning("");
                          setAbandonWarning(false);
                        }}
                      />
                      <span>
                        I agree that C2Ex Consulting may contact me regarding this business opportunity enquiry. Read the{" "}
                        <a href={OPPORTUNITY_PRIVACY_URL} target="_blank" rel="noopener noreferrer">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>

                    {warning && (
                      <div className="bo-modal-warning" role="alert">
                        <span>{warning}</span>
                        {abandonWarning && (
                          <div className="bo-modal-actions">
                            <button type="button" className="bo-reset-btn" onClick={onDismiss}>
                              Close without saving
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="bo-modal-foot">
                    <span className="bo-filter-note bo-foot-selected">
                      Selected: {selectedOpportunity.title}
                    </span>
                    <button type="submit" className="btn btn-dark">
                      Continue to preview <Arrow />
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <>
                  <div ref={bodyRef} className="bo-modal-body">
                    <div className="bo-modal-summary">
                      <small>
                        {selectedOpportunity.primaryCategory} · {selectedOpportunity.investmentDisplayRange}
                      </small>
                      <h4>{selectedOpportunity.title}</h4>
                      <p>{selectedOpportunity.cardDescription}</p>
                      <p className="bo-filter-note">{selectedOpportunity.investmentNote}</p>
                    </div>

                    {(selectedOpportunity.processStages.length > 0 ||
                      selectedOpportunity.machineryGroups.length > 0) && (
                      <div className="bo-modal-specs">
                        {selectedOpportunity.processStages.length > 0 && (
                          <div className="bo-modal-block">
                            <span className="bo-modal-block-title">Key Process Stages (Preview)</span>
                            <p className="bo-modal-preview-line">
                              {selectedOpportunity.processStages.join(" → ")}
                            </p>
                          </div>
                        )}

                        {selectedOpportunity.machineryGroups.length > 0 && (
                          <div className="bo-modal-block">
                            <span className="bo-modal-block-title">Indicative Machinery Groups</span>
                            <p className="bo-modal-preview-line">
                              {selectedOpportunity.machineryGroups.join(" · ")}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="bo-modal-block">
                      <span className="bo-modal-block-title">
                        {selectedOpportunity.plantSetup.mappingStatus === "verified"
                          ? "Recommended Plant Setup Guide"
                          : "Related Plant Setup Guide"}
                      </span>
                      <div className="bo-chip-wrap">
                        <a href={plantHref} className="bo-chip-link">
                          {selectedOpportunity.plantSetup.title} <Arrow />
                        </a>
                      </div>
                    </div>

                    {selectedOpportunity.services.length > 0 && (
                      <div className="bo-modal-block">
                        <span className="bo-modal-block-title">Relevant C2Ex Consulting Services</span>
                        <div className="bo-chip-wrap">
                          {selectedOpportunity.services.map((sv) => (
                            <a key={sv.serviceKey} href={sv.livePath} className="bo-chip-link">
                              {sv.label} <Arrow />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedOpportunity.states.length > 0 && (
                      <div className="bo-modal-block">
                        <span className="bo-modal-block-title">Mapped States &amp; Regions</span>
                        <div className="bo-chip-wrap">
                          {selectedOpportunity.states.map((st) => (
                            <a
                              key={st.slug}
                              href={pageHref(`locations/india/${st.slug}`)}
                              className="bo-chip-link"
                              title={`${st.relevanceType} (${st.relevanceLevel})`}
                            >
                              {st.canonicalName}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {basketRecords.length > 1 && (
                      <div className="bo-modal-block">
                        <span className="bo-modal-block-title">
                          Selected Opportunities in This Enquiry ({basketRecords.length})
                        </span>
                        <div className="bo-basket-list">
                          {basketRecords.map((item) => (
                            <div key={item.opportunityId} className="bo-basket-item">
                              <span>{item.title}</span>
                              <button type="button" onClick={() => handleRemoveBasketItem(item.opportunityId)}>
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bo-modal-foot">
                    <button type="button" className="btn btn-line" onClick={handleChangeIdea}>
                      Change idea
                    </button>
                    <button
                      type="button"
                      className="btn btn-dark"
                      disabled={submitting}
                      onClick={handleFinalSubmit}
                    >
                      {submitting ? "Submitting..." : "Submit enquiry"} <Arrow />
                    </button>
                  </div>
                </>
              )}

              {step === "submitted" && (
                <>
                  <div ref={bodyRef} className="bo-modal-body">
                    <div className="bo-modal-summary">
                      <small>Enquiry Captured · {basketRecords.length} Selected Idea(s)</small>
                      <h4>Thank you, {draft?.fullName}</h4>
                      <p>
                        {draft?.submittedVia === "webhook"
                          ? "Your selected business opportunity enquiry has been submitted to C2Ex Consulting."
                          : "Static preview confirmation: your selected opportunities and consent record are captured for this session. Connect NEXT_PUBLIC_OPPORTUNITY_API_URL to forward live submissions to C2Ex's CRM."}
                      </p>
                    </div>

                    <div className="bo-basket-list">
                      {basketRecords.map((item) => (
                        <div key={item.opportunityId} className="bo-basket-item">
                          <span>{item.title}</span>
                          <span>{item.investmentDisplayRange}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bo-modal-foot">
                    <button type="button" className="btn btn-line" onClick={() => setStep(1)}>
                      Edit contact details
                    </button>
                    <button type="button" className="btn btn-dark" onClick={onDismiss}>
                      Continue exploring <Arrow />
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

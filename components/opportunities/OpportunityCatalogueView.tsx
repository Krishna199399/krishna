"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ALL_OPPORTUNITIES,
  APPROVED_OPPORTUNITIES,
  INVESTMENT_BANDS,
  OPPORTUNITY_CATEGORIES,
  RAW_MATERIAL_BY_SLUG,
  RAW_MATERIAL_TAXONOMY,
} from "@/lib/opportunities";
import { trackOpportunityEvent } from "@/lib/opportunities/analytics";
import { matchesInvestmentBand, resolveStateEntry } from "@/lib/opportunities/mappings";
import type { LeadDraft, OpportunityRecord } from "@/lib/opportunities/types";
import { pageHref } from "@/lib/site";
import ClientLogosSection from "../ClientLogos";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Reveal, SplitText, ease } from "../motion";
import OpportunityEnquiryModal, {
  loadStoredLeadDraft,
  type ActiveFilterSnapshot,
} from "./OpportunityEnquiryModal";

export type CataloguePageMode = "master" | "band" | "category" | "raw-material" | "state";

type OpportunityCatalogueViewProps = {
  mode: CataloguePageMode;
  basePath: string;
  eyebrow: string;
  h1Top: string;
  h1Accent: string;
  sub: string;
  breadcrumbs: { label: string; path?: string }[];
  fixedInvestment?: string;
  fixedCategory?: string;
  fixedRawMaterial?: string;
  fixedState?: string;
  stateLinkSlug?: string;
};

type SortKey = "recommended" | "az" | "investment";

const pad = (n: number) => String(n).padStart(2, "0");

const PATHWAY_STEPS = [
  { num: "01", stage: "Discover", title: "Business idea", sub: "Product-level opportunity", tag: "Here", href: "" },
  { num: "02", stage: "Understand", title: "Process", sub: "Key production stages", tag: "Preview", href: "" },
  { num: "03", stage: "Evaluate", title: "Machinery", sub: "Core equipment groups", tag: "Preview", href: "" },
  { num: "04", stage: "Develop", title: "Plant setup", sub: "Dedicated turnkey guide", tag: "Plant page", href: "turnkey-food-plant-setup" },
  { num: "05", stage: "Execute", title: "C2Ex services", sub: "Feasibility, DPR & setup", tag: "Services", href: "services" },
];

export default function OpportunityCatalogueView({
  mode,
  basePath,
  eyebrow,
  h1Top,
  h1Accent,
  sub,
  breadcrumbs,
  fixedInvestment = "",
  fixedCategory = "",
  fixedRawMaterial = "",
  fixedState = "",
  stateLinkSlug,
}: OpportunityCatalogueViewProps) {
  const [previewMode, setPreviewMode] = useState(false);
  const [investment, setInvestment] = useState(fixedInvestment);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    fixedCategory ? [fixedCategory] : []
  );
  const [stateSlug, setStateSlug] = useState(fixedState);
  const [rawMaterialSlug, setRawMaterialSlug] = useState(fixedRawMaterial);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const [draft, setDraft] = useState<LeadDraft | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listViewSent = useRef(false);

  useEffect(() => {
    setInvestment(fixedInvestment);
    setSelectedCategories(fixedCategory ? [fixedCategory] : []);
    setStateSlug(fixedState);
    setRawMaterialSlug(fixedRawMaterial);
  }, [fixedInvestment, fixedCategory, fixedState, fixedRawMaterial]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("preview") === "research") {
      setPreviewMode(true);
    }

    if (!fixedInvestment && sp.get("investment")) setInvestment(sp.get("investment") ?? "");
    if (!fixedCategory && sp.get("category")) {
      const parsed = (sp.get("category") ?? "").split(",").filter(Boolean);
      setSelectedCategories(parsed);
    }
    if (!fixedState && sp.get("state")) setStateSlug(sp.get("state") ?? "");
    if (!fixedRawMaterial && sp.get("raw")) setRawMaterialSlug(sp.get("raw") ?? "");
    if (sp.get("q")) setSearchQuery(sp.get("q") ?? "");
    const sortParam = sp.get("sort");
    if (sortParam === "recommended" || sortParam === "az" || sortParam === "investment") {
      setSortBy(sortParam);
    }

    const existing = loadStoredLeadDraft();
    if (existing) setDraft(existing);
  }, [fixedInvestment, fixedCategory, fixedState, fixedRawMaterial]);

  const baseDataset = previewMode ? ALL_OPPORTUNITIES : APPROVED_OPPORTUNITIES;

  // Dynamic robots safeguard for multi-filter queries, preview mode, or zero-approved state
  useEffect(() => {
    if (typeof document === "undefined") return;
    const hasFilterQuery = Boolean(
      (!fixedInvestment && investment) ||
        (!fixedCategory && selectedCategories.length > 0) ||
        (!fixedState && stateSlug) ||
        (!fixedRawMaterial && rawMaterialSlug) ||
        searchQuery.trim()
    );
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }

    if (previewMode) {
      meta.setAttribute("content", "noindex, nofollow");
    } else if (hasFilterQuery || APPROVED_OPPORTUNITIES.length === 0) {
      meta.setAttribute("content", "noindex, follow");
    } else {
      meta.setAttribute("content", "index, follow");
    }
  }, [
    previewMode,
    investment,
    selectedCategories,
    stateSlug,
    rawMaterialSlug,
    searchQuery,
    fixedInvestment,
    fixedCategory,
    fixedState,
    fixedRawMaterial,
  ]);

  // Shallow URL query sync for filterable state
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams();
    if (previewMode) sp.set("preview", "research");
    if (!fixedInvestment && investment) sp.set("investment", investment);
    if (!fixedCategory && selectedCategories.length > 0) {
      sp.set("category", selectedCategories.join(","));
    }
    if (!fixedState && stateSlug) sp.set("state", stateSlug);
    if (!fixedRawMaterial && rawMaterialSlug) sp.set("raw", rawMaterialSlug);
    if (searchQuery.trim()) sp.set("q", searchQuery.trim());
    if (sortBy !== "recommended") sp.set("sort", sortBy);

    const qs = sp.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch {
      // Ignore replaceState restrictions on file:// URLs
    }
  }, [
    previewMode,
    investment,
    selectedCategories,
    stateSlug,
    rawMaterialSlug,
    searchQuery,
    sortBy,
    fixedInvestment,
    fixedCategory,
    fixedState,
    fixedRawMaterial,
  ]);

  const datasetForRoute = useMemo(() => {
    return baseDataset.filter((r) => {
      if (fixedInvestment && !matchesInvestmentBand(r.investmentMinInr, r.investmentMaxInr, fixedInvestment)) {
        return false;
      }
      if (fixedCategory && r.primaryCategorySlug !== fixedCategory) return false;
      if (fixedState && !r.states.some((st) => st.slug === fixedState)) return false;
      if (fixedRawMaterial && !r.canonicalRawMaterialSlugs.includes(fixedRawMaterial)) return false;
      return true;
    });
  }, [baseDataset, fixedInvestment, fixedCategory, fixedState, fixedRawMaterial]);

  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of datasetForRoute) {
      counts.set(r.primaryCategorySlug, (counts.get(r.primaryCategorySlug) ?? 0) + 1);
    }
    return OPPORTUNITY_CATEGORIES.filter((c) => (counts.get(c.slug) ?? 0) > 0).map((c) => ({
      ...c,
      count: counts.get(c.slug) ?? 0,
    }));
  }, [datasetForRoute]);

  const availableStates = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const r of datasetForRoute) {
      for (const st of r.states) {
        const cur = map.get(st.slug);
        map.set(st.slug, { slug: st.slug, name: st.canonicalName, count: (cur?.count ?? 0) + 1 });
      }
    }
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [datasetForRoute]);

  const availableRawMaterials = useMemo(() => {
    const slugs = new Set(datasetForRoute.flatMap((r) => r.canonicalRawMaterialSlugs));
    return RAW_MATERIAL_TAXONOMY.filter((rm) => slugs.has(rm.slug)).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [datasetForRoute]);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = datasetForRoute.filter((r) => {
      if (investment && !matchesInvestmentBand(r.investmentMinInr, r.investmentMaxInr, investment)) {
        return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(r.primaryCategorySlug)) {
        return false;
      }
      if (stateSlug && !r.states.some((st) => st.slug === stateSlug)) return false;
      if (rawMaterialSlug && !r.canonicalRawMaterialSlugs.includes(rawMaterialSlug)) return false;
      if (q) {
        const haystack = [
          r.title,
          r.primaryCategory,
          ...r.secondaryTags,
          ...r.rawMaterials,
          ...r.rawMaterialSynonyms,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "az") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "investment") {
      return [...list].sort(
        (a, b) => a.investmentMinInr - b.investmentMinInr || a.investmentMaxInr - b.investmentMaxInr
      );
    }
    return [...list].sort((a, b) => {
      const aRec = a.researchRecommendation === "candidate" ? 0 : 1;
      const bRec = b.researchRecommendation === "candidate" ? 0 : 1;
      return aRec - bRec;
    });
  }, [datasetForRoute, investment, selectedCategories, stateSlug, rawMaterialSlug, searchQuery, sortBy]);

  useEffect(() => {
    if (listViewSent.current) return;
    if (datasetForRoute.length > 0 || !previewMode) {
      listViewSent.current = true;
      trackOpportunityEvent("opportunity_list_view", {
        mode,
        base_path: basePath,
        visible_count: filtered.length,
        preview_mode: previewMode,
      });
    }
  }, [datasetForRoute.length, filtered.length, mode, basePath, previewMode]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 4200);
  };

  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  const toggleCategory = (catSlug: string) => {
    setSelectedCategories((prev) => {
      const next = prev.includes(catSlug) ? prev.filter((c) => c !== catSlug) : [...prev, catSlug];
      trackOpportunityEvent("opportunity_filter_apply", {
        filter_type: "category",
        filter_value: next.join(",") || "all",
        mode,
      });
      return next;
    });
  };

  const resetFilters = () => {
    if (!fixedInvestment) setInvestment("");
    if (!fixedCategory) setSelectedCategories([]);
    if (!fixedState) setStateSlug("");
    if (!fixedRawMaterial) setRawMaterialSlug("");
    setSearchQuery("");
    setSortBy("recommended");
    trackOpportunityEvent("opportunity_filter_apply", {
      filter_type: "reset",
      filter_value: "all",
      mode,
    });
  };

  const openIdeaModal = (record: OpportunityRecord) => {
    setSelectedId(record.opportunityId);
    setModalOpen(true);
    trackOpportunityEvent("opportunity_card_cta", {
      opportunity_id: record.opportunityId,
      title: record.title,
      category: record.primaryCategory,
      has_draft: Boolean(draft),
    });
  };

  const selectedOpportunity =
    ALL_OPPORTUNITIES.find((r) => r.opportunityId === selectedId) ?? null;

  const activeFiltersSnapshot: ActiveFilterSnapshot = {
    investment,
    category: selectedCategories.join(","),
    state: stateSlug,
    rawMaterial: rawMaterialSlug,
    q: searchQuery.trim(),
    sort: sortBy,
  };

  const activeChips: { key: string; label: string; clear?: () => void }[] = [];
  if (investment) {
    const band = INVESTMENT_BANDS.find((b) => b.slug === investment);
    activeChips.push({
      key: "inv",
      label: `Investment: ${band?.shortLabel ?? investment}`,
      clear: fixedInvestment ? undefined : () => setInvestment(""),
    });
  }
  for (const catSlug of selectedCategories) {
    const cat = OPPORTUNITY_CATEGORIES.find((c) => c.slug === catSlug);
    activeChips.push({
      key: `cat-${catSlug}`,
      label: cat?.name ?? catSlug,
      clear: fixedCategory ? undefined : () => toggleCategory(catSlug),
    });
  }
  if (stateSlug) {
    const st = resolveStateEntry(stateSlug);
    activeChips.push({
      key: "state",
      label: st?.name ?? stateSlug,
      clear: fixedState ? undefined : () => setStateSlug(""),
    });
  }
  if (rawMaterialSlug) {
    const rm = RAW_MATERIAL_BY_SLUG[rawMaterialSlug];
    activeChips.push({
      key: "raw",
      label: rm?.name ?? rawMaterialSlug,
      clear: fixedRawMaterial ? undefined : () => setRawMaterialSlug(""),
    });
  }
  if (searchQuery.trim()) {
    activeChips.push({
      key: "q",
      label: `Search: ${searchQuery.trim()}`,
      clear: () => setSearchQuery(""),
    });
  }

  const effectiveStateFocus = stateSlug || fixedState;
  const linkedStateEntry = effectiveStateFocus
    ? resolveStateEntry(effectiveStateFocus)
    : stateLinkSlug
      ? resolveStateEntry(stateLinkSlug)
      : undefined;

  const regionalTargetHref = linkedStateEntry
    ? pageHref(`locations/india/${linkedStateEntry.slug}`)
    : pageHref("locations/india");

  const bandStats = useMemo(() => {
    const counts = INVESTMENT_BANDS.map((band) => ({
      ...band,
      count: datasetForRoute.filter((r) =>
        matchesInvestmentBand(r.investmentMinInr, r.investmentMaxInr, band.slug)
      ).length,
    }));
    const maxCount = Math.max(1, ...counts.map((b) => b.count));
    return counts.map((b) => ({
      ...b,
      pct: Math.round((b.count / maxCount) * 100),
    }));
  }, [datasetForRoute]);

  const spotlightPool = filtered.length > 0 ? filtered : datasetForRoute;
  const safeSpotlightIdx =
    spotlightPool.length > 0 ? ((spotlightIdx % spotlightPool.length) + spotlightPool.length) % spotlightPool.length : 0;
  const spotlightItem = spotlightPool[safeSpotlightIdx] ?? null;

  return (
    <>
      <section className="sv-hero bo-hero">
        <div className="wrap">
          {previewMode && (
            <div className="bo-preview-bar" role="status">
              <div className="bo-preview-inner">
                <span>
                  <strong>Research Preview Mode</strong>
                  Viewing all records including unapproved research drafts.
                </span>
                <button
                  type="button"
                  className="bo-preview-exit"
                  onClick={() => setPreviewMode(false)}
                >
                  View approved only
                </button>
              </div>
            </div>
          )}
          <motion.nav
            className="crumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <ol>
              {breadcrumbs.map((bc, idx) => (
                <li key={`${bc.label}-${idx}`}>
                  {bc.path !== undefined && idx < breadcrumbs.length - 1 ? (
                    <a href={pageHref(bc.path)}>{bc.label}</a>
                  ) : (
                    <span aria-current="page">{bc.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>

          <div className="bo-hero-split">
            <div className="bo-hero-single">
              <Reveal>
                <Eyebrow>{mode === "master" ? "Discover · Compare · Plan" : eyebrow}</Eyebrow>
              </Reveal>
              <h1>
                <span className="h1-line">
                  <SplitText text={h1Top} delay={0.08} />
                </span>{" "}
                <span className="h1-line">
                  <SplitText className="serif-accent" text={h1Accent} delay={0.22} />
                </span>
              </h1>
              <Reveal delay={0.26}>
                <p className="sv-sub">{sub}</p>
              </Reveal>

              <div className="bo-hero-pills">
                <span className="bo-hero-pill">Product-level opportunities</span>
                <span className="bo-hero-pill">Investment-led discovery</span>
                <span className="bo-hero-pill">India-wide regional mapping</span>
              </div>

              <form
                className="bo-searchbar"
                onSubmit={(e) => {
                  e.preventDefault();
                  trackOpportunityEvent("opportunity_search", {
                    query: searchQuery.trim(),
                    result_count: filtered.length,
                    mode,
                  });
                }}
              >
                <div className="pd-search-wrap">
                  <Motif name="flask" size={16} strokeWidth={2} />
                  <input
                    type="search"
                    className="pd-search"
                    placeholder="Search a product, raw material or business idea…"
                    aria-label="Search a product, raw material or business idea"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-dark">
                  Search opportunities <Arrow />
                </button>
              </form>

              {draft && (
                <div className="bo-draft-banner" role="status">
                  <span>
                    <strong>Saved enquiry draft:</strong> {draft.selectedOpportunityIds.length}{" "}
                    {draft.selectedOpportunityIds.length === 1 ? "idea" : "ideas"} selected for{" "}
                    {draft.fullName}.
                  </span>
                  {draft.selectedOpportunityIds[0] && (
                    <button
                      type="button"
                      className="bo-reset-btn"
                      onClick={() => {
                        setSelectedId(draft.selectedOpportunityIds[0]);
                        setModalOpen(true);
                      }}
                    >
                      Review draft
                    </button>
                  )}
                </div>
              )}
            </div>

            {datasetForRoute.length > 0 && (
              <motion.div
                className="bo-hero-stage"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.18, ease }}
              >
                <DrawMotif name="wheat" size={118} strokeWidth={1} className="ha ha1" delay={0.6} />
                <DrawMotif name="fruit" size={86} strokeWidth={1.1} className="ha ha2" delay={0.85} />

                <div className="bo-hero-board">
                  <div className="bo-board-head">
                    <div>
                      <small>Live Discovery Lens</small>
                      <strong>Investment Spectrum</strong>
                    </div>
                    <span className="bo-board-stat">
                      {datasetForRoute.length} ideas · {availableCategories.length} sectors
                    </span>
                  </div>

                  <div className="bo-band-bars" role="group" aria-label="Filter by investment band">
                    {bandStats.map((band) => {
                      const isActive = investment === band.slug || fixedInvestment === band.slug;
                      return (
                        <button
                          key={band.slug}
                          type="button"
                          disabled={Boolean(fixedInvestment)}
                          className={`bo-band-bar-row${isActive ? " is-active" : ""}`}
                          onClick={() => {
                            if (fixedInvestment) return;
                            const nextVal = investment === band.slug ? "" : band.slug;
                            setInvestment(nextVal);
                            trackOpportunityEvent("opportunity_filter_apply", {
                              filter_type: "investment",
                              filter_value: nextVal || "all",
                              mode,
                            });
                          }}
                        >
                          <span className="bo-band-bar-label">{band.shortLabel}</span>
                          <span className="bo-band-bar-track" aria-hidden="true">
                            <span
                              className="bo-band-bar-fill"
                              style={{ width: `${band.pct}%` }}
                            />
                          </span>
                          <span className="bo-band-bar-count">{band.count}</span>
                        </button>
                      );
                    })}
                  </div>

                  {spotlightItem && (
                    <div className="bo-spotlight">
                      <div className="bo-spotlight-top">
                        <span>
                          Spotlight · {pad(safeSpotlightIdx + 1)} / {pad(spotlightPool.length)}
                        </span>
                        <div className="bo-spotlight-nav">
                          <button
                            type="button"
                            aria-label="Previous spotlight idea"
                            onClick={() => setSpotlightIdx((i) => i - 1)}
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            aria-label="Next spotlight idea"
                            onClick={() => setSpotlightIdx((i) => i + 1)}
                          >
                            ›
                          </button>
                        </div>
                      </div>

                      <div className="bo-spotlight-body">
                        {spotlightItem.imageUrl && (
                          <div className="bo-spotlight-thumb">
                            <img
                              className="fill-img"
                              src={spotlightItem.imageUrl}
                              alt={spotlightItem.title}
                            />
                          </div>
                        )}
                        <div className="bo-spotlight-copy">
                          <small>{spotlightItem.primaryCategory}</small>
                          <strong>{spotlightItem.title}</strong>
                          <span>{spotlightItem.investmentDisplayRange}</span>
                        </div>
                        <button
                          type="button"
                          className="bo-spotlight-btn"
                          onClick={() => openIdeaModal(spotlightItem)}
                        >
                          Preview <Arrow />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="sv-section bo-section">
        <div className="wrap">
          {!fixedCategory && availableCategories.length > 1 && (
            <div className="bo-quick-rail" role="group" aria-label="Quick category filter">
              <button
                type="button"
                className={`bo-quick-pill${selectedCategories.length === 0 ? " is-active" : ""}`}
                onClick={() => {
                  setSelectedCategories([]);
                  trackOpportunityEvent("opportunity_filter_apply", {
                    filter_type: "category",
                    filter_value: "all",
                    mode,
                  });
                }}
              >
                <span>All sectors</span>
                <small>{datasetForRoute.length}</small>
              </button>
              {availableCategories.map((cat) => {
                const isSelected = selectedCategories.includes(cat.slug);
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    className={`bo-quick-pill${isSelected ? " is-active" : ""}`}
                    onClick={() => toggleCategory(cat.slug)}
                  >
                    <Motif name={cat.icon} size={13} strokeWidth={2} />
                    <span>{cat.name}</span>
                    <small>{cat.count}</small>
                  </button>
                );
              })}
            </div>
          )}
          <div className="bo-shell">
            <aside className={`bo-sidebar${mobileFiltersOpen ? "" : " is-collapsed"}`} id="bo-filters">
              <div className="bo-sidebar-head">
                <h2>Refine opportunities</h2>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button type="button" className="bo-reset-btn" onClick={resetFilters}>
                    Reset all
                  </button>
                  <button
                    type="button"
                    className="bo-mobile-filter-toggle"
                    aria-expanded={mobileFiltersOpen}
                    onClick={() => setMobileFiltersOpen((v) => !v)}
                  >
                    {mobileFiltersOpen ? "Hide" : "Filters"}
                  </button>
                </div>
              </div>

              <div className="bo-filter-group">
                <h3>Investment range</h3>
                <div className="bo-radio-list">
                  <label className={`bo-radio${investment === "" ? " is-checked" : ""}`}>
                    <input
                      type="radio"
                      name="bo-investment"
                      checked={investment === ""}
                      disabled={Boolean(fixedInvestment)}
                      onChange={() => {
                        setInvestment("");
                        trackOpportunityEvent("opportunity_filter_apply", {
                          filter_type: "investment",
                          filter_value: "all",
                          mode,
                        });
                      }}
                    />
                    <span>Any investment</span>
                    <small>{datasetForRoute.length}</small>
                  </label>
                  {INVESTMENT_BANDS.map((band) => {
                    const bandCount = datasetForRoute.filter((r) =>
                      matchesInvestmentBand(r.investmentMinInr, r.investmentMaxInr, band.slug)
                    ).length;
                    return (
                      <label
                        key={band.slug}
                        className={`bo-radio${investment === band.slug ? " is-checked" : ""}`}
                      >
                        <input
                          type="radio"
                          name="bo-investment"
                          checked={investment === band.slug}
                          disabled={Boolean(fixedInvestment)}
                          onChange={() => {
                            setInvestment(band.slug);
                            trackOpportunityEvent("opportunity_filter_apply", {
                              filter_type: "investment",
                              filter_value: band.slug,
                              mode,
                            });
                          }}
                        />
                        <span>{band.shortLabel}</span>
                        <small>{bandCount}</small>
                      </label>
                    );
                  })}
                </div>
                <p className="bo-filter-note">
                  Single selection. A project appears in more than one band only when its estimate overlaps both.
                </p>
              </div>

              <div className="bo-filter-group">
                <h3>Food category</h3>
                <div className="bo-radio-list">
                  {(availableCategories.length > 0 ? availableCategories : OPPORTUNITY_CATEGORIES.map((c) => ({ ...c, count: 0 }))).map(
                    (cat) => {
                      const checked = selectedCategories.includes(cat.slug);
                      return (
                        <label
                          key={cat.slug}
                          className={`bo-radio${checked ? " is-checked" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={Boolean(fixedCategory)}
                            onChange={() => toggleCategory(cat.slug)}
                          />
                          <span>{cat.name}</span>
                          {cat.count > 0 && <small>{cat.count}</small>}
                        </label>
                      );
                    }
                  )}
                </div>
              </div>

              {!fixedState && (
                <div className="bo-filter-group">
                  <h3>State / region</h3>
                  <select
                    className="bo-filter-select"
                    aria-label="Filter by state"
                    value={stateSlug}
                    onChange={(e) => {
                      setStateSlug(e.target.value);
                      trackOpportunityEvent("opportunity_filter_apply", {
                        filter_type: "state",
                        filter_value: e.target.value || "all",
                        mode,
                      });
                    }}
                  >
                    <option value="">All India</option>
                    {availableStates.map((st) => (
                      <option key={st.slug} value={st.slug}>
                        {st.name} ({st.count})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {!fixedRawMaterial && (
                <div className="bo-filter-group">
                  <h3>Raw material</h3>
                  <select
                    className="bo-filter-select"
                    aria-label="Filter by raw material"
                    value={rawMaterialSlug}
                    onChange={(e) => {
                      setRawMaterialSlug(e.target.value);
                      trackOpportunityEvent("opportunity_filter_apply", {
                        filter_type: "raw",
                        filter_value: e.target.value || "all",
                        mode,
                      });
                    }}
                  >
                    <option value="">Any raw material</option>
                    {availableRawMaterials.map((rm) => (
                      <option key={rm.slug} value={rm.slug}>
                        {rm.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </aside>

            <div className="bo-results">
              <div className="bo-results-top">
                <div>
                  <h2>Explore business ideas</h2>
                  <div className="bo-count">
                    {datasetForRoute.length === 0
                      ? "Strict approved-only gate active (0 approved opportunities published yet)"
                      : `Showing ${filtered.length} of ${datasetForRoute.length} ${
                          previewMode ? "research records (preview)" : "approved business opportunities"
                        }`}
                  </div>
                </div>
                <div className="bo-sort-wrap">
                  <label htmlFor="bo-sort">Sort</label>
                  <select
                    id="bo-sort"
                    className="bo-filter-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortKey)}
                  >
                    <option value="recommended">Sort: Recommended</option>
                    <option value="az">Name: A–Z</option>
                    <option value="investment">Investment: Low to high</option>
                  </select>
                </div>
              </div>

              {activeChips.length > 0 && (
                <div className="bo-active-bar" aria-label="Active filters">
                  {activeChips.map((chip) => (
                    <span key={chip.key} className="bo-active-tag">
                      {chip.label}
                      {chip.clear && (
                        <button
                          type="button"
                          aria-label={`Remove ${chip.label}`}
                          onClick={chip.clear}
                        >
                          ×
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              )}

              {datasetForRoute.length === 0 ? (
                <div className="bo-empty-card">
                  <Eyebrow>Strict Approved-Only Catalogue</Eyebrow>
                  <h3>
                    {linkedStateEntry
                      ? `Approved business opportunities for ${linkedStateEntry.name} are under review`
                      : "Business opportunity cards are pending editorial approval"}
                  </h3>
                  <p>
                    C2Ex publishes each food processing opportunity only after verifying technical viability, indicative investment range, and plant-level requirements. While Batch 1 opportunities are under editorial review, request a tailored screening shortlist or explore our turnkey plant guides and state opportunity profiles.
                  </p>
                  <div className="bo-empty-actions">
                    <a
                      href={pageHref("identification-on-new-business-opportunity")}
                      className="btn btn-dark"
                    >
                      Request a Tailored Opportunity Shortlist <Arrow />
                    </a>
                    <a href={regionalTargetHref} className="btn btn-line">
                      {linkedStateEntry
                        ? `Explore ${linkedStateEntry.name} Opportunities`
                        : "Explore Opportunities by State"}{" "}
                      <Arrow />
                    </a>
                    <a href={pageHref("turnkey-food-plant-setup")} className="btn btn-line">
                      Explore 24 Turnkey Plants <Arrow />
                    </a>
                  </div>
                </div>
              ) : filtered.length > 0 ? (
                <div className="bo-grid">
                  {filtered.map((item, idx) => {
                    const stateFit = effectiveStateFocus
                      ? item.states.find((s) => s.slug === effectiveStateFocus)
                      : undefined;
                    const stateCountLabel =
                      item.states.length > 0
                        ? `${item.states.length} mapped ${item.states.length === 1 ? "state" : "states"}`
                        : "Pan-India flexible";
                    const topRawChip = item.rawMaterials.slice(0, 3).join(" · ");
                    const topStatesChip =
                      item.states.length > 0
                        ? `${item.states
                            .slice(0, 2)
                            .map((s) => s.canonicalName)
                            .join(" · ")}${item.states.length > 2 ? " +" : ""}`
                        : "Location-flexible";

                    return (
                      <article key={item.opportunityId} className="bo-card">
                        <div className="bo-card-visual">
                          {item.imageUrl ? (
                            <img
                              className="fill-img"
                              src={item.imageUrl}
                              alt={item.imageBrief16x9 || item.title}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div className="bo-visual-inner">
                              <span className="bo-visual-motif" aria-hidden="true">
                                <DrawMotif name={item.categoryIcon} size={24} strokeWidth={1.6} />
                              </span>
                              <p className="bo-visual-brief">{item.imageBrief16x9}</p>
                            </div>
                          )}
                          {previewMode && (
                            <span className="bo-preview-status-chip">
                              {item.researchRecommendation === "candidate"
                                ? "Candidate"
                                : "Under review"}
                            </span>
                          )}
                          <span className="bo-card-num" aria-hidden="true">
                            {pad(idx + 1)}
                          </span>
                        </div>

                        <div className="bo-card-body">
                          <div className="bo-card-meta">
                            <strong>{item.primaryCategory}</strong>
                            <span>{stateCountLabel}</span>
                          </div>
                          <h3>{item.title}</h3>
                          <p className="bo-card-desc">{item.cardDescription}</p>

                          <div className="bo-card-chips">
                            <span className="bo-chip">{topRawChip}</span>
                            <span className="bo-chip">{topStatesChip}</span>
                          </div>

                          {stateFit && (
                            <p className="bo-card-state-fit">
                              {stateFit.canonicalName}: {stateFit.relevanceType} ·{" "}
                              {stateFit.relevanceLevel} fit
                            </p>
                          )}

                          <div className="bo-card-foot">
                            <div className="bo-range-row">
                              <div className="bo-range-copy">
                                <small>Indicative range</small>
                                <strong>{item.investmentDisplayRange}</strong>
                              </div>
                              <button
                                type="button"
                                className="btn btn-dark"
                                onClick={() => openIdeaModal(item)}
                              >
                                {item.universalCta} <Arrow />
                              </button>
                            </div>
                            <p className="bo-card-disclaimer">{item.investmentNote}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="bo-empty-card">
                  <h3>No matching opportunities for these filters</h3>
                  <p>
                    Try removing a filter. In production, empty filter combinations never generate indexable landing pages.
                  </p>
                  <div className="bo-empty-actions">
                    <button type="button" className="btn btn-line" onClick={resetFilters}>
                      Clear filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bo-tail-section">
        <div className="wrap">
          <div className="bo-pathway">
            <div className="bo-pathway-head">
              <div>
                <Eyebrow>From Discovery to Execution</Eyebrow>
                <h3>
                  From an idea to a{" "}
                  <span className="serif-accent">manufacturing project</span>
                </h3>
              </div>
              <p>
                Once an opportunity catches your interest, explore the practical project pathway. Process and machinery are previewed inside each idea card; dedicated plant guides and C2Ex consulting handle full project engineering.
              </p>
            </div>
            <div className="bo-path-steps">
              {PATHWAY_STEPS.map((step) => {
                const body = (
                  <>
                    <div className="bo-path-top">
                      <span className="bo-path-num">{step.num}</span>
                      <span className="bo-path-tag">{step.tag}</span>
                    </div>
                    <small>{step.stage}</small>
                    <strong>{step.title}</strong>
                    <span>{step.sub}</span>
                  </>
                );
                return step.href ? (
                  <a
                    key={step.num}
                    href={pageHref(step.href)}
                    className="bo-path-step bo-path-step--link"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={step.num} className="bo-path-step">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bo-regional-banner">
            <div className="bo-regional-art" aria-hidden="true">
              <DrawMotif name="factory" size={160} strokeWidth={0.85} />
            </div>
            <div className="bo-regional-copy">
              <Eyebrow>Regional Opportunity Intelligence</Eyebrow>
              <h3>
                Want to understand a state&apos;s{" "}
                <span className="serif-accent">manufacturing ecosystem?</span>
              </h3>
              <p>
                Explore regional crops, districts, industrial clusters, food parks, infrastructure and relevant institutions across India.
              </p>
            </div>
            <a href={regionalTargetHref} className="btn btn-light">
              {linkedStateEntry
                ? `Explore ${linkedStateEntry.name} Intelligence`
                : "Explore Regional Opportunity Intelligence"}{" "}
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <ClientLogosSection variant="service" />

      <OpportunityEnquiryModal
        open={modalOpen}
        selectedOpportunity={selectedOpportunity}
        allOpportunities={ALL_OPPORTUNITIES}
        draft={draft}
        activeFilters={activeFiltersSnapshot}
        onDraftChange={setDraft}
        onSelectOpportunity={setSelectedId}
        onCloseWithNotice={showToast}
        onDismiss={() => setModalOpen(false)}
      />

      {toastMsg && (
        <div className="bo-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}

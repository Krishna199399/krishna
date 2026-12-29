"use client";

import { useEffect, useRef, useState, type MouseEvent, type Ref } from "react";
import { AnimatePresence, motion } from "motion/react";
import { INDIA_STATES, STATE_OF_INTEREST_OPTIONS } from "@/lib/locations/indiaDirectory";
import type { StateBlock, StatePageData, StateRich, StateTable } from "@/lib/locations/types";
import { isStateOpportunityIndexable } from "@/lib/opportunities";
import { contact, pageHref } from "@/lib/site";
import ClientLogosSection from "../ClientLogos";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { ServiceLink } from "../ServiceLinks";
import { trapOverlayWheel, useLenisLock } from "../SmoothScroll";

const pad = (n: number) => String(n).padStart(2, "0");
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const mapCtaToExploring = (ctaLabel: string, options: string[]): string => {
  const lower = ctaLabel.toLowerCase();
  if (lower.includes("feasibility") && options.includes("Market research / Feasibility / DPR")) {
    return "Market research / Feasibility / DPR";
  }
  if ((lower.includes("location") || lower.includes("plant")) && options.includes("Plant setup / Turnkey project")) {
    return "Plant setup / Turnkey project";
  }
  if (lower.includes("opportunity") && options.includes("Investment opportunity")) {
    return "Investment opportunity";
  }
  if (lower.includes("idea") && options.includes("New food manufacturing business")) {
    return "New food manufacturing business";
  }
  return options[options.length - 1] ?? "";
};

function StateRichText({ parts }: { parts: StateRich }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === "string") return p;
        if ("bold" in p) return <strong key={i}>{p.bold}</strong>;
        if ("italic" in p) return <em key={i}>{p.italic}</em>;
        if ("to" in p) {
          return (
            <ServiceLink key={i} to={p.to} className="in-link">
              {p.text}
            </ServiceLink>
          );
        }
        if ("path" in p) {
          return (
            <a key={i} href={pageHref(p.path)} className="in-link">
              {p.text}
            </a>
          );
        }
        const ext = p.href.startsWith("http");
        return (
          <a key={i} href={p.href} className="in-link" {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
            {p.text}
          </a>
        );
      })}
    </>
  );
}

function StateBlocks({ blocks, className = "tp-p" }: { blocks: StateBlock[]; className?: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "p") {
          return (
            <p key={i} className={className}>
              <StateRichText parts={b.content} />
            </p>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={i} className="st-ul">
              {b.items.map((item, j) => (
                <li key={j}>
                  <StateRichText parts={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === "h3") {
          return (
            <h3 key={i} className="tp-h3" style={{ marginTop: i > 0 ? "20px" : 0 }}>
              {b.text}
            </h3>
          );
        }
        return (
          <aside key={i} className={b.tone === "teal" ? "tp-callout tp-callout--teal" : "tp-callout"}>
            <p><StateRichText parts={b.content} /></p>
          </aside>
        );
      })}
    </>
  );
}

function StateDataTable({ table }: { table: StateTable }) {
  return (
    <div className="tp-table-wrap">
      <table className="tp-table">
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className={cIdx === 0 ? "tp-td-accent" : undefined}>
                  {cIdx === 0 ? (
                    <strong>
                      <StateRichText parts={cell} />
                    </strong>
                  ) : (
                    <StateRichText parts={cell} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SplitSectionHeading({ text }: { text: string }) {
  const words = text.split(" ");
  const split = Math.max(2, Math.floor(words.length / 2));
  const head = words.slice(0, split).join(" ");
  const tail = words.slice(split).join(" ");
  return (
    <h2>
      <SplitText text={head} />
      {tail && (
        <>
          {" "}
          <SplitText className="serif-accent" text={tail} delay={0.14} />
        </>
      )}
    </h2>
  );
}

type StateFormCardProps = {
  data: StatePageData;
  selectedState: string;
  onStateChange: (v: string) => void;
  exploringValue: string;
  onExploringChange: (v: string) => void;
  sent: boolean;
  onSent: () => void;
  utm: Record<string, string>;
  nameRef?: Ref<HTMLInputElement>;
  highlighted?: boolean;
  headingId?: string;
  onClose?: () => void;
  cardClassName?: string;
};

function StateFormCard({
  data,
  selectedState,
  onStateChange,
  exploringValue,
  onExploringChange,
  sent,
  onSent,
  utm,
  nameRef,
  highlighted = false,
  headingId,
  onClose,
  cardClassName,
}: StateFormCardProps) {
  return (
    <div className={`${cardClassName ?? "tp-side-form"}${highlighted ? " is-highlighted" : ""}`}>
      <div className="tp-side-head">
        {onClose && (
          <button type="button" className="tp-modal-close" onClick={onClose} aria-label="Close">
            <span aria-hidden="true">×</span>
          </button>
        )}
        <span className="tp-side-kicker">{data.name}</span>
        <h3 id={headingId}>{data.form.heading}</h3>
        <p>{data.form.supportingText}</p>
      </div>

      <form
        className="tp-side-fields"
        onSubmit={(e) => {
          e.preventDefault();
          onSent();
        }}
      >
        <label className="field">
          <input ref={nameRef} name="fullName" type="text" placeholder=" " required autoComplete="name" />
          <span>Full Name *</span>
        </label>

        <label className="field">
          <input name="contactInfo" type="text" placeholder=" " required />
          <span>Business Email or Mobile Number *</span>
        </label>

        <label className="field">
          <select
            name="stateOfInterest"
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            required
          >
            {STATE_OF_INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="fixed">State of Interest *</span>
        </label>

        <label className="field">
          <select
            name="exploring"
            value={exploringValue}
            onChange={(e) => onExploringChange(e.target.value)}
            required
          >
            <option value="" disabled>
              Select an option
            </option>
            {data.form.exploringOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="fixed">What Are You Exploring? *</span>
        </label>

        {UTM.map((k) => (
          <input key={k} type="hidden" name={k} value={utm[k] ?? ""} />
        ))}

        <button className="btn btn-dark tp-side-submit" type="submit">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(sent)}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {sent ? "Details captured" : data.form.buttonLabel}
            </motion.span>
          </AnimatePresence>
          <Arrow />
        </button>

        {sent && (
          <p className="tp-side-note" aria-live="polite">
            Preview only: form endpoint not connected.
          </p>
        )}

        <p className="st-privacy">
          <StateRichText parts={data.form.privacyNote} />
        </p>
      </form>

      <div className="tp-side-contact">
        <a href={contact.phoneHref}>{contact.phone}</a>
        <span aria-hidden>·</span>
        <a href={contact.whatsapp} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <span aria-hidden>·</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    </div>
  );
}

export default function StateOpportunityView({ data }: { data: StatePageData }) {
  const [selectedState, setSelectedState] = useState(data.form.statePreselect);
  const [exploringValue, setExploringValue] = useState("");
  const [sent, setSent] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [popupOpen, setPopupOpen] = useState(false);
  const stickyNameRef = useRef<HTMLInputElement>(null);
  const modalNameRef = useRef<HTMLInputElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);
  const sentRef = useRef(false);
  sentRef.current = sent;

  useLenisLock(popupOpen);

  const dirEntry = INDIA_STATES.find((s) => s.slug === data.slug);

  useEffect(() => {
    setSelectedState(data.form.statePreselect);
    setExploringValue("");
    setSent(false);
    setPopupOpen(false);
    dismissedRef.current = false;
  }, [data]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setUtm(Object.fromEntries(UTM.map((k) => [k, q.get(k) ?? ""])));
  }, []);

  useEffect(() => {
    const checkScroll = () => {
      if (dismissedRef.current || sentRef.current) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0 || window.scrollY / maxScroll < 0.5) return;
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        if (document.activeElement && contactEl.contains(document.activeElement)) return;
        if (window.innerWidth <= 960 && contactEl.getBoundingClientRect().top < window.innerHeight * 0.85) {
          return;
        }
      }
      dismissedRef.current = true;
      setPopupOpen(true);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [data]);

  useEffect(() => {
    if (!popupOpen) return;
    const cardEl = modalBoxRef.current?.querySelector<HTMLElement>(".tp-modal-card") ?? null;
    const untrap = trapOverlayWheel(modalBoxRef.current, cardEl);
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = setTimeout(() => {
      modalNameRef.current?.focus({ preventScroll: true });
    }, 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismissedRef.current = true;
        setPopupOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      untrap();
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (prevFocus && document.contains(prevFocus)) {
        prevFocus.focus({ preventScroll: true });
      }
    };
  }, [popupOpen]);

  const handleCtaClick = (ctaLabel: string, event?: MouseEvent<HTMLElement>, openModal = false) => {
    const mapped = mapCtaToExploring(ctaLabel, data.form.exploringOptions);
    if (mapped) setExploringValue(mapped);
    if (openModal) {
      event?.preventDefault();
      dismissedRef.current = true;
      setPopupOpen(true);
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth > 960) {
      event?.preventDefault();
      setHighlighted(true);
      stickyNameRef.current?.focus({ preventScroll: true });
      setTimeout(() => setHighlighted(false), 1200);
    }
  };

  const tocItems = [
    { id: "landscape", label: "Landscape" },
    { id: "raw-materials", label: "Raw materials" },
    { id: "opportunities", label: "Opportunities" },
    { id: "districts", label: "Districts" },
    { id: "infrastructure", label: "Food parks" },
    { id: "schemes", label: "Schemes" },
    { id: "evaluation", label: "Evaluation" },
    { id: "support", label: "C2Ex support" },
    { id: "across-india", label: "Compare states" },
  ];

  const headingId = `st-modal-heading-${data.slug}`;

  return (
    <>
      <section className="sv-hero tp-blog-head">
        <div className="wrap">
          <motion.nav
            className="crumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ol>
              <li><a href={pageHref("")}>Home</a></li>
              <li><a href={pageHref("locations/india")}>Opportunities by State</a></li>
              <li><span aria-current="page">{data.name}</span></li>
            </ol>
          </motion.nav>

          <div className="tp-head-grid">
            <div>
              <Reveal>
                <Eyebrow>Regional Opportunity Intelligence · {data.regionLabel}</Eyebrow>
              </Reveal>
              <h1>
                <span className="h1-line"><SplitText text={data.h1Top} delay={0.08} /></span>{" "}
                <span className="h1-line"><SplitText className="serif-accent" text={data.h1Accent} delay={0.22} /></span>
              </h1>
              <Reveal delay={0.28}>
                <p className="tp-lead"><StateRichText parts={data.lead} /></p>
                {data.leadSecondary && (
                  <p className="tp-lead" style={{ marginTop: "12px" }}>
                    <StateRichText parts={data.leadSecondary} />
                  </p>
                )}
              </Reveal>
              <Reveal delay={0.36} className="tp-head-actions">
                <Magnetic
                  className="btn btn-dark"
                  href="#contact"
                  onClick={(e) => handleCtaClick(data.form.buttonLabel, e, true)}
                >
                  {data.form.buttonLabel} <Arrow />
                </Magnetic>
              </Reveal>
            </div>

            <div className="tp-cover">
              <img className="fill-img" src={data.heroImage} alt={data.heroImageAlt} />
              <div className="tp-cover-cap">
                <span className="tp-cover-icon">
                  <Motif name={data.icon} size={15} strokeWidth={2} />
                </span>
                <span>
                  {data.regionLabel}
                  {dirEntry?.highlights?.length ? ` · ${dirEntry.highlights.join(" · ")}` : ""}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tp-blog-section st-main-section">
        <div className="wrap tp-blog-shell">
          <article className="tp-article">
            <nav className="tp-toc" aria-label={data.name}>
              <div className="tp-toc-links">
                {tocItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            {/* Section 1: Landscape */}
            <div className="tp-sec" id="landscape">
              <SplitSectionHeading text={data.landscape.heading} />
              <StateBlocks blocks={data.landscape.blocks} />
            </div>

            {/* Section 2: Raw Materials */}
            <div className="tp-sec" id="raw-materials">
              <SplitSectionHeading text={data.rawMaterials.heading} />
              <StateBlocks blocks={data.rawMaterials.intro} />
              <StateDataTable table={data.rawMaterials.table} />
              <div className="tp-p-top">
                <StateBlocks blocks={data.rawMaterials.outro} />
              </div>
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.rawMaterials.ctaLabel, e)}
                >
                  {data.rawMaterials.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Section 3: Opportunities */}
            <div className="tp-sec" id="opportunities">
              <SplitSectionHeading text={data.opportunities.heading} />
              <StateBlocks blocks={data.opportunities.intro} />
              <div className="st-opp-grid">
                {data.opportunities.items.map((item) => (
                  <div key={item.heading} className="st-opp-card">
                    <h3>{item.heading}</h3>
                    <StateBlocks blocks={item.blocks} className="" />
                  </div>
                ))}
              </div>
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.opportunities.ctaLabel, e)}
                >
                  {data.opportunities.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Section 4: Districts */}
            <div className="tp-sec" id="districts">
              <SplitSectionHeading text={data.districts.heading} />
              <StateBlocks blocks={data.districts.intro} />
              <StateDataTable table={data.districts.table} />
              {data.districts.afterTable.length > 0 && (
                <div className="tp-p-top">
                  <StateBlocks blocks={data.districts.afterTable} />
                </div>
              )}
              {data.districts.subSections.map((sub, idx) => (
                <aside
                  key={sub.heading}
                  className={
                    idx === data.districts.subSections.length - 1
                      ? "tp-callout tp-callout--teal"
                      : "tp-callout"
                  }
                  style={idx > 0 ? { marginTop: "14px" } : undefined}
                >
                  <h3 className="tp-h3" style={{ marginTop: 0 }}>{sub.heading}</h3>
                  <StateBlocks blocks={sub.blocks} className="" />
                </aside>
              ))}
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.districts.ctaLabel, e)}
                >
                  {data.districts.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Section 5: Infrastructure */}
            <div className="tp-sec" id="infrastructure">
              <SplitSectionHeading text={data.infrastructure.heading} />
              <StateBlocks blocks={data.infrastructure.intro} />
              <StateDataTable table={data.infrastructure.table} />
              <div className="tp-p-top">
                <StateBlocks blocks={data.infrastructure.outro} />
              </div>
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.infrastructure.ctaLabel, e)}
                >
                  {data.infrastructure.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Section 6: Schemes */}
            <div className="tp-sec" id="schemes">
              <SplitSectionHeading text={data.schemes.heading} />
              <StateBlocks blocks={data.schemes.blocks} />
            </div>

            {/* Section 7: Evaluation */}
            <div className="tp-sec" id="evaluation">
              <SplitSectionHeading text={data.evaluation.heading} />
              <StateBlocks blocks={data.evaluation.intro} />
              <ol className="tp-dd-list">
                {data.evaluation.items.map((item, i) => (
                  <li key={i}>
                    <span>Q{pad(i + 1)}</span>
                    <p><StateRichText parts={item} /></p>
                  </li>
                ))}
              </ol>
              {data.evaluation.outro && (
                <div className="tp-p-top">
                  <StateBlocks blocks={data.evaluation.outro} />
                </div>
              )}
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.evaluation.ctaLabel, e)}
                >
                  {data.evaluation.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Section 8: C2Ex Support */}
            <div className="tp-sec tp-sec-last" id="support">
              <SplitSectionHeading text={data.c2exSupport.heading} />
              <StateBlocks blocks={data.c2exSupport.intro} />
              <ul className="tp-help-list">
                {data.c2exSupport.bullets.map((b, i) => (
                  <li key={i}>
                    <span>{pad(i + 1)}</span>
                    <div><StateRichText parts={b} /></div>
                  </li>
                ))}
              </ul>
              <div className="tp-p-top">
                <StateBlocks blocks={data.c2exSupport.outro} />
              </div>
              <div className="tp-inline-action" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => handleCtaClick(data.c2exSupport.ctaLabel, e)}
                >
                  {data.c2exSupport.ctaLabel} <Arrow />
                </a>
                {isStateOpportunityIndexable(data.slug) && (
                  <a
                    href={pageHref(`business-opportunities/state/${data.slug}`)}
                    className="btn btn-line"
                  >
                    Explore Business Opportunities in {data.name} <Arrow />
                  </a>
                )}
              </div>
            </div>
          </article>

          <aside className="tp-sticky-rail" id="contact" aria-label={data.form.heading}>
            <StateFormCard
              data={data}
              selectedState={selectedState}
              onStateChange={setSelectedState}
              exploringValue={exploringValue}
              onExploringChange={setExploringValue}
              sent={sent}
              onSent={() => setSent(true)}
              utm={utm}
              nameRef={stickyNameRef}
              highlighted={highlighted}
            />
          </aside>
        </div>
      </section>

      <section className="tp-blog-section st-tail-section">
        <div className="wrap st-tail-wrap">
          {/* Section 9: Explore Across India */}
          <div className="tp-sec" id="across-india">
            <div className="st-tail-head">
              <SplitSectionHeading text={data.exploreIndia.heading} />
              <div className="st-tail-copy">
                <StateBlocks blocks={data.exploreIndia.blocks} />
              </div>
            </div>
            <div className="tp-related-box">
              <span className="tp-related-label">{data.exploreIndia.cardLabelPrefix}:</span>
              <div className="tp-related-grid">
                {data.exploreIndia.cards.map((card, i) => {
                  const cardMeta = INDIA_STATES.find((s) => s.slug === card.slug);
                  const inner = (
                    <>
                      {cardMeta?.img && (
                        <div className="tp-related-media">
                          <img className="fill-img" src={cardMeta.img} alt={card.state} loading="lazy" decoding="async" />
                          <span className="tp-related-num">{pad(i + 1)}</span>
                        </div>
                      )}
                      <div className="tp-related-body">
                        <strong>{card.state}</strong>
                        <span className="tp-related-foot">
                          {card.live ? <Arrow /> : <span className="st-pending-tag">Reference</span>}
                        </span>
                      </div>
                      <p className="tp-caption" style={{ padding: "0 14px 12px", marginTop: 0 }}>
                        {card.summary}
                      </p>
                    </>
                  );
                  return card.live ? (
                    <a key={card.slug} href={pageHref(`locations/india/${card.slug}`)} className="tp-related-card">
                      {inner}
                    </a>
                  ) : (
                    <div key={card.slug} className="tp-related-card st-related-card--pending">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 10: Closing Plan */}
          <div className="tp-sec tp-sec-last" id="plan-project">
            <div className="st-plan-band">
              <div className="st-plan-art" aria-hidden="true">
                <DrawMotif name={data.icon} size={160} strokeWidth={0.85} />
              </div>
              <div className="st-plan-copy">
                <SplitSectionHeading text={data.closingPlan.heading} />
                <StateBlocks blocks={data.closingPlan.blocks} />
              </div>
              <div className="st-plan-cta">
                <a
                  href="#contact"
                  className="btn btn-light"
                  onClick={(e) => handleCtaClick(data.closingPlan.ctaLabel, e, true)}
                >
                  {data.closingPlan.ctaLabel} <Arrow />
                </a>
                <div className="st-plan-links">
                  <a href={contact.phoneHref}>{contact.phone}</a>
                  <span aria-hidden="true">·</span>
                  <a href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
                  <span aria-hidden="true">·</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {popupOpen && (
          <motion.div
            className="tp-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                dismissedRef.current = true;
                setPopupOpen(false);
              }
            }}
          >
            <motion.div
              ref={modalBoxRef}
              className="tp-modal"
              data-lenis-prevent=""
              role="dialog"
              aria-modal="true"
              aria-labelledby={headingId}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.26, ease }}
            >
              <StateFormCard
                data={data}
                selectedState={selectedState}
                onStateChange={setSelectedState}
                exploringValue={exploringValue}
                onExploringChange={setExploringValue}
                sent={sent}
                onSent={() => setSent(true)}
                utm={utm}
                nameRef={modalNameRef}
                headingId={headingId}
                onClose={() => {
                  dismissedRef.current = true;
                  setPopupOpen(false);
                }}
                cardClassName="tp-side-form tp-modal-card"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ClientLogosSection variant="service" />
    </>
  );
}

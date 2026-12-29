"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent, type Ref } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact, pageHref } from "@/lib/site";
import type { TurnkeyPlantData } from "@/lib/turnkeyPlants/types";
import ClientLogosSection from "../ClientLogos";
import { Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { RichText } from "../ServiceLinks";
import { trapOverlayWheel, useLenisLock } from "../SmoothScroll";

const pad = (n: number) => String(n).padStart(2, "0");
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const dispatchInquiry = (detail: string, event?: MouseEvent<HTMLElement>) => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("c2ex:service", { detail }));
  if (event && window.innerWidth > 960) {
    event.preventDefault();
  }
};

function SplitHeading({ text, split }: { text: string; split: number }) {
  const words = text.split(" ");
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

function ProcessFlowStrip({ steps, ink = false }: { steps: string[]; ink?: boolean }) {
  return (
    <ol className="tp-flow-strip">
      {steps.map((s, i) => (
        <li key={`${i}-${s}`}>
          <span className={ink ? "tp-step-pill tp-step-pill--ink" : "tp-step-pill"}>
            <i>{pad(i + 1)}</i>
            <span>{s}</span>
          </span>
          {i < steps.length - 1 && (
            <span className="tp-step-arrow" aria-hidden>→</span>
          )}
        </li>
      ))}
    </ol>
  );
}

type PlantFormCardProps = {
  data: TurnkeyPlantData;
  options: string[];
  reqValue: string;
  onReqChange: (value: string) => void;
  sent: boolean;
  onSent: () => void;
  utm: Record<string, string>;
  nameRef?: Ref<HTMLInputElement>;
  highlighted?: boolean;
  headingId?: string;
  onClose?: () => void;
  cardClassName?: string;
};

function PlantFormCard({
  data,
  options,
  reqValue,
  onReqChange,
  sent,
  onSent,
  utm,
  nameRef,
  highlighted = false,
  headingId,
  onClose,
  cardClassName,
}: PlantFormCardProps) {
  return (
    <div className={`${cardClassName ?? "tp-side-form"}${highlighted ? " is-highlighted" : ""}`}>
      <div className="tp-side-head">
        {onClose && (
          <button
            type="button"
            className="tp-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
        <span className="tp-side-kicker">{data.page.breadcrumbTitle}</span>
        <h3 id={headingId}>{data.readyPlan.heading}</h3>
        <p>{data.readyPlan.intro}</p>
      </div>

      <form className="tp-side-fields" onSubmit={(e) => { e.preventDefault(); onSent(); }}>
        <div className="field-row">
          <label className="field">
            <input ref={nameRef} name="name" type="text" placeholder=" " required autoComplete="name" />
            <span>Name *</span>
          </label>
          <label className="field">
            <input name="mobile" type="tel" placeholder=" " required autoComplete="tel" />
            <span>Mobile *</span>
          </label>
        </div>

        <div className="field-row">
          <label className="field">
            <input name="email" type="email" placeholder=" " required autoComplete="email" />
            <span>Email *</span>
          </label>
          <label className="field">
            <input name="company" type="text" placeholder=" " autoComplete="organization" />
            <span>Company</span>
          </label>
        </div>

        <label className="field">
          <select
            name="requirement"
            value={reqValue}
            onChange={(e) => onReqChange(e.target.value)}
            required
          >
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
          <span className="fixed">{data.readyPlan.formLabel} *</span>
        </label>

        <label className="field">
          <select
            name="investment"
            defaultValue=""
            aria-label={`${data.configurations.columns[0]} (${data.investment.columns[1]})`}
            required
          >
            <option value="" disabled>{data.investment.columns[1]}</option>
            {data.investment.tierRows.map((tr) => (
              <option key={tr.tier} value={`${tr.tier} (${tr.amount})`}>{tr.tier}: {tr.amount}</option>
            ))}
          </select>
          <span className="fixed">{data.configurations.columns[0]} *</span>
        </label>

        <label className="field">
          <input name="location" type="text" placeholder=" " autoComplete="address-level1" />
          <span>Location</span>
        </label>

        <label className="field">
          <textarea name="note" placeholder=" " rows={2} />
          <span>Products, capacity, location</span>
        </label>

        {UTM.map((k) => <input key={k} type="hidden" name={k} value={utm[k] ?? ""} />)}

        <button className="btn btn-dark tp-side-submit" type="submit">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(sent)}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {sent ? "Details captured" : data.hero.ctaLabel}
            </motion.span>
          </AnimatePresence>
          <Arrow />
        </button>

        {sent && (
          <p className="tp-side-note" aria-live="polite">
            Preview only: form endpoint not connected.
          </p>
        )}
      </form>

      <div className="tp-side-contact">
        <a href={contact.phoneHref}>{contact.phone}</a>
        <span aria-hidden>·</span>
        <a href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        <span aria-hidden>·</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    </div>
  );
}

function PlantStickyForm(props: Omit<PlantFormCardProps, "headingId" | "onClose" | "cardClassName">) {
  return (
    <aside className="tp-sticky-rail" id="contact" aria-label={props.data.readyPlan.heading}>
      <PlantFormCard {...props} />
    </aside>
  );
}

function PlantScrollPopup({
  open,
  onClose,
  ...formProps
}: {
  open: boolean;
  onClose: () => void;
} & Omit<PlantFormCardProps, "nameRef" | "headingId" | "onClose" | "cardClassName" | "highlighted">) {
  const modalNameRef = useRef<HTMLInputElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useLenisLock(open);

  useEffect(() => {
    if (!open) return;
    const cardEl = modalBoxRef.current?.querySelector<HTMLElement>(".tp-modal-card") ?? null;
    const untrap = trapOverlayWheel(modalBoxRef.current, cardEl);
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = setTimeout(() => {
      modalNameRef.current?.focus({ preventScroll: true });
    }, 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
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
  }, [open]);

  const headingId = `tp-modal-heading-${formProps.data.page.slug.replace(/[^a-z0-9]+/g, "-")}`;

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
            if (e.target === e.currentTarget) onClose();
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
            <PlantFormCard
              {...formProps}
              nameRef={modalNameRef}
              headingId={headingId}
              onClose={onClose}
              cardClassName="tp-side-form tp-modal-card"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function TurnkeyPlantView({ data }: { data: TurnkeyPlantData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [reqValue, setReqValue] = useState(data.hero.ctaLabel);
  const [sent, setSent] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [popupOpen, setPopupOpen] = useState(false);
  const stickyNameRef = useRef<HTMLInputElement>(null);
  const dismissedRef = useRef(false);
  const sentRef = useRef(false);
  sentRef.current = sent;

  const formOptions = useMemo(() => {
    const raw = [
      data.hero.ctaLabel,
      data.investment.ctaLabel,
      data.machinery.ctaLabel,
      ...data.readyPlan.actions.map((a) => a.action),
      ...data.readyPlan.relatedPlants.map((rp) => rp.label),
    ];
    return [...new Set(raw)];
  }, [data]);

  const tocItems = useMemo(
    () => [
      { id: "product-scope", label: data.productFamilies.heading },
      { id: "configurations", label: data.configurations.heading },
      { id: "setup-cost", label: data.investment.heading },
      { id: "machinery", label: data.machinery.heading },
      { id: "process", label: data.processFlow.heading },
      { id: "utilities", label: data.utilities.heading },
      ...(data.locations ? [{ id: "locations", label: data.locations.heading }] : []),
      { id: "licences", label: data.licences.heading },
      { id: "roadmap", label: data.projectMoves.heading },
      { id: "faqs", label: data.faqs.heading },
    ],
    [data]
  );

  useEffect(() => {
    setReqValue(data.hero.ctaLabel);
    setSent(false);
    setPopupOpen(false);
    dismissedRef.current = false;
  }, [data]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setUtm(Object.fromEntries(UTM.map((k) => [k, q.get(k) ?? ""])));

    let timer: ReturnType<typeof setTimeout> | null = null;
    const onSelect = (e: Event) => {
      const val = (e as CustomEvent<string>).detail;
      if (formOptions.includes(val)) setReqValue(val);
      setHighlighted(true);
      if (window.innerWidth > 960) {
        stickyNameRef.current?.focus({ preventScroll: true });
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setHighlighted(false), 1200);
    };
    window.addEventListener("c2ex:service", onSelect);
    return () => {
      window.removeEventListener("c2ex:service", onSelect);
      if (timer) clearTimeout(timer);
    };
  }, [formOptions]);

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

  const openHeroModal = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (formOptions.includes(data.hero.ctaLabel)) {
      setReqValue(data.hero.ctaLabel);
    }
    dismissedRef.current = true;
    setPopupOpen(true);
  };

  return (
    <>
      {/* 1 · Blog Article Masthead */}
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
              <li><a href={pageHref("turnkey-food-plant-setup")}>Turnkey Food Plant Setup</a></li>
              <li><span aria-current="page">{data.page.breadcrumbTitle}</span></li>
            </ol>
          </motion.nav>

          <div className="tp-head-grid">
            <div>
              <Reveal>
                <Eyebrow>Turnkey Food Plant Setup</Eyebrow>
              </Reveal>
              <h1>
                <span className="h1-line"><SplitText text={data.hero.h1Top} delay={0.08} /></span>{" "}
                <span className="h1-line"><SplitText className="serif-accent" text={data.hero.h1Accent} delay={0.22} /></span>
              </h1>
              <Reveal delay={0.28}><p className="tp-lead">{data.hero.lead}</p></Reveal>
              <Reveal delay={0.36} className="tp-head-actions">
                <Magnetic
                  className="btn btn-dark"
                  href="#contact"
                  onClick={openHeroModal}
                >
                  {data.hero.ctaLabel} <Arrow />
                </Magnetic>
              </Reveal>
            </div>

            <div className="tp-cover">
              <img className="fill-img" src={data.page.img} alt={data.page.imgAlt} />
              <div className="tp-cover-cap">
                <span className="tp-cover-icon"><Motif name={data.page.icon} size={15} strokeWidth={2} /></span>
                <span>
                  {data.configurations.rows.map((r, i) => `${r.tier}: ${r.capacity}${i < 2 ? " · " : ""}`).join("")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Editorial 2-Column Blog Layout: Main Article + Right Sticky Form */}
      <section className="tp-blog-section">
        <div className="wrap tp-blog-shell">
          <article className="tp-article">
            {/* Jump bar */}
            <nav className="tp-toc" aria-label={data.page.breadcrumbTitle}>
              <div className="tp-toc-links">
                {tocItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>{item.label}</a>
                ))}
              </div>
            </nav>

            {/* Product Families */}
            <div className="tp-sec" id="product-scope">
              <SplitHeading text={data.productFamilies.heading} split={data.productFamilies.split} />
              {data.productFamilies.intro && <p className="tp-p">{data.productFamilies.intro}</p>}
              {data.productFamilies.subSections && (
                <div className="tp-util-grid">
                  {data.productFamilies.subSections.map((sub) => (
                    <div key={sub.heading} className="tp-util-item">
                      <h3>{sub.heading}</h3>
                      <p>{sub.body}</p>
                    </div>
                  ))}
                </div>
              )}
              {data.productFamilies.items && (
                <ul className="tp-bullet-cards">
                  {data.productFamilies.items.map((item, i) => (
                    <li key={item.name}>
                      <span className="tp-idx">{pad(i + 1)}</span>
                      <p><strong>{item.name}:</strong> {item.desc}</p>
                    </li>
                  ))}
                </ul>
              )}
              {data.productFamilies.closingNote && (
                <aside className="tp-callout">
                  <p>{data.productFamilies.closingNote}</p>
                </aside>
              )}
            </div>

            {/* Configurations */}
            <div className="tp-sec" id="configurations">
              <SplitHeading text={data.configurations.heading} split={data.configurations.split} />
              <div className="tp-table-wrap">
                <table className="tp-table">
                  <thead>
                    <tr>
                      {data.configurations.columns.map((c) => <th key={c}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.configurations.rows.map((r) => (
                      <tr key={r.tier}>
                        <td><strong>{r.tier}</strong></td>
                        <td className="tp-td-accent">{r.capacity}</td>
                        <td>{r.basis}</td>
                        <td>{r.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="tp-caption">{data.configurations.footnote}</p>
            </div>

            {/* Setup Cost */}
            <div className="tp-sec" id="setup-cost">
              <SplitHeading text={data.investment.heading} split={data.investment.split} />
              <p className="tp-p">{data.investment.intro}</p>

              <div className="tp-table-wrap">
                <table className="tp-table">
                  <thead>
                    <tr>
                      {data.investment.columns.map((c) => <th key={c}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.investment.tierRows.map((tr) => (
                      <tr key={tr.tier}>
                        <td><strong>{tr.tier}</strong></td>
                        <td className="tp-td-accent">{tr.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {data.investment.budgetTitle && <h3 className="tp-h3">{data.investment.budgetTitle}</h3>}
              <div className="tp-table-wrap">
                <table className="tp-table">
                  <thead>
                    <tr>
                      {data.investment.budgetColumns.map((c) => <th key={c}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.investment.budgetRows.map((b) => (
                      <tr key={b.component}>
                        <td><strong>{b.component}</strong></td>
                        <td>{b.covers}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="tp-assump"><em>{data.investment.assumptions}</em></p>
              <blockquote className="tp-quote">
                <strong>{data.investment.disclaimerLabel}</strong> {data.investment.disclaimer}
              </blockquote>

              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => dispatchInquiry(data.investment.ctaLabel, e)}
                >
                  {data.investment.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Machinery */}
            <div className="tp-sec" id="machinery">
              <SplitHeading text={data.machinery.heading} split={data.machinery.split} />
              <div className="tp-table-wrap">
                <table className="tp-table">
                  <thead>
                    <tr>
                      {data.machinery.columns.map((c) => <th key={c}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.machinery.rows.map((m) => (
                      <tr key={m.name}>
                        <td><strong>{m.name}</strong></td>
                        <td>{m.role}</td>
                        <td><span className="tp-sel-pill">{m.selection}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="tp-p tp-p-top">{data.machinery.summaryNote}</p>
              <div className="tp-inline-action">
                <a
                  href="#contact"
                  className="btn btn-dark"
                  onClick={(e) => dispatchInquiry(data.machinery.ctaLabel, e)}
                >
                  {data.machinery.ctaLabel} <Arrow />
                </a>
              </div>
            </div>

            {/* Manufacturing Process */}
            <div className="tp-sec" id="process">
              <SplitHeading text={data.processFlow.heading} split={data.processFlow.split} />
              {data.processFlow.flows ? (
                data.processFlow.flows.map((flow) => (
                  <div key={flow.label}>
                    <h3 className="tp-h3">{flow.label}</h3>
                    <ProcessFlowStrip steps={flow.steps} />
                  </div>
                ))
              ) : (
                <ProcessFlowStrip steps={data.processFlow.steps ?? []} />
              )}
              {data.processFlow.scaleNote && <p className="tp-p">{data.processFlow.scaleNote}</p>}
              <aside className="tp-callout tp-callout--teal">
                <p>{data.processFlow.marginNote}</p>
              </aside>
            </div>

            {/* Utilities + Raw Materials */}
            <div className="tp-sec" id="utilities">
              <SplitHeading text={data.utilities.heading} split={data.utilities.split} />
              <div className="tp-util-grid">
                {data.utilities.items.map((u) => (
                  <div key={u.label} className="tp-util-item">
                    <h3>{u.label}</h3>
                    <p>{u.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="tp-sec">
              <SplitHeading text={data.rawMaterials.heading} split={data.rawMaterials.split} />
              <div className="tp-callout">
                <p>{data.rawMaterials.body}</p>
              </div>
            </div>

            {data.locations && (
              <div className="tp-sec" id="locations">
                <SplitHeading text={data.locations.heading} split={data.locations.split} />
                <div className="tp-callout">
                  <p><RichText parts={data.locations.body} /></p>
                </div>
              </div>
            )}

            {/* Licences */}
            <div className="tp-sec" id="licences">
              <SplitHeading text={data.licences.heading} split={data.licences.split} />
              <ul className="tp-check-list">
                {data.licences.items.map((lic) => (
                  <li key={lic}>
                    <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden>
                      <circle cx="12" cy="12" r="9.5" />
                      <path d="M8.5 12.2l2.4 2.4 4.8-5.1" />
                    </svg>
                    <span>{lic}</span>
                  </li>
                ))}
              </ul>
              <p className="tp-caption">{data.licences.note}</p>
            </div>

            {/* Project Moves */}
            <div className="tp-sec" id="roadmap">
              <SplitHeading text={data.projectMoves.heading} split={data.projectMoves.split} />
              <ProcessFlowStrip steps={data.projectMoves.steps} ink />
              <p className="tp-p tp-p-top">{data.projectMoves.timelineNote}</p>
            </div>

            {/* What to Check Before You Invest */}
            <div className="tp-sec">
              <SplitHeading text={data.checkBefore.heading} split={data.checkBefore.split} />
              <ol className="tp-dd-list">
                {data.checkBefore.questions.map((q, i) => (
                  <li key={q}>
                    <span>Q{pad(i + 1)}</span>
                    <p>{q}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* How C2Ex Helps */}
            <div className="tp-sec">
              <SplitHeading text={data.howC2ExHelps.heading} split={data.howC2ExHelps.split} />
              <ul className="tp-help-list">
                {data.howC2ExHelps.items.map((parts, i) => (
                  <li key={i}>
                    <span>{pad(i + 1)}</span>
                    <div><RichText parts={parts} /></div>
                  </li>
                ))}
              </ul>
              <p className="tp-caption">{data.howC2ExHelps.note}</p>
            </div>

            {/* FAQs */}
            <div className="tp-sec" id="faqs">
              <h2>
                <SplitText text={data.faqs.headingSplit[0]} />{" "}
                <SplitText className="serif-accent" text={data.faqs.headingSplit[1]} delay={0.14} />
              </h2>
              <div className="faq-list tp-faq">
                {data.faqs.items.map((f, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={f.q} className={`faq-item${isOpen ? " open" : ""}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                      >
                        <span className="faq-n">{pad(i + 1)}</span>
                        <span className="faq-q">{f.q}</span>
                        <span className="faq-icon" aria-hidden><i /><i /></span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.38, ease }}
                            style={{ overflow: "hidden" }}
                          >
                            <p>{f.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ready to Plan Router & Related Guides */}
            <div className="tp-sec tp-sec-last">
              <SplitHeading text={data.readyPlan.heading} split={data.readyPlan.split} />
              <p className="tp-p">{data.readyPlan.intro}</p>
              <div className="tp-action-stack">
                {data.readyPlan.actions.map((act, i) => (
                  <a
                    key={act.action}
                    href="#contact"
                    className="tp-action-row"
                    onClick={(e) => dispatchInquiry(act.action, e)}
                  >
                    <span className="tp-action-n">{pad(i + 1)}</span>
                    <span className="tp-action-copy">
                      <small>{act.lead}</small>
                      <strong>{act.action}</strong>
                    </span>
                    <Arrow />
                  </a>
                ))}
              </div>

              <div className="tp-related-box">
                <span className="tp-related-label">{data.readyPlan.relatedHeading}</span>
                <div className="tp-related-grid">
                  {data.readyPlan.relatedPlants.map((rp, i) => {
                    const rpPath = rp.slug.startsWith("turnkey-food-plant-setup/")
                      ? rp.slug
                      : `turnkey-food-plant-setup/${rp.slug}`;
                    return (
                    <a
                      key={rp.slug}
                      href={rp.live ? pageHref(rpPath) : "#contact"}
                      className="tp-related-card"
                      onClick={rp.live ? undefined : (e) => dispatchInquiry(rp.label, e)}
                    >
                      {rp.img && (
                        <div className="tp-related-media">
                          <img className="fill-img" src={rp.img} alt={rp.label} loading="lazy" decoding="async" />
                          <span className="tp-related-num">{pad(i + 1)}</span>
                        </div>
                      )}
                      <div className="tp-related-body">
                        {rp.icon && (
                          <span className="tp-related-icon" aria-hidden>
                            <Motif name={rp.icon} size={18} strokeWidth={1.9} />
                          </span>
                        )}
                        <strong>{rp.label}</strong>
                        <span className="tp-related-foot"><Arrow /></span>
                      </div>
                    </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>

          <PlantStickyForm
            data={data}
            options={formOptions}
            reqValue={reqValue}
            onReqChange={setReqValue}
            sent={sent}
            onSent={() => setSent(true)}
            utm={utm}
            nameRef={stickyNameRef}
            highlighted={highlighted}
          />
        </div>
      </section>

      <PlantScrollPopup
        open={popupOpen}
        onClose={() => {
          dismissedRef.current = true;
          setPopupOpen(false);
        }}
        data={data}
        options={formOptions}
        reqValue={reqValue}
        onReqChange={setReqValue}
        sent={sent}
        onSent={() => setSent(true)}
        utm={utm}
      />

      <ClientLogosSection variant="service" />
    </>
  );
}

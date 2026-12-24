"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  INDIA_REGIONS,
  INDIA_STATES,
  STATE_OF_INTEREST_OPTIONS,
  indiaHubCta,
  indiaHubHero,
  indiaHubIntro,
  indiaHubMeta,
} from "@/lib/locations/indiaDirectory";
import type { RegionKey } from "@/lib/locations/types";
import { pageHref } from "@/lib/site";
import ClientLogosSection from "../ClientLogos";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import ServiceForm from "../service/ServiceForm";

const pad = (n: number) => String(n).padStart(2, "0");

export default function IndiaHubView() {
  const [regionFilter, setRegionFilter] = useState<RegionKey | "all">("all");
  const [query, setQuery] = useState("");
  const [activeHeroTab, setActiveHeroTab] = useState(0);

  const regionCounts = useMemo(() => {
    const map: Record<RegionKey, number> = {
      north: 0,
      south: 0,
      east: 0,
      west: 0,
      central: 0,
      northeast: 0,
    };
    for (const s of INDIA_STATES) map[s.region]++;
    return map;
  }, []);

  const filteredByRegion = useMemo(() => {
    const q = query.toLowerCase().trim();
    return INDIA_REGIONS.filter((r) => regionFilter === "all" || r.key === regionFilter)
      .map((r) => ({
        region: r,
        states: INDIA_STATES.filter(
          (s) =>
            s.region === r.key &&
            (!q ||
              `${s.name} ${s.summary} ${s.highlights.join(" ")} ${r.label}`
                .toLowerCase()
                .includes(q))
        ),
      }))
      .filter((group) => group.states.length > 0);
  }, [regionFilter, query]);

  const previewRegion = INDIA_REGIONS[activeHeroTab] ?? INDIA_REGIONS[0];
  const previewStates = INDIA_STATES.filter((s) => s.region === previewRegion.key);

  const formOptions = useMemo(
    () => ["All-India location comparison", ...STATE_OF_INTEREST_OPTIONS],
    []
  );

  const introWords = indiaHubIntro.heading.split(" ");
  const ctaWords = indiaHubCta.heading.split(" ");

  return (
    <>
      <section className="sv-hero pd-hero">
        <div className="wrap">
          <motion.nav
            className="crumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <ol>
              <li><a href={pageHref("")}>{indiaHubMeta.breadcrumb[0]}</a></li>
              <li><span aria-current="page">{indiaHubMeta.breadcrumb[1]}</span></li>
            </ol>
          </motion.nav>

          <div className="sv-hero-grid pd-hero-grid">
            <div>
              <Reveal><Eyebrow>{indiaHubHero.eyebrow}</Eyebrow></Reveal>
              <h1>
                <span className="h1-line"><SplitText text={indiaHubHero.h1Top} delay={0.1} /></span>{" "}
                <span className="h1-line"><SplitText className="serif-accent" text={indiaHubHero.h1Accent} delay={0.28} /></span>
              </h1>
              <Reveal delay={0.35}><p className="sv-sub">{indiaHubHero.copy}</p></Reveal>
              <Reveal delay={0.5} className="hero-actions">
                <Magnetic className="btn btn-dark" href="#contact">{indiaHubCta.button} <Arrow /></Magnetic>
                <Magnetic className="btn btn-line" href="#state-catalog">{indiaHubIntro.cardAction} <Arrow /></Magnetic>
              </Reveal>
            </div>

            <motion.div
              className="sv-hero-art pd-hero-art"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease }}
            >
              <DrawMotif name="wheat" size={130} strokeWidth={1} className="ha ha1" delay={0.7} />
              <DrawMotif name="factory" size={94} strokeWidth={1.1} className="ha ha2" delay={1.0} />
              <div className="pd-hero-board">
                <div className="pd-hero-photo">
                  <img className="fill-img" src={indiaHubHero.img} alt={indiaHubHero.imgAlt} />
                  <div className="pd-hero-stat">
                    <strong>{indiaHubHero.statValue}</strong>
                    <small>{indiaHubHero.statLabel}</small>
                  </div>
                </div>
                <div className="pd-hero-drawer">
                  <div className="pd-hero-tabs" role="tablist" aria-label="Regions of India">
                    {INDIA_REGIONS.map((r, idx) => (
                      <button
                        key={r.key}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeHeroTab}
                        className={`pd-hero-tab${idx === activeHeroTab ? " on" : ""}`}
                        onClick={() => setActiveHeroTab(idx)}
                      >
                        <Motif name={r.icon} size={13} strokeWidth={2} />
                        <span>{r.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="pd-hero-preview">
                    <span>{previewStates.map((s) => s.name).slice(0, 4).join(" · ")}</span>
                    <a
                      href={`#region-${previewRegion.key}`}
                      className="pd-hero-jump"
                      onClick={() => setRegionFilter("all")}
                    >
                      {previewRegion.label} ({regionCounts[previewRegion.key]}) <Arrow />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ClientLogosSection variant="service" />

      <section className="pd-catalog" id="state-catalog">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <Reveal><Eyebrow>{indiaHubIntro.eyebrow}</Eyebrow></Reveal>
              <h2>
                <SplitText text={introWords.slice(0, 3).join(" ")} />{" "}
                <SplitText className="serif-accent" text={introWords.slice(3).join(" ")} delay={0.18} />
              </h2>
            </div>
            <Reveal delay={0.1}><p>{indiaHubIntro.copy}</p></Reveal>
          </div>

          <div className="pd-tools">
            <label className="pd-search-wrap">
              <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                className="pd-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={indiaHubIntro.searchPlaceholder}
                aria-label={indiaHubIntro.searchPlaceholder}
              />
            </label>

            <div className="exp-tabs pd-filters" role="tablist" aria-label="Filter states by region">
              <button
                type="button"
                role="tab"
                aria-selected={regionFilter === "all"}
                className={`exp-tab${regionFilter === "all" ? " on" : ""}`}
                onClick={() => setRegionFilter("all")}
              >
                {regionFilter === "all" && (
                  <motion.span layoutId="st-region-pill" className="exp-tab-bg" transition={{ duration: 0.45, ease }} />
                )}
                <span className="exp-tab-txt">
                  <span>All Regions</span>
                  <i>{pad(INDIA_STATES.length)}</i>
                </span>
              </button>
              {INDIA_REGIONS.map((r) => {
                const on = regionFilter === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={`exp-tab${on ? " on" : ""}`}
                    onClick={() => setRegionFilter(r.key)}
                  >
                    {on && (
                      <motion.span layoutId="st-region-pill" className="exp-tab-bg" transition={{ duration: 0.45, ease }} />
                    )}
                    <span className="exp-tab-txt">
                      <span>{r.label}</span>
                      <i>{pad(regionCounts[r.key])}</i>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredByRegion.length > 0 ? (
            <div className="hub-region-list">
              {filteredByRegion.map(({ region, states }) => {
                const regionNum = INDIA_REGIONS.findIndex((r) => r.key === region.key) + 1;
                return (
                  <div key={region.key} id={`region-${region.key}`} className="hub-region-sec">
                    <div className="hub-region-head">
                      <div className="hub-region-title">
                        <span className="hub-region-num">{pad(regionNum)}</span>
                        <span className="hub-region-icon" aria-hidden>
                          <Motif name={region.icon} size={20} strokeWidth={1.8} />
                        </span>
                        <div>
                          <h3>{region.label}</h3>
                          <p className="hub-region-summary">{region.summary}</p>
                        </div>
                      </div>
                      <span className="hub-region-count">{states.length} Guides</span>
                    </div>

                    <div className="pd-grid">
                      {states.map((s) => (
                        <article key={s.slug} className="pd-card">
                          <a href={pageHref(`locations/india/${s.slug}`)} className="pd-card-link">
                            <div className="pd-card-media">
                              <img className="fill-img" src={s.img} alt={s.name} loading="lazy" decoding="async" />
                              <span className="pd-card-num">{s.isUt ? "UNION TERRITORY" : "STATE"}</span>
                            </div>
                            <div className="pd-card-body">
                              <span className="pd-card-icon"><Motif name={s.icon} size={22} strokeWidth={1.9} /></span>
                              <span className="pd-card-cat">{region.label}</span>
                              <h4>{s.name}</h4>
                              <p>{s.summary}</p>
                              <div className="st-chip-row">
                                {s.highlights.map((tag) => (
                                  <span key={tag} className="st-chip">{tag}</span>
                                ))}
                              </div>
                              <span className="pd-card-foot">{indiaHubIntro.cardAction} <Arrow /></span>
                            </div>
                          </a>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pd-empty" role="status">
              <p>{indiaHubIntro.emptyText}</p>
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setQuery("");
                  setRegionFilter("all");
                }}
              >
                All Regions
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="sv-cta">
        <div className="cta-band">
          <div className="approach-motifs" aria-hidden>
            <DrawMotif name="factory" size={180} strokeWidth={0.8} className="am am2" />
          </div>
          <div className="wrap cta-inner">
            <div>
              <h2 className="cta-text">
                <SplitText text={ctaWords.slice(0, 4).join(" ")} />{" "}
                <SplitText className="serif-accent" text={ctaWords.slice(4).join(" ")} delay={0.2} />
              </h2>
              <Reveal delay={0.15}><p className="pd-cta-sub">{indiaHubCta.copy}</p></Reveal>
            </div>
            <Reveal delay={0.28}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Magnetic className="btn btn-light" href="#contact">{indiaHubCta.button} <Arrow /></Magnetic>
                <Magnetic className="btn btn-line" href={pageHref("turnkey-food-plant-setup")}>
                  Turnkey Solutions <Arrow />
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceForm
        showCategory={false}
        choice={{
          name: "locationPreference",
          label: "Preferred State or Union Territory",
          options: formOptions,
          initial: "All-India location comparison",
        }}
        copy={{
          eyebrow: indiaHubHero.eyebrow,
          title: ["Discuss Your State &", "Location Strategy"],
          text: indiaHubCta.copy,
          button: indiaHubCta.button,
          replyNote: "Our team replies within one working day.",
          stages: [
            "New food manufacturing business",
            "Investment opportunity",
            "Existing business expansion",
            "Product development",
            "Plant setup / Turnkey project",
            "Market research / Feasibility / DPR",
            "Exploring business opportunities",
          ],
          investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
          timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
          noteLabel: "Share your target product category, preferred state or sourcing plan",
        }}
      />
    </>
  );
}

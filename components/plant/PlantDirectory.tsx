"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  plantCategories,
  plantCta,
  plantFilters,
  plantHero,
  plantIntro,
  plantPageMeta,
  projectHub,
  type PlantCategoryKey,
} from "@/lib/plantDirectory";
import { pageHref } from "@/lib/site";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import ClientLogosSection from "../ClientLogos";
import ServiceForm from "../service/ServiceForm";

const pad = (n: number) => String(n).padStart(2, "0");

const selectInquiryOption = (value: string) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("c2ex:service", { detail: value }));
  }
};

export default function PlantDirectory() {
  const [category, setCategory] = useState<PlantCategoryKey>("all");
  const [query, setQuery] = useState("");
  const [activeHeroTab, setActiveHeroTab] = useState(0);

  const categoryLabels = useMemo(
    () => Object.fromEntries(plantFilters.map((f) => [f.key, f.label])) as Record<PlantCategoryKey, string>,
    []
  );

  const counts = useMemo(() => {
    const map: Record<PlantCategoryKey, number> = {
      all: plantCategories.length,
      snacks: 0,
      fruits: 0,
      beverages: 0,
      dairy: 0,
      ingredients: 0,
      other: 0,
    };
    for (const p of plantCategories) map[p.key]++;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return plantCategories.filter(
      (p) => (category === "all" || p.key === category) && (!q || `${p.name} ${p.desc} ${categoryLabels[p.key]}`.toLowerCase().includes(q))
    );
  }, [category, query, categoryLabels]);

  const formOptions = useMemo(
    () => [...plantCategories.map((p) => p.name), ...projectHub.modules.map((m) => m.title)],
    []
  );

  const sectorFilters = plantFilters.filter((f) => f.key !== "all");
  const previewSector = sectorFilters[activeHeroTab] ?? sectorFilters[0];
  const previewMatches = plantCategories.filter((p) => p.key === previewSector.key);

  const introWords = plantIntro.heading.split(" ");
  const hubWords = projectHub.heading.split(" ");
  const ctaWords = plantCta.heading.split(" ");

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
              <li><a href={pageHref("")}>{plantPageMeta.breadcrumb[0]}</a></li>
              <li><span aria-current="page">{plantPageMeta.breadcrumb[1]}</span></li>
            </ol>
          </motion.nav>

          <div className="sv-hero-grid pd-hero-grid">
            <div>
              <Reveal><Eyebrow>{plantHero.eyebrow}</Eyebrow></Reveal>
              <h1>
                <span className="h1-line"><SplitText text={plantHero.h1Top} delay={0.1} /></span>{" "}
                <span className="h1-line"><SplitText className="serif-accent" text={plantHero.h1Accent} delay={0.28} /></span>
              </h1>
              <Reveal delay={0.35}><p className="sv-sub">{plantHero.copy}</p></Reveal>
              <Reveal delay={0.5} className="hero-actions">
                <Magnetic className="btn btn-dark" href="#contact">{plantCta.button} <Arrow /></Magnetic>
                <Magnetic className="btn btn-line" href="#plant-catalog">{plantIntro.cardAction} <Arrow /></Magnetic>
              </Reveal>
            </div>

            <motion.div
              className="sv-hero-art pd-hero-art"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease }}
            >
              <DrawMotif name="factory" size={130} strokeWidth={1} className="ha ha1" delay={0.7} />
              <DrawMotif name="gear" size={94} strokeWidth={1.1} className="ha ha2" delay={1.0} />
              <div className="pd-hero-board">
                <div className="pd-hero-photo">
                  <img className="fill-img" src={plantHero.img} alt={plantHero.imgAlt} />
                  <div className="pd-hero-stat">
                    <strong>{plantHero.statValue}</strong>
                    <small>{plantHero.statLabel}</small>
                  </div>
                </div>
                <div className="pd-hero-drawer">
                  <div className="pd-hero-tabs" role="tablist" aria-label="Plant categories overview">
                    {sectorFilters.map((sf, idx) => (
                      <button
                        key={sf.key}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeHeroTab}
                        className={`pd-hero-tab${idx === activeHeroTab ? " on" : ""}`}
                        onClick={() => setActiveHeroTab(idx)}
                      >
                        <Motif name={sf.icon} size={13} strokeWidth={2} />
                        <span>{sf.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="pd-hero-preview">
                    <span>{previewMatches.map((m) => m.name).slice(0, 3).join(" · ")}</span>
                    <a
                      href="#plant-catalog"
                      className="pd-hero-jump"
                      onClick={() => setCategory(previewSector.key)}
                    >
                      {previewSector.label} ({counts[previewSector.key]}) <Arrow />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ClientLogosSection variant="service" />

      <section className="pd-catalog" id="plant-catalog">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <Reveal><Eyebrow>{plantIntro.eyebrow}</Eyebrow></Reveal>
              <h2>
                <SplitText text={introWords.slice(0, 4).join(" ")} />{" "}
                <SplitText className="serif-accent" text={introWords.slice(4).join(" ")} delay={0.18} />
              </h2>
            </div>
            <Reveal delay={0.1}><p>{plantIntro.copy}</p></Reveal>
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
                placeholder={plantIntro.searchPlaceholder}
                aria-label={plantIntro.searchPlaceholder}
              />
            </label>

            <div className="exp-tabs pd-filters" role="tablist" aria-label="Filter plant categories">
              {plantFilters.map((f) => {
                const on = category === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={`exp-tab${on ? " on" : ""}`}
                    onClick={() => setCategory(f.key)}
                  >
                    {on && <motion.span layoutId="pd-filter-pill" className="exp-tab-bg" transition={{ duration: 0.45, ease }} />}
                    <span className="exp-tab-txt">
                      <span>{f.label}</span>
                      <i>{pad(counts[f.key])}</i>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="pd-grid">
              {filtered.map((p) => {
                const index = plantCategories.indexOf(p) + 1;
                const plantPath = p.slug.startsWith("turnkey-food-plant-setup/")
                  ? p.slug
                  : `turnkey-food-plant-setup/${p.slug}`;
                return (
                  <article key={p.slug} className="pd-card">
                    <a
                      href={p.live ? pageHref(plantPath) : "#contact"}
                      className="pd-card-link"
                      onClick={p.live ? undefined : () => selectInquiryOption(p.name)}
                    >
                      <div className="pd-card-media">
                        <img className="fill-img" src={p.img} alt={p.name} loading="lazy" decoding="async" />
                        <span className="pd-card-num">PLANT {index}</span>
                      </div>
                      <div className="pd-card-body">
                        <span className="pd-card-icon"><Motif name={p.icon} size={22} strokeWidth={1.9} /></span>
                        <span className="pd-card-cat">{categoryLabels[p.key]}</span>
                        <h3>{p.name}</h3>
                        <p>{p.desc}</p>
                        <span className="pd-card-foot">{plantIntro.cardAction} <Arrow /></span>
                      </div>
                    </a>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="pd-empty" role="status">
              <p>{plantIntro.emptyText}</p>
              <button
                type="button"
                className="btn btn-line"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                {plantFilters[0].label}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="sv-trust pd-hub">
        <div className="pd-hub-band">
          <div className="approach-motifs" aria-hidden>
            <Motif name="factory" size={240} strokeWidth={0.8} className="am am1" />
            <Motif name="gear" size={190} strokeWidth={0.8} className="am am2" />
          </div>
          <div className="wrap">
            <div className="pd-hub-head">
              <Reveal><Eyebrow light>{projectHub.eyebrow}</Eyebrow></Reveal>
              <h2>
                <SplitText text={hubWords.slice(0, 4).join(" ")} />{" "}
                <SplitText className="serif-accent" text={hubWords.slice(4).join(" ")} delay={0.18} />
              </h2>
              <Reveal delay={0.12}><p className="pd-hub-copy">{projectHub.copy}</p></Reveal>
            </div>

            <div className="pd-mod-grid">
              {projectHub.modules.map((m, i) => (
                <Reveal key={m.slug} delay={i * 0.08} className="pd-mod">
                  <a
                    href="#contact"
                    className="pd-mod-link"
                    onClick={() => selectInquiryOption(m.title)}
                  >
                    <div className="pd-mod-top">
                      <span className="pd-mod-icon">
                        {m.symbol ? <span className="pd-mod-sym">{m.symbol}</span> : <Motif name={m.icon ?? "factory"} size={22} strokeWidth={1.8} />}
                      </span>
                      <span className="pd-mod-n">{pad(i + 1)}</span>
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                    <span className="pd-mod-foot">{m.action} <Arrow /></span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sv-cta">
        <div className="cta-band">
          <div className="approach-motifs" aria-hidden>
            <DrawMotif name="wheat" size={180} strokeWidth={0.8} className="am am2" />
          </div>
          <div className="wrap cta-inner">
            <div>
              <h2 className="cta-text">
                <SplitText text={ctaWords.slice(0, 4).join(" ")} />{" "}
                <SplitText className="serif-accent" text={ctaWords.slice(4).join(" ")} delay={0.2} />
              </h2>
              <Reveal delay={0.15}><p className="pd-cta-sub">{plantCta.copy}</p></Reveal>
            </div>
            <Reveal delay={0.28}>
              <Magnetic className="btn btn-light" href="#contact">{plantCta.button} <Arrow /></Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceForm
        showCategory={false}
        choice={{ name: "plant", label: "Plant category or module", options: formOptions, initial: "" }}
        copy={{
          eyebrow: plantHero.eyebrow,
          title: ["Planning a new food", "manufacturing plant?"],
          text: plantCta.copy,
          button: plantCta.button,
          replyNote: "Our team replies within one working day.",
          stages: [
            "Project Stage Planning",
            "Cost & Investment Planning",
            "Machinery & Capacity",
            "Factory Layout & Commissioning",
            "Comparing Plant Categories",
          ],
          investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
          timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
          noteLabel: "Tell us about the product or plant category you want to set up",
        }}
      />
    </>
  );
}

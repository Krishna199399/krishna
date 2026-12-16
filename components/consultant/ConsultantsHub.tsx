"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cta, hero, heroArt, segments } from "@/lib/consultants/food";
import { BEVERAGE_SPECIALISTS } from "@/lib/consultants/catalog";
import { consultants, contact, pageHref } from "@/lib/site";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { ConsultantLink } from "../ServiceLinks";
import ClientLogosSection from "../ClientLogos";
import ServiceForm from "../service/ServiceForm";

type FilterKey = "all" | "core" | "sectors" | "specialists";

const pad = (n: number) => String(n).padStart(2, "0");

const FILTERS: { key: FilterKey; label: string; count: string }[] = [
  { key: "all", label: "All Consultants", count: "10" },
  { key: "core", label: "Core Overview", count: "01" },
  { key: "sectors", label: "Industry Sectors", count: "06" },
  { key: "specialists", label: "Beverage Specialists", count: "03" },
];

export default function ConsultantsHub() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const total = Object.keys(consultants).length;
  const food = consultants.food;
  const featuredMedia = heroArt.steps[0];
  const formOptions = [
    food.name,
    ...segments.formOptions,
    ...BEVERAGE_SPECIALISTS.map((sp) => consultants[sp.key].name),
  ];

  const showCore = filter === "all" || filter === "core";
  const showSectors = filter === "all" || filter === "sectors";
  const showSpecialists = filter === "all" || filter === "specialists";

  return (
    <>
      <section className="sv-hero">
        <div className="wrap">
          <motion.nav
            className="crumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <ol>
              <li><a href={pageHref("")}>Home</a></li>
              <li><span aria-current="page">Consultants</span></li>
            </ol>
          </motion.nav>

          <div className="section-head split">
            <div>
              <Reveal><Eyebrow>All {total} C2Ex Consultant Practices</Eyebrow></Reveal>
              <h1>
                <span className="h1-line"><SplitText text="Consultants Across" delay={0.1} /></span>
                <span className="h1-line"><SplitText className="serif-accent" text="Food, Beverage & Agri" delay={0.3} /></span>
              </h1>
            </div>
            <Reveal delay={0.2}>
              <p className="sv-sub">
                Choose the consulting practice built for your product category or project stage — from our multi-sector food consulting hub to six industry sector practices and three beverage specialist teams.
              </p>
              <div className="hero-actions" style={{ marginTop: 22 }}>
                <Magnetic className="btn btn-dark" href="#contact">Discuss Your Requirement <Arrow /></Magnetic>
                <Magnetic className="btn btn-line" href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp an Expert <Arrow /></Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClientLogosSection variant="service" />

      <section id="all-consultants" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="exp-tabs con-hub-tabs" role="tablist" aria-label="Filter consultant practices">
            {FILTERS.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`exp-tab${on ? " on" : ""}`}
                  onClick={() => setFilter(f.key)}
                >
                  {on && <motion.span layoutId="con-hub-pill" className="exp-tab-bg" transition={{ duration: 0.45, ease }} />}
                  <span className="exp-tab-txt">
                    <span>{f.label}</span>
                    <i>{f.count}</i>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hub-groups con-hub-groups">
            {showCore && (
              <div className="hub-group con-hub-group">
                <div className="hub-group-head">
                  <div>
                    <Eyebrow>Practice 01 · Overview Hub</Eyebrow>
                    <h2>Multi-Sector Food Consulting</h2>
                  </div>
                  <span>1 hub page</span>
                </div>
                <article className="con-hub-core">
                  <ConsultantLink to="food" className="con-hub-core-link">
                    <div className="con-hub-core-photo">
                      <img
                        className="fill-img"
                        src={featuredMedia.img}
                        alt={featuredMedia.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="seg-num">01</span>
                    </div>
                    <div className="con-hub-core-body">
                      <div className="con-hub-core-top">
                        <span className="con-hub-core-icon">
                          <Motif name={food.icon} size={22} strokeWidth={1.9} />
                        </span>
                        <ul className="con-hub-team" aria-label="Disciplines">
                          {heroArt.team.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      </div>
                      <h3>{food.name}</h3>
                      <p>{hero.text}</p>
                      <span className="seg-foot">See food consultants <Arrow /></span>
                    </div>
                  </ConsultantLink>
                </article>
              </div>
            )}

            {showSectors && (
              <div className="hub-group con-hub-group">
                <div className="hub-group-head">
                  <div>
                    <Eyebrow>Practices 02–07 · Sector Hubs</Eyebrow>
                    <h2>Industry Sector Consultants</h2>
                  </div>
                  <span>{segments.items.length} practices</span>
                </div>
                <div className="seg-grid">
                  {segments.items.map((s, i) => {
                    const c = consultants[s.key];
                    return (
                      <article key={s.key} className="seg">
                        <ConsultantLink to={s.key} className="seg-link">
                          <div className="seg-photo">
                            <img className="fill-img" src={s.img} alt={s.alt} loading="lazy" decoding="async" />
                            <span className="seg-num">{pad(i + 2)}</span>
                          </div>
                          <div className="seg-body">
                            <span className="seg-icon"><Motif name={c.icon} size={24} strokeWidth={2} /></span>
                            <h3>{c.name}</h3>
                            <ul className="seg-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                            <p>{s.text}</p>
                            <span className="seg-foot">See {s.link} <Arrow /></span>
                          </div>
                        </ConsultantLink>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {showSpecialists && (
              <div className="hub-group con-hub-group">
                <div className="hub-group-head">
                  <div>
                    <Eyebrow>Practices 08–10 · Stage Specialists</Eyebrow>
                    <h2>Beverage Specialist Consultants</h2>
                  </div>
                  <span>{BEVERAGE_SPECIALISTS.length} specialist pages</span>
                </div>
                <div className="seg-sub-grid">
                  {BEVERAGE_SPECIALISTS.map((sp, i) => {
                    const c = consultants[sp.key];
                    return (
                      <article key={sp.key} className="seg-spec">
                        <ConsultantLink to={sp.key} className="seg-spec-link">
                          <div className="seg-spec-top">
                            <span className="seg-spec-icon">
                              <Motif name={c.icon} size={20} strokeWidth={1.9} />
                            </span>
                            <span className="seg-spec-n">{pad(segments.items.length + i + 2)}</span>
                          </div>
                          <h3>{c.name}</h3>
                          <p>{sp.text}</p>
                          <span className="seg-foot">See {c.name.toLowerCase()} <Arrow /></span>
                        </ConsultantLink>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sv-cta">
        <div className="cta-band">
          <div className="approach-motifs" aria-hidden>
            <DrawMotif name="wheat" size={180} strokeWidth={0.8} className="am am2" />
          </div>
          <div className="wrap cta-inner">
            <p className="cta-text">
              <SplitText text="Not sure which consultant fits?" />{" "}
              <SplitText className="serif-accent" text="Start with a discovery call." delay={0.2} />
            </p>
            <Reveal delay={0.3}>
              <Magnetic className="btn btn-light" href="#contact">Start a Conversation <Arrow /></Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceForm
        showCategory={false}
        choice={{ name: "consultant", label: "Consultant practice", options: formOptions, initial: "" }}
        copy={{
          eyebrow: "Tell us where you are today",
          title: cta.heading,
          text: cta.text,
          button: cta.button,
          replyNote: cta.replyNote,
          stages: cta.stages,
          investment: cta.investment,
          timeline: cta.timeline,
          noteLabel: "A short note about your project",
        }}
      />
    </>
  );
}

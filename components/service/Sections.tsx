"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { contact, pageHref, serviceGroups, services, type MotifName, type Rich, type ServiceKey } from "@/lib/site";
import { Faq } from "../Closing";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { RichText, ServiceLink } from "../ServiceLinks";
import { ClientLogoGrid } from "../ClientLogos";
import ServiceForm from "./ServiceForm";
import ServiceShowcase from "./ServiceShowcase";

export { askAbout, RichText, ServiceLink } from "../ServiceLinks";

const plainRich = (v: Rich | string) =>
  typeof v === "string" ? v : v.map((p) => (typeof p === "string" ? p : p.text)).join("");

/** Headline split at a word boundary: first part plain, second in the serif accent. */
function Title({ text, split, as: Tag = "h2" }: { text: string; split?: number; as?: "h2" }) {
  const words = text.split(" ");
  const idx = split ?? Math.max(1, Math.ceil(words.length / 2));
  const head = words.slice(0, idx).join(" ");
  const tail = words.slice(idx).join(" ");
  return (
    <Tag>
      <SplitText text={head} />
      {tail && <> <SplitText className="serif-accent" text={tail} delay={0.15} /></>}
    </Tag>
  );
}

/* ---------- S1 · Hero ---------- */

export function ServiceHero({ data, heroVisual }: { data: ServicePageData; heroVisual?: React.ReactNode }) {
  const [m1, m2, m3] = data.hero.motifs ?? ["wheat", "chili", "jar"];
  const crumbs = data.page.breadcrumb;
  return (
    <section className="sv-hero">
      <div className="wrap">
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <ol>
            {crumbs.map((b, i) => (
              <li key={b}>
                {i === 0
                  ? <a href={pageHref("")}>{b}</a>
                  : i === 1 && b.toLowerCase() === "services" && i < crumbs.length - 1
                    ? <a href={pageHref("services")}>{b}</a>
                    : i === crumbs.length - 1
                      ? <span aria-current="page">{b}</span>
                      : <span>{b}</span>}
              </li>
            ))}
          </ol>
        </motion.nav>
        <div className="sv-hero-grid">
          <div>
            <Reveal><Eyebrow>{data.hero.eyebrow}</Eyebrow></Reveal>
            <h1>
              <span className="h1-line"><SplitText text={data.hero.h1.top} delay={0.1} /></span>
              <span className="h1-line"><SplitText className="serif-accent" text={data.hero.h1.accent} delay={0.3} /></span>
              {data.hero.h1.tail && <span className="h1-line"><SplitText text={data.hero.h1.tail} delay={0.5} /></span>}
            </h1>
            <Reveal delay={0.4}><p className="sv-sub">{data.hero.sub}</p></Reveal>
            <Reveal delay={0.55} className="hero-actions">
              <Magnetic className="btn btn-dark" href="#contact">{data.hero.primary} <Arrow /></Magnetic>
              {data.hero.secondaryHref ? (
                <Magnetic className="btn btn-line" href={data.hero.secondaryHref}>{data.hero.secondary} <Arrow dir="down" /></Magnetic>
              ) : (
                <Magnetic className="btn btn-line" href={contact.whatsapp} target="_blank" rel="noopener">{data.hero.secondary} <Arrow /></Magnetic>
              )}
            </Reveal>
            <Reveal delay={0.7}>
              <ul className="proof">
                {data.hero.proof.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </div>
          <motion.div className="sv-hero-art" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3, ease }}>
            <DrawMotif name={m1} size={150} strokeWidth={1} className="ha ha1" delay={0.8} />
            <DrawMotif name={m2} size={96} strokeWidth={1.1} className="ha ha2" delay={1.1} />
            <DrawMotif name={m3} size={110} strokeWidth={1} className="ha ha3" delay={1.3} />
            {heroVisual ?? (data.showcase ? <ServiceShowcase showcase={data.showcase} /> : null)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- S1b · Notice band (below hero) ---------- */

export function HeroNotice({ data }: { data: ServicePageData }) {
  if (!data.heroNotice) return null;
  return (
    <section className="sv-notice" aria-label="Scheme information notice">
      <div className="wrap">
        <Reveal className="notice-bar">
          <span className="notice-icon" aria-hidden><Motif name="leaf" size={18} strokeWidth={1.9} /></span>
          <p>{data.heroNotice}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- S2 · Clients ---------- */

export function Clients({ data }: { data: ServicePageData }) {
  if (!data.clients) return null;
  const customLogos = data.clients.logos.length > 0 ? data.clients.logos : null;
  return (
    <section className="sv-clients">
      <div className="wrap">
        <Reveal className="clients-row">
          <h2 className="mini-h">{data.clients.heading}</h2>
          <p>{data.clients.text}</p>
        </Reveal>
        <Reveal delay={0.08} className="cl-wrap">
          <ClientLogoGrid customLogos={customLogos} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- S3 · Intro ---------- */

export function Intro({ data }: { data: ServicePageData }) {
  const { eyebrow, lead, story, resolve, body, richBody } = data.intro;
  const stageEyebrow = eyebrow ?? (lead ? data.intro.heading : `${data.page.breadcrumb[2] ?? "Services"} · ${services[data.page.key].name}`);
  const statementHeading = lead ?? data.intro.heading;
  return (
    <section className="sv-intro">
      <div className="wrap">
        <Reveal><Eyebrow>{stageEyebrow}</Eyebrow></Reveal>
        <h2 className="statement"><SplitText text={statementHeading} stagger={0.035} /></h2>
        {story ? (
          <div className="intro-cols">
            <Reveal as="div" className="story">
              <p>
                {story.map((p, i) => typeof p === "string" ? p : (
                  <span key={i} className="trap">
                    {p.mark}
                    <svg viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden>
                      <motion.path d="M2 6 C 30 1, 50 10, 80 5 S 140 2, 198 6" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 + i * 0.12, ease }} />
                    </svg>
                  </span>
                ))}
                {resolve && <strong>{resolve}</strong>}
              </p>
            </Reveal>
            {(richBody || body) && (
              <Reveal delay={0.15}>
                <p className="intro-body">
                  {richBody ? <RichText parts={richBody} /> : body}
                </p>
              </Reveal>
            )}
          </div>
        ) : richBody ? (
          <Reveal delay={0.1} className="intro-rich">
            <p><RichText parts={richBody} /></p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ---------- S4 · Who ---------- */

export function Who({ data }: { data: ServicePageData }) {
  if (!data.who) return null;
  const countClass = data.who.items.length === 5 ? " five" : data.who.items.length === 6 ? " six" : "";
  return (
    <section className="sv-who">
      <div className="wrap">
        <div className="section-head"><Title text={data.who.heading} split={data.who.split ?? 3} /></div>
        <ul className={`who-grid${countClass}`}>
          {data.who.items.map((w, i) => (
            <Reveal as="li" key={typeof w.text === "string" ? w.text : i} delay={i * 0.08} className="who">
              <DrawMotif name={w.icon} size={54} strokeWidth={1.3} delay={0.2 + i * 0.1} />
              <div>
                <p>{typeof w.text === "string" ? w.text : <RichText parts={w.text} />}</p>
                {w.question && <span className="who-q">{w.question}</span>}
                {w.detail && <small className="who-detail">{w.detail}</small>}
              </div>
            </Reveal>
          ))}
        </ul>
        {data.who.note && (
          <Reveal delay={0.12} className="cmp-note">
            <Motif name={services[data.page.key].icon} size={20} strokeWidth={1.8} />
            <p><RichText parts={data.who.note} /></p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S4 (alt) · Definition prose ---------- */

export function Definition({ data }: { data: ServicePageData }) {
  if (!data.definition) return null;
  return (
    <section className="sv-decision sv-def">
      <div className="wrap decision-box">
        <Title text={data.definition.heading} split={data.definition.split ?? 4} />
        <Reveal delay={0.1}><p className="decision-text"><RichText parts={data.definition.text} /></p></Reveal>
      </div>
    </section>
  );
}

/* ---------- S5a · Categories ---------- */

export function Categories({ data }: { data: ServicePageData }) {
  if (!data.categories) return null;
  return (
    <section className="sv-cats">
      <div className="wrap">
        <div className={`section-head${data.categories.intro ? " split" : ""}`}>
          <Title text={data.categories.heading} split={data.categories.split ?? 3} />
          {data.categories.intro && <Reveal delay={0.1}><p>{data.categories.intro}</p></Reveal>}
        </div>
        <div className="cat-grid">
          {data.categories.items.map((c, i) => (
            <Reveal as="article" key={c.title} delay={(i % 2) * 0.1} className="cat">
              <div className="cat-photo">
                <img className="fill-img" src={c.img} alt={c.alt} loading="lazy" />
                <span className="cat-icon"><Motif name={c.icon} size={26} strokeWidth={2} /></span>
              </div>
              <div className="cat-body">
                <h3>{c.title}</h3>
                {c.text && <p><RichText parts={c.text} /></p>}
                {c.bullets && (
                  <ul className="cat-bullets">
                    {c.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5b · Non-table Processing Technologies Spectrum Cards ---------- */

export function TechMatrix({ data }: { data: ServicePageData }) {
  if (!data.techMatrix) return null;
  const { heading, split, columns, items, note, callout } = data.techMatrix;
  return (
    <section className={`sv-tech${heading ? "" : " no-head"}`}>
      <div className="wrap">
        {heading && <div className="section-head"><Title text={heading} split={split ?? 3} /></div>}
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{items.map((it) => <tr key={it.tech}><td>{it.tech}</td><td>{it.products}</td><td>{it.shelfLife}</td><td>{it.storage}</td></tr>)}</tbody>
        </table>
        <div className={`tm-grid${items.length === 4 ? " four" : ""}`} aria-hidden>
          {items.map((it, i) => (
            <Reveal as="article" key={it.tech} delay={(i % 3) * 0.06} className="tm-card">
              <div className="tm-top">
                <span className="tm-icon"><Motif name={it.icon} size={22} strokeWidth={1.9} /></span>
                <span className="tm-storage">{it.storage}</span>
              </div>
              <h3>{it.tech}</h3>
              <p className="tm-products">{it.products}</p>
              <div className="tm-meta">
                <small>{columns[2]}</small>
                <strong>{it.shelfLife}</strong>
              </div>
            </Reveal>
          ))}
        </div>
        {note && (
          <Reveal delay={0.1} className="cmp-note">
            <Motif name="jar" size={20} strokeWidth={1.8} />
            <p><RichText parts={note} /></p>
          </Reveal>
        )}
        {callout && (
          <Reveal delay={0.15} className="tm-callout">
            <h3>{callout.heading}</h3>
            <p>{callout.text}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S5b · Non-table Commodity Process Flow Cards ---------- */

export function ProcessMatrix({ data }: { data: ServicePageData }) {
  if (!data.processMatrix) return null;
  const { heading, split, mode, columns, items, note } = data.processMatrix;
  const isTags = mode === "tags";
  const isPlain = mode === "plain";
  return (
    <section className={`sv-matrix${heading ? "" : " no-head"}`}>
      <div className="wrap">
        {heading && <div className="section-head"><Title text={heading} split={split ?? 4} /></div>}
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{items.map((it) => <tr key={it.unit}><td>{it.unit}</td><td>{it.issues}</td><td>{it.steps}</td></tr>)}</tbody>
        </table>
        <div className="pm-grid" aria-hidden>
          {items.map((it, i) => {
            const stepParts = isPlain ? [it.steps] : it.steps.split(",").map((s) => s.trim()).filter(Boolean);
            return (
              <Reveal as="article" key={it.unit} delay={(i % 3) * 0.06} className="pm-card">
                <div className="pm-head">
                  <span className="pm-icon"><Motif name={it.icon} size={22} strokeWidth={1.9} /></span>
                  <div>
                    <small>{columns[0]}</small>
                    <h3>{it.unit}</h3>
                  </div>
                </div>
                <div className="pm-issues">
                  <small>{columns[1]}</small>
                  <p>{it.issues}</p>
                </div>
                <div className="pm-steps">
                  <small>{columns[2]}</small>
                  {isPlain ? (
                    <p className="pm-plain">{it.steps}</p>
                  ) : (
                    <div className={isTags ? "pm-chain tags" : "pm-chain"}>
                      {stepParts.map((step, si) => (
                        <span key={step} className="pm-step-item">
                          {!isTags && si > 0 && <Arrow dir="right" />}
                          <b>{step}</b>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
        {note && (
          <Reveal delay={0.12} className="cmp-note">
            <Motif name={services[data.page.key].icon} size={20} strokeWidth={1.8} />
            <p>{typeof note === "string" ? note : <RichText parts={note} />}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S5b · Methodology / Factors ---------- */

export function Factors({ data }: { data: ServicePageData }) {
  if (!data.factors) return null;
  const three = data.factors.items.length === 3;
  return (
    <section className={`sv-factors${data.factors.heading ? "" : " no-head"}`}>
      <div className="wrap">
        {(data.factors.heading || data.factors.intro) && (
          <div className={`section-head${data.factors.intro ? " split" : ""}`}>
            {data.factors.heading && <Title text={data.factors.heading} split={data.factors.split ?? 4} />}
            {data.factors.intro && <Reveal delay={0.1}><p>{data.factors.intro}</p></Reveal>}
          </div>
        )}
        <div className={`factor-grid${three ? " three" : ""}`}>
          {data.factors.items.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="factor">
              <div className="factor-top">
                <DrawMotif name={f.icon} size={44} strokeWidth={1.4} delay={0.15 + i * 0.1} />
                <svg className="factor-check" viewBox="0 0 24 24" aria-hidden>
                  <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.8 + i * 0.15 }} />
                </svg>
              </div>
              <h3>{f.title}</h3>
              <p><RichText parts={typeof f.text === "string" ? [f.text] : f.text} /></p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5b · Non-table Side-by-Side Comparison ---------- */

export function Comparison({ data }: { data: ServicePageData }) {
  if (!data.comparison) return null;
  const { heading, split, columns, columnLinks, rows, note } = data.comparison;
  return (
    <section className="sv-compare">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 3} /></div>
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.point}><td>{r.point}</td><td>{r.left}</td><td>{r.right}</td></tr>)}</tbody>
        </table>
        <div className="cmp-wrap" aria-hidden>
          <div className="cmp-heads">
            <span className="cmp-spacer">{columns[0]}</span>
            <div className="cmp-col-head primary">
              <Motif name={services[data.page.key].icon} size={20} strokeWidth={2} />
              <strong>{columnLinks?.[1] ? <ServiceLink to={columnLinks[1]} className="in-link">{columns[1]}</ServiceLink> : columns[1]}</strong>
            </div>
            <div className="cmp-col-head secondary">
              <Motif name="gear" size={20} strokeWidth={2} />
              <strong>{columnLinks?.[2] ? <ServiceLink to={columnLinks[2]} className="in-link">{columns[2]}</ServiceLink> : columns[2]}</strong>
            </div>
          </div>
          <div className="cmp-rows">
            {rows.map((r, i) => (
              <Reveal key={r.point} delay={i * 0.06} className="cmp-row">
                <div className="cmp-point">
                  <span className="cmp-idx">{String(i + 1).padStart(2, "0")}</span>
                  <strong>{r.point}</strong>
                </div>
                <div className="cmp-card primary">
                  <small className="cmp-mobile-label">{columns[1]}</small>
                  <p>{r.left}</p>
                </div>
                <div className="cmp-card secondary">
                  <small className="cmp-mobile-label">{columns[2]}</small>
                  <p>{r.right}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        {note && (
          <Reveal delay={0.15} className="cmp-note">
            <Motif name={services[data.page.key].icon} size={20} strokeWidth={1.8} />
            <p>{typeof note === "string" ? note : <RichText parts={note} />}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S5c · Non-table Report Chapters Index ---------- */

export function ReportChapters({ data }: { data: ServicePageData }) {
  if (!data.reportChapters) return null;
  const { heading, split, columns, items, note } = data.reportChapters;
  return (
    <section className="sv-chapters">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 3} /></div>
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{items.map((it) => <tr key={it.section}><td>{it.section}</td><td>{it.covers}</td></tr>)}</tbody>
        </table>
        <ol className="chap-grid" aria-hidden>
          {items.map((it, i) => (
            <Reveal as="li" key={it.section} delay={(i % 4) * 0.05} className="chap-card">
              <div className="chap-head">
                <span className="chap-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{it.section}</h3>
              </div>
              <p>{it.covers}</p>
            </Reveal>
          ))}
        </ol>
        {note && (
          <Reveal delay={0.12} className="cmp-note">
            <Motif name={services[data.page.key].icon} size={20} strokeWidth={1.8} />
            <p><RichText parts={note} /></p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S5b/S5e · Callout Prose Blocks ---------- */

export function CalloutBlock({ block }: { block?: { heading: string; split?: number; text: Rich } }) {
  if (!block) return null;
  return (
    <section className="sv-decision">
      <div className="wrap decision-box">
        <Title text={block.heading} split={block.split ?? 4} />
        <Reveal delay={0.1}><p className="decision-text"><RichText parts={block.text} /></p></Reveal>
      </div>
    </section>
  );
}

/* ---------- S5a · Responsibility Split (We handle / You keep) ---------- */

export function ResponsibilitySplit({ data }: { data: ServicePageData }) {
  if (!data.responsibilitySplit) return null;
  const { heading, split, columns, rows } = data.responsibilitySplit;
  return (
    <section className="sv-resp">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 4} /></div>
        <table className="sr-only">
          <thead><tr><th>{columns[0]}</th><th>{columns[1]}</th></tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}><td>{r.left}</td><td>{r.right}</td></tr>)}</tbody>
        </table>
        <div className="rs-wrap" aria-hidden>
          <div className="rs-heads">
            <div className="rs-head primary">
              <Motif name="factory" size={18} strokeWidth={2} />
              <strong>{columns[0]}</strong>
            </div>
            <span className="rs-head-gap" aria-hidden />
            <div className="rs-head secondary">
              <Motif name="bean" size={18} strokeWidth={2} />
              <strong>{columns[1]}</strong>
            </div>
          </div>
          <div className="rs-rows">
            {rows.map((r, i) => (
              <Reveal key={r.left} delay={i * 0.06} className="rs-row">
                <div className="rs-card primary">
                  <small className="rs-mobile-label">{columns[0]}</small>
                  <p>{r.left}</p>
                </div>
                <div className="rs-mid">
                  <span className="rs-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rs-icon"><Motif name={r.icon} size={16} strokeWidth={2} /></span>
                </div>
                <div className="rs-card secondary">
                  <small className="rs-mobile-label">{columns[1]}</small>
                  <p>{r.right}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- S5a · Route Escalation Matrix (Debottleneck -> Greenfield) ---------- */

export function RouteMatrix({ data }: { data: ServicePageData }) {
  if (!data.routeMatrix) return null;
  const { heading, split, columns, items } = data.routeMatrix;
  return (
    <section className="sv-routes">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 4} /></div>
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{items.map((it) => <tr key={it.route}><td>{it.route}</td><td>{it.fits}</td><td>{plainRich(it.costTime)}</td></tr>)}</tbody>
        </table>
        <div className="rm-wrap" aria-hidden>
          <div className="rm-heads">
            <span>{columns[0]}</span>
            <span>{columns[1]}</span>
            <span>{columns[2]}</span>
          </div>
          <ol className="rm-list">
            {items.map((it, i) => (
              <Reveal as="li" key={it.route} delay={i * 0.06} className="rm-row">
                <div className="rm-route">
                  <span className="rm-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rm-icon"><Motif name={it.icon} size={20} strokeWidth={1.9} /></span>
                  <h3>{it.route}</h3>
                </div>
                <div className="rm-fit">
                  <small>{columns[1]}</small>
                  <p>{it.fits}</p>
                </div>
                <div className="rm-cost">
                  <small>{columns[2]}</small>
                  <p><RichText parts={it.costTime} /></p>
                  <span className="rm-meter" aria-hidden>
                    <motion.span
                      className="rm-meter-fill"
                      style={{ width: `${it.level}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease }}
                    />
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- S5a · Crop-to-Product Opportunities ---------- */

export function CropMatrix({ data }: { data: ServicePageData }) {
  if (!data.cropMatrix) return null;
  const { heading, split, columns, items } = data.cropMatrix;
  const plainProducts = (parts: Rich) => parts.map((p) => (typeof p === "string" ? p : p.text)).join("");
  return (
    <section className="sv-crops">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 2} /></div>
        <table className="sr-only">
          <thead><tr><th>{columns[0]}</th><th>{columns[1]}</th></tr></thead>
          <tbody>{items.map((it) => <tr key={it.group}><td>{it.group}</td><td>{plainProducts(it.products)}</td></tr>)}</tbody>
        </table>
        <div className="cm-wrap" aria-hidden>
          <div className="cm-heads">
            <span>{columns[0]}</span>
            <span aria-hidden />
            <span>{columns[1]}</span>
          </div>
          <ol className="cm-list">
            {items.map((it, i) => (
              <Reveal as="li" key={it.group} delay={i * 0.05} className="cm-row">
                <div className="cm-crop">
                  <div className="cm-thumb"><img className="fill-img" src={it.img} alt={it.alt} loading="lazy" /></div>
                  <div className="cm-crop-meta">
                    <span className="cm-icon"><Motif name={it.icon} size={16} strokeWidth={2} /></span>
                    <h3>{it.group}</h3>
                  </div>
                </div>
                <span className="cm-arrow"><Arrow dir="right" /></span>
                <div className="cm-prod">
                  <small>{columns[1]}</small>
                  <p><RichText parts={it.products} /></p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- S5a/S5f · Shared Service / Component Cards Grid ---------- */

type ServiceCardsBlock = NonNullable<ServicePageData["componentCards"]>;

function ServiceCardsSection({ block }: { block?: ServiceCardsBlock }) {
  if (!block) return null;
  return (
    <section className="sv-partners">
      <div className="wrap">
        <div className={`section-head${block.intro ? " split" : ""}`}>
          <Title text={block.heading} split={block.split ?? 4} />
          {block.intro && <Reveal delay={0.1}><p>{block.intro}</p></Reveal>}
        </div>
        {block.table && (
          <table className="sr-only">
            <thead><tr><th>{block.table.columns[0]}</th><th>{block.table.columns[1]}</th></tr></thead>
            <tbody>{block.table.rows.map((r) => <tr key={r.left}><td>{r.left}</td><td>{r.right}</td></tr>)}</tbody>
          </table>
        )}
        <div className={`partner-grid${block.items.length === 5 ? " five" : ""}`}>
          {block.items.map((it, i) => {
            const svc = it.to ? services[it.to] : null;
            const icon = it.icon ?? svc?.icon ?? "wheat";
            const richText = Array.isArray(it.text) ? it.text : null;
            const hasInlineLinks = Boolean(richText?.some((part) => typeof part !== "string"));
            const inner = (
              <>
                <div className="partner-top">
                  <span className="partner-icon"><Motif name={icon} size={22} strokeWidth={1.9} /></span>
                  <span className="partner-n">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{it.to && hasInlineLinks ? <ServiceLink to={it.to} className="in-link">{it.title}</ServiceLink> : it.title}</h3>
                {it.text && <p>{typeof it.text === "string" ? it.text : <RichText parts={it.text} />}</p>}
                {it.bullets && (
                  <ul className="partner-bullets">
                    {it.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {svc && !hasInlineLinks && (
                  <span className="partner-arrow">
                    {svc.live ? "View service" : "Ask about this"} <Arrow />
                  </span>
                )}
              </>
            );
            return (
              <Reveal key={it.title} delay={(i % 3) * 0.07} className="partner-card">
                {it.to && !hasInlineLinks ? (
                  <ServiceLink to={it.to} className="partner-link">{inner}</ServiceLink>
                ) : (
                  <div className={`partner-link${hasInlineLinks ? " rich" : " static"}`}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
        {block.note && (
          <Reveal delay={0.12} className="cmp-note">
            <Motif name="carton" size={20} strokeWidth={1.8} />
            <p>{typeof block.note === "string" ? block.note : <RichText parts={block.note} />}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function ComponentCards({ data }: { data: ServicePageData }) {
  return <ServiceCardsSection block={data.componentCards} />;
}

export function PartnerServices({ data }: { data: ServicePageData }) {
  return <ServiceCardsSection block={data.partnerServices} />;
}

/* ---------- S5a · Central Government Scheme Matrix ---------- */

export function SchemeMatrix({ data }: { data: ServicePageData }) {
  if (!data.schemeMatrix) return null;
  const { heading, split, columns, items } = data.schemeMatrix;
  return (
    <section className="sv-schemes">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 4} /></div>
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.scheme}>
                <td>{`${it.scheme}${it.suffix ?? ""}`}</td>
                <td>{it.suits}</td>
                <td>{it.support}</td>
                <td>{it.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="scm-grid">
          {items.map((it, i) => (
            <Reveal as="article" key={it.scheme} delay={(i % 2) * 0.06} className="scm-card">
              <div className="scm-head">
                <div className="scm-title-row">
                  <span className="scm-icon" aria-hidden><Motif name={it.icon} size={20} strokeWidth={1.9} /></span>
                  <div>
                    <small className="scm-kicker">{columns[0]}</small>
                    <h3>
                      {it.href ? (
                        <a href={it.href} className="in-link" target="_blank" rel="noopener noreferrer">
                          {it.scheme}
                        </a>
                      ) : (
                        it.scheme
                      )}
                      {it.suffix}
                    </h3>
                  </div>
                </div>
                <span className="scm-n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <dl className="scm-specs">
                <div className="scm-spec">
                  <dt>{columns[1]}</dt>
                  <dd>{it.suits}</dd>
                </div>
                <div className="scm-spec">
                  <dt>{columns[2]}</dt>
                  <dd>{it.support}</dd>
                </div>
                <div className="scm-spec scm-status">
                  <dt>{columns[3]}</dt>
                  <dd>{it.status}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5c · Unit Focus Matrix ---------- */

export function UnitMatrix({ data }: { data: ServicePageData }) {
  if (!data.unitMatrix) return null;
  const { heading, split, columns, items } = data.unitMatrix;
  const hasLinks = items.some((it) => Array.isArray(it.focus));
  return (
    <section className="sv-units">
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 4} /></div>
        <table className="sr-only">
          <thead><tr><th>{columns[0]}</th><th>{columns[1]}</th></tr></thead>
          <tbody>{items.map((it) => <tr key={it.unit}><td>{it.unit}</td><td>{plainRich(it.focus)}</td></tr>)}</tbody>
        </table>
        <div className={`uf-grid${items.length === 5 ? " five" : ""}`} aria-hidden={hasLinks ? undefined : true}>
          {items.map((it, i) => (
            <Reveal as="article" key={it.unit} delay={(i % 3) * 0.06} className="uf-card">
              <div className="uf-top" aria-hidden>
                <span className="uf-icon"><Motif name={it.icon} size={20} strokeWidth={1.9} /></span>
                <span className="uf-n">0{i + 1}</span>
              </div>
              <small className="uf-kicker">{columns[0]}</small>
              <h3>{it.unit}</h3>
              <div className="uf-focus">
                <small className="uf-kicker">{columns[1]}</small>
                <p>{typeof it.focus === "string" ? it.focus : <RichText parts={it.focus} />}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5c · Plant Setup Links ---------- */

export function PlantLinks({ data }: { data: ServicePageData }) {
  if (!data.plantLinks) return null;
  return (
    <section className="sv-plantlinks">
      <div className="wrap">
        <div className="section-head"><Title text={data.plantLinks.heading} split={data.plantLinks.split ?? 2} /></div>
        <div className="plk-grid">
          {data.plantLinks.items.map((it, i) => {
            const svc = services[it.to];
            return (
              <Reveal key={it.title} delay={(i % 3) * 0.06} className="plk-item">
                <ServiceLink to={it.to} className="plk-card">
                  <div className="plk-photo">
                    <img className="fill-img" src={it.img} alt={it.alt} loading="lazy" />
                    <span className="plk-badge">0{i + 1}</span>
                    <span className="plk-icon"><Motif name={svc.icon} size={20} strokeWidth={2} /></span>
                  </div>
                  <div className="plk-body">
                    <h3>{it.prefix ? `${it.prefix}${it.title}` : it.title}</h3>
                    <span className="plk-foot">
                      {svc.live ? "Explore unit setup" : "Ask about this"} <Arrow />
                    </span>
                  </div>
                </ServiceLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- S5d · Funding Routes ---------- */

export function FundingRoutes({ data }: { data: ServicePageData }) {
  if (!data.fundingRoutes) return null;
  const { heading, split, intro, items, footer } = data.fundingRoutes;
  return (
    <section className="sv-funding">
      <div className="wrap">
        <div className={`section-head${intro ? " split" : ""}`}>
          <Title text={heading} split={split ?? 3} />
          {intro && <Reveal delay={0.1}><p>{intro}</p></Reveal>}
        </div>
        <div className="fn-grid">
          {items.map((it, i) => (
            <Reveal as="article" key={it.name ?? plainRich(it.text)} delay={(i % 2) * 0.07} className="fn-card">
              <div className="fn-top">
                <span className="fn-icon"><Motif name={it.icon} size={20} strokeWidth={2} /></span>
                <span className="fn-n">0{i + 1}</span>
              </div>
              {it.name && <h3>{it.name}</h3>}
              <p>{typeof it.text === "string" ? it.text : <RichText parts={it.text} />}</p>
            </Reveal>
          ))}
        </div>
        {footer && (
          <Reveal delay={0.12} className="cmp-note">
            <Motif name="leaf" size={20} strokeWidth={1.8} />
            <p><RichText parts={footer} /></p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- S5c · Decision impact prose ---------- */

export function DecisionImpact({ data }: { data: ServicePageData }) {
  if (!data.decisionImpact) return null;
  return (
    <section className="sv-decision">
      <div className="wrap decision-box">
        <Title text={data.decisionImpact.heading} split={data.decisionImpact.split ?? 4} />
        <Reveal delay={0.1}><p className="decision-text"><RichText parts={data.decisionImpact.text} /></p></Reveal>
      </div>
    </section>
  );
}

/* ---------- S5c · Investment capacity navigator ---------- */

export function Investment({ data }: { data: ServicePageData }) {
  const [active, setActive] = useState(0);
  if (!data.investment) return null;
  const { tiers, columns } = data.investment;
  const current = tiers[active] ?? tiers[0];

  return (
    <section className="sv-invest">
      <div className="wrap">
        <table className="sr-only">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{tiers.map((t) => <tr key={t.range}><td>{t.range}</td><td>{t.ops}</td><td>{t.who}</td></tr>)}</tbody>
        </table>

        <div className="inv-grid">
          <div className="inv-panel">
            <Title text={data.investment.heading} split={data.investment.split ?? 2} />

            <div className="inv-lens">
              <div className="inv-lens-top">
                <span className="inv-lens-kicker">{columns[0]}</span>
                <span className="inv-lens-idx">0{active + 1} / 0{tiers.length}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.range}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease }}
                >
                  <strong className="inv-lens-range">{current.range}</strong>
                  <div className="inv-meter" aria-hidden>
                    {tiers.map((t, mi) => (
                      <span
                        key={t.range}
                        className={`inv-seg${mi <= active ? " on" : ""}`}
                        style={{ height: `${8 + mi * 6}px` }}
                      />
                    ))}
                  </div>
                  <div className="inv-lens-meta">
                    <small>{columns[2]}</small>
                    <p>{current.who}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <Reveal>
              <p className="fine inv-note"><RichText parts={data.investment.note} /></p>
            </Reveal>
          </div>

          <ol className="inv-tiers">
            {tiers.map((t, i) => {
              const on = i === active;
              return (
                <Reveal as="li" key={t.range} delay={0.08 * i} className={`inv-tier${on ? " on" : ""}`}>
                  <button
                    type="button"
                    className="inv-tier-btn"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <div className="inv-tier-head">
                      <div className="inv-tier-title">
                        <span className="inv-tier-n">0{i + 1}</span>
                        <strong className="inv-tier-range">{t.range}</strong>
                      </div>
                      <span className="inv-tier-bars" aria-hidden>
                        {tiers.map((b, bi) => (
                          <i key={b.range} className={bi <= i ? "lit" : undefined} />
                        ))}
                      </span>
                    </div>
                    <div className="inv-tier-cols">
                      <div>
                        <small>{columns[1]}</small>
                        <p>{t.ops}</p>
                      </div>
                      <div>
                        <small>{columns[2]}</small>
                        <p className="inv-tier-who">{t.who}</p>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- S6 · Process funnel ---------- */

export function Process({ data }: { data: ServicePageData }) {
  return (
    <section className="sv-process">
      <div className="wrap process-grid">
        <div className="process-head">
          <Title text={data.processSteps.heading} split={data.processSteps.split ?? 3} />
          {data.processSteps.note && (
            <Reveal delay={0.12}>
              <p className="process-note">{data.processSteps.note}</p>
            </Reveal>
          )}
        </div>
        <ol className="funnel">
          {data.processSteps.steps.map((s, i) => (
            <li key={s.name}>
              <Reveal delay={0.05 * i} className="funnel-text">
                <span className="funnel-n">{i + 1}</span>
                <p><strong>{s.name}:</strong> <RichText parts={s.text} /></p>
              </Reveal>
              <div className="funnel-bar-row" aria-hidden>
                <motion.span
                  className="funnel-bar"
                  style={{ width: `${s.width}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 1, delay: 0.2 + 0.08 * i, ease }}
                />
                {s.count && <span className="funnel-count">{s.count}</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- S7 · Deliverables ---------- */

export function Deliverables({ data }: { data: ServicePageData }) {
  const icon = data.deliverables.icon ?? services[data.page.key].icon;
  const label = data.deliverables.label ?? `${services[data.page.key].name} Dossier`;
  const { columns, rows, items } = data.deliverables;
  const entries = rows
    ? rows.map((r) => ({ key: r.name, name: r.name, detail: r.detail }))
    : items.map((d) => ({ key: d, name: "", detail: d }));
  return (
    <section className="sv-deliver" id="deliverables">
      <div className="wrap deliver-grid">
        <div>
          <Title text={data.deliverables.heading} split={data.deliverables.split ?? 3} />
        </div>
        {columns && rows && (
          <table className="sr-only">
            <thead><tr><th>{columns[0]}</th><th>{columns[1]}</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.detail}</td></tr>)}</tbody>
          </table>
        )}
        <Reveal className="dossier">
          <div className="sheet back" aria-hidden />
          <div className="sheet back2" aria-hidden />
          <div className="sheet">
            <div className="sheet-head" aria-hidden>
              <Motif name={icon} size={22} strokeWidth={2} />
              <span>{label}</span>
              <i />
            </div>
            <ul>
              {entries.map((entry, i) => (
                <li key={entry.key}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <circle cx="12" cy="12" r="10.5" />
                    <motion.path d="M7 12.5l3.2 3.2L17 9" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.5, delay: 0.5 + i * 0.22 }} />
                  </svg>
                  {entry.name ? (
                    <span className="sheet-pair">
                      <strong>{entry.name}</strong>
                      <span>{entry.detail}</span>
                    </span>
                  ) : (
                    <span>{entry.detail}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- S6b/S7b · Icon Card Checklist ---------- */

function IconCardGrid({ heading, split, id, items }: { heading: string; split?: number; id?: string; items: { icon: MotifName; text: Rich | string }[] }) {
  return (
    <section className="sv-requires" id={id}>
      <div className="wrap">
        <div className="section-head"><Title text={heading} split={split ?? 3} /></div>
        <ul className="req-grid">
          {items.map((item, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 0.07} className="req-card">
              <span className="req-icon"><Motif name={item.icon} size={22} strokeWidth={2} /></span>
              <p>{typeof item.text === "string" ? item.text : <RichText parts={item.text} />}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DocumentChecklist({ data }: { data: ServicePageData }) {
  if (!data.documents) return null;
  return <IconCardGrid heading={data.documents.heading} split={data.documents.split} id={data.documents.id ?? "documents"} items={data.documents.items} />;
}

export function WhoRequires({ data }: { data: ServicePageData }) {
  if (!data.whoRequires) return null;
  return <IconCardGrid heading={data.whoRequires.heading} split={data.whoRequires.split} items={data.whoRequires.items} />;
}

/* ---------- S8 · Mid CTA ---------- */

export function MidCta({ data }: { data: ServicePageData }) {
  return (
    <section className="sv-cta">
      <div className="cta-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name="citrus" size={220} strokeWidth={0.8} className="am am1" />
          <Motif name="wheat" size={180} strokeWidth={0.8} className="am am2" />
        </div>
        <div className="wrap cta-inner">
          <p className="cta-text">
            <SplitText text={data.midCta.text} />
            {data.midCta.accent && <> <SplitText className="serif-accent" text={data.midCta.accent} delay={0.2} /></>}
          </p>
          <Reveal delay={0.3} className="cta-actions">
            {data.midCta.secondaryButton && (
              <Magnetic className="btn btn-line" href={data.midCta.secondaryHref ?? "#deliverables"}>
                {data.midCta.secondaryButton} <Arrow dir="down" />
              </Magnetic>
            )}
            <Magnetic className="btn btn-light" href="#contact">{data.midCta.button} <Arrow /></Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- S9 · Industries ---------- */

export function IndustriesServed({ data }: { data: ServicePageData }) {
  if (!data.industries) return null;
  return (
    <section className="sv-ind">
      <div className="wrap">
        <div className="section-head"><Title text={data.industries.heading} split={data.industries.split ?? 1} /></div>
        <ul className="ind-chips">
          {data.industries.items.map((it, i) => (
            <motion.li
              key={it.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.04, ease }}
            >
              <Motif name={it.icon} size={22} strokeWidth={2.2} />{it.name}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- S10 · Expertise (Interactive stage tabs) ---------- */

export function Expertise({ data }: { data: ServicePageData }) {
  const initialIndex = Math.max(
    0,
    serviceGroups.findIndex((g) => g.items.includes(data.page.key))
  );
  const [groupIdx, setGroupIdx] = useState(initialIndex);
  const activeGroup = serviceGroups[groupIdx];

  return (
    <section className="sv-expertise">
      <div className="wrap">
        <div className="section-head split">
          <Title text={data.expertise.heading} split={data.expertise.split ?? 3} />
          <Reveal delay={0.1}>
            <p><RichText parts={typeof data.expertise.text === "string" ? [data.expertise.text] : data.expertise.text} /></p>
          </Reveal>
        </div>

        <div className="exp-tabs" role="tablist" aria-label="Consulting stages">
          {serviceGroups.map((g, idx) => {
            const active = idx === groupIdx;
            return (
              <button
                key={g.label}
                type="button"
                role="tab"
                aria-selected={active}
                className={`exp-tab${active ? " on" : ""}`}
                onClick={() => setGroupIdx(idx)}
              >
                {active && <motion.span layoutId="expTabPill" className="exp-tab-bg" transition={{ duration: 0.4, ease }} />}
                <span className="exp-tab-txt">
                  <b>0{idx + 1}</b> {g.label}
                  <i>{g.items.length}</i>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.label}
            role="tabpanel"
            className="exp-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="exp-stream">
              {activeGroup.items.map((k, i) => {
                const s = services[k];
                const current = k === data.page.key;
                return (
                  <div key={k} className={`exp-card${current ? " current" : ""}`}>
                    <ServiceLink to={k} className="exp-card-link">
                      <div className="exp-card-top">
                        <span className="exp-card-icon"><Motif name={s.icon} size={26} strokeWidth={1.8} /></span>
                        <span className="exp-card-idx">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <strong>{s.name}</strong>
                      <span className="exp-card-foot">
                        {current ? "You are here" : s.live ? "View service" : "Ask about this"} {!current && <Arrow />}
                      </span>
                    </ServiceLink>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- S11 · Why us ---------- */

export function Why({ data }: { data: ServicePageData }) {
  return (
    <section className="sv-why">
      <div className="wrap why-grid">
        <div className="why-head">
          <Title text={data.why.heading} split={data.why.split ?? 2} />
        </div>
        <ul className="why-list">
          {data.why.items.map((w, i) => (
            <Reveal as="li" key={w} delay={i * 0.08}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <motion.path d="M4 12.5l5 5L20 6.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }} />
              </svg>
              <p>{w}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- S12 / S13 · shown only once verified content exists ---------- */

export function Proof({ data }: { data: ServicePageData }) {
  const caseStudies = data.caseStudies ?? [];
  const numbers = data.numbers ?? [];
  if (!caseStudies.length && !numbers.length) return null;
  return (
    <section className="sv-proof">
      <div className="wrap">
        {caseStudies.length > 0 && (
          <>
            <div className="section-head"><Title text="Relevant Projects / Case Studies" split={2} /></div>
            <div className="case-grid">
              {caseStudies.map((c) => (
                <Reveal as="article" key={c.title} className="case">
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>Client</dt><dd>{c.profile}</dd>
                    <dt>Options compared</dt><dd>{c.compared}</dd>
                    <dt>Chosen, and why</dt><dd>{c.chosen}</dd>
                    <dt>Outcome</dt><dd>{c.outcome}</dd>
                  </dl>
                </Reveal>
              ))}
            </div>
          </>
        )}
        {numbers.length > 0 && (
          <>
            <div className="section-head"><Title text="Fuelling Your Business Ambitions with Our Driving Force" split={4} /></div>
            <dl className="numbers">
              {numbers.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.value}</dd></div>)}
            </dl>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------- S15 · Related (Asymmetric Featured Card + Connected Journey Rail) ---------- */

function RelatedCardLink({ item, className, children }: { item: ServicePageData["related"]["items"][number]; className: string; children: React.ReactNode }) {
  if (item.href) return <a className={className} href={item.href}>{children}</a>;
  return <ServiceLink to={item.key!} className={className}>{children}</ServiceLink>;
}

export function Related({ data }: { data: ServicePageData }) {
  const items = data.related.items;
  if (!items.length) return null;
  const [featured, ...companions] = items;
  const featuredSvc = featured.key ? services[featured.key] : null;
  const featuredIcon = featured.icon ?? featuredSvc?.icon ?? "wheat";
  const featuredGroup = featured.key ? serviceGroups.find((g) => g.items.includes(featured.key!))?.label : undefined;
  const featuredLive = Boolean(featured.href || featuredSvc?.live);
  const featuredBody = featured.whyNext ?? featured.text;

  return (
    <section className="sv-related">
      <div className="wrap">
        <div className="section-head split">
          <div>
            {data.related.eyebrow && <Reveal><Eyebrow>{data.related.eyebrow}</Eyebrow></Reveal>}
            <Title text={data.related.heading} split={1} />
          </div>
          {data.related.intro && <Reveal delay={0.1}><p>{data.related.intro}</p></Reveal>}
        </div>

        <div className="rel-flow">
          <Reveal as="article" className="rel-featured">
            <RelatedCardLink item={featured} className="rel-feat-link">
              <div className="rel-feat-media">
                <img className="fill-img" src={featured.img} alt={featured.alt} loading="lazy" />
                <span className="rel-feat-step">01 · {featured.stage ?? featuredGroup ?? "Related"}</span>
                <span className="rel-feat-motif">
                  <Motif name={featuredIcon} size={24} strokeWidth={2} />
                </span>
              </div>
              <div className="rel-feat-body">
                <h3>{featured.label ?? featuredSvc?.name}</h3>
                {featuredBody && <p>{featuredBody}</p>}
                <span className="rel-feat-action">
                  {featuredLive ? "Explore this service" : "Ask about this service"} <Arrow />
                </span>
              </div>
            </RelatedCardLink>
          </Reveal>

          <div className="rel-rail">
            <div className="rel-rail-line" aria-hidden />
            {companions.map((r, i) => {
              const svc = r.key ? services[r.key] : null;
              const icon = r.icon ?? svc?.icon ?? "wheat";
              const grp = r.key ? serviceGroups.find((g) => g.items.includes(r.key!))?.label : undefined;
              const isLive = Boolean(r.href || svc?.live);
              const title = r.label ?? svc?.name ?? "";
              const body = r.whyNext ?? r.text;
              return (
                <Reveal as="article" key={r.key ?? title} delay={0.12 + i * 0.08} className="rel-step">
                  <span className="rel-step-dot" aria-hidden>0{i + 2}</span>
                  <RelatedCardLink item={r} className="rel-step-card">
                    <div className="rel-step-thumb">
                      <img className="fill-img" src={r.img} alt={r.alt} loading="lazy" />
                    </div>
                    <div className="rel-step-body">
                      <span className="rel-step-tag">
                        <Motif name={icon} size={14} strokeWidth={2.1} />
                        {r.stage ?? grp ?? "Service"}
                      </span>
                      <h3>{title}</h3>
                      {body && <p>{body}</p>}
                    </div>
                    <span className="rel-step-arrow" aria-label={isLive ? "View service" : "Ask about this"}>
                      <Arrow />
                    </span>
                  </RelatedCardLink>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Full Service Page Template ---------- */

export function ServicePageView({ data, heroVisual }: { data: ServicePageData; heroVisual?: React.ReactNode }) {
  const whoAfter = Boolean(data.who?.afterDeliverables);
  const docsBefore = Boolean(data.documents?.beforeProcess);
  const factorsAfter = Boolean(data.factors?.afterUnitMatrix);
  const impactAfter = Boolean(data.decisionImpact?.afterProcess);
  const cmpAfterFunding = Boolean(data.comparison?.afterFundingRoutes);
  const calloutBeforeTech = Boolean(data.categoryCallout?.beforeTechMatrix);
  const matrixBeforeTech = Boolean(data.processMatrix?.beforeTechMatrix);
  const factorsBeforeTech = Boolean(data.factors?.beforeTechMatrix);
  return (
    <>
      <ServiceHero data={data} heroVisual={heroVisual} />
      <HeroNotice data={data} />
      <Clients data={data} />
      <Intro data={data} />
      {!whoAfter && <Who data={data} />}
      <Definition data={data} />
      <ResponsibilitySplit data={data} />
      <RouteMatrix data={data} />
      <CropMatrix data={data} />
      <Categories data={data} />
      {calloutBeforeTech && <CalloutBlock block={data.categoryCallout} />}
      {matrixBeforeTech && <ProcessMatrix data={data} />}
      {factorsBeforeTech && <Factors data={data} />}
      <TechMatrix data={data} />
      {!matrixBeforeTech && <ProcessMatrix data={data} />}
      {!calloutBeforeTech && <CalloutBlock block={data.categoryCallout} />}
      <SchemeMatrix data={data} />
      {!factorsAfter && !factorsBeforeTech && <Factors data={data} />}
      <ComponentCards data={data} />
      <ReportChapters data={data} />
      <UnitMatrix data={data} />
      {factorsAfter && <Factors data={data} />}
      <CalloutBlock block={data.complianceCallout} />
      {!cmpAfterFunding && <Comparison data={data} />}
      <PartnerServices data={data} />
      <PlantLinks data={data} />
      <FundingRoutes data={data} />
      {cmpAfterFunding && <Comparison data={data} />}
      {!impactAfter && <DecisionImpact data={data} />}
      <Investment data={data} />
      {docsBefore && <DocumentChecklist data={data} />}
      <Process data={data} />
      {!docsBefore && <DocumentChecklist data={data} />}
      {impactAfter && <DecisionImpact data={data} />}
      <Deliverables data={data} />
      {whoAfter && <Who data={data} />}
      <WhoRequires data={data} />
      <MidCta data={data} />
      <IndustriesServed data={data} />
      <Expertise data={data} />
      <Why data={data} />
      <Proof data={data} />
      <Faq
        items={data.faqs.items}
        eyebrow={data.faqs.eyebrow ?? ""}
        title={data.faqs.title ?? ["Frequently Asked", "Questions"]}
        text=""
      />
      <Related data={data} />
      <ServiceForm
        service={data.page.key}
        copy={{
          eyebrow: data.form.eyebrow ?? "",
          title: data.form.title ?? ["Discuss Your", "Requirement"],
          text: data.form.text,
          button: data.form.button ?? data.form.heading,
          replyNote: data.form.replyNote,
          stages: data.form.stages,
          investment: data.form.investment,
          timeline: data.form.timeline,
          noteLabel: data.form.noteLabel ?? "Short note",
        }}
      />
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "motion/react";
import * as C from "@/lib/consultants/food";
import { consultants, contact, pageHref, services, type ConsultantKey } from "@/lib/site";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { RichText, ServiceLink } from "../service/Sections";

/* ---------- helpers ---------- */

/** Preselect an industry segment in the enquiry form. */
const askSegment = (i: number) =>
  window.dispatchEvent(new CustomEvent("c2ex:service", { detail: C.segments.formOptions[i] }));

/** Link to a segment page once it is live; until then, open the form with that segment chosen. */
function SegmentLink({ to, i, children, className }: { to: ConsultantKey; i: number; children: React.ReactNode; className?: string }) {
  const c = consultants[to];
  return c.live
    ? <a className={className} href={pageHref(c.path)}>{children}</a>
    : <a className={className} href="#contact" onClick={() => askSegment(i)}>{children}</a>;
}

function Title({ text, split, as: Tag = "h2" }: { text: string; split: number; as?: "h2" }) {
  const w = text.split(" ");
  return (
    <Tag>
      <SplitText text={w.slice(0, split).join(" ")} />{" "}
      <SplitText className="serif-accent" text={w.slice(split).join(" ")} delay={0.15} />
    </Tag>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

const HERO_CONSULTANTS: ConsultantKey[] = [
  "processing",
  "beverage",
  "beverageNpd",
  "beverageFormulation",
  "beveragePlant",
  "dairy",
  "nutraceutical",
  "essentialOil",
  "agro",
];

const SPECIALIST_PRACTICES: {
  key: Extract<ConsultantKey, "beverageNpd" | "beverageFormulation" | "beveragePlant">;
  text: string;
}[] = [
  {
    key: "beverageNpd",
    text: "Full concept-to-production journey covering prototypes, sensory trials, shelf life and scale-up for startups and manufacturers.",
  },
  {
    key: "beverageFormulation",
    text: "Ingredient selection, new recipes, sugar-reduced or clean-label reformulation and benchmark reverse formulation.",
  },
  {
    key: "beveragePlant",
    text: "Capacity planning, bottling and processing lines, utilities, feasibility, bankable DPR and execution until trials.",
  },
];

/* ---------- 1 · Hero ---------- */

/** Hero illustration: one team (three disciplines) carrying a project through four steps. Cycles on its own; click a step to jump. */
function TeamBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const steps = C.heroArt.steps;

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % steps.length), 3200);
    return () => clearTimeout(t);
  }, [inView, paused, step, steps.length]);

  const s = steps[step];
  return (
    <div className="tb" ref={ref} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="tb-team" aria-label="One team">
        {C.heroArt.team.map((t, i) => (
          <motion.span key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 + i * 0.12, ease }}>
            {t}
          </motion.span>
        ))}
        <svg className="tb-join" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M30 2 C 30 14, 150 8, 150 16 M150 16 C 150 8, 270 14, 270 2 M150 2 V16" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1.2, ease }} />
        </svg>
      </div>

      <div className="tb-photo">
        <AnimatePresence initial={false}>
          <motion.img
            key={s.img}
            className="fill-img"
            src={s.img}
            alt={s.alt}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease }}
          />
        </AnimatePresence>
        <div className="tb-caption">
          <span className="tb-n">{pad(step + 1)}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.strong key={s.label} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.45, ease }}>
              {s.label}
            </motion.strong>
          </AnimatePresence>
        </div>
      </div>

      <ol className="tb-steps">
        {steps.map((t, i) => (
          <li key={t.label} className={i === step ? "on" : i < step ? "done" : ""}>
            <button type="button" onClick={() => setStep(i)} aria-pressed={i === step}>
              <Motif name={t.icon} size={22} strokeWidth={2.2} />
              <span>{t.label}</span>
              <i className="tb-track">
                {i === step && (paused
                  ? <i className="full" />
                  : <motion.i key={step} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.2, ease: "linear" }} />)}
              </i>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero() {
  return (
    <section className="sv-hero fc-hero">
      <div className="wrap">
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <ol>
            <li><a href={pageHref("")}>{C.page.breadcrumb[0]}</a></li>
            <li><span aria-current="page">{C.page.breadcrumb[1]}</span></li>
          </ol>
        </motion.nav>
        <div className="sv-hero-grid">
          <div>
            <Reveal><Eyebrow>{C.hero.eyebrow}<span className="fc-eyebrow-tail"> · {C.hero.eyebrowTail}</span></Eyebrow></Reveal>
            <h1>
              <span className="h1-line"><SplitText text={C.hero.h1.top} delay={0.1} /></span>
              <span className="h1-line"><SplitText className="serif-accent" text={C.hero.h1.accent} delay={0.3} /></span>
              <span className="h1-line"><SplitText text={C.hero.h1.tail} delay={0.5} /></span>
            </h1>
            <Reveal delay={0.4}><p className="sv-sub">{C.hero.text}</p></Reveal>
            <Reveal delay={0.55} className="hero-actions">
              <Magnetic className="btn btn-dark" href="#contact">{C.hero.primary} <Arrow /></Magnetic>
              <Magnetic className="btn btn-line" href={contact.whatsapp} target="_blank" rel="noopener">{C.hero.secondary} <Arrow /></Magnetic>
            </Reveal>
            <Reveal delay={0.7}>
              <ul className="fc-hero-segs" aria-label="All consultant pages covered">
                {HERO_CONSULTANTS.map((k) => {
                  const c = consultants[k];
                  return (
                    <li key={k}>
                      <a href={c.live ? pageHref(c.path) : "#segments"}>
                        <Motif name={c.icon} size={17} strokeWidth={2.2} />
                        <span>{c.name.replace(" Consultants", "")}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
          <motion.div className="sv-hero-art" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3, ease }}>
            <DrawMotif name="wheat" size={150} strokeWidth={1} className="ha ha1" delay={0.8} />
            <DrawMotif name="bottle" size={96} strokeWidth={1.1} className="ha ha2" delay={1.1} />
            <DrawMotif name="jar" size={110} strokeWidth={1} className="ha ha3" delay={1.3} />
            <TeamBoard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2 · Scope ---------- */

export function Scope() {
  return (
    <section className="fc-scope">
      <div className="wrap">
        <div className="section-head split">
          <Title text={C.scope.heading} split={3} />
          <Reveal delay={0.1}><p className="fc-lead">{C.scope.lead}</p></Reveal>
        </div>

        <ol className="stage-track">
          <svg className="stage-line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden>
            <motion.path d="M0 10 C 160 2, 330 18, 500 10 S 840 2, 1000 10" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }} />
          </svg>
          {C.scope.stages.map((st, i) => (
            <Reveal as="li" key={st.when} delay={0.15 + i * 0.15} className="stage">
              <span className="stage-dot" aria-hidden />
              <div className="stage-top">
                <span className="stage-n">{pad(i + 1)}</span>
                <DrawMotif name={st.icon} size={46} strokeWidth={1.3} delay={0.4 + i * 0.15} />
              </div>
              <p className="stage-need"><span className="stage-when">{st.when},</span> you need {st.need}</p>
              <p className="stage-covers"><small>C2Ex covers</small>{st.covers}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="fc-scope-body">
          <p><RichText parts={C.scope.body} /></p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 3 · Audience ---------- */

export function Audience() {
  return (
    <section className="fc-aud">
      <div className="wrap fc-aud-grid">
        <div className="fc-aud-head">
          <Title text={C.audience.heading} split={2} />
          <Reveal delay={0.1}><p>{C.audience.intro}</p></Reveal>
          <Reveal delay={0.2} className="fc-aud-photo">
            <img className="fill-img" src={C.audience.img} alt="" loading="lazy" />
            <DrawMotif name="leaf" size={70} strokeWidth={1.2} className="fc-aud-motif" delay={0.6} />
          </Reveal>
        </div>
        <div>
          <ul className="aud-list">
            {C.audience.items.map((a, i) => (
              <Reveal as="li" key={a.who} delay={i * 0.06} className="aud">
                <span className="aud-icon"><DrawMotif name={a.icon} size={34} strokeWidth={1.6} delay={0.2 + i * 0.08} /></span>
                <p><strong>{a.who}</strong> {a.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="aud-outro">
            <p>{C.audience.outro} <a className="in-link" href="#contact">{C.audience.outroLink}</a> {C.audience.outroTail}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · Industry segments ---------- */

export function Segments() {
  return (
    <section className="fc-segs" id="segments">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <Reveal><Eyebrow>Six segments</Eyebrow></Reveal>
            <Title text={C.segments.heading} split={2} />
          </div>
          <Reveal delay={0.1}><p>{C.segments.intro}</p></Reveal>
        </div>
        <div className="seg-grid">
          {C.segments.items.map((s, i) => {
            const c = consultants[s.key];
            return (
              <Reveal as="article" key={s.key} delay={(i % 3) * 0.08} className="seg">
                <SegmentLink to={s.key} i={i} className="seg-link">
                  <div className="seg-photo">
                    <img className="fill-img" src={s.img} alt={s.alt} loading="lazy" decoding="async" />
                    <span className="seg-num">{pad(i + 1)}</span>
                  </div>
                  <div className="seg-body">
                    <span className="seg-icon"><Motif name={c.icon} size={24} strokeWidth={2} /></span>
                    <h3>{c.name}</h3>
                    <ul className="seg-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <p>{s.text}</p>
                    <span className="seg-foot">{c.live ? `See ${s.link}` : `Ask our ${s.link}`} <Arrow /></span>
                  </div>
                </SegmentLink>
              </Reveal>
            );
          })}
        </div>
        <div className="seg-sub">
          <div className="seg-sub-head">
            <Eyebrow>Beverage Specialist Pages · 3 Dedicated Hubs</Eyebrow>
            <span>For beverage brands that already know the specific stage they need.</span>
          </div>
          <div className="seg-sub-grid">
            {SPECIALIST_PRACTICES.map((sp, i) => {
              const c = consultants[sp.key];
              return (
                <Reveal as="article" key={sp.key} delay={i * 0.06} className="seg-spec">
                  <a href={c.live ? pageHref(c.path) : "#contact"} className="seg-spec-link">
                    <div className="seg-spec-top">
                      <span className="seg-spec-icon">
                        <Motif name={c.icon} size={20} strokeWidth={1.9} />
                      </span>
                      <span className="seg-spec-n">{pad(C.segments.items.length + i + 1)}</span>
                    </div>
                    <h3>{c.name}</h3>
                    <p>{sp.text}</p>
                    <span className="seg-foot">See {c.name.toLowerCase()} <Arrow /></span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5 · Capabilities table ---------- */

export function Capabilities() {
  const { columns, rows, labels } = C.capabilities;
  const total = Object.keys(services).length;
  return (
    <section className="fc-caps">
      <div className="wrap">
        <div className="section-head split">
          <Title text={C.capabilities.heading} split={2} />
          <Reveal delay={0.1} className="caps-count">
            <span className="caps-big" aria-hidden>{total}</span>
            <p>{C.capabilities.intro}</p>
          </Reveal>
        </div>
        <ol className="lc">
          {rows.map((r, i) => (
            <Reveal as="li" key={r.stage} delay={i * 0.09} className="lc-card">
              <div className="lc-top">
                <span className="lc-icon"><Motif name={r.icon} size={28} strokeWidth={1.7} /></span>
                <span className="lc-n" aria-hidden>{pad(i + 1)}</span>
              </div>
              <h3 className="lc-stage">{r.stage}</h3>
              <p className="lc-decide"><span className="lc-label">{columns[1]}</span>{r.decide}</p>
              <ul className="lc-svcs" aria-label={`${columns[2]}: ${r.stage}`}>
                {r.services.map((k) => (
                  <li key={k}>
                    <ServiceLink to={k} className="lc-svc"><span>{labels[k] ?? services[k].name}</span> <Arrow /></ServiceLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
        <Reveal className="lc-extra">
          <p className="fine caps-note">{C.capabilities.note}</p>
          <ul className="lc-chips">
            {C.capabilities.specialist.map((k) => (
              <li key={k}><ServiceLink to={k} className="caps-pill">{services[k].name} <Arrow /></ServiceLink></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 6 · Process ---------- */

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section className="fc-proc">
      <div className="wrap">
        <div className="section-head split">
          <Title text={C.process.heading} split={2} />
          <Reveal delay={0.1}><p>{C.process.intro}</p></Reveal>
        </div>
        <ol className="proc" ref={ref}>
          <span className="proc-rail" aria-hidden><motion.span className="proc-fill" style={{ scaleX: fill }} /></span>
          <span className="proc-rail v" aria-hidden><motion.span className="proc-fill" style={{ scaleY: fill }} /></span>
          {C.process.steps.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.1} className="proc-step">
              <span className="proc-n">{i + 1}</span>
              <h3>{s.name}</h3>
              <p><span className="sr-only">{s.name}: </span>{s.text.charAt(0).toUpperCase() + s.text.slice(1)}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal><p className="proc-outro"><DrawMotif name="crate" size={30} strokeWidth={1.8} /> {C.process.outro}</p></Reveal>
      </div>
    </section>
  );
}

/* ---------- 7 · Trust ---------- */

export function Trust() {
  return (
    <section className="fc-trust">
      <div className="trust-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name="citrus" size={240} strokeWidth={0.8} className="am am1" />
          <Motif name="wheat" size={200} strokeWidth={0.8} className="am am2" />
        </div>
        <div className="wrap">
          <div className="trust-head">
            <Reveal><Eyebrow light>Why C2Ex</Eyebrow></Reveal>
            <Title text={C.trust.heading} split={3} />
          </div>
          <ul className="trust-grid">
            {C.trust.items.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.1} className="trust">
                <span className="trust-n">{pad(i + 1)}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                {i === 2 && (
                  <ul className="trust-schemes" aria-hidden>
                    {C.trust.schemes.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                )}
              </Reveal>
            ))}
          </ul>
          {C.trust.proof.length > 0 && (
            <div className="trust-proof">
              <h3>{C.trust.proofTitle}</h3>
              <dl>{C.trust.proof.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.value}</dd></div>)}</dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

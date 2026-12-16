"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { ConsultantPageData } from "@/lib/consultants/types";
import { consultants, contact, pageHref } from "@/lib/site";
import ClientLogosSection from "../ClientLogos";
import { Faq } from "../Closing";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "../motion";
import { ConsultantLink, RichText, ServiceLink } from "../ServiceLinks";
import ServiceForm from "../service/ServiceForm";

const pad = (n: number) => String(n).padStart(2, "0");

function SplitHeading({ text, split }: { text: string; split?: number }) {
  const words = text.split(" ");
  const idx = split ?? Math.max(1, Math.ceil(words.length / 2));
  const head = words.slice(0, idx).join(" ");
  const tail = words.slice(idx).join(" ");
  return (
    <h2>
      <SplitText text={head} />
      {tail && (
        <>
          {" "}
          <SplitText className="serif-accent" text={tail} delay={0.15} />
        </>
      )}
    </h2>
  );
}

/* ---------- 1 · Panoramic Editorial Hero ---------- */

function ConHero({
  data,
  heroVisual,
}: {
  data: ConsultantPageData;
  heroVisual: ReactNode;
}) {
  const { h1 } = data.hero;
  return (
    <section className="con-hero">
      <div className="wrap">
        <motion.nav
          className="crumbs"
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ol>
            <li>
              <a href={pageHref("")}>{data.page.breadcrumb[0]}</a>
            </li>
            <li>
              <a href={pageHref(consultants.food.path)}>{data.page.breadcrumb[1]}</a>
            </li>
            {data.page.parent ? (
              <>
                <li>
                  <a href={pageHref(consultants[data.page.parent].path)}>{data.page.breadcrumb[2]}</a>
                </li>
                <li>
                  <span aria-current="page">{data.page.breadcrumb[3] ?? data.page.breadcrumb[2]}</span>
                </li>
              </>
            ) : (
              <li>
                <span aria-current="page">{data.page.breadcrumb[2]}</span>
              </li>
            )}
          </ol>
        </motion.nav>

        <div className="con-masthead">
          <div className="con-masthead-main">
            <Reveal>
              <Eyebrow>{data.hero.eyebrow}</Eyebrow>
            </Reveal>
            <h1>
              <span className="h1-line">
                <SplitText text={h1.top} delay={0.1} />
              </span>
              <span className="h1-line">
                <SplitText className="serif-accent" text={h1.accent} delay={0.28} />
              </span>
              {h1.tail && (
                <span className="h1-line">
                  <SplitText text={h1.tail} delay={0.44} />
                </span>
              )}
            </h1>
          </div>

          <Reveal delay={0.35} className="con-masthead-side">
            <p className="con-hero-copy">{data.hero.text}</p>
            <div className="hero-actions">
              <Magnetic className="btn btn-dark" href="#contact">
                {data.hero.primary} <Arrow />
              </Magnetic>
              <Magnetic className="btn btn-line" href={contact.whatsapp} target="_blank" rel="noopener">
                {data.hero.secondary} <Arrow />
              </Magnetic>
            </div>
            <ul className="con-hero-tags" aria-label="Sector coverage">
              {data.hero.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <motion.div
          className="con-hero-stage"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
        >
          {heroVisual}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- 2 · Scope Editorial Dossier ---------- */

function ScopeSection({ data }: { data: ConsultantPageData }) {
  return (
    <section className="con-scope">
      <div className="wrap con-scope-grid">
        <div className="con-scope-head">
          <Reveal>
            <Eyebrow>{data.scope.eyebrow ?? "Advisory Scope"}</Eyebrow>
          </Reveal>
          <SplitHeading text={data.scope.heading} split={4} />
        </div>
        <Reveal delay={0.1} className="con-scope-card">
          <p className="con-scope-lead">
            <RichText parts={data.scope.text} />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 3 · Who Needs ---------- */

function AudienceSection({ data }: { data: ConsultantPageData }) {
  return (
    <section className="fc-aud con-aud">
      <div className="wrap fc-aud-grid">
        <div className="fc-aud-head">
          <SplitHeading text={data.audience.heading} split={2} />
          <Reveal delay={0.18} className="fc-aud-photo">
            <img className="fill-img" src={data.audience.img} alt={data.audience.imgAlt} loading="lazy" />
            <DrawMotif name={data.audience.motif} size={70} strokeWidth={1.2} className="fc-aud-motif" delay={0.5} />
          </Reveal>
        </div>
        <div>
          <ul className="aud-list">
            {data.audience.items.map((a, i) => (
              <Reveal as="li" key={a.who} delay={i * 0.06} className="aud">
                <span className="aud-icon">
                  <DrawMotif name={a.icon} size={32} strokeWidth={1.6} delay={0.15 + i * 0.07} />
                </span>
                <p>
                  <strong>{a.who}</strong>{" "}
                  {typeof a.text === "string" ? a.text : <RichText parts={a.text} />}
                </p>
              </Reveal>
            ))}
          </ul>
          {data.audience.outro && (
            <Reveal className="aud-outro">
              <p>{data.audience.outro}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · Advisory Pillars (3-col equal OR 2 + 1 Bento) ---------- */

function PillarsSection({ data }: { data: ConsultantPageData }) {
  const hasSubItems = data.pillars.items.some((i) => Boolean(i.subItems && i.subItems.length > 0));
  const gridClass = data.pillars.singleCol
    ? "con-pillar-grid con-pillar-grid--single"
    : !hasSubItems && data.pillars.items.length === 3
      ? "con-pillar-grid con-pillar-grid--three"
      : "con-pillar-grid";
  return (
    <section className="con-pillars">
      <div className="wrap">
        <div className={`section-head${data.pillars.intro ? " split" : ""}`}>
          <div>
            <Reveal>
              <Eyebrow>{data.pillars.eyebrow ?? "Core Advisory Areas"}</Eyebrow>
            </Reveal>
            <SplitHeading text={data.pillars.heading} split={3} />
          </div>
          {data.pillars.intro && (
            <Reveal delay={0.12}>
              <p>{data.pillars.intro}</p>
            </Reveal>
          )}
        </div>

        <div className={gridClass}>
          {data.pillars.items.map((item, i) => {
            const hasSub = Boolean(item.subItems && item.subItems.length > 0);
            return (
              <Reveal
                as="article"
                key={item.title}
                delay={i * 0.08}
                className={`con-pillar${hasSub ? " con-pillar--wide" : ""}`}
              >
                <div className="con-pillar-top">
                  <span className="con-pillar-n">{pad(i + 1)}</span>
                  <span className="con-pillar-icon">
                    <Motif name={item.icon} size={24} strokeWidth={1.8} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                {item.text.length > 0 && (
                  <p className="con-pillar-copy">
                    <RichText parts={item.text} />
                  </p>
                )}
                {hasSub && (
                  <div className={`con-subgrid${item.subItems!.length === 3 ? " con-subgrid--three" : item.subItems!.length === 1 ? " con-subgrid--one" : ""}`}>
                    {item.subItems!.map((sub, si) => (
                      <div key={sub.title} className="con-subcard">
                        <span className="con-sub-idx">{pad(i + 1)}.{si + 1}</span>
                        <h4>{sub.title}</h4>
                        <p>
                          <RichText parts={sub.text} />
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5 · Dark Night Challenges OR Categories Band ---------- */

function ChallengesBand({ data }: { data: ConsultantPageData }) {
  if (!data.challenges) return null;
  const challenges = data.challenges;
  return (
    <section className="con-challenges">
      <div className="trust-band con-night-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name="factory" size={240} strokeWidth={0.8} className="am am1" />
          <Motif name="gear" size={200} strokeWidth={0.8} className="am am2" />
        </div>
        <div className="wrap">
          <div className="trust-head">
            <Reveal>
              <Eyebrow light>{challenges.eyebrow ?? "What Goes Wrong Early"}</Eyebrow>
            </Reveal>
            <SplitHeading text={challenges.heading} split={3} />
          </div>
          <ol className="con-ch-grid">
            {challenges.items.map((ch, i) => (
              <Reveal as="li" key={ch.title} delay={i * 0.08} className="con-ch-card">
                <span className="trust-n">{pad(i + 1)}</span>
                <h3>{ch.title}</h3>
                <p>
                  <RichText parts={ch.text} />
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function CategoriesBand({ data }: { data: ConsultantPageData }) {
  if (!data.categories) return null;
  const cats = data.categories;
  return (
    <section className="con-challenges">
      <div className="trust-band con-night-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name={cats.motif ?? "bottle"} size={240} strokeWidth={0.8} className="am am1" />
          <Motif name="cup" size={200} strokeWidth={0.8} className="am am2" />
        </div>
        <div className="wrap">
          <div className={`trust-head${cats.intro ? " con-band-head" : ""}`}>
            <div>
              <Reveal>
                <Eyebrow light>{cats.eyebrow ?? "Categories Covered"}</Eyebrow>
              </Reveal>
              <SplitHeading text={cats.heading} split={3} />
            </div>
            {cats.intro && (
              <Reveal delay={0.1}>
                <p className="con-band-intro">{cats.intro}</p>
              </Reveal>
            )}
          </div>
          <div className="con-cat-grid">
            {cats.items.map((cat, i) => (
              <Reveal as="article" key={cat.title} delay={i * 0.08} className="con-ch-card con-cat-card">
                <div className="con-cat-top">
                  <span className="trust-n">{pad(i + 1)}</span>
                  <span className="con-cat-icon">
                    <Motif name={cat.icon} size={22} strokeWidth={1.7} />
                  </span>
                </div>
                <h4>{cat.title}</h4>
                <p>
                  <RichText parts={cat.text} />
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ConsiderationsBand({ data }: { data: ConsultantPageData }) {
  if (!data.considerations) return null;
  const cons = data.considerations;
  return (
    <section className="con-challenges">
      <div className="trust-band con-night-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name={cons.motif ?? "bottle"} size={240} strokeWidth={0.8} className="am am1" />
          <Motif name="flask" size={200} strokeWidth={0.8} className="am am2" />
        </div>
        <div className="wrap con-night-split">
          <div className="con-night-head">
            <Reveal>
              <Eyebrow light>{cons.eyebrow ?? "What Decides Outcome"}</Eyebrow>
            </Reveal>
            <SplitHeading text={cons.heading} split={3} />
          </div>
          <ol className="con-night-list">
            {cons.items.map((c, i) => (
              <Reveal as="li" key={c.label} delay={i * 0.04} className="con-night-row">
                <span className="con-night-n">{pad(i + 1)}</span>
                <p>
                  <strong>{c.label}:</strong> <RichText parts={c.text} />
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6 · Horizontal Timeline Process OR Deliverables Checklist ---------- */

function ProcessTimeline({ data }: { data: ConsultantPageData }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  if (!data.process) return null;
  const proc = data.process;
  const isSix = proc.steps.length === 6;

  return (
    <section className="fc-proc con-proc">
      <div className="wrap">
        <div className={`section-head${proc.intro ? " split" : ""}`}>
          <SplitHeading text={proc.heading} split={3} />
          {proc.intro && (
            <Reveal delay={0.1}>
              <p>{proc.intro}</p>
            </Reveal>
          )}
        </div>
        <ol className={`proc${isSix ? " proc--six" : ""}`} ref={ref}>
          <span className="proc-rail" aria-hidden>
            <motion.span className="proc-fill" style={{ scaleX: fill }} />
          </span>
          <span className="proc-rail v" aria-hidden>
            <motion.span className="proc-fill" style={{ scaleY: fill }} />
          </span>
          {proc.steps.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.09} className="proc-step">
              <span className="proc-n">{i + 1}</span>
              <h3>{s.name}</h3>
              <p>
                <span className="sr-only">{s.name}: </span>
                <RichText parts={s.text} />
              </p>
            </Reveal>
          ))}
        </ol>
        {proc.outro && (
          <Reveal>
            <p className="proc-outro">
              <DrawMotif name="crate" size={30} strokeWidth={1.8} /> {proc.outro}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function DeliverablesSection({ data }: { data: ConsultantPageData }) {
  if (!data.deliverables) return null;
  const deliv = data.deliverables;
  return (
    <section className="con-deliv">
      <div className="wrap">
        <div className={`section-head${deliv.intro ? " split" : ""}`}>
          <div>
            <Reveal>
              <Eyebrow>{deliv.eyebrow ?? "What You Receive"}</Eyebrow>
            </Reveal>
            <SplitHeading text={deliv.heading} split={2} />
          </div>
          {deliv.intro && (
            <Reveal delay={0.1}>
              <p>{deliv.intro}</p>
            </Reveal>
          )}
        </div>
        <ol className="con-deliv-grid">
          {deliv.items.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.04} className="con-deliv-item">
              <span className="con-deliv-n">{pad(i + 1)}</span>
              <p>{item}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 7 · Services Offered & Adjacent Practice Hubs ---------- */

function ServicesDirectory({ data }: { data: ConsultantPageData }) {
  const { rows, pills, alsoSee, afterNote } = data.servicesDir;
  return (
    <section className="con-svc-sec">
      <div className="wrap">
        <div className={`section-head${data.servicesDir.intro ? " split" : ""}`}>
          <div>
            <Reveal>
              <Eyebrow>Service Directory</Eyebrow>
            </Reveal>
            <SplitHeading text={data.servicesDir.heading} split={3} />
          </div>
          {data.servicesDir.intro && (
            <Reveal delay={0.1}>
              <p>{data.servicesDir.intro}</p>
            </Reveal>
          )}
        </div>

        {rows && rows.length > 0 && (
          <div className="con-ledger" role="table" aria-label={data.servicesDir.heading}>
            <div className="con-ledger-head" role="row">
              <span role="columnheader">{data.servicesDir.colLeft ?? "Requirement"}</span>
              <span role="columnheader">{data.servicesDir.colRight ?? "Service"}</span>
            </div>
            {rows.map((r, i) => (
              <Reveal key={r.requirement} delay={i * 0.03} className="con-ledger-row" role="row">
                <span className="con-ledger-req" role="cell">
                  <span className="con-ledger-n">{pad(i + 1)}</span>
                  {r.requirement}
                </span>
                <span className="con-ledger-svcs" role="cell">
                  {r.services.map((s) => (
                    <ServiceLink key={s.to} to={s.to} className="caps-pill">
                      <span>{s.label}</span> <Arrow />
                    </ServiceLink>
                  ))}
                </span>
              </Reveal>
            ))}
          </div>
        )}

        {pills && pills.length > 0 && (
          <Reveal delay={0.06} className="con-svc-pills">
            {pills.map((s) => (
              <ServiceLink key={s.to} to={s.to} className="caps-pill">
                <span>{s.label}</span> <Arrow />
              </ServiceLink>
            ))}
          </Reveal>
        )}

        {alsoSee && alsoSee.length > 0 && (
          <Reveal delay={0.12} className="con-also">
            <span className="con-also-label">Also see</span>
            <div className="con-also-links">
              {alsoSee.map((item) => (
                <ConsultantLink key={item.key} to={item.key} className="con-also-pill">
                  <Motif name={consultants[item.key].icon} size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  <Arrow />
                </ConsultantLink>
              ))}
            </div>
          </Reveal>
        )}
        {afterNote && (
          <Reveal delay={0.12} className="con-also con-also--note">
            <p className="con-also-note">
              <RichText parts={afterNote} />
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- 8 · Trust Dossier ---------- */

function TrustSection({ data }: { data: ConsultantPageData }) {
  return (
    <section className="con-why">
      <div className="wrap">
        <Reveal className="con-why-box">
          <div className="con-why-head">
            <Eyebrow>Why C2Ex</Eyebrow>
            <SplitHeading text={data.trust.heading} split={3} />
          </div>
          <ol className="con-why-list">
            {data.trust.items.map((item, i) => (
              <li key={i}>
                <span className="con-why-n">{pad(i + 1)}</span>
                <p>{typeof item === "string" ? item : <RichText parts={item} />}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Composite View ---------- */

export function ConsultantSegmentView({
  data,
  heroVisual,
}: {
  data: ConsultantPageData;
  heroVisual: ReactNode;
}) {
  return (
    <>
      <ConHero data={data} heroVisual={heroVisual} />
      <ScopeSection data={data} />
      <ClientLogosSection variant="service" />
      <AudienceSection data={data} />
      <PillarsSection data={data} />
      <ChallengesBand data={data} />
      <CategoriesBand data={data} />
      <ConsiderationsBand data={data} />
      <ProcessTimeline data={data} />
      <DeliverablesSection data={data} />
      <ServicesDirectory data={data} />
      <TrustSection data={data} />
      <Faq
        items={data.faqs.items}
        eyebrow={data.faqs.eyebrow ?? "Questions clients ask"}
        title={data.faqs.title}
        text=""
      />
      <ServiceForm
        hideChoice={!data.form.choice}
        choice={data.form.choice}
        showCategory={data.form.showCategory ?? true}
        categoryLabel={data.form.categoryLabel}
        companyLabel={data.form.companyLabel}
        companySelect={data.form.companySelect}
        locationLabel={data.form.locationLabel}
        investmentLabel={data.form.investmentLabel}
        timelineLabel={data.form.timelineLabel}
        hideLocation={data.form.hideLocation}
        hideStage={data.form.hideStage}
        hideTimeline={data.form.hideTimeline}
        extraField={data.form.extraField}
        extraFields={data.form.extraFields}
        extraSelect={data.form.extraSelect}
        copy={{
          eyebrow: data.form.eyebrow ?? "Start a project conversation",
          title: data.form.heading,
          text: data.form.text,
          button: data.form.button,
          replyNote: data.form.replyNote,
          stages: data.form.stages,
          investment: data.form.investment,
          timeline: data.form.timeline,
          noteLabel: data.form.noteLabel,
        }}
      />
    </>
  );
}

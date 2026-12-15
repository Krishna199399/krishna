"use client";

import { motion } from "motion/react";
import { contact, pageHref, serviceGroups, services } from "@/lib/site";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText } from "../motion";
import { ServiceLink } from "./Sections";
import ClientLogosSection from "../ClientLogos";
import ServiceForm from "./ServiceForm";

export default function ServicesHub() {
  const total = Object.keys(services).length;
  const liveCount = Object.values(services).filter((s) => s.live).length;

  return (
    <>
      <section className="sv-hero">
        <div className="wrap">
          <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <ol>
              <li><a href={pageHref("")}>Home</a></li>
              <li><span aria-current="page">Services</span></li>
            </ol>
          </motion.nav>

          <div className="section-head split">
            <div>
              <Reveal><Eyebrow>All {total} C2Ex Consulting Services</Eyebrow></Reveal>
              <h1>
                <span className="h1-line"><SplitText text="From Idea Validation" delay={0.1} /></span>
                <span className="h1-line"><SplitText className="serif-accent" text="to Turnkey Execution" delay={0.3} /></span>
              </h1>
            </div>
            <Reveal delay={0.2}>
              <p className="sv-sub">
                Explore every consulting engagement across research, feasibility, product formulation, plant setup, and agri value addition.{" "}
                ({liveCount} full service page{liveCount === 1 ? "" : "s"} live now; all {total} available via direct consultation.)
              </p>
              <div className="hero-actions" style={{ marginTop: 22 }}>
                <Magnetic className="btn btn-dark" href="#contact">Discuss Your Project <Arrow /></Magnetic>
                <Magnetic className="btn btn-line" href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp an Expert <Arrow /></Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClientLogosSection variant="service" />

      <section style={{ paddingTop: 20 }}>
        <div className="wrap hub-groups">
          {serviceGroups.map((g, gi) => (
            <Reveal key={g.label} delay={gi * 0.06} className="hub-group">
              <div className="hub-group-head">
                <div>
                  <Eyebrow>Stage 0{gi + 1}</Eyebrow>
                  <h2>{g.label}</h2>
                </div>
                <span>{g.items.length} {g.items.length === 1 ? "service" : "services"}</span>
              </div>
              <div className="exp-stream">
                {g.items.map((k, i) => {
                  const s = services[k];
                  return (
                    <div key={k} className={`exp-card${s.live ? " current" : ""}`}>
                      <ServiceLink to={k} className="exp-card-link">
                        <div className="exp-card-top">
                          <span className="exp-card-icon">
                            <Motif name={s.icon} size={24} strokeWidth={1.8} />
                          </span>
                          <span className="exp-card-idx">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <strong>{s.name}</strong>
                        <span className="exp-card-foot">
                          {s.live ? "View full service page" : "Enquire about this service"} <Arrow />
                        </span>
                      </ServiceLink>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sv-cta">
        <div className="cta-band">
          <div className="approach-motifs" aria-hidden>
            <DrawMotif name="wheat" size={180} strokeWidth={0.8} className="am am2" />
          </div>
          <div className="wrap cta-inner">
            <p className="cta-text">
              <SplitText text="Not sure where to begin?" /> <SplitText className="serif-accent" text="We will map the sequence." delay={0.2} />
            </p>
            <Reveal delay={0.3}>
              <Magnetic className="btn btn-light" href="#contact">Start a Conversation <Arrow /></Magnetic>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceForm />
    </>
  );
}

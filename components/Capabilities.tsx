"use client";

import { capabilities } from "@/lib/content";
import { pageHref, services } from "@/lib/site";
import { DrawMotif, type MotifName } from "./Motifs";
import { Arrow, Eyebrow, Reveal, SplitText } from "./motion";

const ICONS: MotifName[] = ["citrus", "bowl", "flask", "gear", "factory", "leaf"];

export default function Capabilities() {
  return (
    <section className="capabilities" id="capabilities">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <Reveal><Eyebrow>How C2Ex can support the journey</Eyebrow></Reveal>
            <h2><SplitText text="Business decisions and technical decisions," /> <SplitText className="serif-accent" text="connected." delay={0.4} /></h2>
          </div>
          <Reveal delay={0.15}><p>These capability areas work together around the project requirement. The right combination depends on the sector, project stage and scope.</p></Reveal>
        </div>

        <div className="cap-grid">
          {capabilities.map((c, i) => (
            <Reveal as="article" key={c.title} className="cap" delay={(i % 3) * 0.08}>
              <div className="cap-top">
                <span className="cap-index">0{i + 1}</span>
                <span className="cap-tag">{c.tag}</span>
              </div>
              <DrawMotif name={ICONS[i]} size={52} className="cap-icon" delay={0.2 + (i % 3) * 0.1} strokeWidth={1.4} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.service && services[c.service].live
                ? <a className="cap-foot cap-link" href={pageHref(services[c.service].path)}>{c.foot} <Arrow dir="right" /></a>
                : <span className="cap-foot">{c.foot} <Arrow dir="right" /></span>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

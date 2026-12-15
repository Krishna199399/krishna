"use client";

import { motion } from "motion/react";
import { regions } from "@/lib/content";
import { Motif, type MotifName } from "./Motifs";
import { Eyebrow, Reveal, SplitText, ease } from "./motion";

/* Network illustration: four nodes connected to a centre through curved, self-drawing lines */
const NODES: { x: number; y: number; icon: MotifName }[] = [
  { x: 90, y: 70, icon: "wheat" },
  { x: 430, y: 70, icon: "bowl" },
  { x: 90, y: 330, icon: "gear" },
  { x: 430, y: 330, icon: "crate" },
];
const C = { x: 260, y: 200 };

export default function Regions() {
  return (
    <section className="regions">
      <div className="wrap region-layout">
        <Reveal className="region-map">
          <svg viewBox="0 0 520 400" className="network" role="img" aria-label="India's connected food manufacturing ecosystem">
            <circle cx={C.x} cy={C.y} r="120" className="net-ring" />
            <circle cx={C.x} cy={C.y} r="170" className="net-ring faint" />
            {NODES.map((n, i) => {
              const d = `M${C.x} ${C.y} Q ${(C.x + n.x) / 2 + (i % 2 ? 30 : -30)} ${(C.y + n.y) / 2} ${n.x} ${n.y}`;
              return (
                <g key={i}>
                  <motion.path d={d} className="net-line" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease }} />
                  <circle r="3.5" className="net-pulse">
                    <animateMotion dur={`${3.2 + i * 0.5}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              );
            })}
            <circle cx={C.x} cy={C.y} r="62" className="net-core" />
            <text x={C.x} y={C.y + 4} className="net-core-title">India</text>
            <text x={C.x} y={C.y + 24} className="net-core-sub">PRIMARY FOCUS</text>
          </svg>
          {regions.nodes.map((n, i) => (
            <motion.div key={n.title} className={`net-node nn${i + 1}`}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 1 + i * 0.12, duration: 0.7, ease }}>
              <Motif name={NODES[i].icon} size={26} strokeWidth={1.6} />
              <div><b>{n.title}</b><small>{n.text}</small></div>
            </motion.div>
          ))}
        </Reveal>

        <div className="region-copy">
          <Reveal><Eyebrow>Where C2Ex is focused</Eyebrow></Reveal>
          <h2><SplitText text="Grounded in India's food ecosystem." /> <SplitText className="serif-accent" text="Connected to wider opportunity." delay={0.3} /></h2>
          <Reveal delay={0.1}>
            <p>India is the primary market focus. Its agricultural diversity, regional processing clusters, food categories and manufacturing ecosystem create different opportunities, and different project requirements.</p>
            <p>C2Ex&apos;s work begins with understanding the product, raw material, market and manufacturing context. Selected international opportunities may be explored where requirements, delivery capability and local support align.</p>
          </Reveal>
          <div className="principles">
            {regions.principles.map((p, i) => (
              <Reveal key={p.title} className="principle" delay={0.1 + i * 0.07}>
                <b>{p.title}</b><span>{p.text}</span>
              </Reveal>
            ))}
          </div>
          <p className="small">International markets are opportunities for selective exploration, not a claim of established offices or delivery coverage.</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { pathways } from "@/lib/content";
import { Arrow, Eyebrow, Reveal, SplitText, ease } from "./motion";

export default function Pathways() {
  const [active, setActive] = useState(0);
  const p = pathways[active];

  return (
    <section className="pathways" id="solutions">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <Reveal><Eyebrow>Start with your business need</Eyebrow></Reveal>
            <h2><SplitText text="What are you looking to" /> <SplitText className="serif-accent" text="make possible?" delay={0.25} /></h2>
          </div>
          <Reveal delay={0.15}>
            <p>Every business arrives with a different ambition. You might be starting from an idea, taking an established operation into a new category, or solving a challenge on the factory floor. Choose the situation closest to yours.</p>
          </Reveal>
        </div>

        <div className="path-layout">
          <Reveal className="path-list" role="tablist" aria-label="Business situations">
            {pathways.map((item, i) => (
              <button
                key={item.title}
                role="tab"
                aria-selected={i === active}
                className={`path-item${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => window.matchMedia("(pointer: fine)").matches && setActive(i)}
              >
                {i === active && <motion.span layoutId="path-bg" className="path-bg" transition={{ duration: 0.5, ease }} />}
                <span className="path-num">0{i + 1}</span>
                <span className="path-text">
                  <strong>{item.short}</strong>
                  <small>{item.sub}</small>
                </span>
                <span className="path-arrow"><Arrow dir="right" /></span>
              </button>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="path-detail-wrap">
            <div className="path-detail" role="tabpanel" aria-live="polite">
              <div className="path-photo">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div key={p.img} className="path-photo-inner"
                    initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}>
                    <img className="fill-img" src={p.img} alt={p.title} loading="lazy" decoding="async" />
                  </motion.div>
                </AnimatePresence>
                <span className="photo-index">0{active + 1} / 0{pathways.length}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={p.title} className="path-body"
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                  <ol className="path-steps">
                    {p.steps.map((s, i) => (
                      <motion.li key={s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08, duration: 0.45, ease }}>
                        <span>{i + 1}</span>{s}
                      </motion.li>
                    ))}
                  </ol>
                  <a className="text-link" href="#contact">Talk through this requirement <Arrow /></a>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

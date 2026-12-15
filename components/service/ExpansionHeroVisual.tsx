"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

/** 5-route escalation staircase meter + live cost/time readout + S4 expansion signs strip (strictly verbatim). */
export default function ExpansionHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const matrix = data.routeMatrix;
  const items = matrix?.items ?? [];
  const signs = data.who?.items ?? [];

  useEffect(() => {
    if (!inView || paused || items.length < 2) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % items.length), 3600);
    return () => clearTimeout(t);
  }, [inView, paused, active, items.length]);

  const current = items[active];
  if (!matrix || !current) return null;

  return (
    <div
      className="ex-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="ex-meter">
        <div className="ex-bars" role="tablist" aria-label={matrix.heading}>
          {items.map((it, i) => {
            const on = i === active;
            return (
              <button
                key={it.route}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ex-tier${on ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="ex-tier-top">
                  <span className="ex-tier-n">0{i + 1}</span>
                  <span className="ex-tier-icon"><Motif name={it.icon} size={15} strokeWidth={2} /></span>
                </div>
                <strong>{it.route}</strong>
                <span className="ex-tier-track" aria-hidden>
                  <motion.span
                    className="ex-tier-fill"
                    animate={{ scaleX: it.level / 100 }}
                    transition={{ duration: 0.5, ease }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="ex-focus">
          <div className="ex-photo">
            <AnimatePresence initial={false}>
              <motion.img
                key={current.img}
                className="fill-img"
                src={current.img}
                alt={current.alt}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease }}
              />
            </AnimatePresence>
            <span className="ex-photo-count">0{active + 1} / 0{items.length}</span>
          </div>

          <div className="ex-readout">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.route}
                className="ex-readout-body"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
              >
                <div>
                  <small>{matrix.columns[1]}</small>
                  <strong>{current.fits}</strong>
                </div>
                <div className="ex-cost-cell">
                  <small>{matrix.columns[2]}</small>
                  <p><RichText parts={current.costTime} /></p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {signs.length > 0 && (
        <div className="ex-signs" aria-label={data.who?.heading}>
          {signs.map((s, i) => {
            const on = i === active % signs.length;
            return (
              <span key={typeof s.text === "string" ? s.text : i} className={`ex-sign${on ? " on" : ""}`}>
                <Motif name={s.icon} size={13} strokeWidth={2} />
                <span>{typeof s.text === "string" ? s.text : ""}</span>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

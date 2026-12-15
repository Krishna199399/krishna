"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

/** Open-canvas editorial photo + floating lens visual for Market Research (zero card-table or tab-bar box). */
export default function ResearchHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = data.categories?.items ?? [];
  const pillars = data.factors?.items ?? [];

  useEffect(() => {
    if (!inView || paused || items.length < 2) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % items.length), 3800);
    return () => clearTimeout(t);
  }, [inView, paused, active, items.length]);

  const current = items[active];
  if (!current) return null;

  return (
    <div
      className="mr-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <svg className="mr-arc" viewBox="0 0 420 90" fill="none" aria-hidden>
        <motion.path
          d="M16 74 C 120 8, 280 8, 404 52"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
        />
      </svg>

      {pillars.length > 0 && (
        <div className="mr-pillars" aria-label={data.factors?.heading}>
          {pillars.map((p, i) => (
            <motion.span
              key={p.title}
              className="mr-pillar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease }}
            >
              <Motif name={p.icon} size={15} strokeWidth={2} />
              {p.title}
            </motion.span>
          ))}
        </div>
      )}

      <div className="mr-photo-frame">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.img}
            className="fill-img"
            src={current.img}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          />
        </AnimatePresence>
        <div className="mr-photo-badge">
          <span className="mr-photo-num">{String(active + 1).padStart(2, "0")}</span>
          <span>/ {String(items.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div className="mr-lens-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.title}
            className="mr-lens-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="mr-lens-top">
              <span className="mr-lens-icon">
                <Motif name={current.icon} size={22} strokeWidth={1.9} />
              </span>
              <span className="mr-lens-eyebrow">{data.categories?.heading}</span>
            </div>
            <h3>{current.title}</h3>
            {current.text && <p><RichText parts={current.text} /></p>}
          </motion.div>
        </AnimatePresence>

        <div className="mr-switcher" role="tablist" aria-label={data.categories?.heading}>
          {items.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={item.title}
                title={item.title}
                className={`mr-dot-btn${on ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <Motif name={item.icon} size={16} strokeWidth={2} />
                <span>{String(i + 1).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

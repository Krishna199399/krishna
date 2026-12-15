"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { Arrow, ease } from "../motion";

/** Square commodity photo + vertical 7-unit selector arc + Farm-to-Commodity step chain strip (distinct from Pages 01-05). */
export default function PrimaryHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const matrix = data.processMatrix;
  const items = matrix?.items ?? [];

  useEffect(() => {
    if (!inView || paused || items.length < 2) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % items.length), 3500);
    return () => clearTimeout(t);
  }, [inView, paused, active, items.length]);

  const current = items[active];
  if (!matrix || !current) return null;

  const steps = current.steps.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <div
      className="pr-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="pr-stage">
        <div className="pr-photo-card">
          <AnimatePresence initial={false}>
            <motion.img
              key={current.img}
              className="fill-img"
              src={current.img}
              alt={current.alt}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease }}
            />
          </AnimatePresence>
          <span className="pr-photo-seal">
            <Motif name={current.icon} size={22} strokeWidth={2} />
          </span>
          <div className="pr-photo-label">
            <small>{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</small>
            <strong>{current.unit}</strong>
          </div>
        </div>

        <div className="pr-selector" role="tablist" aria-label={matrix.heading}>
          {items.map((it, i) => {
            const on = i === active;
            return (
              <button
                key={it.unit}
                type="button"
                role="tab"
                aria-selected={on}
                className={`pr-chip${on ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="pr-chip-icon"><Motif name={it.icon} size={15} strokeWidth={2} /></span>
                <span>{it.unit}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pr-chain">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.unit}
            className="pr-chain-inner"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="pr-issues">
              <small>{matrix.columns[1]}</small>
              <strong>{current.issues}</strong>
            </div>
            <div className="pr-steps-wrap">
              <small>{matrix.columns[2]}</small>
              <div className="pr-steps">
                {steps.map((s, si) => (
                  <span key={s} className="pr-step">
                    {si > 0 && <Arrow dir="right" />}
                    <b>{s}</b>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

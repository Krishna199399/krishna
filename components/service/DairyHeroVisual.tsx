"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function DairyHeroVisual({
  categories,
  processMatrix,
}: {
  categories: NonNullable<ServicePageData["categories"]>;
  processMatrix: NonNullable<ServicePageData["processMatrix"]>;
}) {
  const [tierIdx, setTierIdx] = useState(0);
  const [unitIdx, setUnitIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setTierIdx((prev) => (prev + 1) % processMatrix.items.length);
      setUnitIdx((prev) => (prev + 1) % categories.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, processMatrix.items.length, categories.items.length]);

  const activeTier = processMatrix.items[tierIdx] ?? processMatrix.items[0];
  const activeUnit = categories.items[unitIdx] ?? categories.items[0];
  if (!activeTier || !activeUnit) return null;

  return (
    <div
      className="dy-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 5-Tier Dairy Capacity & Product Scale Card (verbatim S5a table) */}
      <div className="dy-scale-card">
        <div className="dy-head">
          <small>{categories.heading}</small>
          <span className="dy-count" aria-hidden>
            0{tierIdx + 1} / 0{processMatrix.items.length}
          </span>
        </div>

        <div className="dy-ladder" role="tablist" aria-label={processMatrix.columns[0]}>
          {processMatrix.items.map((it, i) => (
            <button
              key={it.unit}
              type="button"
              role="tab"
              aria-selected={i === tierIdx}
              className={`dy-rung${i === tierIdx ? " on" : ""}`}
              onClick={() => setTierIdx(i)}
            >
              <span className="dy-rung-bar" aria-hidden>
                <span style={{ width: `${24 + i * 19}%` }} />
              </span>
              <b>{it.unit}</b>
              <small>{it.steps}</small>
            </button>
          ))}
        </div>

        <div className="dy-scale-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.unit}
              className="dy-scale-meta"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="dy-meta-row">
                <small>{processMatrix.columns[0]}</small>
                <strong>{activeTier.unit}</strong>
              </div>
              <div className="dy-meta-row">
                <small>{processMatrix.columns[1]}</small>
                <p>{activeTier.issues}</p>
              </div>
              <div className="dy-meta-pill">
                <small>{processMatrix.columns[2]}</small>
                <span>{activeTier.steps}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="dy-scale-photo">
            <AnimatePresence initial={false}>
              <motion.img
                key={activeTier.img ?? activeTier.unit}
                src={activeTier.img}
                alt={activeTier.alt ?? activeTier.unit}
                className="fill-img"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom: 2x2 Dairy Processing Line Switcher (verbatim S5a unit types) */}
      <div className="dy-unit-card">
        <div className="dy-unit-grid" role="tablist" aria-label={categories.heading}>
          {categories.items.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === unitIdx}
              className={`dy-unit-btn${i === unitIdx ? " on" : ""}`}
              onClick={() => setUnitIdx(i)}
            >
              <span className="dy-unit-ico" aria-hidden>
                <Motif name={c.icon} size={15} strokeWidth={2} />
              </span>
              <b>{c.title}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeUnit.title}
            className="dy-unit-readout"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25, ease }}
          >
            {activeUnit.text && (
              <p>
                <RichText parts={activeUnit.text} />
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

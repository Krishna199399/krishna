"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { ease } from "../motion";

export default function ShelfLifeHeroVisual({
  factors,
  comparison,
}: {
  factors: NonNullable<ServicePageData["processMatrix"]>;
  comparison: NonNullable<ServicePageData["comparison"]>;
}) {
  const [modeIdx, setModeIdx] = useState<0 | 1>(0);
  const [factorIdx, setFactorIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setFactorIdx((prev) => (prev + 1) % factors.items.length);
      setModeIdx((prev) => (prev === 0 ? 1 : 0));
    }, 5200);
    return () => clearInterval(t);
  }, [paused, factors.items.length]);

  const activeFactor = factors.items[factorIdx] ?? factors.items[0];
  const factorCols = factors.columns;
  const studyCols = comparison.columns;

  return (
    <div
      className="sl-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Binary ASLT vs Real-time Study Switcher -> 2x2 Dark Spec Matrix (verbatim S5d) */}
      <div className="sl-study-card">
        <div className="sl-study-head">
          <small>{comparison.heading}</small>
          <div className="sl-toggle" role="tablist" aria-label={comparison.heading}>
            <button
              type="button"
              role="tab"
              aria-selected={modeIdx === 0}
              className={`sl-toggle-btn${modeIdx === 0 ? " on" : ""}`}
              onClick={() => setModeIdx(0)}
            >
              {studyCols[1]}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modeIdx === 1}
              className={`sl-toggle-btn${modeIdx === 1 ? " on" : ""}`}
              onClick={() => setModeIdx(1)}
            >
              {studyCols[2]}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={modeIdx}
            className="sl-specs"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease }}
          >
            {comparison.rows.map((row) => (
              <div key={row.point} className="sl-spec">
                <small>{row.point}</small>
                <p>{modeIdx === 0 ? row.left : row.right}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Split 6-Factor Spoilage Monitor + Packaging Stage (verbatim S5a) */}
      <div className="sl-monitor">
        <div className="sl-mon-head">
          <small>{factors.heading}</small>
          <span className="sl-mon-count" aria-hidden>
            0{factorIdx + 1} / 0{factors.items.length}
          </span>
        </div>

        <div className="sl-mon-body">
          <div className="sl-factor-list" role="tablist" aria-label={factors.heading}>
            {factors.items.map((it, i) => (
              <button
                key={it.unit}
                type="button"
                role="tab"
                aria-selected={i === factorIdx}
                className={`sl-factor-btn${i === factorIdx ? " on" : ""}`}
                onClick={() => setFactorIdx(i)}
              >
                <span className="sl-f-dot" aria-hidden />
                <span className="sl-f-title">{it.unit}</span>
                <span className="sl-f-ico" aria-hidden>
                  <Motif name={it.icon} size={14} strokeWidth={2} />
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFactor.unit}
              className="sl-factor-detail"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="sl-thumb">
                <img
                  src={asset("img/1509440159596-0249088772ff.jpg")}
                  alt="Shelf-stable food packaging and baked product barrier evaluation"
                  className="fill-img"
                />
              </div>
              <dl className="sl-dl">
                <div>
                  <dt>{factorCols[1]}</dt>
                  <dd>{activeFactor.issues}</dd>
                </div>
                <div>
                  <dt>{factorCols[2]}</dt>
                  <dd>{activeFactor.steps}</dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

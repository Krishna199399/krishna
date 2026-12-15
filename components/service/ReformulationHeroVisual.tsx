"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

// Pairs each of the 6 S5 Areas of Product Improvement to its corresponding S7 deliverable row.
const AREA_TO_DELIVERABLE = [1, 0, 5, 2, 4, 3] as const;

export default function ReformulationHeroVisual({
  areas,
  deliverables,
}: {
  areas: NonNullable<ServicePageData["componentCards"]>;
  deliverables: ServicePageData["deliverables"];
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % areas.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, areas.items.length]);

  const active = areas.items[idx] ?? areas.items[0];
  const delivRows = deliverables.rows ?? [];
  const deliv = delivRows[AREA_TO_DELIVERABLE[idx] ?? 0] ?? delivRows[0];
  const delivCols = deliverables.columns ?? ["Deliverable", "What you receive"];

  return (
    <div
      className="rf-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 2x3 Tactile Reformulation Matrix + Split Photo/Detail Readout (verbatim S5) */}
      <div className="rf-matrix-card">
        <div className="rf-matrix-head">
          <small>{areas.heading}</small>
          <span className="rf-count" aria-hidden>
            0{idx + 1} / 0{areas.items.length}
          </span>
        </div>

        <div className="rf-tiles" role="tablist" aria-label={areas.heading}>
          {areas.items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`rf-tile${i === idx ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              <div className="rf-tile-top">
                <span className="rf-tile-n">0{i + 1}</span>
                <span className="rf-tile-ico" aria-hidden>
                  <Motif name={item.icon ?? "jar"} size={14} strokeWidth={2} />
                </span>
              </div>
              <b>{item.title}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.title}
            className="rf-detail-strip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="rf-thumb">
              <img
                src={asset("img/1556911220-e15b29be8c8f.jpg")}
                alt="Food formulation trial and recipe standardisation kitchen"
                className="fill-img"
              />
            </div>
            <div className="rf-detail-copy">
              <h3>{active.title}</h3>
              {active.text && (
                <p>
                  {typeof active.text === "string"
                    ? active.text
                    : <RichText parts={active.text} />}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Synchronized S7 Deliverable Verification Bar */}
      {deliv && (
        <div className="rf-validation-bar">
          <div className="rf-val-head">
            <small>{deliverables.heading}</small>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={deliv.name}
              className="rf-val-cols"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="rf-val-left">
                <small>{delivCols[0]}</small>
                <strong>{deliv.name}</strong>
              </div>
              <div className="rf-val-right">
                <small>{delivCols[1]}</small>
                <p>{deliv.detail}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function ReverseHeroVisual({
  comparison,
  methods,
}: {
  comparison: NonNullable<ServicePageData["comparison"]>;
  methods: NonNullable<ServicePageData["componentCards"]>;
}) {
  const [rowIdx, setRowIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % methods.items.length);
      setRowIdx((prev) => (prev + 1) % comparison.rows.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, methods.items.length, comparison.rows.length]);

  const activeRow = comparison.rows[rowIdx] ?? comparison.rows[0];
  const activeMethod = methods.items[stepIdx] ?? methods.items[0];
  const methodText = activeMethod.text;

  return (
    <div
      className="rv-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Light vs Night Specimen Comparison Card (verbatim S5c) */}
      <div className="rv-duet-card">
        <div className="rv-top-bar">
          <small>{comparison.heading}</small>
          <div className="rv-point-tabs" role="tablist" aria-label={comparison.columns[0]}>
            {comparison.rows.map((r, i) => (
              <button
                key={r.point}
                type="button"
                role="tab"
                aria-selected={i === rowIdx}
                className={`rv-point-tab${i === rowIdx ? " on" : ""}`}
                onClick={() => setRowIdx(i)}
              >
                <span>0{i + 1}</span>
                <b>{r.point}</b>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRow.point}
            className="rv-duet-cols"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="rv-col dark">
              <small>{comparison.columns[1]}</small>
              <p>{activeRow.left}</p>
            </div>

            <div className="rv-bridge" aria-hidden>
              <img
                src={asset("img/1579722821273-0f6c7d44362f.jpg")}
                alt="Benchmark product formulation sample"
                className="fill-img"
              />
            </div>

            <div className="rv-col light">
              <small>{comparison.columns[2]}</small>
              <p>{activeRow.right}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Interactive 5-Stage Method Reader (verbatim S5a) */}
      <div className="rv-stages">
        <div className="rv-stages-head">
          <small>{methods.heading}</small>
          <span className="rv-stages-count" aria-hidden>
            0{stepIdx + 1} / 0{methods.items.length}
          </span>
        </div>

        <div className="rv-step-pills" role="tablist" aria-label={methods.heading}>
          {methods.items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={i === stepIdx}
              className={`rv-step-pill${i === stepIdx ? " on" : ""}`}
              onClick={() => setStepIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{item.title}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeMethod.title}
            className="rv-stage-readout"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            <span className="rv-stage-icon" aria-hidden>
              <Motif name={activeMethod.icon ?? "flask"} size={18} strokeWidth={2} />
            </span>
            <div>
              <h3>{activeMethod.title}</h3>
              {methodText && (
                <p>{typeof methodText === "string" ? methodText : <RichText parts={methodText} />}</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

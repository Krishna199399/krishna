"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function ProcessDevHeroVisual({
  processSteps,
  categories,
}: {
  processSteps: ServicePageData["processSteps"];
  categories: NonNullable<ServicePageData["unitMatrix"]>;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [catIdx, setCatIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % processSteps.steps.length);
      setCatIdx((prev) => (prev + 1) % categories.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, processSteps.steps.length, categories.items.length]);

  const activeStep = processSteps.steps[stepIdx] ?? processSteps.steps[0];
  const activeCat = categories.items[catIdx] ?? categories.items[0];
  const catCols = categories.columns;

  return (
    <div
      className="pd-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 6-Stage Engineering Pipeline + Photo Readout Stage (verbatim S6) */}
      <div className="pd-flow-card">
        <div className="pd-flow-head">
          <small>{processSteps.heading}</small>
          <span className="pd-count" aria-hidden>
            0{stepIdx + 1} / 0{processSteps.steps.length}
          </span>
        </div>

        <div className="pd-pipeline" role="tablist" aria-label={processSteps.heading}>
          {processSteps.steps.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={i === stepIdx}
              className={`pd-pipe-step${i === stepIdx ? " on" : ""}${i < stepIdx ? " done" : ""}`}
              onClick={() => setStepIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{s.name}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.name}
            className="pd-flow-stage"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="pd-step-copy">
              <h3>{activeStep.name}</h3>
              <p><RichText parts={activeStep.text} /></p>
            </div>
            <div className="pd-thumb">
              <img
                src={asset("img/1581091226825-a6a2a5aee158.jpg")}
                alt="Food manufacturing process development and pilot line calibration"
                className="fill-img"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Dark Vertical Index-to-Panel Category Engineering Switchboard (verbatim S5b) */}
      <div className="pd-cat-panel">
        <div className="pd-cat-head">
          <small>{categories.heading}</small>
          <span className="pd-cat-idx" aria-hidden>
            0{catIdx + 1} / 0{categories.items.length}
          </span>
        </div>

        <div className="pd-cat-split">
          <div className="pd-cat-list" role="tablist" aria-label={catCols[0]}>
            {categories.items.map((item, i) => (
              <button
                key={item.unit}
                type="button"
                role="tab"
                aria-selected={i === catIdx}
                className={`pd-cat-item${i === catIdx ? " on" : ""}`}
                onClick={() => setCatIdx(i)}
              >
                <span className="pd-cat-dot" aria-hidden />
                <span>{item.unit}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat.unit}
              className="pd-cat-readout"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="pd-cat-badge" aria-hidden>
                <Motif name={activeCat.icon} size={18} strokeWidth={2} />
              </div>
              <div className="pd-cat-meta">
                <small>{catCols[0]}</small>
                <h3>{activeCat.unit}</h3>
              </div>
              <div className="pd-cat-focus">
                <small>{catCols[1]}</small>
                <p>
                  {typeof activeCat.focus === "string"
                    ? activeCat.focus
                    : <RichText parts={activeCat.focus} />}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

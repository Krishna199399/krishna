"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

// Maps each of the 7 S6 steps to its corresponding row in S7 deliverables.
const STEP_TO_DELIVERABLE = [4, 0, 2, 3, 1, 6, 5] as const;

export default function NpdHeroVisual({
  categories,
  processSteps,
  deliverables,
}: {
  categories: NonNullable<ServicePageData["categories"]>;
  processSteps: ServicePageData["processSteps"];
  deliverables: ServicePageData["deliverables"];
}) {
  const [catIdx, setCatIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % processSteps.steps.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, processSteps.steps.length]);

  const activeCat = categories.items[catIdx] ?? categories.items[0];
  const activeStep = processSteps.steps[stepIdx] ?? processSteps.steps[0];
  const delivRows = deliverables.rows ?? [];
  const mappedDeliv = delivRows[STEP_TO_DELIVERABLE[stepIdx] ?? 0] ?? delivRows[0];
  const delivCols = deliverables.columns ?? ["Deliverable", "What you receive"];

  return (
    <div
      className="np-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Side-Rail Category Formulation Switcher + Clean Stage Photo (verbatim S5a) */}
      <div className="np-topcard">
        <div className="np-cat-rail" role="tablist" aria-label={categories.heading}>
          <small className="np-rail-label">{categories.heading}</small>
          {categories.items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={i === catIdx}
              className={`np-cat-btn${i === catIdx ? " on" : ""}`}
              onClick={() => setCatIdx(i)}
            >
              <span className="np-cat-idx">0{i + 1}</span>
              <span className="np-cat-icon" aria-hidden>
                <Motif name={item.icon} size={15} strokeWidth={2} />
              </span>
              <span className="np-cat-name">{item.title}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat.title}
            className="np-cat-stage"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.32, ease }}
          >
            <div className="np-cat-photo">
              <img src={activeCat.img} alt={activeCat.alt} className="fill-img" />
            </div>
            <div className="np-cat-copy">
              <h3>{activeCat.title}</h3>
              {activeCat.text && (
                <p>
                  <RichText parts={activeCat.text} />
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: 7-Step Process-to-Deliverable Bench Stepper (verbatim S6 + S7) */}
      <div className="np-workbench">
        <div className="np-bench-top">
          <small>{processSteps.heading}</small>
          <span className="np-bench-count" aria-hidden>
            0{stepIdx + 1} / 0{processSteps.steps.length}
          </span>
        </div>

        <div className="np-nodes" role="tablist" aria-label={processSteps.heading}>
          {processSteps.steps.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={i === stepIdx}
              className={`np-node${i === stepIdx ? " on" : ""}${i < stepIdx ? " done" : ""}`}
              onClick={() => setStepIdx(i)}
            >
              <span className="np-node-num">0{i + 1}</span>
              <span className="np-node-name">{s.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.name}
            className="np-readout"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="np-step-box">
              <p>
                <strong>{activeStep.name}:</strong> <RichText parts={activeStep.text} />
              </p>
            </div>
            {mappedDeliv && (
              <div className="np-deliv-box">
                <small>{delivCols[0]}</small>
                <p className="np-deliv-name">{mappedDeliv.name}</p>
                <small>{delivCols[1]}</small>
                <p className="np-deliv-detail">{mappedDeliv.detail}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function OptimisationHeroVisual({
  processSteps,
  componentCards,
  comparison,
}: {
  processSteps: NonNullable<ServicePageData["processSteps"]>;
  componentCards: NonNullable<ServicePageData["componentCards"]>;
  comparison: NonNullable<ServicePageData["comparison"]>;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [leverIdx, setLeverIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const steps = processSteps.steps;
  const levers = componentCards.items;
  const diffRows = comparison.rows;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
      setLeverIdx((prev) => (prev + 1) % levers.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, steps.length, levers.length]);

  const activeStep = steps[stepIdx] ?? steps[0];
  const activeLever = levers[leverIdx] ?? levers[0];
  const activeDiff = diffRows[stepIdx % diffRows.length] ?? diffRows[0];
  if (!activeStep || !activeLever || !activeDiff) return null;

  return (
    <div
      className="op-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 6-Stage Floor Optimisation Audit Console (verbatim S6) */}
      <div className="op-board">
        <div className="op-board-head">
          <small>{processSteps.heading}</small>
          <span className="op-count" aria-hidden>
            0{stepIdx + 1} / 0{steps.length}
          </span>
        </div>

        <div className="op-board-grid">
          <div className="op-gates" role="tablist" aria-label={processSteps.heading}>
            {steps.map((st, i) => (
              <button
                key={st.name}
                type="button"
                role="tab"
                aria-selected={i === stepIdx}
                className={`op-gate${i === stepIdx ? " on" : ""}`}
                onClick={() => setStepIdx(i)}
              >
                <span>0{i + 1}</span>
                <b>{st.name}</b>
              </button>
            ))}
          </div>

          <div className="op-stage-box">
            <div className="op-photo">
              <img
                src={asset("img/1581091226825-a6a2a5aee158.jpg")}
                alt="Manufacturing line audit and process optimisation"
                className="fill-img"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.name}
                className="op-step-readout"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.25, ease }}
              >
                <p>
                  <strong>{activeStep.name}:</strong> <RichText parts={activeStep.text} />
                </p>
                <span className="op-meter" aria-hidden>
                  <motion.span
                    className="op-meter-fill"
                    animate={{ width: `${activeStep.width}%` }}
                    transition={{ duration: 0.45, ease }}
                  />
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom: 5-Lever Loss Matrix + Dev vs Opt Comparison Mini-Panel (verbatim S5a & S5b) */}
      <div className="op-lever-card">
        <div className="op-lever-head">
          <small>{componentCards.heading}</small>
          <span className="op-count dark" aria-hidden>
            0{leverIdx + 1} / 0{levers.length}
          </span>
        </div>

        <div className="op-levers" role="tablist" aria-label={componentCards.heading}>
          {levers.map((lv, i) => (
            <button
              key={lv.title}
              type="button"
              role="tab"
              aria-selected={i === leverIdx}
              className={`op-lever-btn${i === leverIdx ? " on" : ""}`}
              onClick={() => setLeverIdx(i)}
            >
              <Motif name={lv.icon ?? "gear"} size={14} strokeWidth={2} />
              <span>{lv.title}</span>
            </button>
          ))}
        </div>

        <div className="op-split">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLever.title}
              className="op-lever-readout"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25, ease }}
            >
              <strong>{activeLever.title}</strong>
              {activeLever.text && (
                <p>
                  {typeof activeLever.text === "string" ? (
                    activeLever.text
                  ) : (
                    <RichText parts={activeLever.text} />
                  )}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDiff.point}
              className="op-diff-box"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25, ease }}
            >
              <small className="op-diff-kicker">{activeDiff.point}</small>
              <div className="op-diff-item muted">
                <span>{comparison.columns[1]}</span>
                <p>{activeDiff.left}</p>
              </div>
              <div className="op-diff-item active">
                <span>{comparison.columns[2]}</span>
                <p>{activeDiff.right}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

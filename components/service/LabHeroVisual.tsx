"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function LabHeroVisual({
  testingTypes,
  categories,
}: {
  testingTypes: NonNullable<ServicePageData["componentCards"]>;
  categories: NonNullable<ServicePageData["unitMatrix"]>;
}) {
  const [testIdx, setTestIdx] = useState(0);
  const [catIdx, setCatIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setTestIdx((prev) => (prev + 1) % testingTypes.items.length);
      setCatIdx((prev) => (prev + 1) % categories.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, testingTypes.items.length, categories.items.length]);

  const activeTest = testingTypes.items[testIdx] ?? testingTypes.items[0];
  const activeCat = categories.items[catIdx] ?? categories.items[0];
  const catCols = categories.columns;

  return (
    <div
      className="lb-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Analytical Lab Photo Stage + Dark Overlapping Assay Panel (verbatim S5a) */}
      <div className="lb-hero-stack">
        <div className="lb-photo-box">
          <img
            src={asset("img/1532187863486-abf9dbad1b69.jpg")}
            alt="Food testing laboratory sample analysis and analytical instrumentation"
            className="fill-img"
          />
        </div>

        <div className="lb-assay-card">
          <div className="lb-assay-head">
            <small>{testingTypes.heading}</small>
            <span className="lb-count" aria-hidden>
              0{testIdx + 1} / 0{testingTypes.items.length}
            </span>
          </div>

          <div className="lb-assay-grid">
            <div className="lb-assay-nav" role="tablist" aria-label={testingTypes.heading}>
              {testingTypes.items.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={i === testIdx}
                  className={`lb-assay-btn${i === testIdx ? " on" : ""}`}
                  onClick={() => setTestIdx(i)}
                >
                  <span aria-hidden><Motif name={item.icon ?? "flask"} size={14} strokeWidth={2} /></span>
                  <b>{item.title}</b>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTest.title}
                className="lb-assay-body"
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.28, ease }}
              >
                <h3>{activeTest.title}</h3>
                {activeTest.text && (
                  <p>
                    {typeof activeTest.text === "string"
                      ? activeTest.text
                      : <RichText parts={activeTest.text} />}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom: 7-Product Typical Tests Dispatch Bar (verbatim S5b) */}
      <div className="lb-dispatch">
        <div className="lb-disp-head">
          <small>{categories.heading}</small>
        </div>

        <div className="lb-prod-pills" role="tablist" aria-label={catCols[0]}>
          {categories.items.map((item, i) => (
            <button
              key={item.unit}
              type="button"
              role="tab"
              aria-selected={i === catIdx}
              className={`lb-prod-pill${i === catIdx ? " on" : ""}`}
              onClick={() => setCatIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{item.unit}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat.unit}
            className="lb-disp-readout"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="lb-disp-col">
              <small>{catCols[0]}</small>
              <strong>{activeCat.unit}</strong>
            </div>
            <div className="lb-disp-col">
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
  );
}

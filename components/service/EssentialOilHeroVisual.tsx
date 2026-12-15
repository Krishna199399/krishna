"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";

export default function EssentialOilHeroVisual({
  processMatrix,
  techMatrix,
  techHeading,
}: {
  processMatrix: NonNullable<ServicePageData["processMatrix"]>;
  techMatrix: NonNullable<ServicePageData["techMatrix"]>;
  techHeading: string;
}) {
  const [cropIdx, setCropIdx] = useState(0);
  const [methodIdx, setMethodIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setCropIdx((prev) => (prev + 1) % processMatrix.items.length);
      setMethodIdx((prev) => (prev + 1) % techMatrix.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, processMatrix.items.length, techMatrix.items.length]);

  const activeCrop = processMatrix.items[cropIdx] ?? processMatrix.items[0];
  const activeMethod = techMatrix.items[methodIdx] ?? techMatrix.items[0];
  if (!activeCrop || !activeMethod) return null;

  return (
    <div
      className="eo-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Split Crop Family Selector + Dark Botanical Spec Card (verbatim S5a) */}
      <div className="eo-crop-card">
        <div className="eo-head">
          <small>{processMatrix.heading}</small>
          <span className="eo-count" aria-hidden>
            0{cropIdx + 1} / 0{processMatrix.items.length}
          </span>
        </div>

        <div className="eo-crop-split">
          <div className="eo-crop-nav" role="tablist" aria-label={processMatrix.columns[0]}>
            {processMatrix.items.map((it, i) => (
              <button
                key={it.unit}
                type="button"
                role="tab"
                aria-selected={i === cropIdx}
                className={`eo-crop-btn${i === cropIdx ? " on" : ""}`}
                onClick={() => setCropIdx(i)}
              >
                <span className="eo-crop-ico" aria-hidden>
                  <Motif name={it.icon} size={14} strokeWidth={2} />
                </span>
                <b>{it.unit}</b>
              </button>
            ))}
          </div>

          <div className="eo-crop-stage">
            <div className="eo-photo">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeCrop.img ?? activeCrop.unit}
                  src={activeCrop.img}
                  alt={activeCrop.alt ?? activeCrop.unit}
                  className="fill-img"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease }}
                />
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCrop.unit}
                className="eo-crop-readout"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.25, ease }}
              >
                <h3>{activeCrop.unit}</h3>
                <div className="eo-crop-kv">
                  <small>{processMatrix.columns[1]}</small>
                  <p>{activeCrop.issues}</p>
                </div>
                <div className="eo-crop-kv method">
                  <small>{processMatrix.columns[2]}</small>
                  <strong>{activeCrop.steps}</strong>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom: 4-Segment Extraction Economics Deck (verbatim S5b) */}
      <div className="eo-tech-deck">
        <div className="eo-head">
          <small>{techHeading}</small>
          <span className="eo-count" aria-hidden>
            0{methodIdx + 1} / 0{techMatrix.items.length}
          </span>
        </div>

        <div className="eo-method-tabs" role="tablist" aria-label={techMatrix.columns[0]}>
          {techMatrix.items.map((it, i) => (
            <button
              key={it.tech}
              type="button"
              role="tab"
              aria-selected={i === methodIdx}
              className={`eo-method-btn${i === methodIdx ? " on" : ""}`}
              onClick={() => setMethodIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{it.tech}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeMethod.tech}
            className="eo-method-readout"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="eo-stat">
              <small>{techMatrix.columns[1]}</small>
              <p>{activeMethod.products}</p>
            </div>
            <div className="eo-stat capex">
              <small>{techMatrix.columns[2]}</small>
              <strong>{activeMethod.shelfLife}</strong>
            </div>
            <div className="eo-stat out">
              <small>{techMatrix.columns[3]}</small>
              <strong>{activeMethod.storage}</strong>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

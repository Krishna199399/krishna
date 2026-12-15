"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

/** 3-level Value Addition ladder (S5b) paired with interactive 7-Crop-to-Product studio (S5a) (strictly verbatim). */
export default function AgriHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [levelIdx, setLevelIdx] = useState(0);
  const [cropIdx, setCropIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const levels = data.factors?.items ?? [];
  const matrix = data.cropMatrix;
  const crops = matrix?.items ?? [];

  useEffect(() => {
    if (!inView || paused || crops.length < 2) return;
    const t = setTimeout(() => {
      setCropIdx((c) => {
        const next = (c + 1) % crops.length;
        setLevelIdx(next % Math.max(1, levels.length));
        return next;
      });
    }, 3600);
    return () => clearTimeout(t);
  }, [inView, paused, cropIdx, crops.length, levels.length]);

  const activeLevel = levels[levelIdx];
  const activeCrop = crops[cropIdx];
  if (!activeLevel || !matrix || !activeCrop) return null;

  return (
    <div
      className="ag-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="ag-ladder">
        <div className="ag-level-tabs" role="tablist" aria-label={data.factors?.heading}>
          {levels.map((lv, i) => {
            const on = i === levelIdx;
            return (
              <button
                key={lv.title}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ag-level-tab${on ? " on" : ""}`}
                onClick={() => setLevelIdx(i)}
              >
                <span className="ag-level-n">0{i + 1}</span>
                <strong>{lv.title}</strong>
              </button>
            );
          })}
        </div>

        <div className="ag-level-note">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeLevel.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease }}
            >
              <RichText parts={typeof activeLevel.text === "string" ? [activeLevel.text] : activeLevel.text} />
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="ag-studio">
        <div className="ag-photo-box">
          <AnimatePresence initial={false}>
            <motion.img
              key={activeCrop.img}
              className="fill-img"
              src={activeCrop.img}
              alt={activeCrop.alt}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease }}
            />
          </AnimatePresence>
          <span className="ag-photo-count">0{cropIdx + 1} / 0{crops.length}</span>

          <div className="ag-crop-readout">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCrop.group}
                className="ag-crop-body"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease }}
              >
                <small>{matrix.columns[0]}</small>
                <h3>{activeCrop.group}</h3>
                <small>{matrix.columns[1]}</small>
                <p><RichText parts={activeCrop.products} /></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="ag-crops" role="tablist" aria-label={matrix.heading}>
          {crops.map((cr, i) => {
            const on = i === cropIdx;
            return (
              <button
                key={cr.group}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ag-crop-pill${on ? " on" : ""}`}
                onClick={() => setCropIdx(i)}
              >
                <span className="ag-crop-icon"><Motif name={cr.icon} size={14} strokeWidth={2} /></span>
                <span>{cr.group}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

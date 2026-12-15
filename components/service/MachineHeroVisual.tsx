"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function MachineHeroVisual({
  equipment,
  considerations,
}: {
  equipment: NonNullable<ServicePageData["unitMatrix"]>;
  considerations: NonNullable<ServicePageData["factors"]>;
}) {
  const [eqIdx, setEqIdx] = useState(0);
  const [specIdx, setSpecIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setEqIdx((prev) => (prev + 1) % equipment.items.length);
      setSpecIdx((prev) => (prev + 1) % considerations.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, equipment.items.length, considerations.items.length]);

  const activeEq = equipment.items[eqIdx] ?? equipment.items[0];
  const activeSpec = considerations.items[specIdx] ?? considerations.items[0];
  const eqCols = equipment.columns;

  return (
    <div
      className="mc-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 3x2 Machinery Area Grid + Vertical Steel Photo Frame + Examples Strip (verbatim S5b) */}
      <div className="mc-grid-card">
        <div className="mc-card-head">
          <small>{equipment.heading}</small>
          <span className="mc-count" aria-hidden>
            0{eqIdx + 1} / 0{equipment.items.length}
          </span>
        </div>

        <div className="mc-blueprint-split">
          <div className="mc-area-grid" role="tablist" aria-label={eqCols[0]}>
            {equipment.items.map((item, i) => (
              <button
                key={item.unit}
                type="button"
                role="tab"
                aria-selected={i === eqIdx}
                className={`mc-area-btn${i === eqIdx ? " on" : ""}`}
                onClick={() => setEqIdx(i)}
              >
                <span className="mc-area-ico" aria-hidden>
                  <Motif name={item.icon} size={15} strokeWidth={2} />
                </span>
                <b>{item.unit}</b>
              </button>
            ))}
          </div>

          <div className="mc-photo-col">
            <img
              src={asset("img/1581092160562-40aa08e78837.jpg")}
              alt="Custom food processing machinery engineering and stainless equipment"
              className="fill-img"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeEq.unit}
            className="mc-examples-bar"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28, ease }}
          >
            <small>{eqCols[1]}</small>
            <p>
              <strong>{activeEq.unit}:</strong>{" "}
              {typeof activeEq.focus === "string"
                ? activeEq.focus
                : <RichText parts={activeEq.focus} />}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Dark 4-Quadrant Design Specification Switcher (verbatim S5c) */}
      <div className="mc-quad-panel">
        <div className="mc-quad-head">
          <small>{considerations.heading}</small>
        </div>

        <div className="mc-spec-tabs" role="tablist" aria-label={considerations.heading}>
          {considerations.items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={i === specIdx}
              className={`mc-spec-tab${i === specIdx ? " on" : ""}`}
              onClick={() => setSpecIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{item.title}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpec.title}
            className="mc-spec-readout"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28, ease }}
          >
            <span className="mc-spec-ico" aria-hidden>
              <Motif name={activeSpec.icon} size={18} strokeWidth={2} />
            </span>
            <p>
              {typeof activeSpec.text === "string"
                ? activeSpec.text
                : <RichText parts={activeSpec.text} />}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

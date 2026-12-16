"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { ease } from "../motion";
import { Motif } from "../Motifs";

const ROUTES: {
  id: string;
  label: string;
  brief: string;
  icon: MotifName;
  img: string;
  alt: string;
  summary: string;
  crops: string;
  equipment: string;
  planning: string;
  captionTitle: string;
  captionSub: string;
}[] = [
  {
    id: "steam",
    label: "Steam distillation",
    brief: "Herbs, leaves & spices",
    icon: "drop",
    img: asset("img/1608571423902-eed4a5ad8108.jpg"),
    alt: "Distilled essential oil amber dropper bottle with aromatic botanicals",
    summary: "Batch cycles, yields, energy use and trial distillations tuned to harvest season.",
    crops: "Lemongrass, mint, citronella, rose, tulsi, herbs, leaves and spices",
    equipment: "Stills, boilers, condensers, separators, storage and filling",
    planning: "Multi-crop switching and GC-MS buyer specification checks",
    captionTitle: "Steam-distilled aromatic crops",
    captionSub: "Crop & yield assessment through commercial unit sizing",
  },
  {
    id: "cold-press",
    label: "Cold press",
    brief: "Citrus peels & seeds",
    icon: "citrus",
    img: asset("img/1610348725531-843dff563e2c.jpg"),
    alt: "Fresh citrus and plant produce for cold press oil extraction",
    summary: "Gentle mechanical extraction preserving volatile aroma without heat damage.",
    crops: "Citrus peels and aromatic seed feedstocks",
    equipment: "Grading, pressing, separation, storage and filling lines",
    planning: "Raw-material handling, farm-to-unit distance and season scheduling",
    captionTitle: "Cold-pressed citrus & seed oils",
    captionSub: "Gentle handling to protect delicate aromatic notes",
  },
  {
    id: "solvent-co2",
    label: "Solvent & CO₂",
    brief: "Delicate flowers & extracts",
    icon: "flask",
    img: asset("img/1500382017468-9049fed747ef.jpg"),
    alt: "Botanical flower crops cultivated for high-purity extraction",
    summary: "Selected solvent and supercritical CO₂ projects aligned with safety design.",
    crops: "Delicate flowers and premium botanical raw materials",
    equipment: "Pressure vessels, solvent recovery and stricter safety systems",
    planning: "GC-MS purity profiling, buyer specs and scope verification before capex",
    captionTitle: "Selected solvent & CO₂ routes",
    captionSub: "Higher safety engineering and documented buyer quality",
  },
];

export default function EssentialOilHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % ROUTES.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = ROUTES[idx];

  return (
    <div
      className="ehv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="ehv-nav">
        <div className="ehv-nav-head">
          <span className="ehv-kicker">Extraction Route</span>
          <small>Raw material → method → buyers</small>
        </div>

        <div className="ehv-tabs" role="tablist" aria-label="Essential oil extraction routes">
          {ROUTES.map((r, i) => {
            const on = i === idx;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ehv-tab${on ? " on" : ""}`}
                onClick={() => setIdx(i)}
              >
                <span className="ehv-tab-ico">
                  <Motif name={r.icon} size={17} strokeWidth={1.8} />
                </span>
                <span>
                  <strong>{r.label}</strong>
                  <small>{r.brief}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="ehv-foot">Supply · Yield · Purity</div>
      </div>

      <div className="ehv-sheet">
        <div>
          <div className="ehv-sheet-top">
            <span className="ehv-sheet-badge">Unit &amp; Process Plan</span>
            <span className="ehv-sheet-idx">0{idx + 1} / 0{ROUTES.length}</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.28, ease }}
            >
              <h3>{current.label}</h3>
              <p className="ehv-sheet-sub">{current.summary}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <ul className="ehv-rows">
          <li>
            <small>Raw materials</small>
            <span>{current.crops}</span>
          </li>
          <li>
            <small>Plant &amp; machinery</small>
            <span>{current.equipment}</span>
          </li>
          <li>
            <small>Quality &amp; utilisation</small>
            <span>{current.planning}</span>
          </li>
        </ul>
      </div>

      <div className="ehv-photo">
        <AnimatePresence initial={false}>
          <motion.img
            key={`${current.id}-${current.img}`}
            className="fill-img"
            src={current.img}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease }}
          />
        </AnimatePresence>
        <div className="ehv-photo-bar">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              <strong>{current.captionTitle}</strong>
              <small>{current.captionSub}</small>
            </motion.div>
          </AnimatePresence>
          <span className="phv-cap-n">0{idx + 1}</span>
        </div>
      </div>
    </div>
  );
}

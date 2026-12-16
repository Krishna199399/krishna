"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { ease } from "../motion";
import { Motif } from "../Motifs";

const RUNGS: {
  id: string;
  level: string;
  title: string;
  brief: string;
  icon: MotifName;
  img: string;
  alt: string;
  captionTitle: string;
  captionSub: string;
  suitsLabel: string;
  fundingLabel: string;
}[] = [
  {
    id: "primary",
    level: "01 · Foundation",
    title: "Primary Processing",
    brief: "Cleaning, sorting, grading, drying, storage and packing",
    icon: "wheat",
    img: asset("img/1500382017468-9049fed747ef.jpg"),
    alt: "Agricultural farmland crops ready for primary processing and grading",
    captionTitle: "Primary processing centres",
    captionSub: "Grains, pulses, spices, fruits and vegetables held past harvest lows",
    suitsLabel: "Often the first step for FPOs — lowest investment and fastest return",
    fundingLabel: "PMFME common facilities, AIF interest subvention & state schemes",
  },
  {
    id: "ingredient",
    level: "02 · Value Addition",
    title: "Food & Ingredient Processing",
    brief: "Flour and dal milling, spice powders, millet products, pulps & oils",
    icon: "bowl",
    img: asset("img/1596040033229-a9821ebd058d.jpg"),
    alt: "Processed spice powders and culinary agricultural ingredients",
    captionTitle: "Processed ingredients & consumer packs",
    captionSub: "Dehydrated produce, millet products, spice powders and cold-pressed oils",
    suitsLabel: "Agri startups, aggregators, exporters & established producers",
    fundingLabel: "Opportunity study, feasibility, bankable DPR & turnkey execution",
  },
  {
    id: "byproduct",
    level: "03 · Residue Value",
    title: "By-product Utilisation",
    brief: "Essential oils from aromatic waste where volumes and buyers fit",
    icon: "drop",
    img: asset("img/1608571423902-eed4a5ad8108.jpg"),
    alt: "Distilled botanical essential oil recovered from aromatic crops and waste",
    captionTitle: "Value from peels, husks & aromatic residues",
    captionSub: "Crop residues routed into higher-value essential oils where volume justifies",
    suitsLabel: "Plantation owners & processors with seasonal crop volumes",
    fundingLabel: "Paired with market feasibility & Smart Agriculture crop planning",
  },
];

export default function AgroHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % RUNGS.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = RUNGS[idx];

  return (
    <div
      className="ahv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="ahv-head">
        <span>Value-Addition Ladder · Beyond harvest-time prices</span>
        <small>Crop → product → plant → buyers</small>
      </div>

      <div className="ahv-grid">
        <div className="ahv-ladder" role="tablist" aria-label="Agricultural value addition opportunities">
          {RUNGS.map((r, i) => {
            const on = i === idx;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                data-step={i}
                aria-selected={on}
                className={`ahv-rung${on ? " on" : ""}`}
                onClick={() => setIdx(i)}
              >
                <span className="ahv-rung-ico">
                  <Motif name={r.icon} size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="ahv-rung-top">
                    <strong>{r.title}</strong>
                    <span className="ahv-rung-lvl">{r.level}</span>
                  </div>
                  <small>{r.brief}</small>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ahv-stage">
          <div className="ahv-photo">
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
            <div className="ahv-photo-bar">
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

          <div className="ahv-meta">
            <div className="ahv-meta-cell">
              <small>Who it fits</small>
              <span>{current.suitsLabel}</span>
            </div>
            <div className="ahv-meta-cell">
              <small>Planning &amp; funding</small>
              <span>{current.fundingLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

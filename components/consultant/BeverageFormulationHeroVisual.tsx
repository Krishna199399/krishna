"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { ease } from "../motion";
import { Motif } from "../Motifs";

const MODES: {
  id: string;
  label: string;
  badge: string;
  icon: MotifName;
  img: string;
  alt: string;
  captionTitle: string;
  captionSub: string;
  lead: string;
  cells: { label: string; value: string; icon: MotifName }[];
}[] = [
  {
    id: "new",
    label: "New formula",
    badge: "Brief → Recipe",
    icon: "flask",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    alt: "Chilled drink formulations balanced for sweetness, acidity and body",
    captionTitle: "Built for process & pack",
    captionSub: "Recipe tested for heat treatment and shelf stability",
    lead: "Creating a new beverage recipe from a brief — fixing base liquid, ratios and mixing order.",
    cells: [
      { label: "Sweet–sour & body", value: "Juices, sweeteners, acids and flavour balance", icon: "cup" },
      { label: "Stabiliser system", value: "Suspended particles, emulsified oils & clean pour", icon: "bottle" },
      { label: "Approved alternates", value: "At least one alternate supplier per critical ingredient", icon: "crate" },
      { label: "Cost & label option", value: "Cost per unit tracked across formula choices", icon: "jar" },
    ],
  },
  {
    id: "improve",
    label: "Improvement",
    badge: "Reformulation",
    icon: "gear",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    alt: "Bottled beverages refined for sugar reduction and shelf stability",
    captionTitle: "Sugar reduction & clean label",
    captionSub: "Fix sedimentation, separation, fade or recipe cost",
    lead: "Improving an existing recipe with sugar swaps, clean-label options or cost control without losing taste.",
    cells: [
      { label: "Taste preservation", value: "Replace lost body with texture and flavour balance", icon: "cup" },
      { label: "Stability fixes", value: "Prevent colour change, vitamins loss and phase separation", icon: "flask" },
      { label: "Unit economics", value: "Compare ingredient cost vs retail margin side-by-side", icon: "crate" },
      { label: "Compliance & export", value: "Match target-country ingredient and labelling limits", icon: "carton" },
    ],
  },
  {
    id: "reverse",
    label: "Reverse formulation",
    badge: "Benchmark Match",
    icon: "jar",
    img: asset("img/1532187863486-abf9dbad1b69.jpg"),
    alt: "Laboratory analytical evaluation matching beverage benchmark specifications",
    captionTitle: "Ethical benchmark matching",
    captionSub: "Label, composition and tasting comparison — zero secret copying",
    lead: "Analysing a benchmark drink to build a comparable or improved factory-ready formula.",
    cells: [
      { label: "Benchmark deconstruction", value: "Assess label, Brix, acidity and sensory profile", icon: "flask" },
      { label: "Traceable bench rounds", value: "Typically 3–5 tasting iterations with recorded changes", icon: "jar" },
      { label: "Pack & barrier fit", value: "Antioxidants and oxygen barriers matched to shelf goal", icon: "bottle" },
      { label: "Owner transfer", value: "You own the final formula, specs and tasting records", icon: "factory" },
    ],
  },
];

export default function BeverageFormulationHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % MODES.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = MODES[idx];

  return (
    <div
      className="bfv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="bfv-photo">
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
        <span className="bfv-badge">{current.badge}</span>
        <div className="bfv-photo-bar">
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

      <div className="bfv-bench">
        <div className="bfv-top">
          <span className="bfv-kicker">Recipe Switchboard</span>
          <div className="bfv-pills" role="tablist" aria-label="Beverage formulation modes">
            {MODES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={`bfv-pill${i === idx ? " on" : ""}`}
                onClick={() => setIdx(i)}
              >
                <Motif name={m.icon} size={14} strokeWidth={1.9} />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current.id}
            className="bfv-lead"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease }}
          >
            {current.lead}
          </motion.p>
        </AnimatePresence>

        <div className="bfv-matrix">
          {current.cells.map((c) => (
            <div key={c.label} className="bfv-cell">
              <div className="bfv-cell-top">
                <small>{c.label}</small>
                <Motif name={c.icon} size={15} strokeWidth={1.7} />
              </div>
              <span>{c.value}</span>
            </div>
          ))}
        </div>

        <div className="bfv-foot">
          <span>Taste · Stability · Cost per unit · Label</span>
          <strong>0{idx + 1} / 0{MODES.length}</strong>
        </div>
      </div>
    </div>
  );
}

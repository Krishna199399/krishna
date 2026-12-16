"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { ease } from "../motion";
import { Motif } from "../Motifs";

const STAGES: {
  id: string;
  tag: string;
  title: string;
  sub: string;
  icon: MotifName;
  img: string;
  alt: string;
  captionTitle: string;
  captionSub: string;
  checks: string[];
  outcome: string;
}[] = [
  {
    id: "concept",
    tag: "Concept",
    title: "Concept & Brief",
    sub: "Consumer, pack & claims",
    icon: "cup",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    alt: "Cold-pressed bottled beverage formats and packaging directions",
    captionTitle: "Clear targets before formulation starts",
    captionSub: "Preservation route, pack fit, retail margin and FSSAI scope fixed early",
    checks: [
      "Target consumer, retail price & trade margins",
      "Preservation route, pack barrier & shelf-life goal",
      "Benchmark drink review & permitted label claims",
    ],
    outcome: "Signed development brief with pack & regulatory targets",
  },
  {
    id: "prototypes",
    tag: "Bench R&D",
    title: "Formulation & Trials",
    sub: "Ingredients & tasting panels",
    icon: "flask",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    alt: "Chilled functional drink prototypes prepared for sensory evaluation",
    captionTitle: "Structured prototyping rounds",
    captionSub: "Typically 3–5 tasting iterations refining sweetness, acid & stabilisers",
    checks: [
      "Juices, sweeteners, stabilisers, flavours & actives",
      "Sensory panels against the brief & benchmark",
      "Ingredient specs with approved alternate suppliers",
    ],
    outcome: "Approved prototype & fixed bill of materials",
  },
  {
    id: "testing",
    tag: "Lab Proof",
    title: "Testing & Validation",
    sub: "Shelf life & safety",
    icon: "jar",
    img: asset("img/1532187863486-abf9dbad1b69.jpg"),
    alt: "Laboratory quality and stability testing for beverage samples",
    captionTitle: "Validated in the final retail pack",
    captionSub: "Accelerated estimates paired with real-time microbiological & taste checks",
    checks: [
      "Nutritional values verified for pack labelling",
      "Microbiological safety & separation stability checks",
      "Accelerated & real-time shelf-life protocols",
    ],
    outcome: "Sensory, safety & shelf-life validation data",
  },
  {
    id: "scaleup",
    tag: "Plant Ready",
    title: "Scale-up & Handover",
    sub: "Pilot batch & SOPs",
    icon: "factory",
    img: asset("img/1581092160607-ee22621dd758.jpg"),
    alt: "Commercial production beverage scale-up and line commissioning",
    captionTitle: "Lab sample translated to 1,000-litre runs",
    captionSub: "Process flow, mixing order, critical parameters and full handover pack",
    checks: [
      "Pilot batches closing heating & mixing scale gaps",
      "Process flow, CCPs & operator SOP documentation",
      "Technology transfer pack for own line or co-packer",
    ],
    outcome: "You own the final formula, SOPs & unit cost sheet",
  },
];

export default function BeverageProdDevHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % STAGES.length), 3600);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = STAGES[idx];

  return (
    <div
      className="bphv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="bphv-rail" role="tablist" aria-label="Beverage R&D milestones">
        {STAGES.map((s, i) => {
          const on = i === idx;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={`bphv-phase${on ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              <div className="bphv-phase-top">
                <span className="bphv-phase-n">0{i + 1}</span>
                <Motif name={s.icon} size={17} strokeWidth={1.8} />
              </div>
              <strong>{s.title}</strong>
              <small>{s.sub}</small>
            </button>
          );
        })}
      </div>

      <div className="bphv-stage">
        <div className="bphv-photo">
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
          <div className="bphv-photo-bar">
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

        <div className="bphv-card">
          <div>
            <div className="bphv-card-head">
              <span>{current.tag}</span>
              <small>Phase 0{idx + 1} / 0{STAGES.length}</small>
            </div>
            <ul className="bphv-checks">
              {current.checks.map((c, ci) => (
                <li key={c}>
                  <span>{ci + 1}</span>
                  <div>{c}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bphv-card-foot">{current.outcome}</div>
        </div>
      </div>
    </div>
  );
}

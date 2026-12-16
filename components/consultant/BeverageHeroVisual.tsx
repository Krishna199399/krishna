"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { Arrow, ease } from "../motion";
import { Motif } from "../Motifs";

const PILLARS: {
  id: string;
  title: string;
  focus: string;
  routeHint: string;
  routeIndex: number;
  icon: MotifName;
  img: string;
  alt: string;
  caption: string;
}[] = [
  {
    id: "npd",
    title: "Beverage Product Development",
    focus: "Concept, prototypes, sensory & shelf life",
    routeHint: "Factory & co-packer ready specs",
    routeIndex: 0,
    icon: "cup",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    alt: "Bottled ready-to-drink juices and beverage prototypes",
  caption: "Concept to validated drink ready for factory or co-packer",
  },
  {
    id: "formulation",
    title: "Beverage Formulation & Improvement",
    focus: "Stabilisers, taste balance & reverse matches",
    routeHint: "Fix separation, colour & cost",
    routeIndex: 1,
    icon: "flask",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    alt: "Variety of beverage formulations and blends",
    caption: "Formula tuned to keep flavour stable and control unit cost",
  },
  {
    id: "plant",
    title: "Beverage Manufacturing Plant Setup",
    focus: "Water treatment, filling & packing lines",
    routeHint: "Hot fill, aseptic, pasteurisation & CSD",
    routeIndex: 2,
    icon: "bottle",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    alt: "Functional beverage ingredients and production prep",
    caption: "Drink, pack, preservation route and plant planned together",
  },
];

const ROUTES = ["Hot fill", "Aseptic", "Pasteurisation", "Carbonation", "Retort", "Cold chain"];

export default function BeverageHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % PILLARS.length), 3600);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = PILLARS[idx];

  return (
    <div
      className="bhv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="bhv-deck">
        <div className="bhv-top">
          <span className="bhv-pill">Drink · Pack · Process · Plant</span>
          <small>Formula + shelf life + line</small>
        </div>

        <div className="bhv-switches" role="tablist" aria-label="Beverage consulting dimensions">
          {PILLARS.map((p, i) => {
            const on = i === idx;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={`bhv-btn${on ? " on" : ""}`}
                onClick={() => setIdx(i)}
              >
                <span className="bhv-btn-ico">
                  <Motif name={p.icon} size={17} strokeWidth={1.8} />
                </span>
                <span>
                  <strong>{p.title}</strong>
                  <small>{p.focus}</small>
                </span>
                <Arrow />
              </button>
            );
          })}
        </div>

        <div className="bhv-routes" aria-label="Preservation routes">
          {ROUTES.map((r, ri) => (
            <span key={r} className={ri === current.routeIndex || (current.routeIndex === 2 && ri < 4) ? "hi" : undefined}>
              {r}
            </span>
          ))}
        </div>
      </div>

      <div className="bhv-stage">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.img}
            className="fill-img"
            src={current.img}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          />
        </AnimatePresence>
        <div className="bhv-stage-bar">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <strong>{current.title}</strong>
              <small>{current.caption}</small>
            </motion.div>
          </AnimatePresence>
          <span className="phv-cap-n">0{idx + 1}</span>
        </div>
      </div>
    </div>
  );
}

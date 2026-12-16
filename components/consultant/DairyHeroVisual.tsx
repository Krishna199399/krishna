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
  detail: string;
  icon: MotifName;
  img: string;
  alt: string;
  caption: string;
}[] = [
  {
    id: "milk",
    tag: "Starts with milk",
    title: "Milk Processing & Reception",
    detail: "Chillers, silos, clarifiers, separators, homogenisers, pasteurisers & UHT.",
    icon: "carton",
    img: asset("img/1550583724-b2692b85b150.jpg"),
    alt: "Fresh milk and dairy processing vessels",
    caption: "Reception testing, chilling within hours and pasteurised or UHT milk lines",
  },
  {
    id: "products",
    tag: "Value-added dairy",
    title: "Dairy Product Manufacturing",
    detail: "Paneer and curd vats, ghee boilers, ice cream freezers & spray dryers.",
    icon: "bowl",
    img: asset("img/1556911220-e15b29be8c8f.jpg"),
    alt: "Value-added cultured and prepared dairy production",
    caption: "Standardised variants designed around milk supply and margin mix",
  },
  {
    id: "utilities",
    tag: "Cold chain & CIP",
    title: "Processing & Packaging Systems",
    detail: "Pouch, cup, bottle & carton filling, CIP, ammonia/glycol chilling & ETP.",
    icon: "factory",
    img: asset("img/1581092160607-ee22621dd758.jpg"),
    alt: "Stainless steel dairy processing utilities and automation",
    caption: "Hygiene zoning, cold storage and utility sizing matched in litres per day",
  },
];

export default function DairyHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % STAGES.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = STAGES[idx];

  return (
    <div
      className="dhv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="dhv-banner">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.img}
            className="fill-img"
            src={current.img}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          />
        </AnimatePresence>
        <div className="dhv-bar">
          <span>{current.tag}</span>
          <span>Sized in litres per day (LPD)</span>
        </div>
        <div className="dhv-overlay">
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

      <div className="dhv-dock" role="tablist" aria-label="Dairy manufacturing stages">
        {STAGES.map((s, i) => {
          const on = i === idx;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={`dhv-step${on ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              <div className="dhv-step-top">
                <span className="dhv-step-n">0{i + 1}</span>
                <Motif name={s.icon} size={18} strokeWidth={1.8} />
              </div>
              <strong>{s.title}</strong>
              <small>{s.detail}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

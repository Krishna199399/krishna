"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { Arrow, ease } from "../motion";
import { Motif } from "../Motifs";

const VIEWS: {
  id: string;
  tag: string;
  title: string;
  sub: string;
  focus: string;
  icon: MotifName;
  img: string;
  alt: string;
}[] = [
  {
    id: "plant",
    tag: "Plant & Capacity",
    title: "Food Processing Plant Planning and Setup",
    sub: "Size the plant, plan utilities & hygiene zoning, and align funding & licences.",
    focus: "Plant layout & zoning",
    icon: "factory",
    img: asset("img/1565608087341-404b25492fee.jpg"),
    alt: "Food manufacturing kitchen and commercial processing setup",
  },
  {
    id: "process",
    tag: "Process & SOPs",
    title: "Processing Technology and Process Development",
    sub: "Turn kitchen recipes into repeatable process flows, CCPs, trials & SOPs.",
    focus: "Trials, CCPs & SOPs",
    icon: "flask",
    img: asset("img/1581092160562-40aa08e78837.jpg"),
    alt: "Engineer reviewing industrial food processing parameters",
  },
  {
    id: "machinery",
    tag: "Machinery & Flow",
    title: "Machinery, Layout and Production Capacity",
    sub: "Vendor-neutral specs, one-way material flow & balanced throughput.",
    focus: "Line balance & specs",
    icon: "gear",
    img: asset("img/1581092160607-ee22621dd758.jpg"),
    alt: "Commissioned food processing production machinery",
  },
];

export default function ProcessingHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % VIEWS.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = VIEWS[idx];

  return (
    <div
      className="phv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="phv-media">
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
        <span className="phv-badge">{current.tag}</span>
        <div className="phv-cap">
          <span className="phv-cap-n">0{idx + 1}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <strong>{current.title}</strong>
              <small>{current.sub}</small>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="phv-ctrl">
        <div className="phv-ctrl-head">
          <span>Food technologists × Engineers</span>
          <small>New &amp; existing units</small>
        </div>
        <ul className="phv-tabs" role="tablist" aria-label="Food processing advisory focus">
          {VIEWS.map((v, i) => {
            const on = i === idx;
            return (
              <li key={v.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`phv-tab${on ? " on" : ""}`}
                  onClick={() => setIdx(i)}
                >
                  <span className="phv-tab-icon">
                    <Motif name={v.icon} size={18} strokeWidth={1.8} />
                  </span>
                  <span className="phv-tab-text">
                    <strong>{v.tag}</strong>
                    <small>{v.focus}</small>
                  </span>
                  <Arrow />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="phv-foot">
          <span>From feasibility study to first commercial batch</span>
          <strong>0{idx + 1} / 0{VIEWS.length}</strong>
        </div>
      </div>
    </div>
  );
}

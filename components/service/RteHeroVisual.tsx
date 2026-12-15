"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";

/** Overlapping RTE vs RTC dual-photo focus + interactive 5-route preservation & shelf-life dial (distinct from Pages 01-04, 15, 16). */
export default function RteHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [techIdx, setTechIdx] = useState(0);
  const [focusCat, setFocusCat] = useState<0 | 1>(0);
  const [paused, setPaused] = useState(false);

  const cats = data.categories?.items ?? [];
  const tech = data.techMatrix;
  const items = tech?.items ?? [];

  useEffect(() => {
    if (!inView || paused || items.length < 2) return;
    const t = setTimeout(() => {
      setTechIdx((i) => {
        const next = (i + 1) % items.length;
        setFocusCat(next === 2 || next === 3 ? 1 : 0);
        return next;
      });
    }, 3600);
    return () => clearTimeout(t);
  }, [inView, paused, techIdx, items.length]);

  const currentTech = items[techIdx];
  if (!tech || !currentTech || cats.length < 2) return null;

  return (
    <div
      className="rt-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="rt-duet">
        {cats.slice(0, 2).map((c, ci) => {
          const on = focusCat === ci;
          return (
            <button
              key={c.title}
              type="button"
              className={`rt-card${on ? " on" : ""}`}
              onClick={() => {
                setFocusCat(ci as 0 | 1);
                setTechIdx(ci === 0 ? 0 : 2);
              }}
            >
              <div className="rt-card-photo">
                <img className="fill-img" src={c.img} alt={c.alt} />
                <span className="rt-card-icon">
                  <Motif name={c.icon} size={18} strokeWidth={2} />
                </span>
              </div>
              <div className="rt-card-foot">
                <small>0{ci + 1}</small>
                <strong>{c.title}</strong>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rt-dial">
        <div className="rt-dial-tabs" role="tablist" aria-label={tech.heading}>
          {items.map((it, i) => {
            const on = i === techIdx;
            return (
              <button
                key={it.tech}
                type="button"
                role="tab"
                aria-selected={on}
                className={`rt-tab${on ? " on" : ""}`}
                onClick={() => {
                  setTechIdx(i);
                  setFocusCat(i === 2 || i === 3 ? 1 : 0);
                }}
              >
                <Motif name={it.icon} size={14} strokeWidth={2} />
                <span>{it.tech}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentTech.tech}
            className="rt-readout"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="rt-readout-main">
              <span className="rt-storage-pill">{tech.columns[3]} · {currentTech.storage}</span>
              <h3>{currentTech.tech}</h3>
              <p>{currentTech.products}</p>
            </div>
            <div className="rt-shelf">
              <small>{tech.columns[2]}</small>
              <strong>{currentTech.shelfLife}</strong>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

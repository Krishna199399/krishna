"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

const STAGE_IMGS = [
  "1565608087341-404b25492fee",
  "1486406146926-c627a92ad1ab",
  "1486406146926-c627a92ad1ab",
  "1581092160607-ee22621dd758",
  "1532187863486-abf9dbad1b69",
  "1581091226825-a6a2a5aee158",
  "1556911220-e15b29be8c8f",
  "1586528116311-ad8dd3c8310d",
];

/** 8-Gate Dark Execution Console + Interactive "We handle / You keep" Responsibility Split Deck (distinct from Pages 01-04, 15, 16, 18). */
export default function TurnkeyHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [gateIdx, setGateIdx] = useState(0);
  const [splitIdx, setSplitIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const steps = data.processSteps.steps;
  const split = data.responsibilitySplit;
  const rows = split?.rows ?? [];

  useEffect(() => {
    if (!inView || paused || steps.length < 2) return;
    const t = setTimeout(() => {
      setGateIdx((g) => (g + 1) % steps.length);
      if (rows.length > 1) {
        setSplitIdx((s) => (s + 1) % rows.length);
      }
    }, 3500);
    return () => clearTimeout(t);
  }, [inView, paused, gateIdx, steps.length, rows.length]);

  const step = steps[gateIdx];
  const row = rows[splitIdx];
  if (!step || !split || !row) return null;

  const activeImg = asset(`img/${STAGE_IMGS[gateIdx % STAGE_IMGS.length]}.jpg`);

  return (
    <div
      className="tk-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="tk-console">
        <div className="tk-console-top">
          <div className="tk-thumb">
            <AnimatePresence initial={false}>
              <motion.img
                key={activeImg}
                className="fill-img"
                src={activeImg}
                alt={step.name}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease }}
              />
            </AnimatePresence>
            <span className="tk-gate-pill">0{gateIdx + 1} / 0{steps.length}</span>
          </div>

          <div className="tk-readout">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.name}
                className="tk-readout-inner"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
              >
                {step.count && (
                  <div className="tk-readout-meta">
                    <Motif name="factory" size={14} strokeWidth={2} />
                    <span>{step.count}</span>
                  </div>
                )}
                <h3>{step.name}</h3>
                <p><RichText parts={step.text} /></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="tk-gates" role="tablist" aria-label={data.processSteps.heading}>
          {steps.map((s, i) => {
            const on = i === gateIdx;
            const done = i < gateIdx;
            return (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={on}
                className={`tk-gate${on ? " on" : done ? " done" : ""}`}
                onClick={() => setGateIdx(i)}
              >
                <span className="tk-gate-head">
                  <small>0{i + 1}</small>
                  {s.count && <i>{s.count}</i>}
                </span>
                <strong>{s.name}</strong>
              </button>
            );
          })}
        </div>
      </div>

      <div className="tk-own">
        <div className="tk-own-head">
          <div className="tk-own-cols">
            <span className="tk-own-tag primary">{split.columns[0]}</span>
            <span className="tk-own-tag secondary">{split.columns[1]}</span>
          </div>
          <div className="tk-own-dots" role="tablist" aria-label={split.heading}>
            {rows.map((r, i) => (
              <button
                key={r.left}
                type="button"
                role="tab"
                aria-selected={i === splitIdx}
                aria-label={`${split.columns[0]}: ${r.left}`}
                className={`tk-dot${i === splitIdx ? " on" : ""}`}
                onClick={() => setSplitIdx(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={row.left}
            className="tk-own-pair"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="tk-own-box left">
              <p>{row.left}</p>
            </div>
            <span className="tk-own-mid" aria-hidden>
              <Motif name={row.icon} size={16} strokeWidth={2} />
            </span>
            <div className="tk-own-box right">
              <p>{row.right}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

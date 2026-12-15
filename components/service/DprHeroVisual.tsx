"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

const FORMAT_IMGS = [
  "1486406146926-c627a92ad1ab",
  "1500382017468-9049fed747ef",
  "1581092160607-ee22621dd758",
  "1565608087341-404b25492fee",
  "1586528116311-ad8dd3c8310d",
];

/** Ruled paper S5b funding-format ledger + photo aperture over dark 6-component S5a blueprint strip (strictly verbatim). */
export default function DprHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [fmtIdx, setFmtIdx] = useState(0);
  const [compIdx, setCompIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const useMatrix = data.reportChapters;
  const formats = useMatrix?.items ?? [];
  const components = data.componentCards?.items ?? [];

  useEffect(() => {
    if (!inView || paused || formats.length < 2) return;
    const t = setTimeout(() => {
      setFmtIdx((f) => (f + 1) % formats.length);
      if (components.length > 1) {
        setCompIdx((c) => (c + 1) % components.length);
      }
    }, 3600);
    return () => clearTimeout(t);
  }, [inView, paused, fmtIdx, formats.length, components.length]);

  const fmt = formats[fmtIdx];
  const comp = components[compIdx];
  if (!useMatrix || !fmt || !comp) return null;

  const activeImg = asset(`img/${FORMAT_IMGS[fmtIdx % FORMAT_IMGS.length]}.jpg`);

  return (
    <div
      className="dp-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="dp-dossier">
        <div className="dp-tabs" role="tablist" aria-label={useMatrix.heading}>
          {formats.map((f, i) => {
            const on = i === fmtIdx;
            return (
              <button
                key={f.section}
                type="button"
                role="tab"
                aria-selected={on}
                className={`dp-tab${on ? " on" : ""}`}
                onClick={() => setFmtIdx(i)}
              >
                <span>0{i + 1}</span>
                <strong>{f.section}</strong>
              </button>
            );
          })}
        </div>

        <div className="dp-folio">
          <div className="dp-photo">
            <AnimatePresence initial={false}>
              <motion.img
                key={activeImg}
                className="fill-img"
                src={activeImg}
                alt={fmt.section}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease }}
              />
            </AnimatePresence>
            <span className="dp-count">0{fmtIdx + 1} / 0{formats.length}</span>
          </div>

          <div className="dp-ledger">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={fmt.section}
                className="dp-ledger-body"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease }}
              >
                <div>
                  <small>{useMatrix.columns[0]}</small>
                  <h3>{fmt.section}</h3>
                </div>
                <div className="dp-diff">
                  <small>{useMatrix.columns[1]}</small>
                  <p>{fmt.covers}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            {useMatrix.note && (
              <p className="dp-note">
                <RichText parts={useMatrix.note} />
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="dp-blueprint">
        <div className="dp-comp-pills" role="tablist" aria-label={data.componentCards?.heading}>
          {components.map((c, i) => {
            const on = i === compIdx;
            return (
              <button
                key={c.title}
                type="button"
                role="tab"
                aria-selected={on}
                className={`dp-comp${on ? " on" : ""}`}
                onClick={() => setCompIdx(i)}
              >
                <span>0{i + 1}</span>
                <b>{c.title}</b>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={comp.title}
            className="dp-comp-readout"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            <span className="dp-comp-icon">
              <Motif name={comp.icon ?? "carton"} size={16} strokeWidth={2} />
            </span>
            <p>
              {comp.text && (typeof comp.text === "string" ? comp.text : <RichText parts={comp.text} />)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function RtdHeroVisual({
  categories,
  techMatrix,
}: {
  categories: NonNullable<ServicePageData["categories"]>;
  techMatrix: NonNullable<ServicePageData["techMatrix"]>;
}) {
  const [catIdx, setCatIdx] = useState(0);
  const [techIdx, setTechIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setCatIdx((prev) => (prev + 1) % categories.items.length);
      setTechIdx((prev) => (prev + 1) % techMatrix.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, categories.items.length, techMatrix.items.length]);

  const activeCat = categories.items[catIdx] ?? categories.items[0];
  const activeTech = techMatrix.items[techIdx] ?? techMatrix.items[0];
  if (!activeCat || !activeTech) return null;

  return (
    <div
      className="bv-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Panoramic 6-Category RTD Beverage Viewer (verbatim S5a) */}
      <div className="bv-stage-card">
        <div className="bv-stage-head">
          <small>{categories.heading}</small>
          <span className="bv-count" aria-hidden>
            0{catIdx + 1} / 0{categories.items.length}
          </span>
        </div>

        <div className="bv-panorama">
          <AnimatePresence initial={false}>
            <motion.img
              key={activeCat.img}
              src={activeCat.img}
              alt={activeCat.alt}
              className="fill-img"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease }}
            />
          </AnimatePresence>
          <div className="bv-pano-badge">
            <span className="bv-pano-ico" aria-hidden>
              <Motif name={activeCat.icon} size={17} strokeWidth={2} />
            </span>
            <strong>{activeCat.title}</strong>
          </div>
        </div>

        <div className="bv-cat-rail" role="tablist" aria-label={categories.heading}>
          {categories.items.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === catIdx}
              className={`bv-cat-btn${i === catIdx ? " on" : ""}`}
              onClick={() => setCatIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{c.title}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat.title}
            className="bv-cat-detail"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25, ease }}
          >
            {activeCat.bullets ? (
              <ul className="bv-bullets">
                {activeCat.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : (
              activeCat.text && (
                <p className="bv-prose">
                  <RichText parts={activeCat.text} />
                </p>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: 3x2 Preservation Technology Matrix & Telemetry Strip (verbatim S5c) */}
      <div className="bv-line-deck">
        <div className="bv-deck-head">
          <small>{techMatrix.heading}</small>
          <span className="bv-count" aria-hidden>
            0{techIdx + 1} / 0{techMatrix.items.length}
          </span>
        </div>

        <div className="bv-tech-grid" role="tablist" aria-label={techMatrix.heading}>
          {techMatrix.items.map((it, i) => (
            <button
              key={it.tech}
              type="button"
              role="tab"
              aria-selected={i === techIdx}
              className={`bv-tech-btn${i === techIdx ? " on" : ""}`}
              onClick={() => setTechIdx(i)}
            >
              <span className="bv-tech-ico" aria-hidden>
                <Motif name={it.icon} size={15} strokeWidth={2} />
              </span>
              <b>{it.tech}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTech.tech}
            className="bv-telemetry"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="bv-spec">
              <small>{techMatrix.columns[1]}</small>
              <p>{activeTech.products}</p>
            </div>
            <div className="bv-spec">
              <small>{techMatrix.columns[2]}</small>
              <strong>{activeTech.shelfLife}</strong>
            </div>
            <div className="bv-spec">
              <small>{techMatrix.columns[3]}</small>
              <strong>{activeTech.storage}</strong>
            </div>
          </motion.div>
        </AnimatePresence>

        {techMatrix.note && (
          <p className="bv-note">
            <RichText parts={techMatrix.note} />
          </p>
        )}
      </div>
    </div>
  );
}

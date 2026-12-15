"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { ease } from "../motion";

export default function CertificationHeroVisual({
  matrix,
  fssaiTable,
}: {
  matrix: NonNullable<ServicePageData["comparison"]>;
  fssaiTable: NonNullable<NonNullable<ServicePageData["componentCards"]>["table"]>;
}) {
  const [rowIdx, setRowIdx] = useState(0);
  const [tierIdx, setTierIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setRowIdx((prev) => (prev + 1) % matrix.rows.length);
      setTierIdx((prev) => (prev + 1) % fssaiTable.rows.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, matrix.rows.length, fssaiTable.rows.length]);

  const activeRow = matrix.rows[rowIdx] ?? matrix.rows[0];
  const activeTier = fssaiTable.rows[tierIdx] ?? fssaiTable.rows[0];

  return (
    <div
      className="ct-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: 5-Scenario Dual-Layer Compliance Roadmap (verbatim S4) */}
      <div className="ct-matrix-card">
        <div className="ct-head">
          <small>{matrix.heading}</small>
          <span className="ct-count" aria-hidden>
            0{rowIdx + 1} / 0{matrix.rows.length}
          </span>
        </div>

        <div className="ct-scenarios" role="tablist" aria-label={matrix.columns[0]}>
          {matrix.rows.map((r, i) => (
            <button
              key={r.point}
              type="button"
              role="tab"
              aria-selected={i === rowIdx}
              className={`ct-scen-btn${i === rowIdx ? " on" : ""}`}
              onClick={() => setRowIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{r.point}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRow.point}
            className="ct-layers"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className="ct-layer dark">
              <small>{matrix.columns[1]}</small>
              <p>{activeRow.left}</p>
            </div>
            <div className="ct-layer light">
              <small>{matrix.columns[2]}</small>
              <p>{activeRow.right}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Plant Visual + 3-Tier FSSAI Licence Switcher (verbatim S5a) */}
      <div className="ct-fssai-card">
        <div className="ct-photo">
          <img
            src={asset("img/1586528116311-ad8dd3c8310d.jpg")}
            alt="Compliant food manufacturing unit prepared for FSSAI and certification audits"
            className="fill-img"
          />
          <span className="ct-photo-ico" aria-hidden>
            <Motif name="carton" size={18} strokeWidth={2} />
          </span>
        </div>

        <div className="ct-tier-pane">
          <small className="ct-tier-kicker">{fssaiTable.columns[0]}</small>
          <div className="ct-tier-tabs" role="tablist" aria-label={fssaiTable.columns[0]}>
            {fssaiTable.rows.map((r, i) => (
              <button
                key={r.left}
                type="button"
                role="tab"
                aria-selected={i === tierIdx}
                className={`ct-tier-btn${i === tierIdx ? " on" : ""}`}
                onClick={() => setTierIdx(i)}
              >
                {r.left}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier.left}
              className="ct-tier-readout"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.28, ease }}
            >
              <small>{fssaiTable.columns[1]}</small>
              <p>{activeTier.right}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

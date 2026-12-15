"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { RichText } from "../ServiceLinks";
import { ease } from "../motion";

export default function SchemesHeroVisual({
  schemes,
  projectTypes,
}: {
  schemes: NonNullable<ServicePageData["schemeMatrix"]>;
  projectTypes: NonNullable<ServicePageData["unitMatrix"]>;
}) {
  const [schemeIdx, setSchemeIdx] = useState(0);
  const [typeIdx, setTypeIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSchemeIdx((prev) => (prev + 1) % schemes.items.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused, schemes.items.length]);

  const activeScheme = schemes.items[schemeIdx] ?? schemes.items[0];
  const activeType = projectTypes.items[typeIdx] ?? projectTypes.items[0];
  const schemeCols = schemes.columns;
  const typeCols = projectTypes.columns;

  return (
    <div
      className="sm-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Top: Dark Central-Scheme Policy Dossier (verbatim S5a) */}
      <div className="sm-dossier">
        <div className="sm-tabs" role="tablist" aria-label={schemes.heading}>
          {schemes.items.map((item, i) => (
            <button
              key={item.scheme}
              type="button"
              role="tab"
              aria-selected={i === schemeIdx}
              className={`sm-tab${i === schemeIdx ? " on" : ""}`}
              onClick={() => setSchemeIdx(i)}
            >
              <span>0{i + 1}</span>
              <b>{`${item.scheme}${item.suffix ?? ""}`}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScheme.scheme}
            className="sm-stage"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="sm-stage-head">
              <div className="sm-stage-title">
                <span className="sm-badge-icon" aria-hidden>
                  <Motif name={activeScheme.icon} size={18} strokeWidth={2} />
                </span>
                <div>
                  <small>{schemeCols[0]}</small>
                  <h3>
                    {activeScheme.href ? (
                      <a
                        href={activeScheme.href}
                        className="in-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {activeScheme.scheme}
                      </a>
                    ) : (
                      activeScheme.scheme
                    )}
                    {activeScheme.suffix}
                  </h3>
                </div>
              </div>
              <span className="sm-idx" aria-hidden>0{schemeIdx + 1}</span>
            </div>

            <dl className="sm-facts">
              <div className="sm-fact">
                <dt>{schemeCols[1]}</dt>
                <dd>{activeScheme.suits}</dd>
              </div>
              <div className="sm-fact">
                <dt>{schemeCols[2]}</dt>
                <dd>{activeScheme.support}</dd>
              </div>
              <div className="sm-fact status">
                <dt>{schemeCols[3]}</dt>
                <dd>{activeScheme.status}</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom: Warm Paper Industry & Project-Type Matcher (verbatim S5b) */}
      <div className="sm-matcher">
        <div className="sm-match-head">
          <small>{projectTypes.heading}</small>
        </div>

        <div className="sm-type-chips" role="tablist" aria-label={typeCols[0]}>
          {projectTypes.items.map((item, i) => (
            <button
              key={item.unit}
              type="button"
              role="tab"
              aria-selected={i === typeIdx}
              className={`sm-type-chip${i === typeIdx ? " on" : ""}`}
              onClick={() => setTypeIdx(i)}
            >
              <Motif name={item.icon} size={14} strokeWidth={2} />
              <span>{item.unit}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeType.unit}
            className="sm-match-readout"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="sm-match-thumb">
              <img
                src={asset("img/1574323347407-f5e1ad6d020b.jpg")}
                alt="Food and agri processing unit infrastructure"
                className="fill-img"
              />
            </div>
            <div className="sm-match-copy">
              <small>{typeCols[1]}</small>
              <p>
                {typeof activeType.focus === "string"
                  ? activeType.focus
                  : <RichText parts={activeType.focus} />}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

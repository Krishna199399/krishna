"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { asset } from "@/lib/site";
import { Motif } from "../Motifs";
import { ease } from "../motion";

const METRICS = ["CAPEX", "OPEX", "IRR", "NPV", "Payback", "Break-even"];

/** Dual-wing Technical x Economic architectural bridge visual for TEV (no tables, distinct from Pages 01-03). */
export default function TevHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [wing, setWing] = useState<0 | 1>(0);
  const [paused, setPaused] = useState(false);

  const techItems = data.categories?.items ?? [];
  const econItems = data.factors?.items ?? [];

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setWing((w) => (w === 0 ? 1 : 0)), 4200);
    return () => clearTimeout(t);
  }, [inView, paused, wing]);

  const banners = [
    { img: asset("img/1581092160607-ee22621dd758.jpg"), alt: "Industrial food processing equipment" },
    { img: asset("img/1486406146926-c627a92ad1ab.jpg"), alt: "Project cost and financial assessment" },
  ];

  return (
    <div
      className="tv-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="tv-banner">
        <AnimatePresence initial={false}>
          <motion.img
            key={banners[wing].img}
            className="fill-img"
            src={banners[wing].img}
            alt={banners[wing].alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease }}
          />
        </AnimatePresence>
        <div className="tv-banner-pills" role="tablist" aria-label="TEV dimensions">
          <button
            type="button"
            role="tab"
            aria-selected={wing === 0}
            className={`tv-pill${wing === 0 ? " on" : ""}`}
            onClick={() => setWing(0)}
          >
            <Motif name="gear" size={15} strokeWidth={2} />
            Technical
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={wing === 1}
            className={`tv-pill${wing === 1 ? " on" : ""}`}
            onClick={() => setWing(1)}
          >
            <Motif name="crate" size={15} strokeWidth={2} />
            Economic &amp; Financial
          </button>
        </div>
      </div>

      <div className="tv-bridge" aria-hidden>
        <svg viewBox="0 0 400 38" fill="none">
          <motion.path
            d="M95 2 C 95 24, 200 12, 200 36 M305 2 C 305 24, 200 12, 200 36"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
          />
        </svg>
        <span className="tv-hub">
          <Motif name="factory" size={16} strokeWidth={2} />
          TEV
        </span>
      </div>

      <div className="tv-wings">
        <div
          className={`tv-wing${wing === 0 ? " on" : ""}`}
          onClick={() => setWing(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setWing(0)}
        >
          <div className="tv-wing-head">
            <span className="tv-wing-n">01</span>
            <strong>Technical Feasibility</strong>
          </div>
          <ul className="tv-wing-list">
            {techItems.map((it) => (
              <li key={it.title}>
                <Motif name={it.icon} size={14} strokeWidth={2} />
                <span>{it.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`tv-wing${wing === 1 ? " on" : ""}`}
          onClick={() => setWing(1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setWing(1)}
        >
          <div className="tv-wing-head">
            <span className="tv-wing-n">02</span>
            <strong>Economic &amp; Financial</strong>
          </div>
          <ul className="tv-wing-list">
            {econItems.map((it) => (
              <li key={it.title}>
                <Motif name={it.icon} size={14} strokeWidth={2} />
                <span>{it.title}</span>
              </li>
            ))}
          </ul>
          <div className="tv-metrics">
            {METRICS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="tv-foot">
        <Motif name="gear" size={15} strokeWidth={2} />
        <span>{data.deliverables.items[0]}</span>
      </div>
    </div>
  );
}

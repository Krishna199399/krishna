"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { Motif } from "../Motifs";
import { ease } from "../motion";
import { RichText } from "./Sections";

/** Architectural drafting-grid blueprint + 4-station one-way flow + 8-stage commissioning ribbon (distinct from Pages 01-04). */
export default function PlantHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [unitIdx, setUnitIdx] = useState(0);
  const [stationIdx, setStationIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const units = data.categories?.items ?? [];
  const stations = data.factors?.items ?? [];
  const milestones = data.processSteps.steps;

  useEffect(() => {
    if (!inView || paused || units.length < 2 || stations.length < 2) return;
    const t = setTimeout(() => {
      setStationIdx((s) => (s + 1) % stations.length);
      setUnitIdx((u) => (u + 1) % units.length);
    }, 3600);
    return () => clearTimeout(t);
  }, [inView, paused, unitIdx, stationIdx, units.length, stations.length]);

  const unit = units[unitIdx];
  const station = stations[stationIdx];
  if (!unit || !station) return null;

  return (
    <div
      className="pl-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="pl-units" role="tablist" aria-label={data.categories?.heading}>
        {units.map((u, i) => {
          const on = i === unitIdx;
          return (
            <button
              key={u.title}
              type="button"
              role="tab"
              aria-selected={on}
              className={`pl-unit-pill${on ? " on" : ""}`}
              onClick={() => setUnitIdx(i)}
            >
              <Motif name={u.icon} size={14} strokeWidth={2} />
              <span>{u.title}</span>
            </button>
          );
        })}
      </div>

      <div className="pl-blueprint">
        <div className="pl-stations" role="tablist" aria-label={data.factors?.heading}>
          <div className="pl-flow-line" aria-hidden>
            <motion.span
              className="pl-flow-fill"
              animate={{ scaleX: (stationIdx + 1) / Math.max(1, stations.length) }}
              transition={{ duration: 0.55, ease }}
            />
          </div>
          {stations.map((st, i) => {
            const on = i === stationIdx;
            const done = i < stationIdx;
            return (
              <button
                key={st.title}
                type="button"
                role="tab"
                aria-selected={on}
                className={`pl-station${on ? " on" : done ? " done" : ""}`}
                onClick={() => setStationIdx(i)}
              >
                <span className="pl-station-node">
                  <Motif name={st.icon} size={17} strokeWidth={2} />
                </span>
                <small>0{i + 1}</small>
                <strong>{st.title}</strong>
              </button>
            );
          })}
        </div>

        <div className="pl-split">
          <div className="pl-photo">
            <AnimatePresence initial={false}>
              <motion.img
                key={unit.img}
                className="fill-img"
                src={unit.img}
                alt={unit.alt}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease }}
              />
            </AnimatePresence>
            <span className="pl-photo-tag">
              <Motif name={unit.icon} size={14} strokeWidth={2} />
              {unit.title}
            </span>
          </div>

          <div className="pl-spec">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={station.title}
                className="pl-spec-body"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
              >
                <span className="pl-spec-kicker">0{stationIdx + 1} · {station.title}</span>
                <p><RichText parts={typeof station.text === "string" ? [station.text] : station.text} /></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="pl-milestones" aria-label={data.processSteps.heading}>
        {milestones.map((m, i) => {
          const active = i === (stationIdx * 2) % milestones.length || i === (stationIdx * 2 + 1) % milestones.length;
          return (
            <span key={m.name} className={`pl-ms${active ? " on" : ""}`}>
              <b>{i + 1}</b>
              <span>{m.name}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

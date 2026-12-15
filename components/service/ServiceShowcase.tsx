"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ShowcaseConfig } from "@/lib/services/types";
import { DrawMotif, Motif } from "../Motifs";
import { Arrow, ease } from "../motion";

const RADAR_CX = 170;
const RADAR_CY = 112;
const RADAR_R = 66;

function polar(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: RADAR_CX + radius * Math.cos(rad),
    y: RADAR_CY + radius * Math.sin(rad),
  };
}

function pentagonPoints(scale: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const p = polar(i * 72, RADAR_R * scale);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");
}

function RadarView({ radar }: { radar: NonNullable<ShowcaseConfig["radar"]> }) {
  const valuePoints = radar.scores
    .map((score, i) => {
      const p = polar(i * 72, (RADAR_R * Math.max(20, Math.min(100, score))) / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  const labelOffsets = [
    { dx: 0, dy: -12, anchor: "middle" as const },
    { dx: 12, dy: 4, anchor: "start" as const },
    { dx: 8, dy: 14, anchor: "start" as const },
    { dx: -8, dy: 14, anchor: "end" as const },
    { dx: -12, dy: 4, anchor: "end" as const },
  ];

  return (
    <div className="sc-radar-stage">
      <svg className="sc-radar-svg" viewBox="0 0 340 228" role="img" aria-label="Five-factor feasibility balance diagram">
        <defs>
          <linearGradient id="c2exRadarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(19, 169, 154, 0.34)" />
            <stop offset="100%" stopColor="rgba(61, 116, 201, 0.24)" />
          </linearGradient>
        </defs>
        {[0.38, 0.69, 1].map((ring) => (
          <polygon key={ring} points={pentagonPoints(ring)} className="sc-radar-ring" />
        ))}
        {Array.from({ length: 5 }, (_, i) => {
          const outer = polar(i * 72, RADAR_R);
          return <line key={i} x1={RADAR_CX} y1={RADAR_CY} x2={outer.x} y2={outer.y} className="sc-radar-spoke" />;
        })}
        <motion.polygon
          points={valuePoints}
          fill="url(#c2exRadarFill)"
          className="sc-radar-shape"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease }}
          style={{ transformOrigin: `${RADAR_CX}px ${RADAR_CY}px` }}
        />
        {radar.scores.map((score, i) => {
          const pt = polar(i * 72, (RADAR_R * Math.max(20, Math.min(100, score))) / 100);
          const lbl = polar(i * 72, RADAR_R + 12);
          const off = labelOffsets[i];
          return (
            <g key={radar.axes[i]}>
              <motion.circle
                cx={pt.x}
                cy={pt.y}
                r={4}
                className="sc-radar-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.25 + i * 0.06, ease }}
              />
              <text
                x={lbl.x + off.dx}
                y={lbl.y + off.dy}
                textAnchor={off.anchor}
                className="sc-radar-label"
              >
                {radar.axes[i]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="sc-tradeoffs">
        <span className="sc-mini-label">Filtered out early</span>
        <div className="sc-tradeoff-pills">
          {radar.tradeoffs.map((t, i) => (
            <motion.div
              key={t.label}
              className="sc-tradeoff-chip"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.08, ease }}
            >
              <strong>{t.label}</strong>
              <span>{t.reason}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MethodologyView({ methodology }: { methodology: NonNullable<ShowcaseConfig["methodology"]> }) {
  return (
    <div className="sc-method-stage">
      <div className="sc-method-hub">
        <DrawMotif name="bowl" size={32} strokeWidth={1.6} />
        <strong>{methodology.hubLabel}</strong>
      </div>
      <div className="sc-method-pillars">
        {methodology.pillars.map((p, i) => (
          <motion.div
            key={p.title}
            className="sc-method-card"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: i * 0.09, ease }}
          >
            <span className="sc-method-icon">
              <Motif name={p.icon} size={20} strokeWidth={2} />
            </span>
            <div>
              <strong>{p.title}</strong>
              <p>{p.summary}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** Non-table interactive hero showcase: orbital constellation -> methodology/radar -> fanned photo cards -> spotlight dossier. */
export default function ServiceShowcase({ showcase }: { showcase: ShowcaseConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => {
      setPhase((p) => (p + 1) % showcase.phases.length);
    }, 3600);
    return () => clearTimeout(t);
  }, [inView, paused, phase, showcase.phases.length]);

  const modeBadge =
    showcase.badge ??
    (showcase.mode === "lab"
      ? "Formulation Lens"
      : showcase.mode === "plant"
        ? "Facility Blueprint"
        : showcase.mode === "pillars"
          ? "Research Design"
          : "Decision Lens");

  return (
    <div
      className={`showcase showcase-${showcase.mode}`}
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="sc-head">
        <div className="sc-head-top">
          <span className="sc-mode-pill">{modeBadge}</span>
          <div className="sc-context">
            {showcase.contextPills.map((pill) => (
              <span key={pill}>{pill}</span>
            ))}
          </div>
        </div>

        <ol className="sc-tabs" aria-label="Visual walkthrough phases">
          {showcase.phases.map((label, i) => {
            const active = i === phase;
            return (
              <li key={label} className={active ? "on" : i < phase ? "done" : ""}>
                <button type="button" onClick={() => setPhase(i)} aria-pressed={active}>
                  <span className="sc-tab-num">0{i + 1}</span>
                  <span className="sc-tab-label">{label}</span>
                  {active && <motion.i layoutId="scTabBar" className="sc-tab-bar" transition={{ duration: 0.45, ease }} />}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="sc-stage">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="phase-constellation"
              className="sc-pane sc-constellation"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
            >
              <div className="sc-orbit-center" aria-hidden>
                <div className="sc-orbit-ring" />
                <DrawMotif name={showcase.shortlist[0]?.icon ?? "bean"} size={44} strokeWidth={1.5} />
                <span>{showcase.constellation.length} areas</span>
              </div>
              <div className="sc-nodes">
                {showcase.constellation.map((node, i) => (
                  <motion.div
                    key={node.label}
                    className={`sc-node${node.tag ? " featured" : ""}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: i * 0.06, ease }}
                  >
                    <span className="sc-node-icon">
                      <Motif name={node.icon} size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <strong>{node.label}</strong>
                      {node.tag && <small>{node.tag}</small>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 1 && (
            <motion.div
              key="phase-middle"
              className="sc-pane"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
            >
              {showcase.radar
                ? <RadarView radar={showcase.radar} />
                : showcase.methodology
                  ? <MethodologyView methodology={showcase.methodology} />
                  : null}
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="phase-shortlist"
              className="sc-pane sc-fan"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease }}
            >
              {showcase.shortlist.slice(0, 3).map((item, i) => (
                <motion.article
                  key={item.title}
                  className={`sc-fan-card pos-${i}`}
                  initial={{ opacity: 0, y: 18, rotate: i === 0 ? -4 : i === 2 ? 4 : 0 }}
                  animate={{ opacity: 1, y: 0, rotate: i === 0 ? -2.2 : i === 2 ? 2.2 : 0 }}
                  transition={{ duration: 0.55, delay: i * 0.09, ease }}
                  onClick={() => setPhase(3)}
                >
                  <div className="sc-fan-photo">
                    <img className="fill-img" src={item.img} alt={item.alt} />
                    <span className="sc-fan-badge">
                      <Motif name={item.icon} size={18} strokeWidth={2.1} />
                    </span>
                  </div>
                  <div className="sc-fan-body">
                    <small>0{i + 1}</small>
                    <strong>{item.title}</strong>
                    <span>{item.tag}</span>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {phase === 3 && (
            <motion.div
              key="phase-spotlight"
              className="sc-pane sc-spotlight"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease }}
            >
              <div className="sc-spot-media">
                <img className="fill-img" src={showcase.spotlight.img} alt={showcase.spotlight.alt} />
                <span className="sc-spot-pill">{showcase.spotlight.badge}</span>
              </div>
              <div className="sc-spot-body">
                {showcase.spotlight.metric && <span className="sc-spot-metric">{showcase.spotlight.metric}</span>}
                <h3>{showcase.spotlight.title}</h3>
                {showcase.spotlight.summary && <p>{showcase.spotlight.summary}</p>}
                {showcase.spotlight.bullets && (
                  <ul className="sc-spot-list">
                    {showcase.spotlight.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                <div className="sc-spot-path" aria-label="Next steps">
                  {showcase.spotlight.pathway.map((step, i) => (
                    <span key={step} className="sc-path-step">
                      {i > 0 && <Arrow dir="right" />}
                      <b>{step}</b>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="sc-foot">
        <span>{showcase.caption ?? ""}</span>
        <div className="sc-foot-controls">
          <button
            type="button"
            className="sc-replay"
            onClick={() => setPhase((p) => (p + 1) % showcase.phases.length)}
          >
            Next view <Arrow dir="right" />
          </button>
        </div>
      </div>
    </div>
  );
}

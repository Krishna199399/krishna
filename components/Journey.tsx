"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { journey } from "@/lib/content";
import { DrawMotif, type MotifName } from "./Motifs";
import { Eyebrow, Reveal, SplitText, ease } from "./motion";

/* An illustrated scene per stage: farm → lab → factory → shelf → growth */
const SCENES: { m: MotifName; x: number; y: number; s: number; fill?: string }[][] = [
  [{ m: "wheat", x: 12, y: 18, s: 150, fill: "rgba(232,160,72,.14)" }, { m: "fruit", x: 52, y: 8, s: 120, fill: "rgba(232,160,72,.16)" }, { m: "leaf", x: 50, y: 52, s: 110, fill: "rgba(110,160,80,.12)" }],
  [{ m: "bowl", x: 8, y: 40, s: 140 }, { m: "citrus", x: 52, y: 10, s: 110, fill: "rgba(232,160,72,.14)" }, { m: "drop", x: 60, y: 54, s: 80, fill: "rgba(19,169,154,.12)" }],
  [{ m: "flask", x: 14, y: 14, s: 150, fill: "rgba(19,169,154,.10)" }, { m: "jar", x: 56, y: 36, s: 120, fill: "rgba(232,160,72,.10)" }, { m: "bean", x: 54, y: 6, s: 60 }],
  [{ m: "factory", x: 8, y: 26, s: 190, fill: "rgba(61,116,201,.07)" }, { m: "gear", x: 62, y: 8, s: 90 }, { m: "gear", x: 74, y: 40, s: 56 }],
  [{ m: "bottle", x: 10, y: 10, s: 160, fill: "rgba(19,169,154,.10)" }, { m: "carton", x: 42, y: 30, s: 130, fill: "rgba(61,116,201,.08)" }, { m: "crate", x: 66, y: 50, s: 100 }],
  [{ m: "leaf", x: 10, y: 30, s: 120, fill: "rgba(110,160,80,.12)" }, { m: "cup", x: 44, y: 8, s: 110 }, { m: "chili", x: 58, y: 50, s: 110, fill: "rgba(200,80,60,.10)" }],
];

function Scene({ i }: { i: number }) {
  return (
    <motion.div className="scene" key={i}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
      transition={{ duration: 0.5, ease }}>
      {SCENES[i].map((s, k) => (
        <div key={k} className="scene-item" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + k, repeat: Infinity, ease: "easeInOut" }}>
            <DrawMotif name={s.m} size={s.s} delay={k * 0.18} duration={1.3} strokeWidth={1.1} fill={s.fill} once={false} />
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const rail = useTransform(smooth, [0, 1], [0, 1]);
  const [idx, setIdx] = useState(0);
  const n = journey.stages.length;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIdx(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999))));
  });

  const stage = journey.stages[idx];

  return (
    <section className="journey" id="journey">
      <div className="wrap journey-intro">
        <Reveal><Eyebrow>The connected manufacturing journey</Eyebrow></Reveal>
        <h2><SplitText text="Different starting points." /> <SplitText className="serif-accent" text="One connected view." delay={0.25} /></h2>
        <Reveal delay={0.1}><p>A business does not move through a neat checklist. Product, process, investment and facility decisions influence one another. C2Ex helps bring those decisions into the same project view.</p></Reveal>
      </div>

      {/* Desktop: pinned scroll story */}
      <div className="journey-pin" ref={ref} style={{ height: `${n * 70 + 30}vh` }}>
        <div className="journey-sticky">
          <div className="wrap journey-stage-grid">
            <div className="journey-copy">
              <div className="journey-count">
                <span className="big">0{idx + 1}</span><span className="of">/ 0{n}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={idx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                  <span className="stage-tag">{stage.tag}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="journey-scene">
              <div className="scene-plate" aria-hidden />
              <AnimatePresence mode="wait"><Scene i={idx} key={idx} /></AnimatePresence>
            </div>
          </div>

          <div className="wrap journey-rail">
            <div className="rail-line"><motion.span style={{ scaleX: rail }} /></div>
            <ol>
              {journey.stages.map((s, i) => (
                <li key={s.title} className={i <= idx ? "on" : ""}>
                  <i />{s.title}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Mobile: stacked stages */}
      <div className="wrap journey-mobile">
        {journey.stages.map((s, i) => (
          <Reveal key={s.title} className="jm-stage">
            <div className="jm-art"><DrawMotif name={SCENES[i][0].m} size={64} strokeWidth={1.3} fill={SCENES[i][0].fill} /></div>
            <div>
              <span className="stage-tag">0{i + 1} · {s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="wrap">
        <Reveal className="journey-foot">
          <div className="branches">
            {journey.branches.map((b, i) => (
              <span key={b}><b>{String.fromCharCode(65 + i)}</b>{b}</span>
            ))}
          </div>
          <p><strong>The important part is the connection.</strong> A new product can trigger a process change. A process change can require new machinery. Expansion can change investment and facility needs. The route adapts to the business, not the other way around.</p>
        </Reveal>
      </div>
    </section>
  );
}

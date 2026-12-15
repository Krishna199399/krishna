"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { hero, marquee } from "@/lib/content";
import { DrawMotif, Motif, type MotifName } from "./Motifs";
import { Arrow, Eyebrow, Magnetic, SplitText, ease } from "./motion";

/* Motifs orbiting the central plate: position (% of stage), size, depth for parallax, spot fill */
const ORBIT: { n: MotifName; x: number; y: number; s: number; d: number; fill?: string; tone?: string }[] = [
  { n: "wheat", x: 9, y: 16, s: 86, d: 1.4, tone: "saffron" },
  { n: "fruit", x: 74, y: 6, s: 72, d: 1.0, fill: "rgba(232,160,72,.16)", tone: "saffron" },
  { n: "cup", x: 86, y: 44, s: 62, d: 1.8 },
  { n: "jar", x: 70, y: 68, s: 70, d: 1.2, fill: "rgba(19,169,154,.10)" },
  { n: "chili", x: 38, y: 86, s: 60, d: 2.0, tone: "chili" },
  { n: "carton", x: 6, y: 56, s: 64, d: 1.6, fill: "rgba(61,116,201,.08)" },
  { n: "bean", x: 26, y: 2, s: 40, d: 2.4 },
  { n: "gear", x: 92, y: 22, s: 40, d: 2.6 },
  { n: "drop", x: 18, y: 44, s: 34, d: 2.2, tone: "teal" },
];

const LABELS = [
  { t: hero.labels[0], cls: "lab-a" },
  { t: hero.labels[1], cls: "lab-b" },
  { t: hero.labels[2], cls: "lab-c" },
  { t: hero.labels[3], cls: "lab-d" },
];

function OrbitItem({ m, i, scroll, px, py }: { m: (typeof ORBIT)[number]; i: number; scroll: MotionValue<number>; px: MotionValue<number>; py: MotionValue<number> }) {
  const sy = useTransform(scroll, [0, 1], [0, -90 * m.d]);
  const mx = useTransform(px, (v) => v * 14 * m.d);
  const my = useTransform(py, (v) => v * 14 * m.d);
  const y = useTransform([sy, my] as MotionValue<number>[], ([a, b]: number[]) => a + b);
  return (
    <motion.div className={`orbit-item tone-${m.tone ?? "ink"}`} style={{ left: `${m.x}%`, top: `${m.y}%`, x: mx, y }}>
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [0, i % 2 ? 4 : -4, 0] }}
        transition={{ duration: 5 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
      >
        <DrawMotif name={m.n} size={m.s} delay={0.5 + i * 0.12} fill={m.fill} strokeWidth={1.35} />
      </motion.div>
    </motion.div>
  );
}

function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const plateY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const plateRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  return (
    <div
      ref={ref}
      className="hero-stage"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { px.set(0); py.set(0); }}
      aria-label="Illustration: raw materials, beverages and finished products connected through C2Ex"
      role="img"
    >
      <motion.div className="plate" style={{ y: plateY }}
        initial={{ scale: 0.86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease }}>
        <motion.svg className="ring-text" viewBox="0 0 400 400" style={{ rotate: plateRotate }} aria-hidden>
          <defs><path id="ring" d="M200 200m-155 0a155 155 0 1 1 310 0a155 155 0 1 1-310 0" /></defs>
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} style={{ originX: "200px", originY: "200px" }}>
            <text><textPath href="#ring" startOffset="0" textLength="970" lengthAdjust="spacing">
              {"FOOD · BEVERAGE · INGREDIENTS · PROCESSING · PACKAGING · SCALE-UP · "}
            </textPath></text>
          </motion.g>
        </motion.svg>
        <div className="plate-rings" aria-hidden><i /><i /><i /></div>
        <div className="plate-centre">
          <div className="centre-art">
            <DrawMotif name="bottle" size={150} className="ca-bottle" delay={0.3} duration={2} strokeWidth={1.2} fill="rgba(19,169,154,.10)" />
            <DrawMotif name="leaf" size={86} className="ca-leaf" delay={0.9} strokeWidth={1.2} fill="rgba(110,160,80,.12)" />
            <DrawMotif name="citrus" size={78} className="ca-citrus" delay={1.2} strokeWidth={1.2} fill="rgba(232,160,72,.14)" />
          </div>
          <motion.div className="centre-caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8, ease }}>
            Ingredient <em>to</em> product
          </motion.div>
        </div>
      </motion.div>

      {ORBIT.map((m, i) => <OrbitItem key={m.n} m={m} i={i} scroll={scrollYProgress} px={px} py={py} />)}

      {LABELS.map((l, i) => (
        <motion.div key={l.t} className={`hero-label ${l.cls}`}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + i * 0.15, duration: 0.8, ease }}>
          <span>0{i + 1}</span>{l.t}
        </motion.div>
      ))}
    </div>
  );
}

const MARQUEE_ICONS: MotifName[] = ["citrus", "wheat", "chili", "bowl", "bottle", "carton", "flask", "leaf", "fruit", "bean", "gear", "crate"];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy-col">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>
          <h1>
            <SplitText text={hero.titleTop} className="h1-line" delay={0.15} />
            <SplitText text={hero.titleGrad} className="h1-line serif-accent" delay={0.45} />
          </h1>
          <motion.p className="hero-copy" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease }}>
            {hero.copy}
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}>
            <Magnetic className="btn btn-dark" href="#solutions">Find your starting point <Arrow /></Magnetic>
            <Magnetic className="btn btn-line" href="#journey">See how it comes together <Arrow dir="down" /></Magnetic>
          </motion.div>
          <motion.p className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }}>
            {hero.note}
          </motion.p>
        </div>
        <HeroStage />
      </div>

      <div className="marquee" aria-label="Categories we work across">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-group" key={k} aria-hidden={k === 1}>
              {marquee.map((m, i) => (
                <span key={m} className="marquee-item">
                  <Motif name={MARQUEE_ICONS[i % MARQUEE_ICONS.length]} size={22} strokeWidth={1.6} />
                  {m}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

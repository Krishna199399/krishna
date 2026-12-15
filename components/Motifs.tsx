"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

/* Hand-drawn food & beverage line motifs on a 64×64 grid.
   Each motif is a list of stroke paths so it can be "drawn" with pathLength. */

const gear = (() => {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const p = (r: number) => `${(32 + r * Math.cos(a)).toFixed(1)} ${(32 + r * Math.sin(a)).toFixed(1)}`;
    return `M${p(15)}L${p(21)}`;
  });
  return ["M32 17a15 15 0 1 0 0.01 0", "M32 26a6 6 0 1 0 0.01 0", ...teeth];
})();

const citrus = (() => {
  const seg = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return `M32 32L${(32 + 17 * Math.cos(a)).toFixed(1)} ${(32 + 17 * Math.sin(a)).toFixed(1)}`;
  });
  return ["M32 10a22 22 0 1 0 0.01 0", "M32 15a17 17 0 1 0 0.01 0", ...seg];
})();

const grain = (y: number, side: 1 | -1) =>
  side === -1 ? `M32 ${y}c-7-1-11-6-11-12 7 0 11 5 11 12z` : `M32 ${y}c7-1 11-6 11-12-7 0-11 5-11 12z`;

export const MOTIFS = {
  wheat: ["M32 61V12", "M32 15c-2.5-4-2.5-8 0-11 2.5 3 2.5 7 0 11z", grain(24, -1), grain(24, 1), grain(34, -1), grain(34, 1), grain(44, -1), grain(44, 1)],
  leaf: ["M10 54C10 28 28 12 54 10c0 26-16 44-44 44z", "M10 54 42 22", "M24 40h12", "M30 34v-10"],
  fruit: ["M32 22c-10-6-22 0-22 14 0 12 9 22 18 22 2 0 3-1 4-1s2 1 4 1c9 0 18-10 18-22 0-14-12-20-22-14z", "M32 22c0-6 2-10 6-12", "M35 16c4-6 10-6 14-4-3 5-9 6-14 4z"],
  chili: ["M22 20c-6 12-2 28 12 34 7 3 15 2 20-1-12-2-22-14-24-31", "M22 20c2-3 6-4 8-1", "M26 19c0-5 2-9 6-11"],
  cup: ["M14 26h30v12c0 9-7 16-15 16s-15-7-15-16z", "M44 30h3a6 6 0 0 1 0 12h-4", "M22 19c-2-3 2-5 0-8", "M30 19c-2-3 2-5 0-8", "M38 19c-2-3 2-5 0-8", "M10 59h40"],
  bottle: ["M27 5h10v9c0 3 6 6 6 14v28a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V28c0-8 6-11 6-14z", "M21 33h22", "M21 47h22", "M27 9h10"],
  carton: ["M19 24 25 11h14l6 13v34H19z", "M19 24h26", "M25 11v-5h14v5", "M25 11l-2 13", "M27 36h10", "M27 42h10"],
  jar: ["M20 10h24v8H20z", "M18 18h28v3c3 2 4 5 4 9v22a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V30c0-4 1-7 4-9z", "M14 33h36", "M14 46h36"],
  drop: ["M32 7C24 21 15 30 15 41a17 17 0 0 0 34 0C49 30 40 21 32 7z", "M24 43a8 8 0 0 0 6 8"],
  flask: ["M25 7h14", "M28 7v16L14 50a4 4 0 0 0 4 6h28a4 4 0 0 0 4-6L36 23V7", "M19 42h26", "M28 48h2", "M34 46h2"],
  bean: ["M32 9c12 0 18 10 18 23s-6 23-18 23-18-10-18-23S20 9 32 9z", "M32 10c-6 10 6 34 0 44"],
  bowl: ["M8 33h48c0 14-10 22-24 22S8 47 8 33z", "M18 29c2-4 6-4 8 0", "M28 27c2-4 6-4 8 0", "M38 29c2-4 6-4 8 0", "M22 59h20"],
  factory: ["M7 57V31l14 8v-8l14 8v-8l14 8V13h7v44z", "M7 57h50", "M14 48h5", "M26 48h5", "M38 48h5", "M49 13V8h7v5"],
  crate: ["M10 22 32 12l22 10v24L32 56 10 46z", "M10 22l22 10 22-10", "M32 32v24", "M21 17l22 10"],
  gear,
  citrus,
} as const;

export type MotifName = keyof typeof MOTIFS;

export function Motif({ name, size = 48, className, strokeWidth = 1.5, style }: {
  name: MotifName; size?: number; className?: string; strokeWidth?: number; style?: React.CSSProperties;
}) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden>
      {MOTIFS[name].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

/** Motif that draws itself stroke by stroke when it enters the viewport. */
export function DrawMotif({ name, size = 48, className, delay = 0, duration = 1.6, strokeWidth = 1.5, once = true, fill }: {
  name: MotifName; size?: number; className?: string; delay?: number; duration?: number; strokeWidth?: number; once?: boolean; fill?: string;
}) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {MOTIFS[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          initial={{ pathLength: 0, opacity: 0, fill: "rgba(0,0,0,0)" }}
          whileInView={{ pathLength: 1, opacity: 1, fill: i === 0 && fill ? fill : "rgba(0,0,0,0)" }}
          viewport={{ once }}
          transition={{
            pathLength: { duration, delay: delay + i * 0.12, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 0.2, delay: delay + i * 0.12 },
            fill: { duration: 0.8, delay: delay + duration * 0.8 },
          }}
        />
      ))}
    </svg>
  );
}

/* ---------- The "invitation paper" layer ----------
   A faint printed pattern of F&B motifs behind the whole page. A second, slightly stronger
   copy is revealed only in a soft circle around the cursor: visible if you look for it. */

const TILE: { n: MotifName; x: number; y: number; r: number; s: number }[] = [
  { n: "wheat", x: 30, y: 24, r: -18, s: 62 }, { n: "bottle", x: 205, y: 40, r: 12, s: 52 },
  { n: "fruit", x: 372, y: 18, r: -8, s: 50 }, { n: "bean", x: 120, y: 150, r: 30, s: 34 },
  { n: "jar", x: 290, y: 160, r: -10, s: 48 }, { n: "leaf", x: 440, y: 150, r: 20, s: 46 },
  { n: "cup", x: 22, y: 270, r: 6, s: 50 }, { n: "chili", x: 170, y: 300, r: -24, s: 50 },
  { n: "citrus", x: 352, y: 300, r: 0, s: 50 }, { n: "carton", x: 470, y: 320, r: 10, s: 46 },
  { n: "drop", x: 92, y: 420, r: 0, s: 36 }, { n: "bowl", x: 236, y: 440, r: -6, s: 54 },
  { n: "flask", x: 410, y: 450, r: 14, s: 44 },
];

function PatternSvg({ id }: { id: string }) {
  return (
    <svg width="100%" height="100%" aria-hidden>
      <defs>
        <pattern id={id} width="540" height="540" patternUnits="userSpaceOnUse">
          {TILE.map((m, i) => (
            <g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.r} ${m.s / 2} ${m.s / 2}) scale(${m.s / 64})`}
              fill="none" stroke="currentColor" strokeWidth={1.4 * (64 / m.s)} strokeLinecap="round" strokeLinejoin="round">
              {MOTIFS[m.n].map((d, j) => <path key={j} d={d} />)}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function MotifPaper() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${e.clientX}px`);
        root.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="paper" aria-hidden>
      <div className="paper-base"><PatternSvg id="pp-base" /></div>
      <div className="paper-reveal"><PatternSvg id="pp-reveal" /></div>
    </div>
  );
}

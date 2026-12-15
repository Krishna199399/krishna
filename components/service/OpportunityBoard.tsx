"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { board } from "@/lib/services/opportunity";
import { Motif } from "../Motifs";
import { ease } from "../motion";

/** Hero illustration: a long list of food businesses is scored, reordered, cut to a shortlist, then one is recommended. */
export default function OpportunityBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    setPhase(0);
    const timers = [900, 2900, 4500].map((t, i) => setTimeout(() => setPhase(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, [inView, run]);

  const rows = phase >= 2 ? [...board.options].sort((a, b) => b.score - a.score) : board.options;

  return (
    <div className="board" ref={ref}>
      <div className="board-head">
        <div className="board-profile">
          {board.profile.map((p) => <span key={p}>{p}</span>)}
        </div>
        <ol className="board-phases" aria-label="Screening stages">
          {board.phases.map((p, i) => (
            <li key={p} className={i <= phase ? "on" : ""}>
              <i />{p}
            </li>
          ))}
        </ol>
      </div>

      <ul className="board-list">
        {rows.map((o, i) => {
          const out = phase >= 2 && i >= 3;
          const pick = phase >= 3 && i === 0;
          return (
            <motion.li
              key={o.name}
              layout
              transition={{ layout: { duration: 0.9, ease } }}
              className={`board-row${out ? " out" : ""}${pick ? " pick" : ""}`}
            >
              <Motif name={o.icon} size={22} strokeWidth={2.4} />
              <span className="board-name">
                {o.name}
                <AnimatePresence>
                  {out && o.note && (
                    <motion.small initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: 0.5 }}>
                      {o.note}
                    </motion.small>
                  )}
                  {pick && (
                    <motion.small className="pick-tag" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
                      Recommended · {board.next}
                    </motion.small>
                  )}
                </AnimatePresence>
              </span>
              <span className="board-bar">
                <motion.span
                  initial={false}
                  animate={{ scaleX: phase >= 1 ? o.score / 100 : 0 }}
                  transition={{ duration: 1.2, delay: phase === 1 ? board.options.indexOf(o) * 0.09 : 0, ease }}
                />
              </span>
              <motion.span className="board-score" animate={{ opacity: phase >= 1 ? 1 : 0 }} transition={{ delay: phase === 1 ? 0.6 + board.options.indexOf(o) * 0.09 : 0 }}>
                {o.score}
              </motion.span>
            </motion.li>
          );
        })}
      </ul>

      <div className="board-foot">
        <span>{board.caption}</span>
        <button type="button" className="board-replay" onClick={() => setRun((r) => r + 1)} disabled={phase < 3}>
          Replay
        </button>
      </div>
    </div>
  );
}

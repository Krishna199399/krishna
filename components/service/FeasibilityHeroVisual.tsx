"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { ServicePageData } from "@/lib/services/types";
import { services } from "@/lib/site";
import { Motif } from "../Motifs";
import { Arrow, ease } from "../motion";
import { ServiceLink } from "./Sections";

const GATES = [
  {
    question: "Is this the right market to enter?",
    verdict: "Go",
    tone: "go",
    categoryIndex: 4,
  },
  {
    question: "Is there real demand for the product?",
    verdict: "Refine",
    tone: "refine",
    categoryIndex: 0,
  },
  {
    question: "What are the risks and barriers to entry?",
    verdict: "Stop",
    tone: "stop",
    categoryIndex: 1,
  },
] as const;

/** Vertical 3-question gate track + portrait photo & Go / Refine / Stop verdict seal + TEV/DPR handoff strip. */
export default function FeasibilityHeroVisual({ data }: { data: ServicePageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const cats = data.categories?.items ?? [];

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % GATES.length), 3600);
    return () => clearTimeout(t);
  }, [inView, paused, active]);

  const gate = GATES[active];
  const activeCat = cats[gate.categoryIndex] ?? cats[0];
  if (!activeCat) return null;

  return (
    <div
      className="fs-visual"
      ref={ref}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="fs-split">
        <div className="fs-gates" role="tablist" aria-label="Feasibility assessment questions">
          <div className="fs-gates-rail" aria-hidden />
          {GATES.map((g, i) => {
            const on = i === active;
            const cat = cats[g.categoryIndex] ?? cats[0];
            return (
              <button
                key={g.question}
                type="button"
                role="tab"
                aria-selected={on}
                className={`fs-gate${on ? " on" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="fs-gate-n">0{i + 1}</span>
                <div className="fs-gate-body">
                  <strong>{g.question}</strong>
                  <small>
                    <Motif name={cat.icon} size={14} strokeWidth={2} />
                    {cat.title}
                  </small>
                </div>
              </button>
            );
          })}
        </div>

        <div className="fs-portrait">
          <AnimatePresence initial={false}>
            <motion.img
              key={activeCat.img}
              className="fill-img"
              src={activeCat.img}
              alt={activeCat.alt}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease }}
            />
          </AnimatePresence>

          <div className="fs-portrait-top">
            <span className="fs-scope-tag">{activeCat.title}</span>
          </div>

          <div className="fs-verdict-bar" aria-label="Recommendation outcomes">
            {GATES.map((g, i) => {
              const on = i === active;
              return (
                <button
                  key={g.verdict}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`fs-verdict fs-verdict-${g.tone}${on ? " on" : ""}`}
                >
                  <i />
                  {g.verdict}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="fs-handoff">
        <span className="fs-handoff-current">
          <Motif name={services[data.page.key].icon} size={15} strokeWidth={2} />
          {services[data.page.key].name}
        </span>
        <Arrow dir="right" />
        <ServiceLink to="tev" className="fs-handoff-link">
          {services.tev.name}
        </ServiceLink>
        <Arrow dir="right" />
        <ServiceLink to="dpr" className="fs-handoff-link">
          {services.dpr.name}
        </ServiceLink>
      </div>
    </div>
  );
}

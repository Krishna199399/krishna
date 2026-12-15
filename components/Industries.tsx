"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sectorFilters, sectors } from "@/lib/content";
import { Arrow, Eyebrow, Magnetic, Reveal, SplitText, ease } from "./motion";

export default function Industries() {
  const [filter, setFilter] = useState<(typeof sectorFilters)[number]["key"]>("all");
  const list = sectors.filter((s) => filter === "all" || s.group === filter);

  return (
    <section className="industries" id="industries">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <Reveal><Eyebrow>Industries & product categories</Eyebrow></Reveal>
            <h2><SplitText text="See the industries." /> <SplitText className="serif-accent" text="Understand what can be built." delay={0.25} /></h2>
          </div>
          <Reveal delay={0.15}>
            <p>From raw agricultural materials to finished consumer products, explore the categories where manufacturing, processing and product-development decisions come together.</p>
            <Magnetic className="btn btn-line" href="#contact">Discuss your category <Arrow /></Magnetic>
          </Reveal>
        </div>

        <Reveal className="filters" role="group" aria-label="Filter industry categories">
          {sectorFilters.map((f) => (
            <button key={f.key} className={`filter${filter === f.key ? " active" : ""}`} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {filter === f.key && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ duration: 0.45, ease }} />}
              <span>{f.label}</span>
            </button>
          ))}
          <span className="filter-count">{String(list.length).padStart(2, "0")} categories</span>
        </Reveal>

        <motion.div layout className="sector-grid">
          <AnimatePresence mode="popLayout">
            {list.map((s) => {
              const n = sectors.indexOf(s) + 1;
              return (
                <motion.article
                  layout
                  key={s.title}
                  className="sector"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.55, ease }}
                >
                  <div className="sector-photo">
                    <img className="fill-img" src={s.img} alt={s.alt} loading="lazy" decoding="async" />
                    <span className="sector-num">{String(n).padStart(2, "0")}</span>
                  </div>
                  <div className="sector-body">
                    <span className="sector-kicker">{s.count} · {s.kicker}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="sector-foot">
          <strong>One category can involve several connected decisions.</strong>
          <span>Product · Process · Machinery · Facility · Investment · Scale-up</span>
        </Reveal>
      </div>
    </section>
  );
}

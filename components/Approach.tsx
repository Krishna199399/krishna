"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { approach } from "@/lib/content";
import { Motif } from "./Motifs";
import { Eyebrow, Reveal, SplitText } from "./motion";

function Word({ w, range, p }: { w: string; range: [number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{w} </motion.span>;
}

function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="scroll-words" aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
      </span>
    </p>
  );
}

export default function Approach() {
  return (
    <section className="approach" id="about">
      <div className="approach-band">
        <div className="approach-motifs" aria-hidden>
          <Motif name="wheat" size={160} className="am am1" strokeWidth={0.8} />
          <Motif name="bottle" size={140} className="am am2" strokeWidth={0.8} />
          <Motif name="gear" size={120} className="am am3" strokeWidth={0.8} />
        </div>
        <div className="wrap approach-grid">
          <div>
            <Reveal><Eyebrow light>{approach.eyebrow}</Eyebrow></Reveal>
            <h2><SplitText text="Not just a recommendation." /> <SplitText className="serif-accent" text="A clearer route to execution." delay={0.3} /></h2>
          </div>
          <ScrollWords text={approach.copy} />
        </div>
        <div className="wrap approach-points">
          {approach.points.map((pt, i) => (
            <Reveal key={pt.title} className="ap" delay={i * 0.1}>
              <span className="ap-num">0{i + 1}</span>
              <h3>{pt.title}</h3>
              <p>{pt.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

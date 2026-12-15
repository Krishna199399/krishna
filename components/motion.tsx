"use client";

import { Fragment, useRef } from "react";
import { motion, useSpring, type HTMLMotionProps } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + lift + un-blur when scrolled into view. */
export function Reveal({
  children, delay = 0, y = 28, className, as = "div", ...rest
}: { delay?: number; y?: number; as?: "div" | "article" | "li" } & HTMLMotionProps<"div">) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Headline whose words rise out of a mask, one after another.
    The (unclipped) wrapper is what gets observed, so hidden words still trigger. */
export function SplitText({ text, className, delay = 0, stagger = 0.06 }: { text: string; className?: string; delay?: number; stagger?: number }) {
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
    >
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask" aria-hidden>
            <motion.span
              className="word"
              variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.95, ease } } }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Button/link that leans toward the pointer. */
export function Magnetic({ children, className, href, strength = 0.28, ...rest }: {
  children: React.ReactNode; className?: string; href?: string; strength?: number;
} & Omit<HTMLMotionProps<"a">, "children">) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}

export function Arrow({ dir = "up-right" }: { dir?: "up-right" | "down" | "right" }) {
  const rot = dir === "down" ? 135 : dir === "right" ? 45 : 0;
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow${light ? " eyebrow-light" : ""}`}><i />{children}</div>;
}

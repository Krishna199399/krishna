"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs as homeFaqs, nav, requirementOptions } from "@/lib/content";
import type { Rich } from "@/lib/site";
import { contact, pageHref } from "@/lib/site";
import { RichText } from "./ServiceLinks";
import { BrandMark } from "./Header";
import { DrawMotif } from "./Motifs";
import { Arrow, Eyebrow, Reveal, SplitText, ease } from "./motion";

export function Faq({ items = homeFaqs, title = ["Before you start", "a conversation."], text = "Every project is different. These answers explain how to think about the first discussion.", eyebrow = "A few useful answers" }: {
  items?: { q: string; a: string; richA?: Rich }[]; title?: [string, string]; text?: string; eyebrow?: string;
} = {}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq">
      <div className="wrap faq-grid">
        <div className="faq-head">
          {eyebrow && <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>}
          <h2><SplitText text={title[0]} /> <SplitText className="serif-accent" text={title[1]} delay={0.2} /></h2>
          {text && <Reveal delay={0.1}><p>{text}</p></Reveal>}
        </div>
        <Reveal className="faq-list">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item${isOpen ? " open" : ""}`}>
                <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-q">{f.q}</span>
                  <span className="faq-icon" aria-hidden><i /><i /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} style={{ overflow: "hidden" }}>
                      <p>{f.richA ? <RichText parts={f.richA} /> : f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="field">
      <input name={name} type={type} placeholder=" " required={required} />
      <span>{label}{required && " *"}</span>
    </label>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal className="contact-box">
          <div className="contact-art" aria-hidden>
            <DrawMotif name="jar" size={120} className="ct1" strokeWidth={1} />
            <DrawMotif name="wheat" size={140} className="ct2" strokeWidth={1} delay={0.3} />
          </div>
          <div className="contact-copy">
            <Eyebrow>Start a project conversation</Eyebrow>
            <h2><SplitText text="What are you looking to" /> <SplitText className="serif-accent" text="build next?" delay={0.25} /></h2>
            <p>Share where you are today and what you want to achieve. The first step is understanding the requirement, not pushing you into a predefined service.</p>
            <ul className="contact-tags">
              {["New project", "Expansion", "New product", "Diversification", "Operational improvement"].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="field-row">
              <Field name="name" label="Your name" required />
              <Field name="company" label="Company / organization" />
            </div>
            <Field name="email" label="Work email" type="email" required />
            <label className="field">
              <select name="requirement" required defaultValue="">
                <option value="" disabled>Select one</option>
                {requirementOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
              <span className="fixed">What best describes your requirement? *</span>
            </label>
            <label className="field">
              <textarea name="message" placeholder=" " rows={3} />
              <span>A little about your project (optional)</span>
            </label>
            <button className="btn btn-dark submit" type="submit">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={String(sent)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.3 }}>
                  {sent ? "Enquiry captured" : "Submit project enquiry"}
                </motion.span>
              </AnimatePresence>
              <Arrow />
            </button>
            <p className="form-note" aria-live="polite">
              {sent
                ? "The form layout is ready. Connect an approved C2Ex submission endpoint to receive enquiries."
                : "Demo form. Connect this to C2Ex’s approved email, CRM or form endpoint before publishing."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function FooterWord() {
  const stageRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const moveSpot = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "touch") return;
    const el = stageRef.current;
    if (!el) return;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${x - r.left}px`);
      el.style.setProperty("--fy", `${y - r.top}px`);
      el.dataset.active = "true";
    });
  };

  const leaveSpot = () => {
    cancelAnimationFrame(frameRef.current);
    const el = stageRef.current;
    if (el) delete el.dataset.active;
  };

  return (
    <div className="footer-word" aria-hidden>
      <span
        ref={stageRef}
        className="footer-word-stage"
        onPointerEnter={moveSpot}
        onPointerMove={moveSpot}
        onPointerLeave={leaveSpot}
        onPointerCancel={leaveSpot}
      >
        <span className="footer-word-base">C2Ex</span>
        <span className="footer-word-reveal">
          <span className="footer-word-fill">C2Ex</span>
        </span>
      </span>
    </div>
  );
}

export function Footer({ home = true }: { home?: boolean }) {
  const to = (h: string) => (home ? h : pageHref("", h));
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a href={home ? "#top" : pageHref("")} aria-label="C2Ex Consulting home"><BrandMark full /></a>
          <p>Connecting business opportunity with manufacturing possibilities.</p>
          <nav className="footer-links" aria-label="Footer">
            {nav.slice(0, 4).map((l) => <a key={l.href} href={to(l.href)}>{l.label}</a>)}
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <address className="footer-contact">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.address.join(", ")}</span>
        </address>
        <FooterWord />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} C2Ex Consulting</span>
          <a href="#top">Back to top <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}

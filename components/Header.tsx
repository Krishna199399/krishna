"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { nav } from "@/lib/content";
import { BEVERAGE_SPECIALISTS, CONSULTANT_SPECIALTIES, CORE_CONSULTANT } from "@/lib/consultants/catalog";
import { asset, consultants, pageHref, serviceGroups, services } from "@/lib/site";
import { Motif } from "./Motifs";
import { Arrow, ease } from "./motion";

const servicesHubHref = pageHref("services");
const consultantsHubHref = pageHref("consultants");
const plantSetupHref = pageHref("turnkey-food-plant-setup");
const consultantsSegHref = pageHref(consultants.food.path, "#segments");

export function BrandMark({ full = false }: { full?: boolean }) {
  return (
    <span className={`brand${full ? " brand-full" : ""}`}>
      <img
        src={asset(full ? "brand/c2ex-logo.png" : "brand/c2ex-logo-header.png")}
        alt="C2Ex: Ideate, Connect, Execute"
        width={530}
        height={272}
      />
    </span>
  );
}

/** `home` = rendered on the homepage; elsewhere, section links point back to it. */
export default function Header({ home = true }: { home?: boolean }) {
  const to = (h: string) => (home ? h : pageHref("", h));
  const links = [{ label: "Services", href: servicesHubHref }, { label: "Consultants", href: consultantsHubHref }, ...nav.map((l) => ({ ...l, href: to(l.href) }))];
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "consultants" | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openMenu = (which: "services" | "consultants") => {
    clearCloseTimer();
    setActiveMenu(which);
  };
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setActiveMenu(null), 160);
  };
  const closeNow = () => {
    clearCloseTimer();
    setActiveMenu(null);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open && !activeMenu);
  });

  const svcOpen = activeMenu === "services";
  const conOpen = activeMenu === "consultants";

  return (
    <motion.header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease }}
    >
      <div className="wrap nav">
        <a href={home ? "#top" : pageHref("")} aria-label="C2Ex Consulting home"><BrandMark /></a>
        <nav className="nav-links" aria-label="Main navigation">
          <div
            className="nav-dd-wrap"
            onMouseEnter={() => openMenu("services")}
            onMouseLeave={scheduleClose}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeNow();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") closeNow();
            }}
          >
            <a
              href={servicesHubHref}
              className={`nav-dd-trigger${svcOpen ? " open" : ""}`}
              aria-expanded={svcOpen}
              onFocus={() => openMenu("services")}
            >
              <span>Services</span>
            </a>
            <AnimatePresence>
              {svcOpen && (
                <motion.div
                  className="nav-dd"
                  onMouseEnter={() => openMenu("services")}
                  onMouseLeave={scheduleClose}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease }}
                >
                  <div className="nav-dd-inner">
                    <div className="nav-dd-head">
                      <div>
                        <small>24 Consulting Services</small>
                        <strong>From opportunity research to turnkey execution</strong>
                      </div>
                      <a href={servicesHubHref} className="text-link" onClick={closeNow}>
                        All services <Arrow />
                      </a>
                    </div>
                    <div className="nav-dd-grid">
                      {serviceGroups.map((g) => (
                        <div key={g.label} className="nav-dd-col">
                          <span className="nav-dd-group">{g.label}</span>
                          <ul>
                            {g.items.map((k) => {
                              const s = services[k];
                              return (
                                <li key={k}>
                                  <a
                                    href={s.live ? pageHref(s.path) : servicesHubHref}
                                    className={s.live ? "live" : ""}
                                    onClick={closeNow}
                                  >
                                    <Motif name={s.icon} size={15} strokeWidth={2} />
                                    <span>{s.name}</span>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div
            className="nav-dd-wrap"
            onMouseEnter={() => openMenu("consultants")}
            onMouseLeave={scheduleClose}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeNow();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") closeNow();
            }}
          >
            <a
              href={consultantsHubHref}
              className={`nav-dd-trigger${conOpen ? " open" : ""}`}
              aria-expanded={conOpen}
              onFocus={() => openMenu("consultants")}
            >
              <span>Consultants</span>
            </a>
            <AnimatePresence>
              {conOpen && (
                <motion.div
                  className="nav-dd nav-dd--compact"
                  onMouseEnter={() => openMenu("consultants")}
                  onMouseLeave={scheduleClose}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease }}
                >
                  <div className="nav-dd-inner">
                    <div className="nav-dd-head">
                      <div>
                        <small>All 10 Consultant Practices · Overview, 6 Sectors &amp; 3 Beverage Specialists</small>
                        <strong>Choose a multi-sector overview, industry sector or beverage specialist</strong>
                      </div>
                      <a href={consultantsHubHref} className="text-link" onClick={closeNow}>
                        All Consultants <Arrow />
                      </a>
                    </div>
                    {(() => {
                      const core = consultants[CORE_CONSULTANT.key];
                      return (
                        <a
                          href={pageHref(core.path)}
                          className="nav-dd-seg nav-dd-core live"
                          onClick={closeNow}
                        >
                          <span className="nav-dd-seg-main">
                            <span className="nav-dd-seg-icon">
                              <Motif name={core.icon} size={18} strokeWidth={1.8} />
                            </span>
                            <span className="nav-dd-seg-copy">
                              <strong>{core.name}</strong>
                              <small>{CORE_CONSULTANT.summary}</small>
                            </span>
                          </span>
                          <span className="nav-dd-badge">{CORE_CONSULTANT.badge}</span>
                        </a>
                      );
                    })()}
                    <div className="nav-dd-segs">
                      {CONSULTANT_SPECIALTIES.map(({ key, summary }) => {
                        const c = consultants[key];
                        return (
                          <a
                            key={key}
                            href={c.live ? pageHref(c.path) : consultantsSegHref}
                            className={`nav-dd-seg${c.live ? " live" : ""}`}
                            onClick={closeNow}
                          >
                            <span className="nav-dd-seg-icon">
                              <Motif name={c.icon} size={18} strokeWidth={1.8} />
                            </span>
                            <span className="nav-dd-seg-copy">
                              <strong>{c.name}</strong>
                              <small>{summary}</small>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="nav-dd-sub">
                      <span className="nav-dd-group">Beverage Specialist Consultants</span>
                      <div className="nav-dd-specs">
                        {BEVERAGE_SPECIALISTS.map(({ key, summary }) => {
                          const c = consultants[key];
                          return (
                            <a
                              key={key}
                              href={c.live ? pageHref(c.path) : consultantsSegHref}
                              className={`nav-dd-seg${c.live ? " live" : ""}`}
                              onClick={closeNow}
                            >
                              <span className="nav-dd-seg-icon">
                                <Motif name={c.icon} size={17} strokeWidth={1.8} />
                              </span>
                              <span className="nav-dd-seg-copy">
                                <strong>{c.name}</strong>
                                <small>{summary}</small>
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href}><span>{l.label}</span></a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-line nav-pill-btn" href={plantSetupHref}>Plant Setup</a>
          <a className="btn btn-dark nav-cta" href="#contact">Discuss your project <Arrow /></a>
        </div>
        <button className={`menu-toggle${open ? " open" : ""}`} aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
          >
            {[links[0], links[1], { label: "Plant Setup", href: plantSetupHref }, ...links.slice(2), { label: "Contact", href: "#contact" }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4, ease }}
              >
                <small>0{i + 1}</small>{l.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

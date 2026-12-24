"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { nav } from "@/lib/content";
import {
  asset,
  consultantGroups,
  consultants,
  pageHref,
  serviceGroups,
  services,
  type MotifName,
} from "@/lib/site";
import { plantCategories, plantFilters, type PlantCategoryKey } from "@/lib/plantDirectory";
import { Motif } from "./Motifs";
import { Arrow, ease } from "./motion";

const servicesHubHref = pageHref("services");
const consultantsHubHref = pageHref("consulting");
const plantSetupHref = pageHref("turnkey-food-plant-setup");
const consultantsSegHref = pageHref(consultants.food.path, "#segments");

type MegaMenuConfig = {
  id: "services" | "consultants" | "turnkey";
  label: string;
  hubHref: string;
  eyebrow: string;
  heading: string;
  allLabel: string;
  groups: {
    label: string;
    items: { key: string; name: string; href: string; live: boolean; icon: MotifName }[];
  }[];
};

const plantSectorFilters = plantFilters.filter(
  (f): f is { key: Exclude<PlantCategoryKey, "all">; label: string; icon: MotifName } => f.key !== "all"
);

const MEGA_MENUS: MegaMenuConfig[] = [
  {
    id: "services",
    label: "Services",
    hubHref: servicesHubHref,
    eyebrow: "24 Consulting Services",
    heading: "From opportunity research to turnkey execution",
    allLabel: "All services",
    groups: serviceGroups.map((g) => ({
      label: g.label,
      items: g.items.map((k) => {
        const s = services[k];
        return {
          key: k,
          name: s.name,
          href: s.live ? pageHref(s.path) : servicesHubHref,
          live: s.live,
          icon: s.icon,
        };
      }),
    })),
  },
  {
    id: "consultants",
    label: "Consulting",
    hubHref: consultantsHubHref,
    eyebrow: "10 Consulting Practices",
    heading: "From multi-sector overview to sector & beverage specialists",
    allLabel: "All consulting",
    groups: consultantGroups.map((g) => ({
      label: g.label,
      items: g.items.map((k) => {
        const c = consultants[k];
        return {
          key: k,
          name: c.name,
          href: c.live ? pageHref(c.path) : consultantsSegHref,
          live: c.live,
          icon: c.icon,
        };
      }),
    })),
  },
  {
    id: "turnkey",
    label: "Turnkey Solutions",
    hubHref: plantSetupHref,
    eyebrow: "24 Turnkey Plant Guides",
    heading: "From concept and capacity planning to commercial plant setup",
    allLabel: "All turnkey solutions",
    groups: plantSectorFilters.map((f) => ({
      label: f.label,
      items: plantCategories
        .filter((p) => p.key === f.key)
        .map((p) => {
          const plantPath = p.slug.startsWith("turnkey-food-plant-setup/")
            ? p.slug
            : `turnkey-food-plant-setup/${p.slug}`;
          return {
            key: p.slug,
            name: p.name,
            href: p.live ? pageHref(plantPath) : plantSetupHref,
            live: Boolean(p.live),
            icon: p.icon,
          };
        }),
    })),
  },
];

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
  const links = [
    { label: "Services", href: servicesHubHref },
    { label: "Consulting", href: consultantsHubHref },
    { label: "Turnkey Solutions", href: plantSetupHref },
    ...nav.map((l) => ({ ...l, href: to(l.href) })),
  ];
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "consultants" | "turnkey" | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openMenu = (which: "services" | "consultants" | "turnkey") => {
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

  return (
    <motion.header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease }}
    >
      <div className="wrap nav">
        <a href={home ? "#top" : pageHref("")} aria-label="C2Ex Consulting home"><BrandMark /></a>
        <nav className="nav-links" aria-label="Main navigation">
          {MEGA_MENUS.map((menu) => {
            const isOpen = activeMenu === menu.id;
            return (
              <div
                key={menu.id}
                className="nav-dd-wrap"
                onMouseEnter={() => openMenu(menu.id)}
                onMouseLeave={scheduleClose}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeNow();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") closeNow();
                }}
              >
                <a
                  href={menu.hubHref}
                  className={`nav-dd-trigger${isOpen ? " open" : ""}`}
                  aria-expanded={isOpen}
                  onFocus={() => openMenu(menu.id)}
                >
                  <span>{menu.label}</span>
                </a>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="nav-dd"
                      onMouseEnter={() => openMenu(menu.id)}
                      onMouseLeave={scheduleClose}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease }}
                    >
                      <div className="nav-dd-inner">
                        <div className="nav-dd-head">
                          <div>
                            <small>{menu.eyebrow}</small>
                            <strong>{menu.heading}</strong>
                          </div>
                          <a href={menu.hubHref} className="text-link" onClick={closeNow}>
                            {menu.allLabel} <Arrow />
                          </a>
                        </div>
                        <div className="nav-dd-grid">
                          {menu.groups.map((g) => (
                            <div key={g.label} className="nav-dd-col">
                              <span className="nav-dd-group">{g.label}</span>
                              <ul>
                                {g.items.map((item) => (
                                  <li key={item.key}>
                                    <a
                                      href={item.href}
                                      className={item.live ? "live" : ""}
                                      onClick={closeNow}
                                    >
                                      <Motif name={item.icon} size={15} strokeWidth={2} />
                                      <span>{item.name}</span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {links.slice(3).map((l) => (
            <a key={l.href} href={l.href}><span>{l.label}</span></a>
          ))}
        </nav>
        <div className="nav-actions">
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
            {[...links, { label: "Contact", href: "#contact" }].map((l, i) => (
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

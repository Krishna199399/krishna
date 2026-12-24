"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { nav } from "@/lib/content";
import {
  asset,
  consultantGroups,
  consultants,
  contact,
  pageHref,
  serviceGroups,
  services,
  type MotifName,
} from "@/lib/site";
import { plantCategories, plantFilters, type PlantCategoryKey } from "@/lib/plantDirectory";
import { INDIA_REGIONS, INDIA_STATES } from "@/lib/locations/indiaDirectory";
import { Motif } from "./Motifs";
import { Arrow, ease } from "./motion";
import { trapOverlayWheel, useLenisLock } from "./SmoothScroll";

const servicesHubHref = pageHref("services");
const consultantsHubHref = pageHref("consulting");
const plantSetupHref = pageHref("turnkey-food-plant-setup");
const locationsHubHref = pageHref("locations/india");
const consultantsSegHref = pageHref(consultants.food.path, "#segments");

type MegaMenuConfig = {
  id: "services" | "consultants" | "turnkey" | "locations";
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
  {
    id: "locations",
    label: "Opportunities by State",
    hubHref: locationsHubHref,
    eyebrow: `Regional Opportunity Intelligence · ${INDIA_STATES.length} States & UTs`,
    heading: "Explore raw materials, districts, food parks and schemes across 6 regions",
    allLabel: "All states & UTs",
    groups: INDIA_REGIONS.map((r) => ({
      label: r.label,
      items: INDIA_STATES.filter((s) => s.region === r.key).map((s) => ({
        key: s.slug,
        name: s.name,
        href: pageHref(`locations/india/${s.slug}`),
        live: s.live,
        icon: s.icon,
      })),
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
    { label: "Opportunities by State", href: locationsHubHref },
    ...nav.map((l) => ({ ...l, href: to(l.href) })),
  ];
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "consultants" | "turnkey" | "locations" | null>(null);
  const [expandedGroup, setExpandedGroup] = useState<MegaMenuConfig["id"] | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ddWrapRefs = useRef<Partial<Record<MegaMenuConfig["id"], HTMLDivElement | null>>>({});
  const ddInnerRefs = useRef<Partial<Record<MegaMenuConfig["id"], HTMLDivElement | null>>>({});
  const mobileNavRef = useRef<HTMLElement | null>(null);

  useLenisLock(open);

  useEffect(() => {
    if (!open) setExpandedGroup(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!activeMenu) return;
    return trapOverlayWheel(
      ddWrapRefs.current[activeMenu] ?? null,
      ddInnerRefs.current[activeMenu] ?? null
    );
  }, [activeMenu]);

  useEffect(() => {
    if (!open) return;
    return trapOverlayWheel(mobileNavRef.current);
  }, [open]);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openMenu = (which: "services" | "consultants" | "turnkey" | "locations") => {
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
    <>
      <motion.header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}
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
                ref={(el) => {
                  ddWrapRefs.current[menu.id] = el;
                }}
                className="nav-dd-wrap"
                data-lenis-prevent={isOpen ? "" : undefined}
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
                      data-lenis-prevent=""
                      onMouseEnter={() => openMenu(menu.id)}
                      onMouseLeave={scheduleClose}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease }}
                    >
                      <div
                        className="nav-dd-inner"
                        ref={(el) => {
                          ddInnerRefs.current[menu.id] = el;
                        }}
                      >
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
          {links.slice(4).map((l) => (
            <a key={l.href} href={l.href}><span>{l.label}</span></a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-dark nav-cta" href="#contact">Discuss your project <Arrow /></a>
        </div>
        <div className="nav-mobile-actions">
          {open ? (
            <span className="nav-mobile-badge">Explore C2Ex</span>
          ) : (
            <a className="btn btn-dark nav-mobile-cta" href="#contact">
              Enquire <Arrow />
            </a>
          )}
          <button
            className={`menu-toggle${open ? " open" : ""}`}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav-backdrop"
            className="mobile-nav-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
          />
        )}
        {open && (
          <motion.nav
            key="mobile-nav-drawer"
            ref={mobileNavRef}
              className="mobile-nav"
              aria-label="Mobile navigation"
              data-lenis-prevent=""
              initial={{ opacity: 0, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="mobile-nav-pillars">
                {MEGA_MENUS.map((menu, i) => {
                  const isExp = expandedGroup === menu.id;
                  const totalItems = menu.groups.reduce((acc, g) => acc + g.items.length, 0);
                  return (
                    <div key={menu.id} className={`mobile-acc${isExp ? " is-open" : ""}`}>
                      <button
                        type="button"
                        className="mobile-acc-head"
                        aria-expanded={isExp}
                        onClick={() => setExpandedGroup(isExp ? null : menu.id)}
                      >
                        <small>{String(i + 1).padStart(2, "0")}</small>
                        <span className="mobile-acc-title">{menu.label}</span>
                        <span className="mobile-acc-count">{totalItems}</span>
                        <span className="mobile-acc-plus" aria-hidden="true"><i /><i /></span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isExp && (
                          <motion.div
                            className="mobile-acc-body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease }}
                          >
                            <div className="mobile-acc-inner">
                              <a
                                href={menu.hubHref}
                                className="mobile-acc-all"
                                onClick={() => setOpen(false)}
                              >
                                {menu.allLabel} <Arrow />
                              </a>
                              {menu.groups.map((g) => (
                                <div key={g.label} className="mobile-acc-group">
                                  <span className="mobile-acc-glabel">{g.label}</span>
                                  <div className="mobile-acc-links">
                                    {g.items.map((item) => (
                                      <a
                                        key={item.key}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                      >
                                        <Motif name={item.icon} size={14} strokeWidth={2} />
                                        <span>{item.name}</span>
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mobile-sec-grid">
                {links.slice(4).map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>

              <div className="mobile-drawer-foot">
                <a
                  href="#contact"
                  className="btn btn-dark mobile-drawer-cta"
                  onClick={() => setOpen(false)}
                >
                  Discuss your project <Arrow />
                </a>
                <div className="mobile-drawer-contacts">
                  <a href={contact.phoneHref}>{contact.phone}</a>
                  <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
              </div>
            </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

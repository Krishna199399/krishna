"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

type SmoothScrollCtx = {
  lenis: Lenis | null;
  acquireLock: () => () => void;
};

const LenisContext = createContext<SmoothScrollCtx>({
  lenis: null,
  acquireLock: () => () => {},
});

export const useLenis = () => useContext(LenisContext).lenis;

/** Stops background Lenis smooth-scroll while any modal or overlay drawer is active (ref-counted). */
export function useLenisLock(active: boolean) {
  const { acquireLock } = useContext(LenisContext);
  useEffect(() => {
    if (!active) return;
    return acquireLock();
  }, [active, acquireLock]);
}

/**
 * Traps wheel gestures inside an overlay scroller (mega-menu, mobile drawer, modal card)
 * so the background document never scrolls at top/bottom bounds or on non-overflowing areas.
 */
export function trapOverlayWheel(container: HTMLElement | null, scroller: HTMLElement | null = container) {
  if (!container || !scroller) return () => {};
  const onWheel = (e: WheelEvent) => {
    if (e.deltaY === 0) return;
    const delta =
      e.deltaMode === 1
        ? e.deltaY * 16
        : e.deltaMode === 2
          ? e.deltaY * scroller.clientHeight
          : e.deltaY;
    const maxTop = scroller.scrollHeight - scroller.clientHeight;
    if (maxTop <= 1) {
      e.preventDefault();
      return;
    }
    const target = e.target as Node | null;
    if (!target || !scroller.contains(target)) {
      e.preventDefault();
      scroller.scrollTop += delta;
      return;
    }
    const atTop = scroller.scrollTop <= 0 && delta < 0;
    const atBottom = scroller.scrollTop >= maxTop - 1 && delta > 0;
    if (atTop || atBottom) {
      e.preventDefault();
    }
  };
  container.addEventListener("wheel", onWheel, { passive: false });
  return () => container.removeEventListener("wheel", onWheel);
}

/** Smooth inertial scrolling + anchor-link handling. Disabled for reduced-motion users. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      prevent: (node) => {
        if (node.classList?.contains("nav-dd") || node.classList?.contains("nav-dd-inner")) return true;
        if (node.classList?.contains("mobile-nav")) return true;
        if (node.classList?.contains("tp-modal-card")) return true;
        if (node.classList?.contains("tp-side-form") && node.scrollHeight > node.clientHeight + 1) {
          return true;
        }
        return false;
      },
    });
    lenisRef.current = instance;
    setLenis(instance);
    if (lockCountRef.current > 0) instance.lock();

    const loop = (time: number) => {
      instance.raf(time);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      instance.scrollTo(target, { offset: -80 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf.current);
      document.removeEventListener("click", onClick);
      lenisRef.current = null;
      instance.destroy();
    };
  }, []);

  const ctx = useMemo<SmoothScrollCtx>(
    () => ({
      lenis,
      acquireLock: () => {
        lockCountRef.current += 1;
        lenisRef.current?.lock();
        let released = false;
        return () => {
          if (released) return;
          released = true;
          lockCountRef.current = Math.max(0, lockCountRef.current - 1);
          if (lockCountRef.current === 0) lenisRef.current?.unlock();
        };
      },
    }),
    [lenis]
  );

  return (
    <LenisContext.Provider value={ctx}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}

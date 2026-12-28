"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface LenisControls {
  scrollToTop: (immediate?: boolean) => void;
  scrollToAnchor: (hash: string) => void;
  stop: () => void;
  start: () => void;
  lock: () => void;
  unlock: () => void;
  reset: () => void;
}

const LenisContext = createContext<LenisControls | null>(null);

export function useLenisControls(): LenisControls | null {
  return useContext(LenisContext);
}

function getHeaderHeight(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 84;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const reducedRef = useRef(reduced);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Smooth wheel scrolling — exactly one rAF driver owns lenis.raf().
  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      autoRaf: false,
      anchors: false,
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;
    if (document.documentElement.classList.contains("is-intro")) {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
    };
  }, [reduced]);

  // Header geometry: --header-h + .is-scrolled.
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".header");
    if (!header) return;

    const syncHeader = () => {
      const height = Math.round(header.getBoundingClientRect().height);
      root.style.setProperty("--header-h", `${height}px`);
    };
    const onScroll = () => {
      root.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    syncHeader();
    onScroll();
    window.addEventListener("resize", syncHeader, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(syncHeader);
    ro.observe(header);

    return () => {
      window.removeEventListener("resize", syncHeader);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const scrollToAnchor = useCallback((hash: string) => {
    if (!hash.startsWith("#") || hash.length < 2) return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    const offset = getHeaderHeight() + 20;
    const top = hash === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    const lenis = lenisRef.current;

    if (lenis && !reducedRef.current) {
      lenis.scrollTo(hash === "#top" ? 0 : target, {
        offset: hash === "#top" ? 0 : -offset,
        duration: 1.35,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top, behavior: "auto" });
    }
  }, []);

  // Intercept every in-page anchor, including ones added later.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;
      if (!document.querySelector(hash)) return;

      event.preventDefault();
      scrollToAnchor(hash);
      if (window.history.replaceState) {
        window.history.replaceState(null, "", hash);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollToAnchor]);

  const controls = useMemo<LenisControls>(
    () => ({
      scrollToTop: (immediate = false) => {
        const lenis = lenisRef.current;
        if (lenis && !reducedRef.current) {
          lenis.scrollTo(0, { immediate: immediate || reducedRef.current, duration: immediate ? 0 : 1.1 });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      },
      scrollToAnchor,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
      lock: () => lenisRef.current?.stop(),
      unlock: () => lenisRef.current?.start(),
      // Jump to the top even while Lenis is stopped (the curtain is opaque
      // during language switches). Avoids Lenis.reset(), which is private in
      // some 1.3.x typings.
      reset: () => {
        const lenis = lenisRef.current;
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        else window.scrollTo(0, 0);
      },
    }),
    [scrollToAnchor],
  );

  return <LenisContext.Provider value={controls}>{children}</LenisContext.Provider>;
}

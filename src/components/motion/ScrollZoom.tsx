"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { clamp01, easeOutCubic } from "@/lib/easing";

const SELECTOR = ".cta__media, .ba, .doctor__media, .compare__card";

interface ZoomTarget {
  el: HTMLElement;
  top: number;
  height: number;
  last: number;
}

/**
 * Centralised scroll-linked media zoom. Writes the individual `scale`
 * property (never transform) and only touches the DOM when the rounded value
 * changes. Layout metrics are cached and refreshed on resize / layout events.
 */
export function ScrollZoom() {
  const targetsRef = useRef<ZoomTarget[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    if (reduced) {
      elements.forEach((el) => {
        el.style.scale = "";
      });
      return;
    }

    const targets: ZoomTarget[] = elements.map((el) => ({
      el,
      top: 0,
      height: 0,
      last: Number.NaN,
    }));
    targetsRef.current = targets;

    const measure = () => {
      for (const target of targets) {
        const rect = target.el.getBoundingClientRect();
        target.top = rect.top + window.scrollY;
        target.height = rect.height;
        target.last = Number.NaN;
      }
    };

    measure();

    let rafId = 0;
    const tick = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const span = vh * 0.75;

      for (const target of targets) {
        const relTop = target.top - scrollY;
        if (relTop > vh + 200 || relTop + target.height < -200) continue;
        const progress = clamp01((vh - relTop) / span);
        const scale = 0.88 + 0.12 * easeOutCubic(progress);
        const rounded = Math.round(scale * 1000) / 1000;
        if (rounded !== target.last) {
          target.el.style.scale = String(rounded);
          target.last = rounded;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    let resizeRaf = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(measure);
    };

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { once: true });
    window.addEventListener("csa:layout", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("csa:layout", scheduleMeasure);
      targets.forEach((target) => {
        target.el.style.scale = "";
      });
      targetsRef.current = [];
    };
  }, [pathname]);

  return null;
}

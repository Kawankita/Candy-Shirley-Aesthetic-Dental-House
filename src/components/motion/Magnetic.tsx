"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STRENGTH = 0.3;
const SELECTOR =
  ".btn, .icon-btn, .socials__link, .reviews__write, .map__open, .pager__arrow";

/**
 * Pointer-attracted buttons. Only the individual CSS `translate` property is
 * written so reveal transforms and scroll-zoom scales are never overwritten.
 */
export function MagneticRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    const cleanups: Array<() => void> = [];

    for (const el of elements) {
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        el.style.translate = `${(dx * STRENGTH).toFixed(1)}px ${(dy * STRENGTH).toFixed(1)}px`;
      };
      const onLeave = () => {
        el.style.translate = "0px 0px";
      };
      const onDown = () => {
        el.style.translate = "0px 0px";
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("pointercancel", onLeave);
      el.addEventListener("blur", onLeave);
      el.addEventListener("pointerdown", onDown);

      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("pointercancel", onLeave);
        el.removeEventListener("blur", onLeave);
        el.removeEventListener("pointerdown", onDown);
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      elements.forEach((el) => {
        el.style.translate = "";
      });
    };
  }, [pathname]);

  return null;
}

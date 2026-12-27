"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One shared IntersectionObserver for every .reveal / side-reveal block and
 * the giant footer wordmark. Only class toggles are involved.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal, .reveal--left, .reveal--right"),
    );
    const marks = Array.from(document.querySelectorAll<HTMLElement>(".footer__mark"));

    if (reduced) {
      blocks.forEach((el) => el.classList.add("is-in"));
      marks.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const blockObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            blockObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" },
    );

    const markObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            markObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 },
    );

    blocks.forEach((el) => blockObserver.observe(el));
    marks.forEach((el) => markObserver.observe(el));

    return () => {
      blockObserver.disconnect();
      markObserver.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}

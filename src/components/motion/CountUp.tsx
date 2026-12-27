"use client";

import { useEffect, useRef } from "react";
import { easeOutCubic } from "@/lib/easing";

interface CountUpProps {
  value: string;
  suffix?: string;
  decimals?: number;
  locale: "id-ID" | "en-US";
  className?: string;
}

const NUMERIC = /^\d+(\.\d+)?$/;

function formatNumber(value: number, decimals: number, locale: string): string {
  return value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts from zero to the target in 1800ms with ease-out cubic when 60% of the
 * number is visible. Text is written straight into the span (no re-renders).
 */
export function CountUp({ value, suffix = "", decimals = 0, locale, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isNumeric = NUMERIC.test(value);
  const initial = isNumeric
    ? `${formatNumber(Number.parseFloat(value), decimals, locale)}${suffix}`
    : `${value}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!isNumeric) {
      el.textContent = `${value}${suffix}`;
      return;
    }

    const target = Number.parseFloat(value);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = `${formatNumber(target, decimals, locale)}${suffix}`;
      return;
    }

    let rafId = 0;
    let started = false;
    el.textContent = `${formatNumber(0, decimals, locale)}${suffix}`;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1800);
        const current = target * easeOutCubic(progress);
        el.textContent = `${formatNumber(current, decimals, locale)}${suffix}`;
        if (progress < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value, suffix, decimals, locale, isNumeric]);

  return (
    <span ref={ref} className={className} data-count={value} data-suffix={suffix} data-decimals={decimals}>
      {initial}
    </span>
  );
}

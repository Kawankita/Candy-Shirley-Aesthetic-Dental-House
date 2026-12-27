"use client";

import { useEffect, useRef } from "react";
import {
  Activity,
  ArrowUpRight,
  Heart,
  Layers,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/data/clinic";
import type { Dictionary, ServiceCopy } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { clamp01, smoothstep } from "@/lib/easing";
import { SplitText } from "@/components/motion/SplitText";

const SMOOTHING = 0.14;
const COVERAGE_DAMPING = 0.08;

const ICONS: Record<ServiceCopy["icon"], LucideIcon> = {
  sparkles: Sparkles,
  sun: Sun,
  shield: ShieldCheck,
  layers: Layers,
  heart: Heart,
  activity: Activity,
};

interface ServicesPinnedSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function ServicesPinnedSection({ lang, dict }: ServicesPinnedSectionProps) {
  const copy = dict.services;
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const band = bandRef.current;
    const track = trackRef.current;
    const progressBar = progressRef.current;
    const doctors = document.getElementById("doctors");
    if (!section || !pin || !band || !track || !progressBar || !doctors) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let alive = true;
    let rafId = 0;
    let resizeRaf = 0;
    let active = false;
    let snapNext = true;

    let sectionTop = 0;
    let pinHeight = 0;
    let headerHeight = 0;
    let viewportHeight = 0;
    let distance = 0;
    let doctorsTopDoc = 0;

    let current = 0;
    let coverage = 0;
    let lastX = Number.NaN;
    let lastScale = Number.NaN;
    let lastOpacity = Number.NaN;

    const resetInline = () => {
      section.style.height = "";
      section.style.marginBottom = "";
      track.style.transform = "";
      pin.style.transform = "";
      pin.style.opacity = "";
      progressBar.style.transform = "";
      section.classList.remove("is-pinned");
      active = false;
      lastX = Number.NaN;
      lastScale = Number.NaN;
      lastOpacity = Number.NaN;
    };

    const measure = () => {
      if (!alive) return;

      const desktop = desktopQuery.matches && !reducedQuery.matches;
      if (!desktop) {
        resetInline();
        return;
      }

      headerHeight = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 84;
      viewportHeight = window.innerHeight;

      section.classList.remove("is-pinned");
      section.style.height = "";
      section.style.marginBottom = "";

      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      pinHeight = pin.offsetHeight;
      distance = Math.max(0, track.scrollWidth - band.clientWidth);

      const paddingTop = Number.parseFloat(getComputedStyle(section).paddingTop) || 0;
      const totalHeight = pinHeight + distance + viewportHeight + paddingTop;

      section.style.height = `${totalHeight}px`;
      section.style.marginBottom = `-${viewportHeight}px`;
      section.classList.add("is-pinned");

      // With margin-bottom: -100vh, #doctors is painted starting at this
      // document offset and rises over the pinned services block.
      doctorsTopDoc = sectionTop + totalHeight - viewportHeight;
      active = true;
      snapNext = true;

      window.dispatchEvent(new Event("csa:layout"));
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(measure);
    };

    const tick = () => {
      if (!alive) return;
      if (!active) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const scrollY = window.scrollY;
      const start = sectionTop - headerHeight;
      const travelled = scrollY - start;

      const progress = distance > 0 ? clamp01(travelled / distance) : 1;
      const targetX = distance * progress;

      const doctorsViewportTop = doctorsTopDoc - scrollY;
      const targetCoverage = clamp01((viewportHeight - doctorsViewportTop) / viewportHeight);

      if (snapNext) {
        current = targetX;
        coverage = targetCoverage;
        snapNext = false;
      } else {
        current += (targetX - current) * SMOOTHING;
        if (Math.abs(targetX - current) < 0.05) current = targetX;
        coverage += (targetCoverage - coverage) * COVERAGE_DAMPING;
        if (Math.abs(targetCoverage - coverage) < 0.0005) coverage = targetCoverage;
      }

      const x = Math.round(current * 100) / 100;
      if (x !== lastX) {
        track.style.transform = `translate3d(${-x}px, 0, 0)`;
        const ratio = distance > 0 ? clamp01(x / distance) : 1;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        lastX = x;
      }

      const c = smoothstep(clamp01(coverage));
      const scale = Math.round((1 - c * 0.06) * 1000) / 1000;
      const opacity = Math.round((1 - c * 0.5) * 1000) / 1000;

      if (scale !== lastScale) {
        pin.style.transform = `scale(${scale})`;
        lastScale = scale;
      }
      if (opacity !== lastOpacity) {
        pin.style.opacity = String(opacity);
        lastOpacity = opacity;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    measure();
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(pin);
    ro.observe(band);
    ro.observe(track);

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { once: true });
    desktopQuery.addEventListener("change", scheduleMeasure);
    reducedQuery.addEventListener("change", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      desktopQuery.removeEventListener("change", scheduleMeasure);
      reducedQuery.removeEventListener("change", scheduleMeasure);
      resetInline();
    };
  }, []);

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="services__pin" ref={pinRef}>
        <div className="services__grain" aria-hidden="true" />

        <div className="services__head container">
          <div className="services__intro">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <SplitText as="h2" className="services__title" html={copy.title} />
          </div>
          <div className="services__aside">
            <p>{copy.lead}</p>
            <span className="services__hint">
              <MoveHorizontal size={16} strokeWidth={1.6} aria-hidden="true" />
              {copy.hint}
            </span>
          </div>
        </div>

        <div className="services__band" ref={bandRef}>
          <div className="services__track" ref={trackRef}>
            {copy.items.map((service) => {
              const Icon = ICONS[service.icon];
              const href = buildWhatsAppUrl({ type: "service", serviceName: service.title }, lang);
              return (
                <article
                  key={service.id}
                  className={clsx("service-card", `service-card--${service.variant}`)}
                  aria-labelledby={`service-title-${service.id}`}
                >
                  <div className="service-card__grain" aria-hidden="true" />
                  <span className="service-card__ghost" aria-hidden="true">
                    {service.number}
                  </span>

                  <div className="service-card__top">
                    <span className="service-card__no">{service.number}</span>
                    <span className="service-card__tag">{service.tag}</span>
                    <span className="service-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="service-card__body">
                    <h3 id={`service-title-${service.id}`} className="service-card__title">
                      {service.title}
                    </h3>
                    <p className="service-card__desc">{service.description}</p>
                    <ul className="service-card__list">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>
                          <i aria-hidden="true" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-card__foot">
                    <span className="service-card__meta">
                      {service.number} <i aria-hidden="true" /> 06
                    </span>
                    <a href={href} className="btn service-card__cta" {...externalLinkProps}>
                      <span>{service.cta}</span>
                      <span className="btn__icon" aria-hidden="true">
                        <ArrowUpRight size={16} strokeWidth={1.8} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="services__foot container">
          <span className="services__count">
            <b>01</b> — {String(copy.items.length).padStart(2, "0")}
          </span>
          <div className="services__progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <span className="services__mobile-hint">
            <MoveHorizontal size={15} strokeWidth={1.6} aria-hidden="true" />
            {copy.mobileHint}
          </span>
        </div>
      </div>
    </section>
  );
}

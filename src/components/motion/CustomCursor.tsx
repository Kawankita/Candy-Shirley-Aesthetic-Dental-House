"use client";

import { useEffect, useRef } from "react";
import type { CursorMode } from "@/data/dictionaries/types";

interface CustomCursorProps {
  labels: Record<CursorMode, string>;
}

const INTERACTIVE =
  "[data-cursor], a, button, [role='button'], input, select, textarea, label";

/**
 * Desktop contextual cursor. Position is lerped at 0.28 in a rAF loop; class
 * and label changes happen only when the hovered target changes.
 */
export function CustomCursor({ labels }: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let visible = false;
    let lastMode = "";
    let lastDown = false;

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      cursor.classList.toggle("is-visible", next);
    };

    const setMode = (mode: string) => {
      if (mode === lastMode) return;
      lastMode = mode;
      cursor.classList.toggle("is-link", mode === "link");
      cursor.classList.toggle("is-label", mode === "play" || mode === "pause" || mode === "drag");
      cursor.classList.toggle("is-play", mode === "play");
      cursor.classList.toggle("is-pause", mode === "pause");
      cursor.classList.toggle("is-drag", mode === "drag");
    };

    const resolveMode = (target: EventTarget | null): string => {
      if (!(target instanceof Element)) return "";
      const explicit = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (explicit === "play" || explicit === "pause" || explicit === "drag") return explicit;
      const el = target.closest<HTMLElement>(INTERACTIVE);
      if (!el) return "";
      if (el instanceof HTMLInputElement && el.type === "range") return "drag";
      if (el.matches("input, select, textarea")) return "link";
      return "link";
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);
      setMode(resolveMode(event.target));
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setMode(resolveMode(event.target));
    };

    const onDown = () => {
      lastDown = true;
      cursor.classList.add("is-down");
    };
    const onUp = () => {
      if (!lastDown) return;
      lastDown = false;
      cursor.classList.remove("is-down");
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onBlur = () => setVisible(false);

    const render = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      cursor.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    window.addEventListener("blur", onBlur);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("blur", onBlur);
      root.classList.remove("has-custom-cursor");
      cursor.classList.remove("is-visible", "is-link", "is-label", "is-down", "is-play", "is-pause", "is-drag");
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor" aria-hidden="true">
      <span className="cursor__label cursor__label--play">{labels.play}</span>
      <span className="cursor__label cursor__label--pause">{labels.pause}</span>
      <span className="cursor__label cursor__label--drag">{labels.drag}</span>
    </div>
  );
}

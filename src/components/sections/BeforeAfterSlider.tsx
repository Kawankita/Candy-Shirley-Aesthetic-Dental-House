"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type ChangeEvent } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { Dictionary } from "@/data/dictionaries/types";

interface BeforeAfterSliderProps {
  copy: Dictionary["results"];
}

/**
 * Clip-path comparison slider. Moving the native range input writes the
 * --pos custom property straight to the wrapper; no React state per pixel.
 */
export function BeforeAfterSlider({ copy }: BeforeAfterSliderProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const setPosition = useCallback((value: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const clamped = Math.min(100, Math.max(0, value));
    wrap.style.setProperty("--pos", `${clamped}%`);
  }, []);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPosition(Number(event.target.value));
  };

  useEffect(() => {
    const stopDragging = () => wrapRef.current?.classList.remove("is-dragging");
    window.addEventListener("pointerup", stopDragging, { passive: true });
    window.addEventListener("pointercancel", stopDragging, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="ba"
      data-cursor="drag"
      style={{ "--pos": "50%" } as CSSProperties}
    >
      <Image
        src="/images/smile-after.jpg"
        alt={copy.afterAlt}
        fill
        sizes="(max-width: 1023px) 100vw, 56vw"
        className="ba__img ba__img--after"
        draggable={false}
      />

      <div className="ba__before">
        <Image
          src="/images/smile-before.jpg"
          alt={copy.beforeAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 56vw"
          className="ba__img ba__img--before"
          draggable={false}
        />
      </div>

      <div className="ba__veil" aria-hidden="true" />

      <div className="ba__labels" aria-hidden="true">
        <span className="ba__badge ba__badge--before">{copy.before}</span>
        <span className="ba__badge ba__badge--after">{copy.after}</span>
      </div>

      <span className="ba__illustration" aria-hidden="true">
        {copy.illustration}
      </span>

      <div className="ba__divider" aria-hidden="true">
        <span className="ba__handle">
          <MoveHorizontal size={20} strokeWidth={1.7} />
        </span>
      </div>

      <span className="ba__hint" aria-hidden="true">
        {copy.dragHint}
      </span>

      <input
        className="ba__range"
        type="range"
        min="0"
        max="100"
        step="0.1"
        defaultValue="50"
        aria-label={copy.sliderLabel}
        onChange={onChange}
        onPointerDown={() => wrapRef.current?.classList.add("is-dragging")}
        onKeyDown={() => wrapRef.current?.classList.add("is-dragging")}
        onKeyUp={() => wrapRef.current?.classList.remove("is-dragging")}
      />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp01, cubicInOut, lerp } from "@/lib/easing";
import type { Dictionary } from "@/data/dictionaries/types";

const SMOOTHING = 0.1;

interface Metrics {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  sbr: number;
  ex: number;
  ey: number;
  ew: number;
  eh: number;
  ebr: number;
  endScroll: number;
}

interface FlyingVideoLayerProps {
  a11y: Dictionary["a11y"];
  filmLabel: string;
  poster: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * One persistent video player that morphs from .hero__video to .about__video.
 * The rAF loop never calls setState; React state only changes on real
 * play / pause / mute events.
 */
export function FlyingVideoLayer({ a11y, filmLabel, poster }: FlyingVideoLayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const userPausedRef = useRef(false);
  const reduced = useReducedMotion();

  const syncTimeUi = useCallback(() => {
    const video = videoRef.current;
    const range = progressRef.current;
    const label = timeRef.current;
    if (!video) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    if (label) label.textContent = `${formatTime(video.currentTime)} / ${formatTime(duration)}`;
    if (range && duration > 0) range.value = String((video.currentTime / duration) * 100);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => undefined);
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
  }, []);

  const seek = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    if (duration <= 0) return;
    video.currentTime = (Number(event.target.value) / 100) * duration;
    syncTimeUi();
  }, [syncTimeUi]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    player.classList.toggle("is-playing", playing);
    player.dataset.cursor = playing ? "pause" : "play";
  }, [playing]);

  useEffect(() => {
    const player = playerRef.current;
    const video = videoRef.current;
    const heroSlot = document.getElementById("hero-video-slot");
    const aboutSlot = document.getElementById("about-video-slot");
    if (!player || !video || !heroSlot || !aboutSlot) return;

    let rafId = 0;
    let alive = true;
    let metrics: Metrics | null = null;
    let smoothP = 0;
    let initialized = false;
    let snapNext = true;
    let isDocked = false;
    let lastKey = "";
    let resizeRaf = 0;

    // Layout-space document box. offsetTop/offsetLeft ignore CSS transforms,
    // so reveal() translating the stage into place does not stale the metrics.
    const docBox = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = el;
      while (node) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };

    const measure = () => {
      const heroBox = docBox(heroSlot);
      const aboutBox = docBox(aboutSlot);
      const header = document.querySelector<HTMLElement>(".header");
      const headerOffset = (header?.offsetHeight ?? 80) + 20;
      const aboutTop = aboutBox.y;
      const heroStyle = getComputedStyle(heroSlot);
      const aboutStyle = getComputedStyle(aboutSlot);

      metrics = {
        sx: heroBox.x,
        sy: heroBox.y,
        sw: heroBox.w,
        sh: heroBox.h,
        sbr: Number.parseFloat(heroStyle.borderTopLeftRadius) || 16,
        ex: aboutBox.x,
        ey: aboutTop,
        ew: aboutBox.w,
        eh: aboutBox.h,
        ebr: Number.parseFloat(aboutStyle.borderTopLeftRadius) || 24,
        endScroll: Math.max(1, aboutTop - headerOffset),
      };
      snapNext = true;
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(measure);
    };

    measure();

    const tick = () => {
      if (!alive) return;
      if (!metrics) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const targetP = clamp01(window.scrollY / metrics.endScroll);
      const motionOff = reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!initialized || snapNext) {
        smoothP = targetP;
        initialized = true;
        snapNext = false;
      } else if (motionOff) {
        smoothP = targetP;
      } else {
        smoothP += (targetP - smoothP) * SMOOTHING;
        if (Math.abs(targetP - smoothP) < 0.0004) smoothP = targetP;
      }

      // .vplayer is position: fixed, so the interpolated document-space
      // centers must be converted back to viewport space every frame.
      const eased = cubicInOut(clamp01(smoothP));
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      const x = Math.round((lerp(metrics.sx, metrics.ex, eased) - scrollX) * 10) / 10;
      const y = Math.round((lerp(metrics.sy, metrics.ey, eased) - scrollY) * 10) / 10;
      const w = Math.round(lerp(metrics.sw, metrics.ew, eased) * 10) / 10;
      const h = Math.round(lerp(metrics.sh, metrics.eh, eased) * 10) / 10;
      const br = Math.round(lerp(metrics.sbr, metrics.ebr, eased) * 10) / 10;
      const key = `${x}|${y}|${w}|${h}|${br}`;

      if (key !== lastKey) {
        player.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        player.style.width = `${w}px`;
        player.style.height = `${h}px`;
        player.style.borderRadius = `${br}px`;
        lastKey = key;
      }
      if (!player.classList.contains("is-ready")) player.classList.add("is-ready");

      const dockedNow = smoothP > 0.9;
      if (dockedNow !== isDocked) {
        isDocked = dockedNow;
        player.classList.toggle("is-docked", dockedNow);
        if (dockedNow) {
          if (!motionOff && !userPausedRef.current && video.paused) {
            void video.play().catch(() => undefined);
          }
        } else if (!video.paused) {
          video.pause();
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const playerRo = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      if (width > 0) player.style.fontSize = `${(width / 100).toFixed(2)}px`;
    });
    playerRo.observe(player);

    const slotRo = new ResizeObserver(scheduleMeasure);
    slotRo.observe(heroSlot);
    slotRo.observe(aboutSlot);

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { once: true });
    window.addEventListener("csa:layout", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure).catch(() => undefined);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      playerRo.disconnect();
      slotRo.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("csa:layout", scheduleMeasure);
      video.pause();
      player.classList.remove("is-ready", "is-docked", "is-playing");
      player.style.transform = "";
      player.style.width = "";
      player.style.height = "";
      player.style.borderRadius = "";
      player.style.fontSize = "";
    };
  }, [reduced]);

  const playLabel = playing ? a11y.pauseFilm : a11y.playFilm;

  return (
    <div className="video-fly">
      <div
        id="vplayer"
        ref={playerRef}
        className="vplayer"
        role="group"
        aria-label={filmLabel}
        data-cursor={playing ? "pause" : "play"}
      >
        <video
          ref={videoRef}
          className="vplayer__video"
          src="/media/csa-film.mp4"
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={syncTimeUi}
          onLoadedMetadata={syncTimeUi}
          onSeeked={syncTimeUi}
        />

        <div className="vplayer__scrim" aria-hidden="true" />

        <div className="vplayer__top">
          <span className="vplayer__tag">
            <i className="vplayer__dot" aria-hidden="true" />
            {filmLabel}
          </span>
          <span className="vplayer__mark" aria-hidden="true">CSA</span>
        </div>

        <button
          type="button"
          className="vplayer__center"
          onClick={togglePlay}
          aria-label={playLabel}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>

        <div className="vplayer__controls">
          <button
            type="button"
            className="vplayer__ctrl"
            onClick={togglePlay}
            aria-label={playLabel}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <span ref={timeRef} className="vplayer__time">0:00 / 0:00</span>
          <input
            ref={progressRef}
            className="vplayer__range"
            type="range"
            min="0"
            max="100"
            step="0.1"
            defaultValue="0"
            onChange={seek}
            aria-label={a11y.filmProgress}
          />
          <button
            type="button"
            className="vplayer__ctrl"
            onClick={toggleMute}
            aria-label={muted ? a11y.unmuteFilm : a11y.muteFilm}
          >
            {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}

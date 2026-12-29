"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLenisControls } from "@/components/motion/LenisProvider";

const SWITCH_KEY = "csa-lang-switch";
const FADE_MS = 500;
const INTRO_MS = 1500;

interface CurtainContextValue {
  switchLanguage: (targetPath: string) => void;
  switching: boolean;
}

const CurtainContext = createContext<CurtainContextValue | null>(null);

export function usePageCurtain(): CurtainContextValue {
  const context = useContext(CurtainContext);
  return context ?? { switchLanguage: () => undefined, switching: false };
}

interface PageCurtainProps {
  children: ReactNode;
  tagline: string;
  city: string;
}

export function PageCurtain({ children, tagline, city }: PageCurtainProps) {
  const router = useRouter();
  const pathname = usePathname();
  const controls = useLenisControls();
  const [switching, setSwitching] = useState(false);
  const busyRef = useRef(false);
  const controlsRef = useRef(controls);

  useEffect(() => {
    controlsRef.current = controls;
  }, [controls]);

  // Intro curtain on first load and refresh: the inline head script adds
  // .is-intro before first paint, so the branded screen covers the page
  // immediately. Hold it briefly, then fade out and release scroll.
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("is-intro")) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("is-intro");
      controlsRef.current?.unlock?.();
      return;
    }

    const startedAt = (window as Window & { __csaIntroStart?: number })
      .__csaIntroStart;
    const elapsed =
      typeof startedAt === "number" ? performance.now() - startedAt : 0;
    const remaining = Math.max(0, INTRO_MS - elapsed);

    controlsRef.current?.lock?.();
    const lockFrame = requestAnimationFrame(() => {
      controlsRef.current?.lock?.();
    });

    const timer = window.setTimeout(() => {
      root.classList.remove("is-intro");
      controlsRef.current?.unlock?.();
    }, remaining);

    return () => {
      cancelAnimationFrame(lockFrame);
      window.clearTimeout(timer);
    };
  }, []);

  // Runs before paint whenever the route changes. If the navigation was a
  // language switch, the curtain is already opaque: hold it for a frame, then
  // remove .is-entering so it fades out over 500ms.
  useLayoutEffect(() => {
    const root = document.documentElement;
    let shouldEnter = root.classList.contains("is-entering");

    if (!shouldEnter) {
      try {
        shouldEnter = window.sessionStorage.getItem(SWITCH_KEY) === "1";
        if (shouldEnter) window.sessionStorage.removeItem(SWITCH_KEY);
      } catch {
        shouldEnter = false;
      }
    }

    if (!shouldEnter) return;

    root.classList.remove("is-leaving");
    root.classList.add("is-entering");
    window.scrollTo(0, 0);

    let frameA = 0;
    let frameB = 0;
    frameA = requestAnimationFrame(() => {
      frameB = requestAnimationFrame(() => {
        root.classList.remove("is-entering");
        busyRef.current = false;
        setSwitching(false);
        controlsRef.current?.reset?.();
        controlsRef.current?.unlock?.();
      });
    });

    return () => {
      cancelAnimationFrame(frameA);
      cancelAnimationFrame(frameB);
    };
  }, [pathname]);

  const switchLanguage = useCallback(
    (targetPath: string) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setSwitching(true);

      const root = document.documentElement;
      root.classList.remove("is-intro");
      root.classList.remove("is-entering");
      controlsRef.current?.lock?.();

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(targetPath);
        window.setTimeout(() => {
          busyRef.current = false;
          setSwitching(false);
          controlsRef.current?.unlock?.();
        }, 150);
        return;
      }

      try {
        window.sessionStorage.setItem(SWITCH_KEY, "1");
      } catch {
        // Storage can be disabled; the curtain still plays on this page.
      }

      root.classList.add("is-leaving");
      window.setTimeout(() => {
        controlsRef.current?.reset?.();
        router.push(targetPath);
      }, FADE_MS + 20);
    },
    [router],
  );

  const value = useMemo<CurtainContextValue>(
    () => ({ switchLanguage, switching }),
    [switchLanguage, switching],
  );

  return (
    <CurtainContext.Provider value={value}>
      {children}
      <div className="curtain" aria-hidden="true">
        <div className="curtain__grain" />
        <div className="curtain__inner">
          <span className="curtain__eyebrow">ID / EN · CSA Dental House</span>
          <span className="curtain__word">CSA DENTAL</span>
          <span className="curtain__tagline">
            <span>{tagline}</span>
            <i />
            <span>{city}</span>
          </span>
        </div>
      </div>
    </CurtainContext.Provider>
  );
}

"use client";

import { Fragment, useLayoutEffect, useRef, type ReactNode } from "react";
import clsx from "clsx";

interface ParsedWord {
  kind: "word";
  text: string;
  em: boolean;
}

interface ParsedBreak {
  kind: "break";
}

type ParsedToken = ParsedWord | ParsedBreak;

/** Parse the tiny rich-text subset used by the dictionaries: <em> and <br/>. */
function parseRichText(html: string): ParsedToken[] {
  const tokens: ParsedToken[] = [];
  const parts = html.split(/(<br\s*\/?>|<\/?em>)/gi);
  let emDepth = 0;

  for (const part of parts) {
    if (!part) continue;
    if (/^<br\s*\/?>$/i.test(part)) {
      tokens.push({ kind: "break" });
      continue;
    }
    if (/^<em>$/i.test(part)) {
      emDepth += 1;
      continue;
    }
    if (/^<\/em>$/i.test(part)) {
      emDepth = Math.max(0, emDepth - 1);
      continue;
    }
    const words = part.trim().split(/\s+/).filter(Boolean);
    for (const word of words) {
      tokens.push({ kind: "word", text: word, em: emDepth > 0 });
    }
  }
  return tokens;
}

interface SplitTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  html: string;
  className?: string;
  id?: string;
}

/**
 * Word-by-word masked reveal. Delays are assigned per visual line (measured
 * with getBoundingClientRect, 4px tolerance) and recomputed after fonts load
 * and on resize. All motion is CSS driven; the observer only adds one class.
 */
export function SplitText({ as = "div", html, className, id }: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Comp = as as "div";
  const tokens = parseRichText(html);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const words = Array.from(root.querySelectorAll<HTMLElement>(".sw"));
    if (words.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.classList.add("is-in");
      return;
    }

    let cancelled = false;

    const assignLineDelays = () => {
      let lastTop: number | null = null;
      let line = -1;
      for (const word of words) {
        const top = word.getBoundingClientRect().top;
        if (lastTop === null || Math.abs(top - lastTop) > 4) {
          line += 1;
          lastTop = top;
        }
        const inner = word.firstElementChild as HTMLElement | null;
        if (inner) inner.style.setProperty("--d", `${(line * 0.09).toFixed(2)}s`);
      }
    };

    assignLineDelays();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            root.classList.add("is-in");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(root);

    const remeasure = () => {
      if (!cancelled) assignLineDelays();
    };

    const ro = new ResizeObserver(remeasure);
    ro.observe(root);
    window.addEventListener("resize", remeasure, { passive: true });
    document.fonts?.ready.then(remeasure).catch(() => undefined);

    return () => {
      cancelled = true;
      observer.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", remeasure);
    };
  }, []);

  const nodes: ReactNode[] = tokens.map((token, index) => {
    if (token.kind === "break") {
      return <br key={`br-${index}`} />;
    }
    const next = tokens[index + 1];
    return (
      <Fragment key={`w-${index}`}>
        <span className="sw">
          <span className={clsx("sw__i", token.em && "sw__i--em")}>
            {token.em ? <em>{token.text}</em> : token.text}
          </span>
        </span>
        {next && next.kind !== "break" ? " " : null}
      </Fragment>
    );
  });

  return (
    <Comp ref={ref} id={id} className={clsx("split", className)}>
      {nodes}
    </Comp>
  );
}

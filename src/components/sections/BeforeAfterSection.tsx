import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { SplitText } from "@/components/motion/SplitText";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";

interface BeforeAfterSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function BeforeAfterSection({ lang, dict }: BeforeAfterSectionProps) {
  const copy = dict.results;
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);

  return (
    <section id="results" className="section results">
      <div className="container">
        <div className="results__head">
          <div className="results__intro reveal">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <SplitText as="h2" className="results__title" html={copy.title} />
          </div>
          <p className="results__lead reveal" style={{ "--delay": "0.12s" } as CSSProperties}>
            {copy.lead}
          </p>
        </div>

        <div className="results__grid">
          <article className="compare__card reveal">
            <div className="compare__top">
              <span className="compare__tag">{copy.caseLabel}</span>
              <span className="compare__no">01 / 01</span>
            </div>

            <h3 className="compare__title">{copy.caseTitle}</h3>
            <p className="compare__desc">{copy.caseDescription}</p>

            <dl className="compare__facts">
              {copy.facts.map((fact) => (
                <div key={fact.label} className="compare__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a href={waUrl} className="btn btn--dark compare__cta" {...externalLinkProps}>
              <span>{copy.cta}</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </a>

            <p className="compare__disclaimer">{copy.disclaimer}</p>
          </article>

          <div className="results__visual reveal" style={{ "--delay": "0.15s" } as CSSProperties}>
            <BeforeAfterSlider copy={copy} />
          </div>
        </div>
      </div>
    </section>
  );
}

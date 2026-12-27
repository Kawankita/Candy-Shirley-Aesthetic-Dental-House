import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight, Phone, Star } from "lucide-react";
import { CLINIC, type Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { SplitText } from "@/components/motion/SplitText";

interface CtaSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function CtaSection({ lang, dict }: CtaSectionProps) {
  const copy = dict.cta;
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);

  return (
    <section id="contact" className="section cta">
      <div className="container">
        <div className="cta__shell">
          <div className="cta__media">
            <Image
              src="/images/cta-main.jpg"
              alt={copy.mainAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 1320px"
              className="cta__img"
            />
            <div className="cta__shade" aria-hidden="true" />
          </div>

          <div className="cta__side cta__side--left reveal" style={{ "--delay": "0.05s" } as CSSProperties}>
            <div className="cta__side-img">
              <Image
                src="/images/cta-left.jpg"
                alt={copy.sideLeftAlt}
                fill
                sizes="(max-width: 1023px) 40vw, 260px"
                className="cta__img"
              />
            </div>
            <span className="cta__side-no">01 / EST.</span>
          </div>

          <div className="cta__side cta__side--right reveal" style={{ "--delay": "0.18s" } as CSSProperties}>
            <div className="cta__side-img">
              <Image
                src="/images/cta-right.jpg"
                alt={copy.sideRightAlt}
                fill
                sizes="(max-width: 1023px) 40vw, 260px"
                className="cta__img"
              />
            </div>
            <span className="cta__side-no">02 / CARE</span>
          </div>

          <div className="cta__content">
            <span className="eyebrow eyebrow--light reveal">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>

            <SplitText as="h2" className="cta__title" html={copy.title} />

            <p className="cta__lead reveal" style={{ "--delay": "0.1s" } as CSSProperties}>
              {copy.lead}
            </p>

            <div className="cta__actions reveal" style={{ "--delay": "0.16s" } as CSSProperties}>
              <a href={waUrl} className="btn btn--light btn--lg cta__button" {...externalLinkProps}>
                <span>{copy.button}</span>
                <span className="btn__icon" aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </span>
              </a>
              <a href={CLINIC.phoneHref} className="cta__call">
                <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </div>

            <p className="cta__micro reveal" style={{ "--delay": "0.2s" } as CSSProperties}>
              {copy.micro}
            </p>
          </div>

          <div className="cta__badge">
            <span className="cta__badge-ring">
              <Star size={14} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
              <b>{dict.reviews.rating}</b>
              <small>{dict.reviews.reviewCount}</small>
            </span>
          </div>

          <div className="cta__foot">
            <span className="cta__foot-tag">{copy.mediaBadge}</span>
            <span className="cta__foot-note">{copy.note}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

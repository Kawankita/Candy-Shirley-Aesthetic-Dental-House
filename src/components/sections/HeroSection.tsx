import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Star } from "lucide-react";
import { CLINIC, type Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { SplitText } from "@/components/motion/SplitText";

interface HeroSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function HeroSection({ lang, dict }: HeroSectionProps) {
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);
  const copy = dict.hero;
  const wordmarkParts = CLINIC.wordmark.split(" ");
  const wordmarkFirst = wordmarkParts[0] ?? CLINIC.wordmark;
  const wordmarkRest = wordmarkParts.slice(1).join(" ") || CLINIC.wordmark;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__masthead" aria-hidden="true">
            <span className="hero__masthead-copy hero__masthead-copy--ink">{CLINIC.wordmark}</span>
            <span className="hero__masthead-copy hero__masthead-copy--light">{CLINIC.wordmark}</span>
          </div>

          <article className="hero__card hero__card--light">
            <div className="hero__grain" aria-hidden="true" />
            <span className="hero__word-mobile hero__word-mobile--ink" aria-hidden="true">
              {wordmarkFirst}
            </span>
            <div className="hero__top">
              <span className="hero__index">{copy.editorialIndex}</span>
            </div>

            <div className="hero__content">
              <p className="hero__kicker">{copy.kicker}</p>
              <SplitText as="h1" id="hero-title" className="hero__title" html={copy.title} />

              <div className="hero__lower">
                <p className="hero__lead">{copy.lead}</p>

                <div className="hero__meta">
                  <span className="hero__rating">
                    <Star size={14} strokeWidth={1.6} fill="currentColor" aria-hidden="true" />
                    {copy.rating}
                  </span>
                  <span className="hero__meta-sep" aria-hidden="true" />
                  <span className="hero__loc">
                    <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                    {copy.locationLine}
                  </span>
                </div>

                <div className="hero__actions">
                  <a href={waUrl} className="btn btn--dark hero__cta" {...externalLinkProps}>
                    <span>{copy.cta}</span>
                    <span className="btn__icon" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={1.8} />
                    </span>
                  </a>
                  <a href="#services" className="hero__secondary">
                    <span className="hero__secondary-icon" aria-hidden="true">
                      <ArrowDown size={15} strokeWidth={1.8} />
                    </span>
                    {copy.secondary}
                  </a>
                </div>
              </div>
            </div>

            <a href="#about" className="hero__scroll" aria-label={copy.scrollLabel}>
              <span>{copy.scrollHint}</span>
              <span className="hero__scroll-arrow" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={1.8} />
              </span>
            </a>
          </article>

          <article className="hero__card hero__card--dark">
            <div className="hero__grain hero__grain--light" aria-hidden="true" />
            <span className="hero__word-mobile hero__word-mobile--light" aria-hidden="true">
              {wordmarkRest}
            </span>

            <div className="hero__dark-body">
              <div className="hero__dark-copy">
                <p className="hero__dark-caption">{copy.darkCaption}</p>
                <p className="hero__statement">{copy.statement}</p>
              </div>
              <figure className="hero__media">
                <Image
                  src="/images/hero-smile.jpg"
                  alt={copy.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 30vw"
                  className="hero__img"
                />
              </figure>
            </div>

            <div className="hero__dark-bottom">
              <p className="hero__dark-note">{copy.darkNote}</p>
              <div className="hero__film-row">
                <div id="hero-video-slot" className="hero__video" aria-hidden="true" />
                <div className="hero__film-note">
                  <small>{copy.openStatus}</small>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

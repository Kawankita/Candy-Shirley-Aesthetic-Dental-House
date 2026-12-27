import Image from "next/image";
import type { CSSProperties } from "react";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { SplitText } from "@/components/motion/SplitText";
import { CountUp } from "@/components/motion/CountUp";

interface AboutSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function AboutSection({ lang, dict }: AboutSectionProps) {
  const copy = dict.about;
  const locale = lang === "id" ? "id-ID" : "en-US";

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__head">
          <div className="about__aside reveal">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <p className="about__lead">{copy.lead}</p>
          </div>
          <SplitText as="h2" className="about__title" html={copy.title} />
        </div>

        <div className="about__body reveal" style={{ "--delay": "0.1s" } as CSSProperties}>
          <p>{copy.body}</p>
          <blockquote className="about__quote">
            <span className="about__quote-mark" aria-hidden="true">“</span>
            <p>{copy.quote}</p>
            <cite>{copy.quoteBy}</cite>
          </blockquote>
        </div>

        <div className="about__stage reveal">
          <div id="about-video-slot" className="about__video" aria-hidden="true">
            <Image
              src="/images/clinic-interior.jpg"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 1600px"
              className="about__poster"
            />
            <span className="about__slot-tag">CSA FILM · 00:18</span>
          </div>
          <div className="about__caption">
            <span>{copy.videoLabel}</span>
            <span className="about__caption-line" aria-hidden="true" />
            <span>{copy.videoCaption}</span>
          </div>
        </div>

        <div className="about__stats">
          {copy.stats.map((stat, index) => (
            <article
              key={stat.id}
              className="stat reveal"
              style={{ "--delay": `${(index * 0.1).toFixed(2)}s` } as CSSProperties}
            >
              <span className="stat__index">({String(index + 1).padStart(2, "0")})</span>
              <div className="stat__value">
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  locale={locale}
                  className="stat__number"
                />
              </div>
              <p className="stat__label">{stat.label}</p>
              <span className="stat__meta">{stat.meta}</span>
            </article>
          ))}
        </div>

        <p className="about__footnote">{copy.footnote}</p>
      </div>
    </section>
  );
}

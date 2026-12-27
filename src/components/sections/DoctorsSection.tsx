import type { CSSProperties } from "react";
import { ArrowUpRight, Camera } from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { SplitText } from "@/components/motion/SplitText";

interface DoctorsSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function DoctorsSection({ lang, dict }: DoctorsSectionProps) {
  const copy = dict.doctors;

  return (
    <section id="doctors" className="section section--dark doctors">
      <div className="doctors__aura" aria-hidden="true" />
      <div className="doctors__grain" aria-hidden="true" />
      <span className="doctors__ghost" aria-hidden="true">
        CARE
      </span>

      <div className="container doctors__inner">
        <div className="doctors__head">
          <div className="doctors__intro">
            <span className="eyebrow eyebrow--light reveal">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <SplitText as="h2" className="doctors__title" html={copy.title} />
          </div>
          <div className="doctors__aside reveal" style={{ "--delay": "0.15s" } as CSSProperties}>
            <span className="doctors__aside-mark" aria-hidden="true">✦</span>
            <p>{copy.lead}</p>
          </div>
        </div>

        <div className="doctors__grid">
          {copy.items.map((doctor, index) => {
            const waUrl = buildWhatsAppUrl({ type: "doctor", doctorName: doctor.name }, lang);
            return (
              <article
                key={doctor.id}
                className={clsx(
                  "doctor reveal",
                  `doctor--${doctor.theme}`,
                  doctor.isPlaceholder && "doctor--placeholder",
                )}
                style={{ "--delay": `${(index * 0.12).toFixed(2)}s` } as CSSProperties}
              >
                <div className="doctor__media">
                  <div className="doctor__photo">
                    <span className="doctor__plate-no" aria-hidden="true">
                      CSA / 0{index + 1}
                    </span>
                    <span className="doctor__monogram" aria-hidden="true">
                      {doctor.monogram}
                    </span>
                    <span className="doctor__plate-role" aria-hidden="true">
                      {doctor.role}
                    </span>
                    <span className="doctor__pending">
                      <Camera size={12} strokeWidth={1.6} aria-hidden="true" />
                      {doctor.portraitNote}
                    </span>
                    <span className="doctor__orb doctor__orb--one" aria-hidden="true" />
                    <span className="doctor__orb doctor__orb--two" aria-hidden="true" />
                    <span className="doctor__plate-line" aria-hidden="true" />
                  </div>
                </div>

                <div className="doctor__info">
                  <div className="doctor__role">
                    <span>{doctor.role}</span>
                    <i aria-hidden="true" />
                  </div>
                  <h3 className="doctor__name">{doctor.name}</h3>
                  <p className="doctor__focus">{doctor.focus}</p>
                  <p className="doctor__bio">{doctor.bio}</p>

                  <ul className="doctor__tags">
                    {doctor.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <a href={waUrl} className="btn btn--light doctor__cta" {...externalLinkProps}>
                    <span>{doctor.cta}</span>
                    <span className="btn__icon" aria-hidden="true">
                      <ArrowUpRight size={16} strokeWidth={1.8} />
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="doctors__foot reveal">
          <p className="doctors__aside-quote">{copy.aside}</p>
          <p className="doctors__disclaimer">{copy.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

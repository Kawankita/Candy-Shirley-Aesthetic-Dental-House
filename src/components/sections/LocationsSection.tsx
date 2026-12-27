import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Clock,
  Link,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
} from "lucide-react";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { SplitText } from "@/components/motion/SplitText";

interface LocationsSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function LocationsSection({ lang, dict }: LocationsSectionProps) {
  const copy = dict.locations;
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);

  return (
    <section id="locations" className="section locations">
      <div className="container">
        <div className="locations__head">
          <div className="locations__intro reveal">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <SplitText as="h2" className="locations__title" html={copy.title} />
          </div>
          <p className="locations__lead reveal" style={{ "--delay": "0.1s" } as CSSProperties}>
            {copy.lead}
          </p>
        </div>

        <div className="locations__grid">
          <div className="locations__info reveal">
            <div className="loc-card">
              <span className="loc-card__icon" aria-hidden="true">
                <MapPin size={19} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="loc-card__title">{copy.clinicName}</h3>
                <address className="loc-card__address">
                  {copy.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>

            <div className="loc-card">
              <span className="loc-card__icon" aria-hidden="true">
                <Clock size={19} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="loc-card__title">{copy.hoursTitle}</h3>
                <dl className="loc-hours">
                  {copy.hours.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="loc-card">
              <span className="loc-card__icon" aria-hidden="true">
                <Phone size={19} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="loc-card__title">{copy.contactTitle}</h3>
                <div className="loc-contact">
                  <a href={waUrl} {...externalLinkProps}>
                    <MessageCircle size={15} strokeWidth={1.6} aria-hidden="true" />
                    0823-8298-8800
                  </a>
                  <a href="https://www.instagram.com/csa.dentalhouse/" {...externalLinkProps}>
                    <InstagramIcon size={15} strokeWidth={1.6} aria-hidden="true" />
                    @csa.dentalhouse
                  </a>
                  <a href="http://linktr.ee/cs.dentalhouse" {...externalLinkProps}>
                    <Link size={15} strokeWidth={1.6} aria-hidden="true" />
                    linktr.ee/cs.dentalhouse
                  </a>
                </div>
              </div>
            </div>

            <div className="locations__actions">
              <a href="https://www.google.com/maps/place/?q=place_id:ChIJS-DNP6Kr1TERROdk7CE5gL8" className="btn btn--dark" {...externalLinkProps}>
                <span>{copy.routeCta}</span>
                <span className="btn__icon" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </span>
              </a>
              <a href={waUrl} className="btn btn--outline" {...externalLinkProps}>
                <span>{copy.waCta}</span>
                <span className="btn__icon" aria-hidden="true">
                  <MessageCircle size={16} strokeWidth={1.8} />
                </span>
              </a>
              <a href="tel:+6282382988800" className="btn btn--ghost">
                <span>{copy.callCta}</span>
                <span className="btn__icon" aria-hidden="true">
                  <Phone size={16} strokeWidth={1.8} />
                </span>
              </a>
            </div>
          </div>

          <div className="locations__map-wrap reveal" style={{ "--delay": "0.12s" } as CSSProperties}>
            <div className="map" role="group" aria-label={copy.mapTitle}>
              <div className="map__canvas" aria-hidden="true">
                <span className="map__block map__block--a" />
                <span className="map__block map__block--b" />
                <span className="map__block map__block--c" />
                <span className="map__block map__block--d" />
                <span className="map__block map__block--e" />
                <span className="map__block map__block--f" />
                <span className="map__road map__road--one" />
                <span className="map__road map__road--two" />
                <span className="map__road map__road--three" />
                <span className="map__road map__road--four" />
                <span className="map__river" />
                <span className="map__label map__label--one">Jl. Angkasa</span>
                <span className="map__label map__label--two">Air Hitam</span>
                <span className="map__label map__label--three">Payung Sekaki</span>
                <span className="map__label map__label--four">Pekanbaru</span>
              </div>

              <div className="map__pin">
                <span className="map__pulse" aria-hidden="true" />
                <span className="map__pulse map__pulse--late" aria-hidden="true" />
                <span className="map__pin-body">
                  <MapPin size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="map__popup">
                  <strong>{copy.mapPopup}</strong>
                  <span>{copy.mapDistrict}</span>
                </div>
              </div>

              <div className="map__chip map__chip--tl">{copy.mapChip}</div>
              <div className="map__chip map__chip--bl">
                <i aria-hidden="true" />
                {copy.mapPin}
              </div>

              <div className="map__zoom" aria-hidden="true">
                <span><Plus size={16} strokeWidth={1.7} /></span>
                <span><Minus size={16} strokeWidth={1.7} /></span>
              </div>

              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJS-DNP6Kr1TERROdk7CE5gL8"
                className="map__open"
                aria-label={copy.mapOpen}
                {...externalLinkProps}
              >
                <Navigation size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{copy.routeCta}</span>
              </a>
            </div>

            <p className="locations__note">
              <Navigation size={14} strokeWidth={1.6} aria-hidden="true" />
              {copy.directionsNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

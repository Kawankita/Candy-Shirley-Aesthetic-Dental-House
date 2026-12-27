import type { CSSProperties } from "react";
import { ArrowRight, ArrowUp, Link, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { CLINIC, type Locale } from "@/data/clinic";
import type { Dictionary, FooterLink } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  const external = link.external;
  return (
    <li>
      <a
        href={link.href}
        className="footer__link"
        {...(external ? externalLinkProps : {})}
      >
        <span>{link.label}</span>
        {external ? <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" /> : null}
      </a>
    </li>
  );
}

export function Footer({ lang, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const columns = [
    dict.footer.columns.clinic,
    dict.footer.columns.services,
    dict.footer.columns.info,
    dict.footer.columns.contact,
  ];
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);

  return (
    <footer className="footer" id="footer">
      <div className="container footer__top">
        <div className="footer__brand reveal">
          <a href="#top" className="footer__logo">
            CSA DENTAL
          </a>
          <p className="footer__tagline">{dict.footer.tagline}</p>
          <div className="footer__hours">
            <span className="footer__label">{dict.footer.hoursTitle}</span>
            {dict.footer.hours.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <div className="footer__socials">
            <a
              href={waUrl}
              className="icon-btn socials__link"
              aria-label={`${dict.mobileFab.whatsapp} ${CLINIC.phoneDisplay}`}
              {...externalLinkProps}
            >
              <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={CLINIC.instagramUrl}
              className="icon-btn socials__link"
              aria-label={`${dict.locations.instagramLabel} ${CLINIC.instagramHandle}`}
              {...externalLinkProps}
            >
              <InstagramIcon size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={CLINIC.mapsUrl}
              className="icon-btn socials__link"
              aria-label={dict.locations.routeCta}
              {...externalLinkProps}
            >
              <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={CLINIC.linktreeUrl}
              className="icon-btn socials__link"
              aria-label={dict.locations.linktreeLabel}
              {...externalLinkProps}
            >
              <Link size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__cols">
          {columns.map((column, index) => (
            <div key={column.title} className="footer__col reveal" style={{ "--delay": `${index * 0.08}s` } as CSSProperties}>
              <h2 className="footer__col-title">{column.title}</h2>
              <ul className="footer__list">
                {column.links.map((link) => (
                  <FooterLinkItem key={`${column.title}-${link.label}`} link={link} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__bar">
        <p>{dict.footer.copyright.replace("{year}", String(year))}</p>
        <p className="footer__credit">{dict.footer.credit}</p>
        <a href="#top" className="icon-btn footer__to-top" aria-label={dict.a11y.backToTop}>
          <ArrowUp size={18} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      <div className="footer__mark">
        <div className="footer__word" aria-hidden="true">
          <span className="footer__word-full">{dict.footer.wordmark}</span>
          <span className="footer__word-short">{dict.footer.wordmarkShort}</span>
        </div>
      </div>

      <div className="container footer__base">
        <span>{dict.footer.legal}</span>
        <span>Pekanbaru · Riau · Indonesia</span>
      </div>
    </footer>
  );
}

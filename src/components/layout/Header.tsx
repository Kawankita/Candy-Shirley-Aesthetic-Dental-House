"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import clsx from "clsx";
import { CLINIC, type Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";
import { useLenisControls } from "@/components/motion/LenisProvider";
import { usePageCurtain } from "@/components/motion/PageCurtain";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const controls = useLenisControls();
  const { switchLanguage, switching } = usePageCurtain();
  const generalWa = buildWhatsAppUrl({ type: "general" }, lang);

  const setMenu = useCallback(
    (next: boolean) => {
      setOpen(next);
      document.documentElement.classList.toggle("menu-open", next);
      if (next) controls?.stop?.();
      else controls?.unlock?.();
    },
    [controls],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("menu-open");
      controls?.unlock?.();
    };
  }, [controls, setMenu]);

  const closeMenu = () => {
    if (open) setMenu(false);
  };

  const otherLang: Locale = lang === "id" ? "en" : "id";
  const targetPath = pathname.replace(/^\/(id|en)(?=\/|$)/, `/${otherLang}`) || `/${otherLang}`;

  const switchTo = (next: Locale) => {
    if (next === lang || switching) return;
    closeMenu();
    switchLanguage(targetPath);
  };

  return (
    <>
      <header className="header">
        <div className="header__inner">
          <a href="#top" className="header__logo" onClick={closeMenu} aria-label={`${CLINIC.shortName} — ${dict.header.menuMeta}`}>
            CSA DENTAL
          </a>

          <nav className="header__nav" aria-label={dict.a11y.primaryNav}>
            {dict.header.nav.map((item) => (
              <a key={item.href} href={item.href} className="header__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <div className="lang-switch" role="group" aria-label={dict.a11y.switchLanguage}>
              <button
                type="button"
                className={clsx("lang-switch__btn", lang === "id" && "is-active")}
                onClick={() => switchTo("id")}
                aria-pressed={lang === "id"}
                aria-label={dict.a11y.switchToIndonesian}
                disabled={switching}
              >
                ID
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={clsx("lang-switch__btn", lang === "en" && "is-active")}
                onClick={() => switchTo("en")}
                aria-pressed={lang === "en"}
                aria-label={dict.a11y.switchToEnglish}
                disabled={switching}
              >
                EN
              </button>
            </div>

            <a
              href={generalWa}
              className="btn btn--dark header__cta"
              {...externalLinkProps}
            >
              <span>{dict.header.cta}</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </a>

            <button
              type="button"
              className={clsx("burger", open && "is-open")}
              onClick={() => setMenu(!open)}
              aria-label={open ? dict.a11y.closeMenu : dict.a11y.openMenu}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-nav" className={clsx("nav-drawer", open && "is-open")} aria-hidden={!open}>
        <div className="nav-drawer__inner">
          <div className="nav-drawer__head">
            <span className="eyebrow eyebrow--light">
              <span>Menu</span>
              <i aria-hidden="true" />
              CSA Dental House
            </span>
            <p className="nav-drawer__title">{dict.header.menuTitle}</p>
          </div>

          <nav className="nav-drawer__nav" aria-label={dict.a11y.primaryNav}>
            {dict.header.nav.map((item, index) => (
              <a key={item.href} href={item.href} className="nav-drawer__link" onClick={closeMenu}>
                <span className="nav-drawer__no">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.label}</span>
                <ArrowUpRight size={20} strokeWidth={1.4} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="nav-drawer__foot">
            <a href={generalWa} className="btn btn--champagne nav-drawer__cta" {...externalLinkProps} onClick={closeMenu}>
              <span>{dict.hero.cta}</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </a>
            <div className="nav-drawer__meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                {dict.header.menuMeta}
              </span>
              <span>
                <Clock size={14} aria-hidden="true" />
                {dict.header.openHoursShort}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import clsx from "clsx";
import { CLINIC, type Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";

interface MobileFabProps {
  lang: Locale;
  dict: Dictionary;
}

export function MobileFab({ lang, dict }: MobileFabProps) {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      key: "whatsapp",
      label: dict.mobileFab.whatsapp,
      href: buildWhatsAppUrl({ type: "general" }, lang),
      icon: <MessageCircle size={19} strokeWidth={1.8} aria-hidden="true" />,
      className: "fab__action--wa",
      external: true,
    },
    {
      key: "call",
      label: dict.mobileFab.call,
      href: CLINIC.phoneHref,
      icon: <Phone size={18} strokeWidth={1.8} aria-hidden="true" />,
      className: "fab__action--call",
      external: false,
    },
    {
      key: "instagram",
      label: dict.mobileFab.instagram,
      href: CLINIC.instagramUrl,
      icon: <InstagramIcon size={19} strokeWidth={1.8} aria-hidden="true" />,
      className: "fab__action--ig",
      external: true,
    },
  ];

  return (
    <div className={clsx("fab", open && "is-open")}>
      <div className="fab__helper" aria-hidden={open}>
        {dict.mobileFab.helper}
      </div>

      <div id="fab-menu" className="fab__menu">
        {actions.map((action, index) => (
          <a
            key={action.key}
            href={action.href}
            className={clsx("fab__action", action.className)}
            style={{ "--i": index } as CSSProperties}
            onClick={() => setOpen(false)}
            {...(action.external ? externalLinkProps : {})}
          >
            <span className="fab__action-label">{action.label}</span>
            <span className="fab__action-icon">{action.icon}</span>
          </a>
        ))}
      </div>

      <button
        type="button"
        className="fab__toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="fab-menu"
        aria-label={open ? dict.mobileFab.close : dict.mobileFab.open}
      >
        <span className="fab__wave" aria-hidden="true" />
        <span className="fab__wave fab__wave--late" aria-hidden="true" />
        <span className="fab__toggle-icon" aria-hidden="true">
          {open ? <X size={22} strokeWidth={1.8} /> : <Phone size={21} strokeWidth={1.8} />}
        </span>
      </button>
    </div>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { buildWhatsAppUrl, externalLinkProps } from "@/lib/whatsapp";

interface FaqSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function FaqSection({ lang, dict }: FaqSectionProps) {
  const copy = dict.faq;
  const [openId, setOpenId] = useState<string | null>(copy.items[0]?.id ?? null);
  const waUrl = buildWhatsAppUrl({ type: "general" }, lang);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div className="faq__side">
          <div className="faq__intro reveal">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <h2 className="faq__title">
              {renderTitle(copy.title)}
            </h2>
            <p className="faq__lead">{copy.lead}</p>
          </div>

          <aside className="faq__aside reveal" style={{ "--delay": "0.12s" } as CSSProperties}>
            <span className="faq__aside-glyph" aria-hidden="true">?</span>
            <h3>{copy.asideTitle}</h3>
            <p>{copy.asideText}</p>
            <a href={waUrl} className="btn btn--dark" {...externalLinkProps}>
              <span>{copy.asideCta}</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </a>
          </aside>
        </div>

        <div className="faq__list reveal">
          {copy.items.map((item, index) => {
            const open = openId === item.id;
            return (
              <div key={item.id} className={clsx("faq__item", open && "is-open")}>
                <h3 className="faq__q">
                  <button
                    type="button"
                    id={`faq-trigger-${item.id}`}
                    className="faq__trigger"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span className="faq__no">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq__question">{item.question}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.7} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className="faq__panel"
                  aria-hidden={!open}
                  inert={!open}
                >
                  <div className="faq__panel-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function renderTitle(html: string) {
  const parts = html.split(/(<br\s*\/?>|<em>.*?<\/em>)/gi);
  return parts.map((part, i) => {
    if (/^<br\s*\/?>$/i.test(part)) return <br key={i} />;
    const match = part.match(/^<em>(.*?)<\/em>$/i);
    if (match) return <em key={i}>{match[1]}</em>;
    return part ? <span key={i}>{part}</span> : null;
  });
}

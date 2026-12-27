"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/data/clinic";
import type { Dictionary } from "@/data/dictionaries/types";
import { REVIEWS } from "@/data/reviews";
import { externalLinkProps } from "@/lib/whatsapp";

const PER_PAGE = 4;
type SortKey = "newest" | "oldest" | "highest" | "lowest";
const SORTS: SortKey[] = ["newest", "oldest", "highest", "lowest"];

interface ReviewsSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function ReviewsSection({ lang, dict }: ReviewsSectionProps) {
  const copy = dict.reviews;
  const [sort, setSort] = useState<SortKey>("newest");
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    const list = [...REVIEWS];
    if (sort === "newest") list.sort((a, b) => a.order - b.order);
    if (sort === "oldest") list.sort((a, b) => b.order - a.order);
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating || a.order - b.order);
    if (sort === "lowest") list.sort((a, b) => a.rating - b.rating || a.order - b.order);
    return list;
  }, [sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * PER_PAGE;
  const visible = sorted.slice(start, start + PER_PAGE);

  const changeSort = (next: SortKey) => {
    setSort(next);
    setPage(1);
  };

  const goTo = (next: number) => {
    setPage(Math.min(pageCount, Math.max(1, next)));
  };

  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <div className="reviews__head">
          <div className="reviews__intro reveal">
            <span className="eyebrow">
              <span>{copy.labelNo}</span>
              <i aria-hidden="true" />
              {copy.label}
            </span>
            <h2 className="reviews__title">{renderTitle(copy.title)}</h2>
          </div>

          <div className="reviews__summary reveal" style={{ "--delay": "0.12s" } as CSSProperties}>
            <div className="reviews__score">
              <span className="reviews__score-value">{copy.rating}</span>
              <div className="reviews__score-side">
                <span className="reviews__stars" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} strokeWidth={1.4} fill="currentColor" />
                  ))}
                </span>
                <span className="reviews__score-meta">{copy.ratingOutOf} · {copy.ratingNote}</span>
              </div>
            </div>
            <p className="reviews__lead">{copy.lead}</p>
            <div className="reviews__summary-foot">
              <span className="reviews__count">{copy.reviewCount}</span>
              <a href="https://www.google.com/maps/place/?q=place_id:ChIJS-DNP6Kr1TERROdk7CE5gL8" className="reviews__write" {...externalLinkProps}>
                {copy.writeCta}
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="reviews__toolbar reveal">
          <div className="reviews__sort" role="group" aria-label={copy.sortLabel}>
            {SORTS.map((key) => (
              <button
                key={key}
                type="button"
                className={clsx("sort-btn", sort === key && "is-active")}
                onClick={() => changeSort(key)}
                aria-pressed={sort === key}
              >
                {copy.sort[key]}
              </button>
            ))}
          </div>
          <div className="reviews__pager reviews__pager--top" aria-live="polite">
            <span className="reviews__showing">{formatShowing(copy.showing, start + 1, start + visible.length, sorted.length)}</span>
            <div className="reviews__pager-btns" role="group" aria-label={copy.pageLabel}>
              <button type="button" className="pager__arrow" onClick={() => goTo(safePage - 1)} disabled={safePage <= 1} aria-label={copy.prevPage}>
                <ChevronLeft size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <span className="pager__state">
                {String(safePage).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
              </span>
              <button type="button" className="pager__arrow" onClick={() => goTo(safePage + 1)} disabled={safePage >= pageCount} aria-label={copy.nextPage}>
                <ChevronRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="reviews__grid" key={`${sort}-${safePage}`} aria-live="polite">
          {visible.map((review, index) => (
            <article
              key={review.id}
              className="review"
              style={{ "--i": index } as CSSProperties}
            >
              <div className="review__top">
                <span className="review__source">{copy.sourceLabel}</span>
                <span className="review__stars" aria-label={`${review.rating} / 5`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={13} strokeWidth={1.4} fill="currentColor" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <blockquote className="review__quote">
                <span className="review__mark" aria-hidden="true">“</span>
                {review.quote[lang]}
              </blockquote>
              <footer className="review__foot">
                <span className="review__avatar" aria-hidden="true">
                  {copy.authors[review.authorId].charAt(0)}
                </span>
                <div className="review__author">
                  <strong>{copy.authors[review.authorId]}</strong>
                  <span>{copy.cardMeta}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <div className="reviews__foot">
          <p className="reviews__disclaimer">{copy.disclaimer}</p>
          <div className="reviews__pager reviews__pager--bottom" aria-live="polite">
            <span className="reviews__showing">{formatShowing(copy.showing, start + 1, start + visible.length, sorted.length)}</span>
            <div className="reviews__pager-btns" role="group" aria-label={copy.pageLabel}>
              <button type="button" className="pager__arrow" onClick={() => goTo(safePage - 1)} disabled={safePage <= 1} aria-label={copy.prevPage}>
                <ArrowLeft size={17} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button type="button" className="pager__arrow" onClick={() => goTo(safePage + 1)} disabled={safePage >= pageCount} aria-label={copy.nextPage}>
                <ArrowRight size={17} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function formatShowing(template: string, from: number, to: number, total: number): string {
  return template
    .replace("{from}", String(from))
    .replace("{to}", String(to))
    .replace("{total}", String(total));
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

"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lily } from "@/components/BrandArt";
import type { Review } from "@/data/reviews";

const AUTO_MS = 6000;

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < rating;
        return (
          <svg
            key={i}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden
            className={filled ? "text-leaf" : "text-ink/20"}
          >
            <path
              fill="currentColor"
              d="M12 2.8l2.6 6.4 6.9.6-5.2 4.5 1.6 6.7L12 17.6 6.1 21l1.6-6.7L2.5 9.8l6.9-.6L12 2.8z"
            />
          </svg>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure>
      <StarRow rating={review.rating} />
      <blockquote className="mt-6 max-w-[34ch] whitespace-pre-line font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.25] [overflow-wrap:anywhere]">
        “{review.message}”
      </blockquote>
      <figcaption className="mt-6 text-lg font-semibold">{review.name}</figcaption>
    </figure>
  );
}

function ArrowButton({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="leaf-shape inline-flex h-12 w-12 items-center justify-center border border-ink/40 transition-colors hover:border-leaf hover:bg-leaf hover:text-white"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d={path} />
      </svg>
    </button>
  );
}

function ReviewsTrack({ reviews }: { reviews: Review[] }) {
  const len = reviews.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (next: number, dir: number) => {
      const n = ((next % len) + len) % len;
      setDirection(dir);
      setIndex(n);
    },
    [len],
  );

  const go = useCallback(
    (delta: number) => {
      goTo(index + delta, delta >= 0 ? 1 : -1);
    },
    [goTo, index],
  );

  useEffect(() => {
    if (paused || len < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => {
        setDirection(1);
        return (current + 1) % len;
      });
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, len]);

  const review = reviews[index];

  return (
    <section
      className="gutter relative overflow-hidden border-t border-ink/10 bg-white py-16 sm:py-20 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => {
        window.setTimeout(() => setPaused(false), 2000);
      }}
    >
      <Lily className="absolute -right-[6vw] bottom-0 hidden w-[44vw] max-w-[640px] bg-leaf lg:block" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl">Kind words</h2>
          {len > 1 ? (
            <div className="flex gap-3">
              <ArrowButton label="Previous review" path="M15 6l-6 6 6 6" onClick={() => go(-1)} />
              <ArrowButton label="Next review" path="M9 6l6 6-6 6" onClick={() => go(1)} />
            </div>
          ) : null}
        </div>

        <div
          className="mt-8 lg:min-h-[260px]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client reviews"
          aria-live="polite"
        >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={review.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag={len > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragStart={() => setPaused(true)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -56 || info.velocity.x < -400) go(1);
              else if (info.offset.x > 56 || info.velocity.x > 400) go(-1);
              window.setTimeout(() => setPaused(false), 2000);
            }}
            className="cursor-default touch-pan-y"
          >
            <ReviewCard review={review} />
          </motion.div>
        </AnimatePresence>
      </div>

      {len > 1 ? (
        <div className="-ml-2 mt-6 flex items-center">
          {reviews.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to review ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              className="group p-2"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-leaf" : "w-2 bg-ink/40 group-hover:bg-ink"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
      </div>
    </section>
  );
}

export function ReviewsCarousel() {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/reviews");
        const payload = (await res.json().catch(() => null)) as { reviews?: Review[] } | null;
        if (cancelled) return;
        setReviews(Array.isArray(payload?.reviews) ? payload.reviews : []);
      } catch {
        if (!cancelled) setReviews([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!reviews || reviews.length === 0) return null;

  return <ReviewsTrack reviews={reviews} />;
}

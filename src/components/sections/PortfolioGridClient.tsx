"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FillImage } from "@/components/FillImage";

type PortfolioImage = {
  src: string;
  alt: string;
};

function PortfolioLightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: PortfolioImage[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    queueMicrotask(() => closeRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-leaf/[0.97] p-4 sm:p-8"
      onClick={onClose}
    >
      <p id={titleId} className="sr-only">
        Portfolio image {index + 1} of {images.length}
      </p>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="leaf-shape absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center bg-white text-ink transition-colors hover:bg-petal sm:right-6 sm:top-6"
        aria-label="Close"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="leaf-shape absolute bottom-4 left-4 z-10 inline-flex h-12 w-12 items-center justify-center bg-white text-ink transition-colors hover:bg-petal sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 lg:left-6"
            aria-label="Previous image"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="leaf-shape absolute bottom-4 right-4 z-10 inline-flex h-12 w-12 items-center justify-center bg-white text-ink transition-colors hover:bg-petal sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 lg:right-6"
            aria-label="Next image"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </>
      ) : null}

      <div
        className="relative flex h-full max-h-[min(80vh,920px)] w-full max-w-5xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={image.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- lightbox needs intrinsic sizing */}
            <img
              src={image.src}
              alt={image.alt}
              className="mx-auto h-full max-h-[min(80vh,920px)] w-auto max-w-full object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="absolute bottom-7 left-1/2 -translate-x-1/2 tabular-nums text-white sm:bottom-3">
        {index + 1} / {images.length}
      </p>
    </motion.div>
  );
}

/** Splits images into desktop rows of 3 or 4, so any number of photos fills every row. */
function toRows<T>(items: T[]): T[][] {
  const count = Math.max(1, Math.round(items.length / 3.75));
  const rows: T[][] = [];
  let start = 0;
  for (let r = 0; r < count; r++) {
    const size = Math.ceil((items.length - start) / (count - r));
    rows.push(items.slice(start, start + size));
    start += size;
  }
  return rows;
}

/** Relative tile widths; the wide photo moves around from row to row. */
const WIDTHS = [
  [1, 1.9, 1.2, 1.2],
  [1.2, 1, 1.2, 1.8],
  [1.9, 1.2, 1, 1.2],
];

export function PortfolioGridClient({ images }: { images: PortfolioImage[] }) {
  const [active, setActive] = useState<number | null>(null);

  const open = useCallback((index: number) => setActive(index), []);
  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => {
    setActive((i) => (i == null ? i : (i - 1 + images.length) % images.length));
  }, [images.length]);
  const next = useCallback(() => {
    setActive((i) => (i == null ? i : (i + 1) % images.length));
  }, [images.length]);

  if (images.length === 0) return null;

  const rows = toRows(images);
  let index = -1;

  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:block lg:space-y-4">
        {rows.map((row, r) => (
          <div key={row[0]!.src} className="contents lg:flex lg:h-[clamp(300px,29vw,430px)] lg:gap-4">
            {row.map((image, c) => {
              const i = ++index;
              const isFirst = i === 0;
              const isLast = i === images.length - 1;
              // On phones the first photo spans both columns; so does the last if it would sit alone.
              const wide = isFirst || (isLast && images.length % 2 === 0);
              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`View portfolio image ${i + 1}`}
                  style={{ flexGrow: WIDTHS[r % WIDTHS.length]![c] ?? 1 }}
                  className={`group relative block cursor-zoom-in overflow-hidden bg-petal-soft lg:aspect-auto lg:basis-0 ${
                    wide ? "col-span-2 aspect-[4/3]" : "aspect-square"
                  } ${isFirst ? "rounded-tl-[var(--radius-leaf-lg)]" : ""} ${
                    isLast ? "rounded-br-[var(--radius-leaf-lg)]" : ""
                  }`}
                >
                  <FillImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {active != null ? (
                <PortfolioLightbox
                  images={images}
                  index={active}
                  onClose={close}
                  onPrev={prev}
                  onNext={next}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}

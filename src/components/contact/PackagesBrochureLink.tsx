"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lily } from "@/components/BrandArt";
import {
  BROCHURE_PACKAGES,
  PACKAGES_PDF_URL,
  type BrochureCard,
  type BrochureRow,
} from "@/data/packages-brochure";
import { btnHeroOutlineClass, btnPetalClass } from "@/lib/button-classes";

const EASE = [0.22, 1, 0.36, 1] as const;

function Photo({ card }: { card: BrochureCard }) {
  return (
    // Small files made for this viewer, so they skip the image optimizer
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brochure/${card.file}.webp`}
      alt={card.alt}
      width={card.width}
      height={card.height}
      loading="lazy"
      decoding="async"
      className="leaf-shape h-auto w-full bg-sage"
    />
  );
}

/** Photos side by side at one shared height, each as wide as its own shape needs. */
function Row({ row }: { row: BrochureRow }) {
  const ratios = row.cards.map((c) => c.width / c.height);
  const total = ratios.reduce((a, b) => a + b, 0);
  const sideText = Boolean(row.text);
  // The photos are small, so rows of one or two stop growing sooner
  const maxHeight = row.cards.length > 2 ? 37 : 27;

  return (
    <section className={sideText ? "grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-12" : ""}>
      {row.title ? (
        <div className={sideText ? "" : "mb-5"}>
          <h4 className="font-display text-2xl text-leaf sm:text-3xl">{row.title}</h4>
          {row.text ? <p className="mt-3 leading-relaxed text-ink-soft">{row.text}</p> : null}
        </div>
      ) : null}
      <div
        className={`flex flex-col gap-8 sm:gap-6 ${
          row.cards.length > 3 ? "sm:grid sm:grid-cols-2 lg:flex lg:flex-row" : "sm:flex-row"
        }`}
        style={{ maxWidth: `${total * maxHeight + (row.cards.length - 1) * 1.5}rem` }}
      >
        {row.cards.map((card, i) => (
          <figure key={card.file} className="min-w-0 sm:basis-0" style={{ flexGrow: ratios[i] }}>
            <Photo card={card} />
            {card.label || card.text ? (
              <figcaption className="mt-4">
                {card.label ? <h4 className="font-display text-2xl text-leaf">{card.label}</h4> : null}
                {card.text ? (
                  <p className={`${card.label ? "mt-2" : ""} max-w-[52ch] leading-relaxed text-ink-soft`}>{card.text}</p>
                ) : null}
                {card.note ? <p className="mt-2 font-semibold text-leaf">{card.note}</p> : null}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

function PackagesLookbook({ onClose, onEnquire }: { onClose: () => void; onEnquire: () => void }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);

  const active = BROCHURE_PACKAGES[index];
  const next = BROCHURE_PACKAGES[index + 1];

  const show = useCallback((i: number) => {
    setIndex(i);
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = [
        ...dialogRef.current.querySelectorAll<HTMLElement>("a[href], button, [tabindex]"),
      ].filter((el) => el.tabIndex >= 0 && el.getClientRects().length);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const to = (index + step + BROCHURE_PACKAGES.length) % BROCHURE_PACKAGES.length;
    show(to);
    tabRefs.current[to]?.focus();
  };

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      className="fixed inset-0 z-[220] flex flex-col bg-white text-ink"
      initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
      animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <header className="gutter relative z-10 shrink-0 border-b border-ink/10 bg-white pt-[env(safe-area-inset-top)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 lg:grid-cols-[1fr_auto_1fr]">
          <h2 id={`${id}-title`} className="font-display text-2xl text-leaf">
            Wedding packages
          </h2>
          <div
            role="tablist"
            aria-label="Choose a package"
            onKeyDown={onTabKey}
            className="leaf-shape order-last col-span-full grid grid-cols-3 bg-sage/60 p-1 lg:order-none lg:col-span-1"
          >
            {BROCHURE_PACKAGES.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${p.id}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                onClick={() => show(i)}
                className={`relative min-h-11 whitespace-nowrap px-2 text-[0.9375rem] font-semibold transition-colors sm:px-6 ${
                  i === index ? "text-white" : "text-leaf hover:text-ink"
                }`}
              >
                {i === index ? (
                  <motion.span
                    layoutId={reduceMotion ? undefined : `${id}-pill`}
                    className="leaf-shape absolute inset-0 bg-leaf"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                ) : null}
                <span className="relative">{p.price}</span>
              </button>
            ))}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close packages"
            className="leaf-shape inline-flex h-11 w-11 items-center justify-center justify-self-end bg-leaf text-white transition-colors hover:bg-leaf-light"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active.id}`}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="gutter relative overflow-hidden bg-leaf text-white">
              <div className="relative z-10 mx-auto max-w-[1200px] pb-40 pt-10 sm:py-16">
                <h3 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none">{active.price}</h3>
                <p className="mt-4 text-lg text-white/85">{active.groups.map((g) => g.title).join(", ")}</p>
              </div>
              <Lily className="absolute -right-4 bottom-0 w-[15rem] bg-petal sm:right-[4vw] sm:w-[min(38vw,24rem)]" />
            </div>

            <div className="gutter">
              <div className="mx-auto flex max-w-[1200px] flex-col gap-20 py-12 sm:gap-28 sm:py-20">
                {active.groups.map((group) => (
                  <section key={group.title}>
                    <h3 className="font-display text-[clamp(2.1rem,4vw,3.25rem)] leading-tight text-leaf">{group.title}</h3>
                    {group.intro ? (
                      <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{group.intro}</p>
                    ) : null}
                    <div className="mt-8 flex flex-col gap-14 sm:mt-10 sm:gap-20">
                      {group.rows.map((row) => (
                        <Row key={row.cards[0].file} row={row} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="gutter bg-leaf pb-[env(safe-area-inset-bottom)] text-white">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 py-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-display text-3xl sm:text-4xl">Like the {active.price} package?</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={onEnquire} className={btnPetalClass}>
                Plan your event
              </button>
              {next ? (
                <button type="button" onClick={() => show(index + 1)} className={btnHeroOutlineClass}>
                  See the {next.price} package
                </button>
              ) : null}
              <a href={PACKAGES_PDF_URL} target="_blank" rel="noopener noreferrer" className={btnHeroOutlineClass}>
                Open the PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PackagesBrochureLink() {
  const [open, setOpen] = useState(false);
  const enquireRef = useRef(false);

  const closeModal = useCallback(() => setOpen(false), []);
  const enquire = useCallback(() => {
    enquireRef.current = true;
    setOpen(false);
  }, []);

  // Scroll once the viewer has gone and the page can move again
  const onClosed = () => {
    if (!enquireRef.current) return;
    enquireRef.current = false;
    document.getElementById("enquiry")?.scrollIntoView();
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={btnPetalClass}>
        View packages brochure
      </button>
      {createPortal(
        <AnimatePresence onExitComplete={onClosed}>
          {open ? <PackagesLookbook onClose={closeModal} onEnquire={enquire} /> : null}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

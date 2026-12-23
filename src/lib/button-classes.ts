const base =
  "leaf-shape inline-flex min-h-[48px] items-center justify-center px-7 py-3 text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55";

/** Primary CTA on light backgrounds: leaf green fill */
export const btnPrimaryClass = `${base} bg-leaf text-white hover:bg-leaf-light`;

/** Secondary CTA: outline on light backgrounds */
export const btnSecondaryClass = `${base} border border-ink/25 bg-white text-ink hover:border-ink`;

/** Outline CTA on the dark green background */
export const btnHeroOutlineClass = `${base} border border-white/45 text-white hover:border-white hover:bg-white/10`;

/** Primary CTA on the dark green background: petal fill */
export const btnPetalClass = `${base} bg-petal text-ink hover:bg-white`;

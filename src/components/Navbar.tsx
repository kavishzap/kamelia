"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Lily, Wordmark } from "@/components/BrandArt";
import { SocialIcons } from "@/components/SocialIcons";
import { siteNavLinks } from "@/data/site-nav";
import { btnPrimaryClass } from "@/lib/button-classes";

const easeOut = [0.22, 1, 0.36, 1] as const;

const menuPanel = {
  closed: { opacity: 0, y: -12 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOut, staggerChildren: 0.07, delayChildren: 0.06 },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.22, ease: easeOut } },
};

const menuItem = {
  closed: { opacity: 0, y: 14 },
  open: { opacity: 1, y: 0, transition: { duration: 0.32, ease: easeOut } },
};

function BrandLockup() {
  return (
    <>
      <Lily className="h-10 shrink-0 bg-leaf" />
      <span className="flex flex-col">
        <Wordmark className="w-[6.75rem] bg-ink" />
        <span className="mt-1 text-xs leading-none text-ink-soft">The Floral Designer</span>
      </span>
    </>
  );
}

function HamburgerIcon({ open, reduceMotion }: { open: boolean; reduceMotion: boolean | null }) {
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.32, ease: easeOut };

  return (
    <div className="relative flex h-6 w-6 items-center justify-center" aria-hidden>
      <motion.span
        className="absolute h-[2px] w-6 bg-current"
        initial={false}
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -7 }}
        transition={transition}
      />
      <motion.span
        className="absolute h-[2px] w-6 bg-current"
        initial={false}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: easeOut }}
      />
      <motion.span
        className="absolute h-[2px] w-6 bg-current"
        initial={false}
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 7 }}
        transition={transition}
      />
    </div>
  );
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);
  const toggleMenu = () => setOpen((v) => !v);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;

    const path = href.slice(0, hashIndex) || "/";
    const hash = href.slice(hashIndex);
    const targetPath = path === "" || path === "/" ? "/" : path;

    if (pathname === targetPath || (pathname === "/" && targetPath === "/")) {
      e.preventDefault();
      closeMenu();
      requestAnimationFrame(() => scrollToHash(hash));
      window.history.replaceState(null, "", hash === "#home" ? "/" : `/${hash}`);
      return;
    }

    closeMenu();
    router.push(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[120] bg-white shadow-[0_1px_0_rgb(27_36_32/0.1)]">
        <div className="gutter">
          <div className="mx-auto flex h-[4.5rem] max-w-[1400px] items-center gap-4">
          <Link
            href="/#home"
            className="flex shrink-0 items-center gap-3"
            onClick={(e) => onNavClick(e, "/#home")}
          >
            <BrandLockup />
          </Link>

          <nav className="ml-auto hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Main">
            {siteNavLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => onNavClick(e, l.href)}
                className={
                  l.href === "/#contact"
                    ? `${btnPrimaryClass} !min-h-[44px] !px-5 !py-2`
                    : "whitespace-nowrap py-2 text-[0.9375rem] font-medium text-ink underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-leaf"
                }
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="-mr-2 ml-auto inline-flex h-12 w-12 shrink-0 items-center justify-center text-ink lg:hidden"
            onClick={toggleMenu}
          >
            <HamburgerIcon open={open} reduceMotion={reduceMotion} />
          </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[110] flex flex-col overflow-y-auto overscroll-contain bg-leaf text-white lg:hidden"
            initial="closed"
            animate="open"
            exit="exit"
            variants={menuPanel}
          >
            <nav className="gutter flex flex-col pt-6" aria-label="Main">
              {siteNavLinks.map((l) => (
                <motion.div key={l.href} variants={menuItem}>
                  <Link
                    href={l.href}
                    className="block border-b border-white/15 py-4 font-display text-[1.75rem] leading-tight transition-colors hover:text-petal"
                    onClick={(e) => onNavClick(e, l.href)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div variants={menuItem} className="gutter pt-7">
              <SocialIcons
                variant="white"
                className="!justify-start"
                onNavigate={closeMenu}
                platforms={["instagram", "tiktok"]}
              />
            </motion.div>
            <Lily className="ml-auto mt-auto w-[70%] max-w-[340px] shrink-0 bg-petal" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { tiktokGalleryItems } from "@/data/tiktok-gallery";
import { TikTokGalleryModal } from "@/components/gallery/TikTokGalleryModal";
import type { TikTokOEmbedResult } from "@/components/gallery/tiktok-types";

async function fetchOembed(url: string): Promise<TikTokOEmbedResult | null> {
  try {
    const res = await fetch(`/api/tiktok-oembed?url=${encodeURIComponent(url)}`);
    if (!res.ok) return null;
    return (await res.json()) as TikTokOEmbedResult;
  } catch {
    return null;
  }
}

function VideoTile({
  label,
  src,
  className = "",
  onOpen,
}: {
  label: string;
  src?: string;
  className?: string;
  onOpen: () => void;
}) {
  const [error, setError] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block aspect-[9/16] w-full overflow-hidden bg-leaf-light ${className}`}
      aria-label={`Play ${label}`}
    >
      {src && !error ? (
        // eslint-disable-next-line @next/next/no-img-element -- TikTok covers via same-origin proxy
        <img
          src={src}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          onError={() => setError(true)}
        />
      ) : (
        <span className="absolute inset-x-4 top-5 text-left font-display text-2xl text-petal">
          {label}
        </span>
      )}
      <span
        className="leaf-shape absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center bg-white text-leaf transition-colors duration-200 group-hover:bg-petal"
        aria-hidden
      >
        <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7L8 5z" />
        </svg>
      </span>
    </button>
  );
}

function RailButton({
  label,
  path,
  onClick,
}: {
  label: string;
  path: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="leaf-shape inline-flex h-12 w-12 items-center justify-center border border-white/45 text-white transition-colors hover:border-white hover:bg-white/10"
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d={path} />
      </svg>
    </button>
  );
}

export function VideosSection() {
  const [metaById, setMetaById] = useState<Record<string, TikTokOEmbedResult>>(() => {
    const initial: Record<string, TikTokOEmbedResult> = {};
    for (const item of tiktokGalleryItems) {
      if (!item.videoId) continue;
      initial[item.id] = {
        videoId: item.videoId,
        thumbnailUrl: `/api/tiktok-cover?id=${encodeURIComponent(item.videoId)}`,
        title: item.title,
        authorName: null,
      };
    }
    return initial;
  });
  const railRef = useRef<HTMLUListElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      // Clips with a videoId already have all we need. TikTok blocks playback after too many requests.
      const unknown = tiktokGalleryItems.filter((item) => !item.videoId);
      const uniqueUrls = [...new Set(unknown.map((item) => item.url))];
      const metaByUrlEntries = await Promise.all(
        uniqueUrls.map(async (url) => {
          const m = await fetchOembed(url);
          return [url, m] as const;
        }),
      );
      if (cancelled) return;
      const metaByUrl: Record<string, TikTokOEmbedResult> = {};
      for (const [url, m] of metaByUrlEntries) {
        if (m) metaByUrl[url] = m;
      }
      setMetaById((prev) => {
        const next = { ...prev };
        for (const item of unknown) {
          const m = metaByUrl[item.url];
          if (m) next[item.id] = m;
        }
        return next;
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeItem = useMemo(
    () => tiktokGalleryItems.find((i) => i.id === activeId) ?? null,
    [activeId],
  );
  const activeMeta = activeId ? metaById[activeId] ?? null : null;

  if (tiktokGalleryItems.length === 0) return null;

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = (rail.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300;
    rail.scrollBy({ left: direction * step * 2, behavior: "smooth" });
  };

  return (
    <>
      <section id="videos" className="overflow-hidden bg-leaf py-16 text-white sm:py-20 lg:py-28">
        <div className="gutter">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
                See our work in motion
              </h2>
              <p className="mt-4 text-lg text-white/85">
                Installs and celebrations, captured on TikTok.
              </p>
            </div>
            <div className="hidden gap-3 sm:flex">
              <RailButton label="Previous videos" path="M15 6l-6 6 6 6" onClick={() => scrollRail(-1)} />
              <RailButton label="Next videos" path="M9 6l6 6-6 6" onClick={() => scrollRail(1)} />
            </div>
          </div>
        </div>

        <ul
          ref={railRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[max(1.25rem,4.5vw,calc((100vw-1400px)/2))] py-1 [scroll-padding-inline:max(1.25rem,4.5vw,calc((100vw-1400px)/2))] lg:mt-14 lg:gap-4"
        >
          {tiktokGalleryItems.map((item, i) => (
            <li key={item.id} className="w-[64vw] max-w-[300px] shrink-0 snap-start">
              <VideoTile
                label={item.piece ?? item.title}
                src={metaById[item.id]?.thumbnailUrl ?? undefined}
                onOpen={() => setActiveId(item.id)}
                className={
                  i === 0
                    ? "rounded-tl-[var(--radius-leaf-lg)]"
                    : i === tiktokGalleryItems.length - 1
                      ? "rounded-br-[var(--radius-leaf-lg)]"
                      : ""
                }
              />
            </li>
          ))}
        </ul>
      </section>

      <TikTokGalleryModal
        open={activeItem !== null}
        item={activeItem}
        meta={activeMeta}
        onClose={() => setActiveId(null)}
      />
    </>
  );
}

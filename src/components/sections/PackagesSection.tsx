import Link from "next/link";
import { FillImage } from "@/components/FillImage";
import { ScrollSection } from "@/components/ScrollSection";
import { EVENT_TYPES } from "@/data/event-questionnaire";

type EventType = (typeof EVENT_TYPES)[number];

const arrangementTiles: {
  title: string;
  src: string;
  alt: string;
  eventType: EventType;
}[] = [
  {
    title: "Weddings",
    src: "/upscale_focus_on_stage_202605162222.jpeg",
    alt: "Wedding floral styling",
    eventType: "Wedding",
  },
  {
    title: "Engagements",
    src: "/main.jpeg",
    alt: "Engagement floral styling",
    eventType: "Engagement",
  },
  {
    title: "Events",
    src: "/floral.jpeg",
    alt: "Event floral styling",
    eventType: "Other",
  },
  {
    title: "Birthday",
    src: "/upscale_this_too_202605162220.jpeg",
    alt: "Birthday floral styling",
    eventType: "Birthday",
  },
  {
    title: "Beach occasions",
    src: "/WhatsApp Image 2026-05-16 at 22.10.22.jpeg",
    alt: "Beach occasion floral styling",
    eventType: "Other",
  },
];

function contactHref(eventType: EventType) {
  return `/?eventType=${encodeURIComponent(eventType)}#contact`;
}

export function PackagesSection() {
  return (
    <ScrollSection id="occasions" className="bg-white lg:pb-12">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
          We design, deliver, and install
        </h2>
        <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
          Choose an occasion to start your brief. Our studio handles design, delivery, and
          installation from first stem to final place.
        </p>
      </div>

      {/* Phones: wedding first, then 2x2. Desktop: a row where the hovered occasion opens up. */}
      <ul className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:flex lg:h-[540px] lg:gap-4">
        {arrangementTiles.map((tile, i) => (
          <li
            key={tile.title}
            className={`lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-500 lg:ease-out lg:focus-within:grow-[2.2] lg:hover:grow-[2.2] ${
              i === 0 ? "col-span-2 lg:grow-[1.5]" : ""
            }`}
          >
            <Link
              href={contactHref(tile.eventType)}
              className={`group relative block overflow-hidden bg-leaf lg:h-full ${
                i === 0
                  ? "aspect-[4/3] rounded-tl-[var(--radius-leaf-lg)] lg:aspect-auto"
                  : "aspect-[4/5] lg:aspect-auto"
              } ${i === arrangementTiles.length - 1 ? "rounded-br-[var(--radius-leaf-lg)]" : ""}`}
            >
              <FillImage
                src={tile.src}
                alt={tile.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw"
                className="object-cover"
              />
              <span
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent"
                aria-hidden
              />
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white lg:inset-x-5 lg:bottom-5">
                <span className="font-display text-xl leading-tight sm:text-2xl lg:text-[1.75rem]">
                  {tile.title}
                </span>
                <svg
                  className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ScrollSection>
  );
}

"use client";

import dynamic from "next/dynamic";
import { Lily } from "@/components/BrandArt";
import { FillImage } from "@/components/FillImage";
import { EventQuestionnaire } from "@/components/contact/EventQuestionnaire";
import { ReviewForm } from "@/components/contact/ReviewForm";
import { ReviewsCarousel } from "@/components/contact/ReviewsCarousel";
import { ScrollSection } from "@/components/ScrollSection";
import { KAMELLIA_PHONE_DISPLAY, kamelliaTelHref } from "@/data/contact";
import { btnPetalClass } from "@/lib/button-classes";

const PackagesBrochureLink = dynamic(
  () =>
    import("@/components/contact/PackagesBrochureLink").then((m) => m.PackagesBrochureLink),
  {
    ssr: false,
    loading: () => (
      <button type="button" disabled className={btnPetalClass}>
        View packages brochure
      </button>
    ),
  },
);

export function ContactSection() {
  return (
    <>
      <ReviewsCarousel />

      <ScrollSection id="contact" className="overflow-hidden bg-leaf text-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="flex flex-col">
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
              Begin your floral story
            </h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/85">
              Share your details and package preference, then send your request to our studio.
            </p>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-6">
              <div>
                <p className="text-white/85">Call or WhatsApp us on</p>
                <a
                  href={kamelliaTelHref()}
                  className="mt-1 inline-block whitespace-nowrap font-display text-3xl text-petal transition-colors hover:text-white"
                >
                  {KAMELLIA_PHONE_DISPLAY}
                </a>
              </div>
              <PackagesBrochureLink />
            </div>

            {/* Takes the height the form leaves. The lily stands on the form (phones) or the section edge (desktop). */}
            <div className="relative -mb-10 mt-10 h-[320px] lg:-mb-28 lg:h-auto lg:min-h-[420px] lg:flex-1">
              {/* Fades out with a mask, so no edge shows against the green */}
              <div className="absolute inset-0 overflow-hidden rounded-tl-[var(--radius-leaf-lg)] [mask-image:linear-gradient(to_top,transparent_12%,rgb(0_0_0/0.45)_36%,black_66%)]">
                <FillImage
                  src="/portfolio/upscale_and_make_clear_202605162309 (1).jpeg"
                  alt="White floral doorway opening onto a seaside ceremony aisle"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </div>
              <Lily className="absolute -right-2 bottom-0 w-[76%] max-w-[440px] bg-petal lg:-left-[4vw] lg:right-auto lg:w-[96%] lg:max-w-none" />
            </div>
          </div>

          <div id="enquiry" className="scroll-mt-24 text-ink">
            <EventQuestionnaire variant="embedded" />
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="bg-white">
        <ReviewForm />
      </ScrollSection>
    </>
  );
}

import Link from "next/link";
import { Lily } from "@/components/BrandArt";
import { FillImage } from "@/components/FillImage";
import { btnHeroOutlineClass, btnPetalClass } from "@/lib/button-classes";

/**
 * On large screens, an arcade: the headline stands in the wide centre arch with
 * the photos either side. Phones show the video edge to edge, with flowers along its top and sides, above the headline panel;
 * tablets add a plain photo arch on each side of it.
 */
const archClass = "relative row-start-1 self-end";
const windowClass = "absolute inset-0 overflow-hidden bg-leaf/15 sm:rounded-t-full";

/** Slim garland around a photo arch; on phones, a square frame along the top and sides. Longer than any arch; the panel or section edge hides the rest. */
function ArchGarland({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${flip ? "-scale-x-100" : ""} ${className}`}>
      <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden sm:inset-x-[-15.6%] sm:-mt-[15.6%] lg:inset-x-[-12.5%] lg:-mt-[12.5%]">
        <div className="aspect-[800/1200] w-full bg-[url(/garland-frame.webp)] bg-cover sm:aspect-[420/960] sm:bg-[url(/garland-slim-small.webp)] lg:aspect-[600/2200] lg:bg-[url(/garland-slim.webp)]" />
      </div>
    </div>
  );
}

const photos = [
  {
    src: "/main.jpeg",
    alt: "Outdoor ceremony aisle lined with white and blush flowers",
    place: "hidden lg:col-start-1 lg:block lg:h-[84%]",
    flip: false,
  },
  {
    src: "/portfolio/upscale_and_make_clear_202605162314 (1).jpeg",
    alt: "Stage canopy covered in red roses with hanging white blooms",
    place: "hidden sm:col-start-1 sm:block sm:h-[80%] lg:col-start-2 lg:h-[93%]",
    flip: true,
  },
  {
    src: "/portfolio/upscale_and_make_clear_202605162309.jpeg",
    alt: "Beach dinner table with pampas and roses at sunset",
    place: "hidden sm:col-start-3 sm:block sm:h-[80%] lg:col-start-5 lg:h-[84%]",
    flip: true,
  },
];

export function HeroScroll() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-sage pt-[4.5rem]" aria-label="Hero">
      {/* Already blurred in the file, so the browser has no filter to run */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[url(/hero-backdrop.webp)] bg-cover bg-top"
      />
      <div className="grid grid-cols-[minmax(0,1fr)] grid-rows-[clamp(11rem,min(36svh,100svh-28rem),26rem)_auto] pt-10 sm:grid-cols-[1fr_minmax(0,20rem)_1fr] sm:grid-rows-[clamp(14rem,42svh,30rem)_auto] sm:gap-x-12 sm:px-5 sm:pt-14 lg:h-[calc(100svh-4.5rem)] lg:max-h-[min(1050px,70vw)] lg:min-h-[600px] lg:grid-cols-[1fr_1fr_2.4fr_1fr_1fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-x-[1.9vw] lg:px-[1.6vw] lg:pt-[4.1vw]">
        <div className="relative z-10 col-span-full row-start-2 -mt-8 flex flex-col items-center rounded-t-[50%_2rem] bg-leaf px-5 pt-8 sm:-mx-5 sm:-mt-12 sm:rounded-t-[50%_3rem] sm:pt-14 lg:mx-0 text-center text-white lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:rounded-t-full lg:px-[5.5vw] lg:pt-[10.3vw]">
          {/* Garland of roses cut from the studio's own photos, sitting on the panel's edge */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[13%] top-0 -z-10 -mt-[13%] hidden aspect-[1260/2120] w-[126%] bg-[url(/garland-arch.webp)] bg-cover lg:block"
          />
          <h1 className="max-w-[16ch] text-balance font-display text-[clamp(2.2rem,6vw,3.5rem)] leading-[1.05] lg:text-[clamp(2rem,3.2vw,4rem)]">
            Luxury Floral Styling for Unforgettable Events
          </h1>
          <p className="mt-4 max-w-[38ch] text-pretty lg:max-w-[31ch] 2xl:max-w-[38ch] leading-relaxed text-white/90 2xl:text-lg">
            Wedding stages, floral arches, mandaps, engagement decor, and premium event styling.
          </p>
          <div className="mt-6 flex w-full max-w-[24rem] gap-3 lg:w-[94%] lg:max-xl:gap-2">
            <Link href="/#contact" className={`${btnPetalClass} flex-1 whitespace-nowrap !px-3 lg:max-xl:!px-2 lg:max-xl:!text-sm`}>
              Plan Your Event
            </Link>
            <Link href="/#videos" className={`${btnHeroOutlineClass} flex-1 whitespace-nowrap !px-3 lg:max-xl:!px-2 lg:max-xl:!text-sm`}>
              View Videos
            </Link>
          </div>
          <div className="relative mt-6 h-[11rem] w-full sm:h-[17rem] lg:h-auto lg:min-h-0 lg:flex-1">
            <Lily className="absolute bottom-0 left-1/2 h-full max-w-full -translate-x-1/2 bg-petal" />
          </div>
        </div>

        {photos.map(({ src, alt, place, flip }) => (
          <div key={src} className={`${archClass} ${place}`}>
            <div className={windowClass}>
              <FillImage
                src={src}
                alt={alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 60vw"
                className="object-cover"
              />
            </div>
            <ArchGarland flip={flip} className="hidden lg:block" />
          </div>
        ))}

        <div className={`${archClass} col-start-1 h-[calc(100%+2.5rem)] sm:col-start-2 sm:h-full lg:col-start-4 lg:h-[93%]`}>
          <div className={windowClass}>
            <video
              src="/herovideo.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              suppressHydrationWarning
              className="absolute inset-0 h-full w-full object-cover object-[72%_50%]"
            />
          </div>
          <ArchGarland />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Lily, Wordmark } from "@/components/BrandArt";
import { SocialIcons } from "@/components/SocialIcons";
import { KAMELLIA_PHONE_DISPLAY, kamelliaTelHref } from "@/data/contact";
import { siteNavLinks } from "@/data/site-nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-leaf text-white">
      <div className="gutter relative mx-auto grid max-w-[1560px] gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.6fr_1.4fr] lg:pt-24">
        <div className="pb-4 lg:pb-24">
          <Link href="/#home" className="inline-block">
            <Wordmark className="w-52 bg-white sm:w-64" />
            <span className="mt-3 block text-white/85">The Floral Designer</span>
          </Link>
          <p className="mt-6 max-w-[38ch] leading-relaxed text-white/85">
            Luxury floral styling for weddings, engagements, and unforgettable events across
            Mauritius.
          </p>
          <a
            href={kamelliaTelHref()}
            className="mt-6 inline-block font-display text-2xl transition-colors hover:text-petal"
          >
            {KAMELLIA_PHONE_DISPLAY}
          </a>
          <SocialIcons
            variant="white"
            platforms={["instagram", "tiktok"]}
            className="mt-6 !justify-start"
          />
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start gap-1">
          {siteNavLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="py-1.5 text-white/85 underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-petal"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Lily className="-mr-[6vw] w-[88%] self-end justify-self-end bg-petal sm:col-span-2 sm:w-[60%] lg:col-span-1 lg:w-full" />
      </div>

      <div className="gutter relative bg-leaf-light py-5 text-sm text-white/85">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 sm:flex-row sm:justify-between">
          <p>© {year} Kamellia — The Floral Designer. All rights reserved.</p>
          <p>Designed by Mojhoa Automations Ltd</p>
        </div>
      </div>
    </footer>
  );
}

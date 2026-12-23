import Link from "next/link";
import { FillImage } from "@/components/FillImage";
import { ScrollSection } from "@/components/ScrollSection";
import { btnPrimaryClass, btnSecondaryClass } from "@/lib/button-classes";

const stats = [
  { value: "200+", label: "Clients celebrated with us" },
  { value: "350+", label: "Floral decors installed" },
  { value: "120+", label: "Full event setups delivered" },
] as const;

export function AboutSection() {
  return (
    <ScrollSection id="about" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div className="grid grid-cols-[1.6fr_1fr] grid-rows-2 gap-3 lg:gap-4">
          <div className="relative row-span-2 aspect-[4/5] overflow-hidden rounded-tl-[var(--radius-leaf-lg)] bg-petal-soft">
            <FillImage
              src="/main.jpeg"
              alt="Kamellia event styling"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 34vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden bg-petal-soft">
            <FillImage
              src="/wedding.jpg"
              alt="Kamellia wedding floral design"
              fill
              unoptimized // already small (601px); served as is
              loading="lazy"
              sizes="(min-width: 1024px) 20vw, 36vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-br-[var(--radius-leaf-lg)] bg-petal-soft">
            <FillImage
              src="/floral.jpeg"
              alt="Kamellia floral installation"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 20vw, 36vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
            We craft a full floral world for your day.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
            Architectural yet soulful installations that frame your vows, guide your guests, and
            photograph like art. Led in-house from first stem to final place.
          </p>

          <dl className="mt-9 grid grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm leading-snug text-ink-soft sm:text-base">
                  {stat.label}
                </dt>
                <dd className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-rose">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/#contact" className={btnPrimaryClass}>
              Plan your event
            </Link>
            <Link href="/#portfolio" className={btnSecondaryClass}>
              View portfolio
            </Link>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

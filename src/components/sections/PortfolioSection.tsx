import path from "node:path";
import fs from "node:fs/promises";
import { ScrollSection } from "@/components/ScrollSection";
import { PortfolioGridClient } from "@/components/sections/PortfolioGridClient";

type PortfolioImage = {
  src: string;
  alt: string;
  filename: string;
};

function isImageFile(name: string) {
  return /\.(png|jpe?g|webp|gif|avif)$/i.test(name);
}

async function getPortfolioImages(): Promise<PortfolioImage[]> {
  const dir = path.join(process.cwd(), "public", "portfolio");
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && isImageFile(e.name))
    .map((e) => ({
      filename: e.name,
      src: `/portfolio/${e.name}`,
      alt: "Portfolio image",
    }))
    .sort((a, b) => a.filename.localeCompare(b.filename));
}

export async function PortfolioSection() {
  const images = await getPortfolioImages();

  return (
    <ScrollSection id="portfolio" className="bg-white">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
          Some of our best work
        </h2>
        <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
          A selection of stages, installations, and floral moments from recent celebrations.
        </p>
      </div>

      <PortfolioGridClient images={images} />
    </ScrollSection>
  );
}

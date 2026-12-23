import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Lily } from "@/components/BrandArt";
import { Footer } from "@/components/Footer";
import { btnPrimaryClass } from "@/lib/button-classes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plan your event",
  description:
    "Plan your wedding or event floral styling with Kamellia. Open the questionnaire on our homepage to send your request.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="gutter relative flex flex-1 items-center overflow-hidden pb-[52vw] pt-32 lg:pb-32 lg:pt-44">
        <Lily className="absolute -right-6 bottom-0 w-[80%] max-w-[760px] bg-leaf lg:w-[48%]" />
        <div className="relative mx-auto w-full max-w-[1400px]">
          <h1 className="font-display text-[clamp(2.6rem,5vw,4.75rem)] leading-[1.04]">
            Plan your event
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
            The full event styling questionnaire is on our homepage under Plan your event. Build
            your brief, see indicative pricing, and send your details in one flow.
          </p>
          <Link href="/#contact" className={`mt-8 ${btnPrimaryClass}`}>
            Open questionnaire
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}

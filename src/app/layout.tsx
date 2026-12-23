import type { Metadata, Viewport } from "next";
import { Figtree, Gilda_Display } from "next/font/google";
import { DeviceVisitTracker } from "@/components/DeviceVisitTracker";
import { SiteJsonLd } from "@/components/SiteJsonLd";
import { buildRootMetadata } from "@/lib/seo";
import "./globals.css";

const gilda = Gilda_Display({
  subsets: ["latin"],
  variable: "--font-gilda",
  weight: "400",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  themeColor: "#12342a",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`bg-[var(--color-surface)] ${gilda.variable} ${figtree.variable}`}
    >
      <head>
        <SiteJsonLd />
        <link rel="preload" href="/lily.webp" as="image" type="image/webp" />
        <link rel="preload" href="/herovideo.mp4" as="video" type="video/mp4" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <DeviceVisitTracker />
        {children}
      </body>
    </html>
  );
}

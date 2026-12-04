import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/syncopate/400.css";
import "@fontsource/syncopate/700.css";
import "@fontsource-variable/alexandria";
import "@fontsource-variable/readex-pro";
import "./globals.css";

import { SettingsProvider, BOOT_SCRIPT } from "@/components/site/settings";

export const metadata: Metadata = {
  metadataBase: new URL("https://rivo.coffee"),
  title: {
    default: "RIVO — Specialty coffee of all kinds · Mansoura",
    template: "%s · RIVO",
  },
  description:
    "RIVO Specialty Coffee, Mansoura. V6O poured to order, espresso pulled short, three branches and delivery across the city. Rivofy your DNA. قهوة مختصة في المنصورة.",
  keywords: ["RIVO", "ريفو", "specialty coffee", "Mansoura", "V60", "coffee Egypt", "rivo_coffee"],
  openGraph: {
    title: "RIVO — Rivofy your DNA",
    description: "Specialty coffee of all kinds. Three branches in Mansoura.",
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: "RIVO cups held up in front of a mirror wall" }],
    type: "website",
    locale: "en_EG",
    alternateLocale: ["ar_EG"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RIVO — Rivofy your DNA",
    description: "Specialty coffee of all kinds. Three branches in Mansoura.",
    images: ["/brand/og.jpg"],
  },
  icons: {
    icon: [{ url: "/brand/app-icon.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/brand/app-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#06184a" },
    { media: "(prefers-color-scheme: dark)", color: "#030b26" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-ink"
        >
          Skip to the menu
        </a>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}

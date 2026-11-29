import type { Metadata, Viewport } from "next";

import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import "@fontsource/bodoni-moda/latin-500.css";
import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-300-italic.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource-variable/inter/index.css";
import "./globals.css";

import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Arun KC — Multidisciplinary Talent · Abu Dhabi",
  description:
    "Arun KC — actor, model, fitness trainer, martial artist (2nd Dan Taekwondo), professional barista and creator based in Abu Dhabi, UAE. Issue 01: the many disciplines of one man.",
  keywords: [
    "Arun KC",
    "actor Abu Dhabi",
    "model Abu Dhabi",
    "fitness trainer Abu Dhabi",
    "Taekwondo 2nd Dan",
    "professional barista UAE",
    "talent UAE",
  ],
  openGraph: {
    title: "Arun KC — Multidisciplinary Talent",
    description: "The many disciplines of one man. Actor · Model · Fitness Trainer · Martial Artist · Barista · Creator. Abu Dhabi, UAE.",
    type: "website",
    locale: "en_AE",
  },
  robots: { index: true, follow: true },
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

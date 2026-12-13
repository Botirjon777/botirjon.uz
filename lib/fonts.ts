import { Inter, JetBrains_Mono, Noto_Serif_Display } from "next/font/google";
import type { Locale } from "@/i18n/config";

// `subsets` only decides which files get a <link rel="preload">. The CSS still
// declares every subset Google serves (cyrillic, latin-ext…) with a
// unicode-range, so the browser fetches those on demand when a page uses them.
// Preloading only "latin" keeps the first paint to a handful of font files.
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

// One heading serif for every language: Noto Serif Display has Cyrillic, so
// Russian pages look the same as English and Uzbek. Its width axis is set to
// 62.5 (narrow, close to the old Instrument Serif) in globals.css.
const display = Noto_Serif_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-display",
});

export function fontClasses(_locale: Locale): string {
  return `${sans.variable} ${display.variable} ${mono.variable}`;
}

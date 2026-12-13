import { Inter, Instrument_Serif, JetBrains_Mono, Playfair_Display } from "next/font/google";
import type { Locale } from "@/i18n/config";

// `subsets` only decides which files get a <link rel="preload">. The CSS still
// declares every subset Google serves (cyrillic, latin-ext…) with a
// unicode-range, so the browser fetches those on demand when a page uses them.
// Preloading only "latin" keeps the first paint to a handful of font files.
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

// Instrument Serif has no Cyrillic, so Russian pages get a serif that does.
const displayLatin = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});
// Only /ru uses it, and every page imports this module, so preloading it would
// cost the en/uz pages two files they never render.
const displayCyrillic = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
  variable: "--font-display",
});

export function fontClasses(locale: Locale): string {
  const display = locale === "ru" ? displayCyrillic : displayLatin;
  return `${sans.variable} ${display.variable} ${mono.variable}`;
}

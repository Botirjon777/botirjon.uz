import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Botirjon Shokirov",
    short_name: "Botirjon",
    description: "Botirjon Shokirov, founder of Bronit and full-stack software engineer in Uzbekistan.",
    start_url: "/",
    display: "browser",
    background_color: "#000000",
    theme_color: "#ff5b2e",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}

// Builds the static share card (public/og/default.png, 1200x630) and the
// apple-touch-icon (app/apple-icon.png, 180x180) from public/logos/logo.png.
// Run by hand after changing the brand: `node scripts/make-share-images.mjs`.
import sharp from "sharp";

const INK = "#000000";
const PAPER = "rgb(239,234,224)";
const FLAME = "#ff5b2e";
const LOGO = "public/logos/logo.png";

const W = 1200;
const H = 630;
const card = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="${INK}"/>
  <rect x="80" y="80" width="64" height="4" fill="${FLAME}"/>
  <text x="80" y="140" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="24" letter-spacing="4" fill="${PAPER}" fill-opacity="0.6">BOTIRJON.UZ</text>
  <text x="76" y="330" font-family="Georgia, 'Times New Roman', 'DejaVu Serif', serif" font-size="104" fill="${PAPER}">Botirjon Shokirov</text>
  <text x="80" y="410" font-family="Georgia, 'Times New Roman', 'DejaVu Serif', serif" font-style="italic" font-size="48" fill="${FLAME}">Founder of Bronit</text>
  <text x="80" y="540" font-family="'Segoe UI', Arial, 'DejaVu Sans', sans-serif" font-size="30" fill="${PAPER}" fill-opacity="0.7">Full-stack engineer · Uzbekistan</text>
</svg>`;

const logo = await sharp(LOGO).resize(150, 150).png().toBuffer();
await sharp(Buffer.from(card))
  .composite([{ input: logo, left: W - 80 - 150, top: 80 }])
  .png({ compressionLevel: 9 })
  .toFile("public/og/default.png");

await sharp(LOGO).resize(180, 180).flatten({ background: INK }).png({ compressionLevel: 9 }).toFile("app/apple-icon.png");
console.log("wrote public/og/default.png and app/apple-icon.png");

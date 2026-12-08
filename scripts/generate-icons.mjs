// Generates favicons, PWA icons, logo.png and the 1200x630 social-share image
// from public/logo.jpeg. Run manually after changing the logo:
//   node scripts/generate-icons.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (f) => path.join(root, "public", f);
const src = pub("logo.jpeg");

const pngs = [
  ["favicon-48.png", 48],
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["logo.png", 512],
];
for (const [name, size] of pngs) {
  await sharp(src).resize(size, size).png().toFile(pub(name));
}

// favicon.ico: a single 48x48 PNG wrapped in an ICO container
const png48 = await sharp(src).resize(48, 48).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(48, 6); // width
header.writeUInt8(48, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png48.length, 14); // image size
header.writeUInt32LE(22, 18); // image offset
writeFileSync(pub("favicon.ico"), Buffer.concat([header, png48]));

// Open Graph / Twitter image, 1200x630
const logo = await sharp(src).resize(260, 260).png().toBuffer();
const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c1222"/>
      <stop offset="1" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="420" y="250" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#ffffff">GitHub Folder</text>
  <text x="420" y="330" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#ffffff">Downloader</text>
  <text x="420" y="400" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#93c5fd">Download any GitHub folder, file or repo as ZIP</text>
  <text x="420" y="445" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#93c5fd">No Git · No signup · Free</text>
  <text x="80" y="570" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="28" fill="#cbd5e1">githubfolderdownloader.cv</text>
</svg>`;
await sharp(Buffer.from(svg))
  .composite([{ input: logo, left: 100, top: 170 }])
  .png()
  .toFile(pub("og-image.png"));

console.log("Icons and og-image.png written to public/");

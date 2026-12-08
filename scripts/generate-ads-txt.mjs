// Writes public/ads.txt from NEXT_PUBLIC_ADSENSE_CLIENT before every build
// (runs automatically via the "prebuild" npm script), so the AdSense
// publisher ID only has to be set in one place.
import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";

// Load .env.local / .env for local builds (hosting platforms inject env vars directly)
for (const file of [".env.local", ".env"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}

const target = "public/ads.txt";
const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim();

if (!/^ca-pub-\d{10,}$/.test(client)) {
  if (existsSync(target)) unlinkSync(target);
  console.warn(
    client
      ? `[ads.txt] NEXT_PUBLIC_ADSENSE_CLIENT "${client}" is not a valid "ca-pub-..." ID; ads.txt not generated.`
      : "[ads.txt] NEXT_PUBLIC_ADSENSE_CLIENT is not set; ads.txt not generated."
  );
} else {
  const publisherId = client.replace(/^ca-/, "");
  // f08c47fec0942fa0 is Google's fixed certification authority ID
  writeFileSync(target, `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`);
  console.log(`[ads.txt] Generated for ${publisherId}`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Localized routes: /, /es, /fr, /hi, /de (+ /about, /guide under each).
  // Keep `locales` in sync with src/i18n/index.ts.
  i18n: {
    locales: ["en", "es", "fr", "hi", "de"],
    defaultLocale: "en",
  },
  // The Vite build never ran ESLint; keep builds from failing on existing
  // lint warnings. Run `npm run lint` separately. Type-checking still runs.
  eslint: {
    ignoreDuringBuilds: true,
  },
  // 301 the old domain and www. to the canonical domain so link equity carries over.
  // (Only applies if those hosts point at this deployment.)
  async redirects() {
    return ["repograbber.utilexa.site", "www.githubfolderdownloader.cv"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://githubfolderdownloader.cv/:path*",
      permanent: true,
      locale: false,
    }));
  },
};

export default nextConfig;

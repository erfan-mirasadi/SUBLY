import withPWA from "@ducanh2912/next-pwa";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A page nobody opened for an hour is rebuilt before it is shown. Vercel only does that when the
  // page has no copy from the last deploy, otherwise it shows that copy with its old prices. So none
  // is made: [slug] pages are built on their first visit, and every other page is dynamic.
  expireTime: 3600,
  // Keeps the dynamic pages just as fast, with the same limits. Checkout always asks for new prices.
  headers: async () => [
    {
      source: "/:page(products|category|company|support)?",
      headers: [
        { key: "Vercel-CDN-Cache-Control", value: "max-age=300, stale-while-revalidate=3300" },
      ],
    },
  ],
  // Vercel's free image quota runs out within a month, and then pictures stop loading. The files in
  // public/ are already small WebP copies, and the admin panel shrinks new uploads the same way.
  images: { unoptimized: true },
  experimental: {
    // A receipt may be 4 MB, and Vercel stops requests above 4.5 MB.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
  redirects: async () => [
    { source: "/contactUs", destination: "/support", permanent: true },
    // Orders are taken on Telegram for now, so old account and order links lead to the plans.
    ...["/login", "/profile/:path*", "/success", "/order/:path*"].map((source) => ({
      source,
      destination: "/products",
      permanent: false,
    })),
  ],
};

export default withPWA({
  dest: "public",
  // Pictures are cached when they are seen, not all downloaded on the first visit.
  publicExcludes: ["!{benefits,catalog,hero,price,pricing}/**/*", "!gradient.webp"],
  reloadOnOnline: true,
  disable: process.env.NODE_ENV === "development",
  workboxOptions: { disableDevLogs: true },
})(nextConfig);

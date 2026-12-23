import withPWA from "@ducanh2912/next-pwa";

const supabase = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A page nobody opened for an hour is rebuilt before it is shown, so a quiet page cannot greet
  // its next visitor with a price from an expired exchange rate.
  expireTime: 3600,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "spnkwuvimsrrjketymiq.supabase.co", pathname: "/storage/**" },
      { protocol: supabase.protocol.slice(0, -1), hostname: supabase.hostname, port: supabase.port, pathname: "/storage/**" },
    ],
  },
  experimental: {
    // A receipt may be 4 MB, and Vercel stops requests above 4.5 MB.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
  redirects: async () => [
    { source: "/contactUs", destination: "/support", permanent: true },
    // Orders are taken on Telegram for now, so old account, cart and order links lead to the plans.
    ...["/login", "/profile/:path*", "/success", "/checkout", "/order/:path*"].map((source) => ({
      source,
      destination: "/products",
      permanent: false,
    })),
  ],
};

export default withPWA({
  dest: "public",
  reloadOnOnline: true,
  disable: process.env.NODE_ENV === "development",
  workboxOptions: { disableDevLogs: true },
})(nextConfig);

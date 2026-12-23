import withPWA from "@ducanh2912/next-pwa";

const supabase = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);

/** @type {import('next').NextConfig} */
const nextConfig = {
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
    ...["/login", "/profile", "/profile/:path*", "/success"].map((source) => ({
      source,
      destination: "/order",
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

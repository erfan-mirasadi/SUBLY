import "./globals.css";
import { after } from "next/server";
import { Space_Grotesk, Vazirmatn } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import NavBar from "../components/navBar/NavBar";
import { refreshRatesInBackground } from "../lib/rates";
import { SITE_NAME, SITE_URL } from "../lib/site";

const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

const description =
  "خرید اشتراک ChatGPT، Claude، Gemini، اسپاتیفای، یوتیوب پرمیوم و نتفلیکس روی حساب شخصی خودتان، با قیمت تومانی بر پایه نرخ روز.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "سابلی | خرید اشتراک سرویس‌های دیجیتال",
    template: "%s | سابلی",
  },
  description,
  applicationName: SITE_NAME,
  manifest: "/manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "default", title: SITE_NAME },
  formatDetection: { telephone: false },
  openGraph: {
    locale: "fa_IR",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#0e0c15" };

// Pages are regenerated at most every five minutes, and that is also when a rate older than half
// an hour gets refreshed. No visitor waits for it, and it needs no paid cron job.
export const revalidate = 300;

export default function RootLayout({ children }) {
  after(refreshRatesInBackground);

  return (
    <html dir="rtl" lang="fa" className={`${vazirmatn.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col">
        <NavBar />
        <main className="flex-1 pt-[4.75rem] lg:pt-[5.25rem]">{children}</main>
        <Footer />
        <Toaster theme="dark" position="top-center" dir="rtl" className="font-vazirmatn" />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            alternateName: "Sably",
            url: SITE_URL,
            logo: `${SITE_URL}/hero/logo1.png`,
          }}
        />
      </body>
    </html>
  );
}

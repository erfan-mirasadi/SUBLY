import "./globals.css";
import { Space_Grotesk, Vazirmatn } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import NavBar from "../components/navBar/NavBar";
import { SITE_NAME, SITE_URL } from "../lib/site";

const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

const description =
  "پلتفرم مدیریت اشتراک‌های دیجیتال. خرید اشتراک ChatGPT، Claude، Gemini، اسپاتیفای، یوتیوب پرمیوم و نتفلیکس با قیمت تومانی بر پایه نرخ روز.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "سابلی | خرید اشتراک سرویس‌های دیجیتال",
    template: "%s | سابلی",
  },
  description,
  keywords: ["اشتراک دیجیتال", "سابلی", "خرید اشتراک", "Apple Music", "Spotify", "YouTube"],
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

// Pages are rebuilt in the background at most every five minutes, and that is also when rates are
// checked, so it needs no paid cron job.
export const revalidate = 300;

export default function RootLayout({ children }) {
  return (
    <html dir="rtl" lang="fa" className={`${vazirmatn.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col">
        <NavBar />
        <main className="flex-1 pt-[4.75rem] lg:pt-[5.25rem]">{children}</main>
        <Footer />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            alternateName: "Sably",
            url: SITE_URL,
            logo: `${SITE_URL}/hero/logo1.webp`,
          }}
        />
      </body>
    </html>
  );
}

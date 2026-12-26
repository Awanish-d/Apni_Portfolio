import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import { GOOGLE_VERIFICATION_TOKENS, SITE_NAME, SITE_URL } from "@/data/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const anton = localFont({
  src: "../public/fonts/anton-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-anton",
  display: "swap",
});

const oswald = localFont({
  src: [
    { path: "../public/fonts/oswald-300.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/oswald-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/oswald-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/oswald-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/oswald-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-oswald",
  display: "swap",
});

const bodoni = localFont({
  src: [
    { path: "../public/fonts/bodonimoda-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/bodonimoda-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/bodonimoda-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/bodonimoda-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AWANISH-D — Founder & Full Stack Developer | Raipur, Chhattisgarh",
    template: "%s | AWANISH-D",
  },
  description:
    "Awanish Dohare (AWANISH-D) — Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh, India. Web platforms, mobile apps, UI/UX, and product strategy.",
  applicationName: SITE_NAME,
  category: "technology",
  authors: [{ name: "Awanish Dohare", url: SITE_URL }],
  creator: "Awanish Dohare",
  publisher: SITE_NAME,
  keywords: [
    "AWANISH-D",
    "Awanish Dohare",
    "Full Stack Developer in Chhattisgarh",
    "Web Developer in Chhattisgarh",
    "Freelance Web Developer in Raipur",
    "App Developer in Chhattisgarh",
    "Digital Product Strategist in India",
    "Product Strategy",
    "UI UX Design",
    "Raipur",
    "Chhattisgarh",
    "AnzoBite",
    "Universal Downloader",
    "Fetchora",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: [...GOOGLE_VERIFICATION_TOKENS],
  },
  openGraph: {
    type: "profile",
    firstName: "Awanish",
    lastName: "Dohare",
    username: "awanish_d_",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "AWANISH-D — Founder & Full Stack Developer | Raipur, Chhattisgarh",
    description:
      "Awanish Dohare (AWANISH-D) — Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh. From an idea to a complete digital business.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AWANISH-D — Founder & Full Stack Developer | Raipur, Chhattisgarh",
    description:
      "Awanish Dohare (AWANISH-D) — Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh. Web platforms, mobile apps, UI/UX, and strategy.",
    site: "@awanish_d_",
    creator: "@awanish_d_",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${oswald.variable} ${bodoni.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#EDEDED]">
        {children}
      </body>
    </html>
  );
}

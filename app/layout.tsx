import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://awanish-d.vercel.app"),
  verification: {
  google: "OkyC5zwQoqs5qCspS_xCXJ2Xx3Fwq5-QaVhYj-NVT4g",
},
  title: {
    default: "AWANISH-D — Full Stack Developer & Strategist in Chhattisgarh",
    template: "%s | AWANISH-D",
  },
  description:
    "Awanish Dohare (AWANISH-D) is a Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh building web platforms, apps, and digital brands.",
  applicationName: "AWANISH-D",
  category: "technology",
  authors: [{ name: "Awanish Dohare", url: "https://awanish-d.vercel.app/" }],
  creator: "Awanish Dohare",
  publisher: "AWANISH-D",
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
  ],
  alternates: {
    canonical: "https://awanish-d.vercel.app/",
  },
  verification: {
    google: "xlHndVf0XhEqxMI8eRU0srjs7dvpN5LTY5mumlFMi3Q",
  },
  openGraph: {
    type: "profile",
    firstName: "Awanish",
    lastName: "Dohare",
    username: "awanish_d_",
    locale: "en_IN",
    url: "https://awanish-d.vercel.app/",
    siteName: "AWANISH-D",
    title: "AWANISH-D — Full Stack Developer & Strategist in Chhattisgarh",
    description:
      "Awanish Dohare (AWANISH-D) — Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh. From an idea to a complete digital business.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AWANISH-D — Full Stack Developer & Strategist in Chhattisgarh",
    description:
      "Awanish Dohare (AWANISH-D) — Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh. Web platforms, mobile apps, UI/UX, and strategy.",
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

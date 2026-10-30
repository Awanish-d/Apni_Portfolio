
import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://awanish-d.vercel.app"),

  title: {
    default: "Awanish D. | Founder & Digital Product Strategist",
    template: "%s | Awanish D.",
  },

  description:
    "Awanish D. helps startups, businesses and founders transform ideas into market-ready digital products through business research, strategy, UI/UX design, web development, Android and iOS app development, branding and digital growth.",

  applicationName: "Awanish D.",

  authors: [
    {
      name: "Awanish D.",
    },
  ],

  creator: "Awanish D.",
  publisher: "Awanish D.",

  keywords: [
    "Awanish D.",
    "Awanish Dohare",
    "Founder",
    "Digital Product Strategist",
    "Business Research",
    "Startup Strategy",
    "Product Development",
    "Full Stack Development",
    "Web Development",
    "Android App Development",
    "iOS App Development",
    "UI UX Design",
    "Digital Marketing",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://awanish-d.vercel.app",
    siteName: "Awanish D.",
    title: "Awanish D. | Founder & Digital Product Strategist",
    description:
      "From business ideas to complete digital products. Research, strategy, design, development and growth.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Awanish D. | Founder & Digital Product Strategist",
    description:
      "Turning ambitious ideas into complete digital products through strategy, design, development and growth.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

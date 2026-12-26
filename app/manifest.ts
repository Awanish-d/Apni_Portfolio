import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AWANISH-D — Founder & Digital Product Strategist | Full Stack Developer",
    short_name: "AWANISH-D",
    description:
      "Awanish Dohare (AWANISH-D) — Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh. From an idea to a complete digital business.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    lang: "en-IN",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

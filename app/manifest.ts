import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AWANISH-D — Full Stack Developer & Digital Product Strategist",
    short_name: "AWANISH-D",
    description:
      "Awanish Dohare (AWANISH-D) — Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh. From an idea to a complete digital business.",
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
    ],
  };
}

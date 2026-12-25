import { BRAND, SERVICES, SOCIAL_LINKS } from "@/data/portfolio";

const SITE_URL = "https://awanish-d.vercel.app";

/**
 * Valid Google-compliant JSON-LD structured data using strictly verified facts:
 * WebSite + ProfilePage + Person (with OfferCatalog of the 7 real services).
 * Intentionally avoids fake LocalBusiness street addresses, reviews, or rankings.
 */
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND.mark,
        alternateName: BRAND.fullName,
        description:
          "Portfolio of Awanish Dohare (AWANISH-D), Full Stack Developer and Digital Product Strategist based in Raipur, Chhattisgarh, India.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "AWANISH-D — Full Stack Developer & Digital Product Strategist",
        description:
          "Awanish Dohare (AWANISH-D) is a Full Stack Developer and Digital Product Strategist in Raipur, Chhattisgarh building web platforms, mobile apps, UI/UX systems, and digital brands.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Awanish Dohare",
        alternateName: BRAND.mark,
        jobTitle: "Founder & Digital Product Strategist",
        description:
          "Full Stack Developer and Digital Product Strategist based in Raipur, Chhattisgarh, India. From an idea to a complete digital business.",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${BRAND.portraitSrc}`,
        email: `mailto:${BRAND.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Raipur",
          addressRegion: "Chhattisgarh",
          addressCountry: "IN",
        },
        homeLocation: {
          "@type": "Place",
          name: "Raipur, Chhattisgarh, India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Sarguja University, Ambikapur",
        },
        worksFor: {
          "@type": "Organization",
          name: "ACADZA",
        },
        knowsLanguage: ["en", "hi"],
        knowsAbout: [
          "Full Stack Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Express.js",
          "SQLite",
          "Supabase",
          "Mobile Application Development",
          "UI/UX Design",
          "Product Strategy",
          "Business Research",
          "Branding",
          "Digital Marketing",
        ],
        sameAs: SOCIAL_LINKS.map((link) => link.href),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Product & Development Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              areaServed: [
                {
                  "@type": "City",
                  name: "Raipur",
                },
                {
                  "@type": "State",
                  name: "Chhattisgarh",
                },
                {
                  "@type": "Country",
                  name: "India",
                },
              ],
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

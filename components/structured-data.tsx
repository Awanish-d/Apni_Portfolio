import { BRAND, SERVICES, SOCIAL_LINKS } from "@/data/portfolio";
import { CASE_STUDY_INDEX, jsonLdString, LAST_MODIFIED, SITE_URL } from "@/data/seo";

/**
 * Schema.org JSON-LD structured data for WebSite, ProfilePage, Person,
 * ItemList of verified case studies, and offered services.
 */
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND.mark,
        alternateName: ["Awanish Dohare", BRAND.fullName],
        description:
          "Portfolio of Awanish Dohare (AWANISH-D), Founder & Digital Product Strategist and Full Stack Developer based in Raipur, Chhattisgarh, India.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "AWANISH-D — Founder & Digital Product Strategist | Full Stack Developer",
        description:
          "Awanish Dohare (AWANISH-D) is a Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh building web platforms, mobile apps, UI/UX systems, and digital brands.",
        inLanguage: "en-IN",
        dateModified: LAST_MODIFIED,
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
        alternateName: [BRAND.mark, "Awanish D"],
        jobTitle: "Founder & Digital Product Strategist | Full Stack Developer",
        description:
          "Founder & Digital Product Strategist and Full Stack Developer based in Raipur, Chhattisgarh, India. From an idea to a complete digital business.",
        url: SITE_URL,
        mainEntityOfPage: {
          "@id": `${SITE_URL}/#profilepage`,
        },
        image: `${SITE_URL}${BRAND.portraitSchemaSrc}`,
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
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "Bachelor of Computer Applications (BCA)",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "Sarguja University, Ambikapur",
          },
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
          "Tailwind CSS",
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
          "Technical SEO",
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
                { "@type": "City", name: "Raipur" },
                { "@type": "State", name: "Chhattisgarh" },
                { "@type": "Country", name: "India" },
              ],
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects-list`,
        name: "Verified Projects & Case Studies by AWANISH-D",
        itemListElement: CASE_STUDY_INDEX.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: project.title,
          url: `${SITE_URL}${project.path}`,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLdString(schema),
      }}
    />
  );
}

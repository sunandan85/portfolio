import { SITE_URL, allSkills, profile } from "@/lib/data";

export default function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    worksFor: {
      "@type": "Organization",
      name: profile.company,
    },
    email: `mailto:${profile.email}`,
    url: SITE_URL,
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: allSkills,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Pune Institute of Computer Technology",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

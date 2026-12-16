import { company, person, site } from "@/content/site";

/**
 * Person JSON-LD built only from verified fields. Optional fields are added
 * only when set in src/content/site.ts.
 */
export function personJsonLd() {
  const sameAs = Object.values(person.profiles).filter(
    (url): url is string => Boolean(url),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: person.name,
    url: site.url,
    jobTitle: "Engineer and founder",
    worksFor: {
      "@type": "Organization",
      name: company.name,
      legalName: company.legalName,
      ...(company.url ? { url: company.url } : {}),
    },
    knowsAbout: [
      "Industrial IoT",
      "Industrial automation",
      "Manufacturing operations software",
    ],
    ...(person.email ? { email: person.email } : {}),
    ...(person.portrait
      ? { image: `${site.url}${person.portrait.src}` }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

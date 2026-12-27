import { CLINIC, type Locale } from "@/data/clinic";

type ServiceName = { id: string; en: string };

export function buildDentistSchema(lang: Locale, serviceNames: ServiceName[] = []) {
  const description =
    lang === "en"
      ? "Candy Shirley Aesthetic (CSA) Dental House is an aesthetic and general dental clinic in Air Hitam, Payung Sekaki, Pekanbaru, Riau."
      : "Candy Shirley Aesthetic (CSA) Dental House adalah klinik gigi estetika dan umum di Air Hitam, Payung Sekaki, Kota Pekanbaru, Riau.";

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${CLINIC.siteUrl}/#dentist`,
    name: CLINIC.name,
    alternateName: ["CSA Dental House", "CSA DENTAL"],
    description,
    url: `${CLINIC.siteUrl}/${lang}`,
    telephone: "+6282382988800",
    image: `${CLINIC.siteUrl}${CLINIC.ogImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CLINIC.address.street}, ${CLINIC.address.village}, ${CLINIC.address.district}`,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.region,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Pekanbaru" },
      { "@type": "AdministrativeArea", name: "Riau" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:00",
        closes: "15:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CLINIC.rating.toFixed(1),
      reviewCount: CLINIC.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: [CLINIC.instagramUrl, CLINIC.linktreeUrl],
    hasMap: CLINIC.mapsUrl,
    availableService: serviceNames.map((service) => ({
      "@type": "MedicalProcedure",
      name: lang === "en" ? service.en : service.id,
    })),
    knowsLanguage: ["id", "en"],
  };
}

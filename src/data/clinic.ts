export const CLINIC = {
  name: "Candy Shirley Aesthetic (CSA) Dental House",
  shortName: "CSA Dental House",
  wordmark: "CSA DENTAL",
  city: "Pekanbaru",
  region: "Riau",
  country: "Indonesia",
  address: {
    street: "Jl. Angkasa No.10B",
    village: "Air Hitam",
    district: "Payung Sekaki",
    city: "Pekanbaru",
    region: "Riau",
    postalCode: "28292",
    countryCode: "ID",
    full: "Jl. Angkasa No.10B, Air Hitam, Payung Sekaki, Kota Pekanbaru, Riau 28292",
  },
  phoneDisplay: "0823-8298-8800",
  phoneIntl: "+62 823-8298-8800",
  phoneHref: "tel:+6282382988800",
  waNumber: "6282382988800",
  rating: 5.0,
  reviewCount: 709,
  hours: {
    weekdays: { id: "Senin–Sabtu, 09.00–21.00 WIB", en: "Monday–Saturday, 09.00–21.00 WIB" },
    sunday: { id: "Minggu, 09.00–15.00 WIB", en: "Sunday, 09.00–15.00 WIB" },
  },
  instagramUrl: "https://www.instagram.com/csa.dentalhouse/",
  instagramHandle: "@csa.dentalhouse",
  linktreeUrl: "http://linktr.ee/cs.dentalhouse",
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJS-DNP6Kr1TERROdk7CE5gL8",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://csadentalhouse.vercel.app"
  ).replace(/\/$/, ""),
  ogImage: "/images/og-image.jpg",
} as const;

export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "id";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

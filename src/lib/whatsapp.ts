import { CLINIC, type Locale } from "@/data/clinic";

export type BookingIntent =
  | { type: "general" }
  | { type: "service"; serviceName: string }
  | { type: "doctor"; doctorName: string };

/**
 * Single source for every booking link on the site.
 * The number is always normalised to the international 62 format and the
 * message is URL-encoded exactly once.
 */
export function buildWhatsAppUrl(intent: BookingIntent, lang: Locale): string {
  let message: string;

  if (lang === "en") {
    if (intent.type === "service") {
      message = `Hello CSA Dental House, I am interested in ${intent.serviceName}. Could you share available schedules and estimates?`;
    } else if (intent.type === "doctor") {
      message = `Hello CSA Dental House, I would like to book a consultation with ${intent.doctorName}.`;
    } else {
      message = "Hello CSA Dental House, I would like to consult and book a dental appointment.";
    }
  } else if (intent.type === "service") {
    message = `Halo CSA Dental House, saya tertarik dengan layanan ${intent.serviceName}. Boleh info jadwal dan estimasinya?`;
  } else if (intent.type === "doctor") {
    message = `Halo CSA Dental House, saya ingin membuat janji konsultasi dengan ${intent.doctorName}.`;
  } else {
    message = "Halo CSA Dental House, saya ingin konsultasi dan membuat janji temu perawatan gigi.";
  }

  return `https://wa.me/${CLINIC.waNumber}?text=${encodeURIComponent(message)}`;
}

export function telHref(): string {
  return CLINIC.phoneHref;
}

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

import { CLINIC } from "@/data/clinic";

export const CLINIC_PLACE_ID = "ChIJS-DNP6Kr1TERROdk7CE5gL8";

/**
 * Google Maps directions deep link. Omitting `origin` makes Google Maps start
 * from the device's current location, so the route opens ready to follow.
 */
export function buildDirectionsUrl(): string {
  const destination = `${CLINIC.shortName}, ${CLINIC.address.full}`;
  return (
    "https://www.google.com/maps/dir/?api=1" +
    `&destination=${encodeURIComponent(destination)}` +
    `&destination_place_id=${CLINIC_PLACE_ID}` +
    "&travelmode=driving"
  );
}

import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "../_og/card";

/* Card for /organisations, a record of how the three took part. */

export const alt =
  "How three community organisations in the Queenstown Lakes district took part in Community Tech Lab 2026";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderCard({
    eyebrow: "The organisations",
    headline: "Three problems, three local teams.",
  });
}

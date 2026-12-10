import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "../_og/card";

/* Card for /developers, a record of the build teams. */

export const alt = "The three developer teams of Community Tech Lab 2026";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderCard({
    eyebrow: "The developers",
    headline: "Three teams. Three local builds.",
  });
}

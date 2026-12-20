/**
 * Public site identity, used for metadata, the sitemap and structured data.
 * Set NEXT_PUBLIC_SITE_URL to the production address (no trailing slash) so
 * canonical links, Open Graph images and the sitemap point at the real site.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const SITE_NAME = "PSL – Pakistan Sign Language";

export const SITE_DESCRIPTION =
  "Learn Pakistan Sign Language (PSL) online for free. Bite-sized lessons on the Urdu and English sign language alphabet, a webcam that checks your signs, video tutorials and games for deaf and hearing learners.";

/** Search terms chosen from Ahrefs keyword research (Pakistan and worldwide). */
export const SITE_KEYWORDS = [
  "Pakistan Sign Language",
  "PSL sign language",
  "Pakistani sign language",
  "sign language",
  "learn sign language",
  "learn sign language online free",
  "sign language alphabet",
  "Urdu sign language alphabet",
  "sign language in Urdu",
  "sign language words",
  "basic sign language",
  "sign language for deaf",
  "sign language app",
  "sign language course",
  "sign language recognition",
  "deaf education Pakistan",
  "Special Education Complex Hayatabad",
];

export const OG_IMAGE = "/images/school/classroom.jpg";

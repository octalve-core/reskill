export const site = {
  name: "Re-Skill Nigeria",
  description:
    "A national workforce development initiative empowering Nigerians through practical skills, innovation and entrepreneurship.",
  email: "jacandthenoblesgloballtd@gmail.com",
  phone: "08082002997",
  phone2: "08102357563",
  founder: "Josephine and the Nobles Memorial Foundation",
  strategicPartner: "JAC Group of Companies",
} as const;
export function siteOrigin(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ||
      (url.protocol === "http:" && url.hostname === "localhost")
      ? url.origin
      : undefined;
  } catch {
    return undefined;
  }
}

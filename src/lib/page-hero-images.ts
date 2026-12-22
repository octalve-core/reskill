import type { Programme } from "./programmes";

export const pageHeroImages = {
  about: "/images/page-heroes/about.webp",
  programmes: "/images/page-heroes/programmes.webp",
  projects: "/images/page-heroes/projects.webp",
  partnerships: "/images/page-heroes/partnerships.webp",
  register: "/images/page-heroes/register.webp",
  contact: "/images/page-heroes/contact.webp",
  privacy: "/images/page-heroes/privacy.webp",
} as const;

export const programmeHeroImages = {
  "digital-literacy": "/images/page-heroes/digital-literacy.webp",
  "artificial-intelligence": "/images/page-heroes/artificial-intelligence.webp",
  cybersecurity: "/images/page-heroes/cybersecurity.webp",
  "data-analytics": "/images/page-heroes/data-analytics.webp",
  "software-development": "/images/page-heroes/software-development.webp",
  "ui-ux-design": "/images/page-heroes/ui-ux-design.webp",
  "digital-marketing": "/images/page-heroes/digital-marketing.webp",
  "digital-economy": "/images/page-heroes/digital-economy.webp",
} as const satisfies Record<Programme["slug"], string>;

export type PageHeroImage =
  | (typeof pageHeroImages)[keyof typeof pageHeroImages]
  | (typeof programmeHeroImages)[keyof typeof programmeHeroImages];

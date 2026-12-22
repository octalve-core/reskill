export type NavigationItem = { label: string; href: string };

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Projects", href: "/projects" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

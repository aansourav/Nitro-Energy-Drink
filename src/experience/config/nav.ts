export const NAV_LINKS = [
  { label: "Home", href: "/", x: 497 },
  { label: "Shop", href: "/shop", x: 692 },
  { label: "About", href: "/about", x: 882 },
  { label: "Gallery", href: "/gallery", x: 1080 },
  { label: "Contact", href: "/contact", x: 1286 },
] as const;

export type NavHref = (typeof NAV_LINKS)[number]["href"];

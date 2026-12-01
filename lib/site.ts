export const SITE = {
  name: "Kevin Solomon",
  initials: "KS",
  tagline: "Websites that do the selling before you pick up the phone",
  email: "kevinsolomon404@gmail.com",
  github: "https://github.com/Kevin-Solomon",
  city: "Bengaluru",
} as const;

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
  { href: "#faq", label: "FAQ" },
] as const;

export const mailto = (subject?: string) =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

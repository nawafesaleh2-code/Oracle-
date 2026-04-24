import type { NavItem } from "@/lib/types";

export const SITE_CONFIG = {
  name: "Oracle",
  description:
    "Oracle is a modern publication for insights on technology, markets, and the future.",
  url: "https://oracle.example.com",
  ogImage: "/og.png",
  links: {
    twitter: "https://twitter.com/oracle",
    github: "https://github.com/oracle",
  },
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/#articles" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "Admin", href: "/admin" },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Subscribe", href: "/subscribe" },
  { label: "Articles", href: "/#articles" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

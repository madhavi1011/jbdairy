export type NavLink = {
  label: string;
  href: string;
  /** Path used to detect the active state; defaults to href when omitted. */
  matchPath?: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

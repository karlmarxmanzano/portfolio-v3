import { site } from "./site";

// Header links. homeHref, when set, replaces href on the home page so the link scrolls to that page's section.
export const navItems = [
  { label: "Work", href: "/#work", className: "" },
  { label: "Experience", href: "/experience", homeHref: "#experience", className: "max-[480px]:hidden" },
  { label: "Stack", href: "/#stack", className: "max-[680px]:hidden" },
  { label: "Contact", href: "/#contact", className: "" },
];

// Footer link columns. external links open in a new tab and get an ↗ marker.
export const footerColumns = [
  {
    title: "Site",
    links: [
      { label: "Work", href: "/#work" },
      { label: "Experience", href: "/experience" },
      { label: "Stack", href: "/#stack" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: site.github, external: true },
      { label: "LinkedIn", href: site.linkedin, external: true },
      { label: "Resume (PDF)", href: site.resumePdf, external: true },
    ],
  },
];

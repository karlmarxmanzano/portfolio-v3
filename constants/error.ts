import { projects } from "./projects";

// Links listed on the 404 and error pages.
export const existingPages = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  ...projects.map((p) => ({ label: `${p.name} case study`, href: `/case-study/${p.slug}` })),
];

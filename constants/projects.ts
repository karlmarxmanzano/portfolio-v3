import type { Project } from "@/types/project";
import cases from "./cases.json";

// Case study content. Edit text here (long-form sections live in cases.json); the components only handle layout.
export const projects: Project[] = [
  {
    slug: "buildovate",
    name: "Buildovate",
    meta: "United States · 2024–2025",
    before: "Stuck for two years. Every change broke something else.",
    after: "Launched in 8 months and signed its first paying subscriber.",
    cardSummary:
      "A construction CRM. I led a team of four on the backend and put coding standards and Domain-Driven Design in place across the Laravel microservices.",
    cardTags: ["Laravel", "Microservices", "DDD", "Nuxt.js", "Stripe", "Plaid"],
    liveUrl: "https://buildovate.com/",
    liveLabel: "buildovate.com",
    nextLine: "A construction CRM taken from a 2-year stall to launch in 8 months.",
    screenshot: {
      src: "/projects/buildovate.png",
      width: 1908,
      height: 886,
      alt: "Buildovate sign-in page: a \"Level up business with Buildovate\" headline on a dark blue background beside a login form with email, password, login via OTP and a sign-in button.",
    },
    ...cases.buildovate,
  },
  {
    slug: "localmicrosites",
    name: "Localmicrosites",
    meta: "Australia · 2024–2025",
    before: "Every client site built and uploaded by hand.",
    after: "One click to generate and deploy a site. 30+ sites shipped.",
    cardSummary:
      "An SEO site generator for local businesses. I rebuilt it as a Laravel CMS with editable templates, automated SEO markup and SFTP deployment.",
    cardTags: ["Laravel", "Filament", "Livewire", "Alpine.js", "Schema.org", "SFTP"],
    liveLabel: "no longer online",
    nextLine: "An SEO site generator rebuilt for one-click generation and deployment.",
    screenshot: {
      src: "/projects/localmicrosites.png",
      width: 1911,
      height: 887,
      alt: "Localmicrosites sign-in page: a dark form with email, password and a red sign-in button, next to a photo of a desk with a laptop showing \"Driving your business\".",
    },
    ...cases.localmicrosites,
  },
];

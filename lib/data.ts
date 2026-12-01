// All site content lives here. Edit text in this file; the components only handle layout.
import cases from "./cases.json";
import experienceSections from "./experience.json";
import resume from "./resume.json";

export const site = {
  name: "Karl Marx Manzano",
  handle: "karlmarxmanzano",
  role: "Senior Full-Stack Developer",
  url: "https://karlmarxmanzano.com",
  email: "karlmarxmanzano@gmail.com",
  github: "https://github.com/karlmarxmanzano",
  linkedin: "https://www.linkedin.com/in/karl-marx-manzano",
  resumePdf: "/resume.pdf",
  portrait: "/portrait.jpg",
};

export const hero = {
  headline: "I build SaaS platforms and AI features with Laravel and Vue.",
  lead:
    "8+ years building web applications end to end, from database and API design in Laravel to Vue and Nuxt frontends and cloud deployment. I've shipped multi-tenant SaaS platforms and led the backend team that took a construction CRM from a 2-year stall to launch in 8 months.",
};

export type Fact = { label: string; value: string };
export type Screenshot = { src: string; width: number; height: number; alt: string };
export type Project = {
  slug: string;
  name: string;
  meta: string;
  before: string;
  after: string;
  cardSummary: string;
  cardTags: string[];
  liveUrl?: string;
  liveLabel: string;
  nextLine: string;
  lead: string;
  facts: Fact[];
  problem: string[];
  did: string[]; // may contain <code> tags
  result: string;
  stack: string[];
  screenshotHint: string;
  screenshot?: Screenshot;
  metaTitle: string;
  metaDescription: string;
};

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

export const aiWork = {
  note: "Client projects under NDA. I can share what I built, not who I built it for.",
  items: [
    {
      id: "tickets",
      title: "Sentry alerts to ready-to-work tickets",
      body:
        "When Sentry reports an error, the system writes a ticket, categorizes and estimates it, and suggests a fix from the client's own repository. Developers start from a diagnosis instead of a raw stack trace.",
      tags: ["Laravel", "LLM APIs", "Sentry"],
    },
    {
      id: "sitegen",
      title: "One-page website generator",
      body:
        "Give it design inspiration, the business's content and a color palette, and it builds a complete one-page HTML site. A finished first draft without starting from a blank page.",
      tags: ["Laravel", "LLM APIs"],
    },
    {
      id: "listings",
      title: "Personalized listings for a booking app",
      body:
        "The app sorts each user into a category, then shows nearby slots and events from that category first. Every other category stays visible further down.",
      tags: ["Laravel", "LLM APIs", "Geolocation"],
    },
  ],
} as const;

export const homeExperience = [
  {
    title: "Senior Vue Developer · EtonHouse International School",
    meta: "Singapore · Remote · June 2025 – Present",
    bullets: [
      "Migrated a large production web application from Vue 2 to Vue 3.",
      "Refactored and optimized 3 Laravel microservices for data processing and payments using clean architecture.",
      "Support the .NET Core and EF Core APIs behind the web application and its mobile app.",
    ],
  },
  {
    title: "Lead Full-Stack Developer · Buildovate",
    meta: "United States · Remote · March 2024 – March 2025",
    bullets: [
      "Led the 4-person backend team that launched a construction CRM in 8 months after a 2-year stall.",
      "Applied Domain-Driven Design inside each Laravel microservice.",
      "Set up the Nuxt.js frontend’s skeleton and coding patterns.",
    ],
  },
  {
    title: "Full-Stack Developer · Localmicrosites",
    meta: "Australia · Remote · Part-time · October 2024 – June 2025",
    bullets: [
      "Rebuilt the platform as a Laravel CMS that generated 30+ local business sites from templates in one click.",
      "Automated deployment of each generated site over SFTP.",
      "Automated LocalBusiness and WebPage structured data on every site.",
    ],
  },
  {
    title: "Full-Stack Developer · Winterwind Inc.",
    meta: "Canada · Remote · May 2021 – January 2022",
    bullets: [
      "Built 2 multi-tenant and 5+ SaaS applications with Laravel and Vue.",
      "Managed AWS infrastructure, deployment and DevOps.",
      "Mentored developers on code quality and delivery.",
    ],
  },
];

export const stack = {
  note: "The tools, frameworks and platforms I use across the front end, back end, infrastructure and AI.",
  groups: [
    { name: "Frontend", items: ["JavaScript", "TypeScript", "Vue.js", "Nuxt.js", "Pinia", "Vuex", "Alpine.js", "Livewire", "Tailwind CSS", "SCSS", "Bootstrap", "Vuetify", "shadcn"] },
    { name: "Backend", items: ["PHP", "Laravel", "C#", ".NET Core", "EF Core", "REST", "GraphQL", "MySQL", "SQL Server", "Supabase", "Firebase"] },
    { name: "Architecture", items: ["Domain-Driven Design", "Clean architecture", "Multi-tenancy", "Microservices", "Repository pattern"] },
    { name: "DevOps & Cloud", items: ["AWS", "DigitalOcean", "Docker", "GitHub Actions", "SiteGround", "SFTP deployment"] },
    { name: "AI & LLMs", items: ["OpenAI", "Anthropic Claude", "Google Gemini", "Laravel AI SDK", "Tool-calling agents", "LLM pipelines"] },
    { name: "Integrations", items: ["Stripe", "Plaid", "Google SSO", "Gmail API", "Meta APIs", "Sentry"] },
    { name: "CMS", items: ["Filament", "OctoberCMS", "PyroCMS"] },
    { name: "Developer Tools", items: ["Git", "GitHub"] },
  ],
  learning: "Currently learning: ASP.NET Core and Blazor.",
};

export const about = [
  "I started in 2018 maintaining VB6 and C# systems for hospitals, then moved into SaaS in 2020. Most of my work since has been Laravel and Vue/Nuxt for product companies. On recent projects I've been the one setting up the structure and coding standards the rest of the team builds on.",
  "Lately I've been adding AI features to those products, and I'm learning ASP.NET Core and Blazor on the side.",
];

export const contact = {
  headline: "Have an opportunity in mind?",
  sub: "Looking for a Senior Full-Stack Developer or AI Engineer? Let's talk.",
  details: ["Based in UTC+8 and working remotely, open to teams worldwide.", "I typically respond within one business day."],
};

export type Role = { title: string; meta: string; caseStudy: string | null; bullets: string[]; tags: string[] };
export type ExperienceSection = { title: string; intro: string | null; roles: Role[]; education: string | null };
export const experience = experienceSections as ExperienceSection[];

export type ResumeEntry = {
  kind: string;
  title: string;
  meta: string;
  note: string | null;
  bullets: string[];
  clients: { line: string; bullets: string[] }[];
};
export const resumeData = resume as {
  headline: string;
  contact: string[];
  summary: string;
  skills: { label: string; items: string }[];
  entries: ResumeEntry[];
  education: string;
};

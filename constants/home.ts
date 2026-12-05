// Home page content. Edit text here; the components only handle layout.
export const hero = {
  headline: "I build SaaS platforms and AI features with Laravel and Vue.",
  lead:
    "8+ years building web applications end to end, from database and API design in Laravel to Vue and Nuxt frontends and cloud deployment. I've shipped multi-tenant SaaS platforms and led the backend team that took a construction CRM from a 2-year stall to launch in 8 months.",
};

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
    title: "Full-Stack Developer · Localmicrosites.com",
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

// Sample data for the illustrative demos on the AI work cards.
export const aiWorkDemos = {
  listings: [
    { name: "Saturday Night Market", km: "1.2 km", tag: "Food", match: true },
    { name: "Riverside Food Fair", km: "3.4 km", tag: "Food", match: true },
    { name: "Makers Pop-up", km: "0.8 km", tag: "Crafts", match: false },
    { name: "Vintage Weekend", km: "2.1 km", tag: "Fashion", match: false },
  ],
  siteGenPalette: ["#264653", "#2A9D8F", "#E9C46A"],
};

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

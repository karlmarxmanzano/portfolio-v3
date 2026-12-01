export type Role = { title: string; meta: string; caseStudy: string | null; bullets: string[]; tags: string[] };
export type ExperienceSection = { title: string; intro: string | null; roles: Role[]; education: string | null };

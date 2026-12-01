export type ResumeEntry = {
  kind: string;
  title: string;
  meta: string;
  note: string | null;
  bullets: string[];
  clients: { line: string; bullets: string[] }[];
};

export type Resume = {
  headline: string;
  contact: string[];
  summary: string;
  skills: { label: string; items: string }[];
  entries: ResumeEntry[];
  education: string;
};

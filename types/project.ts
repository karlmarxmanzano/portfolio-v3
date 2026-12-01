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

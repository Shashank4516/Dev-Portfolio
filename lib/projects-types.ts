export type ProjectIconKey =
  | "sparkles"
  | "compass"
  | "line-chart"
  | "wand"
  | "layers"
  | "bot";

export type TechItem = {
  name: string;
  logoUrl?: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectRecord = {
  id: string;
  slug: string;
  icon: ProjectIconKey;
  iconLabel: string;
  title: string;
  tagline: string;
  description: string;
  summary: string;
  meta: string;
  role: string;
  year: string;
  timeline: string;
  imageRatio: number;
  images: ProjectImage[];
  techStack: TechItem[];
  highlights: string[];
  caseStudies: CaseStudy[];
  liveUrl?: string;
  published?: boolean;
  sortOrder?: number;
};

/** Uniform card image ratio for the projects grid */
export const PROJECT_CARD_ASPECT_RATIO = 4 / 3;

export const PROJECT_ICON_KEYS: ProjectIconKey[] = [
  "sparkles",
  "compass",
  "line-chart",
  "wand",
  "layers",
  "bot",
];

export function getPrimaryProjectImage(
  project: ProjectRecord
): ProjectImage {
  return project.images[0]!;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

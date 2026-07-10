export type ProjectIconKey =
  | "sparkles"
  | "compass"
  | "line-chart"
  | "wand"
  | "layers"
  | "bot"
  | "figma";

export type ProjectStatus =
  | "live"
  | "building"
  | "coming-soon"
  | "design-only";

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
  /** How the image fills its frame — use "contain" for full app screenshots */
  fit?: "cover" | "contain";
  /** Horizontal focal point for object-position (0–100). Default 50. */
  focalX?: number;
  /** Vertical focal point for object-position (0–100). Default 50. */
  focalY?: number;
  /** Zoom multiplier (1–3). Default 1. */
  scale?: number;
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
  /** Full-bleed ambient image revealed behind the preview frame on card hover */
  backgroundImage?: string;
  /** Show pin icon in the preview shell */
  hasPin?: boolean;
  techStack: TechItem[];
  highlights: string[];
  caseStudies: CaseStudy[];
  liveUrl?: string;
  designUrl?: string;
  status?: ProjectStatus;
  published?: boolean;
  sortOrder?: number;
};

/** Uniform card image ratio for the projects grid (wider than 4:3 — less cropping) */
export const PROJECT_CARD_ASPECT_RATIO = 16 / 10;

/** Project detail hero banner */
export const PROJECT_BANNER_ASPECT_RATIO = 16 / 9;

export const DEFAULT_IMAGE_CROP = {
  focalX: 50,
  focalY: 50,
  scale: 1,
} as const;

export const PROJECT_ICON_KEYS: ProjectIconKey[] = [
  "sparkles",
  "compass",
  "line-chart",
  "wand",
  "layers",
  "bot",
  "figma",
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  "live",
  "building",
  "coming-soon",
  "design-only",
];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  building: "Building",
  "coming-soon": "Coming soon",
  "design-only": "Design only",
};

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

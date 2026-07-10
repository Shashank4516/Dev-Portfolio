import projectsJson from "@/data/projects.json";
import type { ProjectRecord } from "@/lib/projects-types";

export type {
  CaseStudy,
  ProjectIconKey,
  ProjectImage,
  ProjectRecord,
  TechItem,
} from "@/lib/projects-types";

export {
  getPrimaryProjectImage,
  PROJECT_CARD_ASPECT_RATIO,
} from "@/lib/projects-types";

export const PROJECTS = projectsJson as ProjectRecord[];

import type { ProjectPayload } from "@/lib/validations/project";
import type {
  ProjectIconKey,
  ProjectRecord,
  ProjectStatus,
  TechItem,
} from "@/lib/projects-types";

export type ProjectInput = Omit<
  ProjectRecord,
  "id" | "liveUrl" | "designUrl" | "status" | "published" | "sortOrder"
> & {
  liveUrl?: string;
  designUrl?: string;
  status: ProjectStatus;
  published: boolean;
  sortOrder: number;
};

export function payloadToProjectInput(data: ProjectPayload): ProjectInput {
  const techStack: TechItem[] = data.techStack.map((t) => {
    const item: TechItem = { name: t.name };
    if (t.logoUrl?.trim()) {
      item.logoUrl = t.logoUrl.trim();
    }
    return item;
  });

  return {
    slug: data.slug,
    icon: data.icon as ProjectIconKey,
    iconLabel: data.iconLabel,
    title: data.title,
    tagline: data.tagline,
    description: data.description,
    summary: data.summary,
    meta: data.meta,
    role: data.role,
    year: data.year,
    timeline: data.timeline,
    imageRatio: data.imageRatio,
    images: data.images.map((img) => ({
      src: img.src,
      alt: img.alt,
      focalX: img.focalX ?? 50,
      focalY: img.focalY ?? 50,
      scale: img.scale ?? 1,
    })),
    techStack,
    highlights: data.highlights,
    caseStudies: data.caseStudies,
    published: data.published,
    sortOrder: data.sortOrder,
    status: data.status,
    ...(data.status !== "design-only" && data.liveUrl?.trim()
      ? { liveUrl: data.liveUrl.trim() }
      : {}),
    ...(data.status === "design-only" && data.designUrl?.trim()
      ? { designUrl: data.designUrl.trim() }
      : {}),
  };
}

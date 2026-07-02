import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { getPrisma, isDatabaseConfigured } from "@/lib/db";
import { PROJECTS } from "@/lib/projects-data";
import type {
  CaseStudy,
  ProjectIconKey,
  ProjectRecord,
  ProjectStatus,
} from "@/lib/projects-types";
import { PROJECT_ICON_KEYS } from "@/lib/projects-types";

const projectInclude = {
  images: { orderBy: { sortOrder: "asc" as const } },
  techItems: { orderBy: { sortOrder: "asc" as const } },
  highlights: { orderBy: { sortOrder: "asc" as const } },
  caseStudies: { orderBy: { sortOrder: "asc" as const } },
} satisfies Prisma.ProjectInclude;

type ProjectWithRelations = Prisma.ProjectGetPayload<{
  include: typeof projectInclude;
}>;

function parseIcon(icon: string): ProjectIconKey {
  return PROJECT_ICON_KEYS.includes(icon as ProjectIconKey)
    ? (icon as ProjectIconKey)
    : "sparkles";
}

function parseStatus(status: string): ProjectStatus {
  if (
    status === "building" ||
    status === "coming-soon" ||
    status === "design-only"
  ) {
    return status;
  }
  return "live";
}

function mapRow(row: ProjectWithRelations): ProjectRecord {
  return {
    id: row.id,
    slug: row.slug,
    icon: parseIcon(row.icon),
    iconLabel: row.iconLabel,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    summary: row.summary,
    meta: row.meta,
    role: row.role,
    year: row.year,
    timeline: row.timeline,
    ...(row.liveUrl ? { liveUrl: row.liveUrl } : {}),
    ...(row.designUrl ? { designUrl: row.designUrl } : {}),
    status: parseStatus(row.status),
    imageRatio: row.imageRatio,
    images: row.images.map((img) => ({
      src: img.src,
      alt: img.alt,
      focalX: img.focalX,
      focalY: img.focalY,
      scale: img.scale,
    })),
    techStack: row.techItems.map((t) => ({
      name: t.name,
      ...(t.logoUrl ? { logoUrl: t.logoUrl } : {}),
    })),
    highlights: row.highlights.map((h) => h.text),
    caseStudies: row.caseStudies.map(
      (c): CaseStudy => ({
        id: c.id,
        title: c.title,
        summary: c.summary,
        challenge: c.challenge,
        approach: c.approach,
        outcome: c.outcome,
      })
    ),
    published: row.published,
    sortOrder: row.sortOrder,
  };
}

function nestedCreateData(data: ProjectInput): Prisma.ProjectCreateInput {
  return {
    slug: data.slug,
    icon: data.icon,
    iconLabel: data.iconLabel,
    title: data.title,
    tagline: data.tagline,
    description: data.description,
    summary: data.summary,
    meta: data.meta,
    role: data.role,
    year: data.year,
    timeline: data.timeline,
    liveUrl: data.liveUrl ?? null,
    designUrl: data.designUrl ?? null,
    status: data.status,
    imageRatio: data.imageRatio,
    published: data.published,
    sortOrder: data.sortOrder,
    images: {
      create: data.images.map((img, i) => ({
        src: img.src,
        alt: img.alt,
        focalX: img.focalX ?? 50,
        focalY: img.focalY ?? 50,
        scale: img.scale ?? 1,
        sortOrder: i,
      })),
    },
    techItems: {
      create: data.techStack.map((t, i) => ({
        name: t.name,
        logoUrl: t.logoUrl ?? null,
        sortOrder: i,
      })),
    },
    highlights: {
      create: data.highlights.map((text, i) => ({
        text,
        sortOrder: i,
      })),
    },
    caseStudies: {
      create: data.caseStudies.map((c, i) => ({
        id: c.id,
        title: c.title,
        summary: c.summary,
        challenge: c.challenge,
        approach: c.approach,
        outcome: c.outcome,
        sortOrder: i,
      })),
    },
  };
}

function nestedUpdateData(data: ProjectInput): Prisma.ProjectUpdateInput {
  return {
    slug: data.slug,
    icon: data.icon,
    iconLabel: data.iconLabel,
    title: data.title,
    tagline: data.tagline,
    description: data.description,
    summary: data.summary,
    meta: data.meta,
    role: data.role,
    year: data.year,
    timeline: data.timeline,
    liveUrl: data.liveUrl ?? null,
    designUrl: data.designUrl ?? null,
    status: data.status,
    imageRatio: data.imageRatio,
    published: data.published,
    sortOrder: data.sortOrder,
    images: {
      deleteMany: {},
      create: data.images.map((img, i) => ({
        src: img.src,
        alt: img.alt,
        focalX: img.focalX ?? 50,
        focalY: img.focalY ?? 50,
        scale: img.scale ?? 1,
        sortOrder: i,
      })),
    },
    techItems: {
      deleteMany: {},
      create: data.techStack.map((t, i) => ({
        name: t.name,
        logoUrl: t.logoUrl ?? null,
        sortOrder: i,
      })),
    },
    highlights: {
      deleteMany: {},
      create: data.highlights.map((text, i) => ({
        text,
        sortOrder: i,
      })),
    },
    caseStudies: {
      deleteMany: {},
      create: data.caseStudies.map((c, i) => ({
        id: c.id,
        title: c.title,
        summary: c.summary,
        challenge: c.challenge,
        approach: c.approach,
        outcome: c.outcome,
        sortOrder: i,
      })),
    },
  };
}

function staticProjects(publishedOnly: boolean): ProjectRecord[] {
  const list = PROJECTS.map((p) => ({ ...p, published: true }));
  return publishedOnly ? list : list;
}

export async function listProjects(options?: {
  publishedOnly?: boolean;
}): Promise<ProjectRecord[]> {
  const publishedOnly = options?.publishedOnly ?? true;

  if (!isDatabaseConfigured()) {
    return staticProjects(publishedOnly);
  }

  try {
    const rows = await getPrisma().project.findMany({
      ...(publishedOnly ? { where: { published: true } } : {}),
      orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
      include: projectInclude,
    });

    if (rows.length === 0 && publishedOnly) {
      return staticProjects(true);
    }

    return rows.map(mapRow);
  } catch {
    return staticProjects(publishedOnly);
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectRecord | undefined> {
  if (!isDatabaseConfigured()) {
    return PROJECTS.find((p) => p.slug === slug);
  }

  try {
    const row = await getPrisma().project.findUnique({
      where: { slug },
      include: projectInclude,
    });
    if (row) {
      if (!row.published) return undefined;
      return mapRow(row);
    }
  } catch {
    return PROJECTS.find((p) => p.slug === slug);
  }

  return PROJECTS.find((p) => p.slug === slug);
}

export async function getProjectBySlugForAdmin(
  id: string
): Promise<ProjectRecord | undefined> {
  if (!isDatabaseConfigured()) return undefined;

  const row = await getPrisma().project.findUnique({
    where: { id },
    include: projectInclude,
  });
  return row ? mapRow(row) : undefined;
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const projects = await listProjects({ publishedOnly: true });
  return projects.map((p) => p.slug);
}

export async function listProjectsForAdmin(): Promise<ProjectRecord[]> {
  if (!isDatabaseConfigured()) return [];

  const rows = await getPrisma().project.findMany({
    orderBy: [{ sortOrder: "asc" }, { updatedAt: "desc" }],
    include: projectInclude,
  });
  return rows.map(mapRow);
}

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

export async function createProject(
  data: ProjectInput
): Promise<ProjectRecord> {
  const row = await getPrisma().project.create({
    data: nestedCreateData(data),
    include: projectInclude,
  });
  return mapRow(row);
}

export async function updateProject(
  id: string,
  data: ProjectInput
): Promise<ProjectRecord> {
  const row = await getPrisma().project.update({
    where: { id },
    data: nestedUpdateData(data),
    include: projectInclude,
  });
  return mapRow(row);
}

export async function deleteProject(id: string): Promise<void> {
  await getPrisma().project.delete({ where: { id } });
}

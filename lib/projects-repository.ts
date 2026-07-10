import "server-only";

import { PROJECTS } from "@/lib/projects-data";
import type { ProjectRecord } from "@/lib/projects-types";

function withDefaults(project: ProjectRecord): ProjectRecord {
  return {
    ...project,
    published: project.published ?? true,
    sortOrder: project.sortOrder ?? 0,
  };
}

function sortProjects(projects: ProjectRecord[]): ProjectRecord[] {
  return [...projects].sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
  );
}

export async function listProjects(options?: {
  publishedOnly?: boolean;
}): Promise<ProjectRecord[]> {
  const publishedOnly = options?.publishedOnly ?? true;
  const list = sortProjects(PROJECTS.map(withDefaults));

  if (publishedOnly) {
    return list.filter((project) => project.published !== false);
  }

  return list;
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectRecord | undefined> {
  const project = PROJECTS.find((entry) => entry.slug === slug);
  if (!project || project.published === false) {
    return undefined;
  }

  return withDefaults(project);
}

export async function getProjectByIdForAdmin(
  id: string
): Promise<ProjectRecord | undefined> {
  const project = PROJECTS.find((entry) => entry.id === id);
  return project ? withDefaults(project) : undefined;
}

/** @deprecated Use getProjectByIdForAdmin — kept for existing admin routes. */
export async function getProjectBySlugForAdmin(
  id: string
): Promise<ProjectRecord | undefined> {
  return getProjectByIdForAdmin(id);
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const projects = await listProjects({ publishedOnly: true });
  return projects.map((project) => project.slug);
}

export async function listProjectsForAdmin(): Promise<ProjectRecord[]> {
  return sortProjects(PROJECTS.map(withDefaults));
}

import "server-only";

import { listProjects } from "@/lib/projects-repository";

export async function getUniqueProjectTechNames(): Promise<string[]> {
  const names = new Set<string>();
  const projects = await listProjects({ publishedOnly: true });
  for (const project of projects) {
    for (const { name } of project.techStack) {
      names.add(name);
    }
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

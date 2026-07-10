import type { ReactNode } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import type { ProjectRecord } from "@/lib/projects-types";

type ProjectsGridProps = {
  projects: ProjectRecord[];
};

export function ProjectsGrid({ projects }: ProjectsGridProps): ReactNode {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}

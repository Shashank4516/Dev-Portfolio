import type { ReactNode } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import type { ProjectRecord } from "@/lib/projects-types";

type ProjectsGridProps = {
  projects: ProjectRecord[];
};

export function ProjectsGrid({ projects }: ProjectsGridProps): ReactNode {
  return (
    <div className="columns-1 gap-6 md:columns-2 md:gap-7">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}

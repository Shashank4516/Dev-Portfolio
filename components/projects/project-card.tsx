import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ProjectRecord } from "@/lib/projects-types";

import { ProjectCardInteractive } from "./project-card-interactive";

type ProjectCardProps = {
  project: ProjectRecord;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps): ReactNode {
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <ProjectCardInteractive project={project} index={index} />
    </FadeIn>
  );
}

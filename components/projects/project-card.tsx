import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import { ProjectIcon } from "@/lib/project-icons";
import type { ProjectRecord } from "@/lib/projects-types";
import { PROJECT_CARD_ASPECT_RATIO } from "@/lib/projects-types";

import { ProjectCardGallery } from "./project-card-gallery";
import { ProjectStatusIndicator } from "./project-status-indicator";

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
      <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center justify-between gap-2.5 px-1 pt-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
              <ProjectIcon
                icon={project.icon}
                className="h-3.5 w-3.5 text-foreground"
                aria-hidden
              />
            </span>
            <span className="truncate text-sm font-medium tracking-tight text-foreground">
              {project.iconLabel}
            </span>
          </div>
          <ProjectStatusIndicator status={project.status ?? "live"} />
        </header>

        <ProjectCardGallery
          images={project.images}
          aspectRatio={PROJECT_CARD_ASPECT_RATIO}
          priority={index < 2}
          projectTitle={project.title}
        />

        <Link
          href={`/projects/${project.slug}`}
          className="focus-ring flex flex-col gap-2.5 rounded-2xl px-1 pb-2 outline-offset-4"
        >
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.tagline}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
          <p className="text-[12px] tracking-tight text-foreground/50">
            {project.meta}
          </p>
        </Link>
      </article>
    </FadeIn>
  );
}

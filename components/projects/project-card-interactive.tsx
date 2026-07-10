"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { ProjectIcon } from "@/lib/project-icons";
import type { ProjectRecord } from "@/lib/projects-types";

import { GoLiveButton } from "./go-live-button";
import { ProjectCardGallery } from "./project-card-gallery";
import { ProjectStatusIndicator } from "./project-status-indicator";

type ProjectCardInteractiveProps = {
  project: ProjectRecord;
  index: number;
};

export function ProjectCardInteractive({
  project,
  index,
}: ProjectCardInteractiveProps): ReactNode {
  return (
    <article className="project-card group flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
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
        {...(project.backgroundImage
          ? { backgroundImage: project.backgroundImage }
          : {})}
        {...(project.hasPin ? { hasPin: project.hasPin } : {})}
        priority={index < 2}
        projectTitle={project.title}
      />

      <Link
        href={`/projects/${project.slug}`}
        className="focus-ring flex flex-col gap-2.5 rounded-2xl px-1 outline-offset-4"
      >
        <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
          {project.tagline}
        </h3>
        <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
          {project.description}
        </p>
      </Link>

      <div className="flex items-end justify-between gap-3 px-1 pb-2 pt-0.5">
        <p className="min-w-0 text-[12px] tracking-tight text-foreground/50">
          {project.meta}
        </p>
        {project.status === "live" && project.liveUrl ? (
          <GoLiveButton url={project.liveUrl} size="sm" />
        ) : null}
      </div>
    </article>
  );
}

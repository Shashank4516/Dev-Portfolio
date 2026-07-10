"use client";

import { ExternalLink, Eye } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { AdminCard } from "@/components/admin/admin-card";
import { CroppedProjectImage } from "@/components/projects/cropped-project-image";
import { ProjectStatusIndicator } from "@/components/projects/project-status-indicator";
import {
  getPrimaryProjectImage,
  PROJECT_CARD_ASPECT_RATIO,
} from "@/lib/projects-types";
import type { ProjectRecord } from "@/lib/projects-types";

type ProjectsListProps = {
  projects: ProjectRecord[];
};

export function ProjectsList({ projects }: ProjectsListProps): ReactNode {
  if (projects.length === 0) {
    return (
      <AdminCard>
        <p className="text-[15px] text-foreground/65">
          No projects in <code>data/projects.json</code> yet.
        </p>
      </AdminCard>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {projects.map((project) => {
        const cover = getPrimaryProjectImage(project);
        return (
          <li key={project.id}>
            <AdminCard className="!p-4 sm:!p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div
                  className="relative w-32 shrink-0 overflow-hidden rounded-xl bg-foreground/5"
                  style={{ aspectRatio: PROJECT_CARD_ASPECT_RATIO }}
                >
                  <CroppedProjectImage image={cover} fill sizes="128px" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-medium tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    {project.published !== false ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        <Eye className="h-3 w-3" aria-hidden />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-foreground/5 px-2 py-0.5 text-[11px] font-medium text-foreground/55">
                        Draft
                      </span>
                    )}
                    <ProjectStatusIndicator status={project.status ?? "live"} />
                  </div>
                  <p className="mt-1 truncate text-sm text-foreground/55">
                    /projects/{project.slug}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl border border-foreground/10 bg-background px-3.5 py-2 text-sm font-medium text-foreground hover:bg-foreground/5"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    View live
                  </Link>
                </div>
              </div>
            </AdminCard>
          </li>
        );
      })}
    </ul>
  );
}

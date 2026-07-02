"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

const ARROW_EASE = [0.22, 1, 0.36, 1] as const;

import { CroppedProjectImage } from "@/components/projects/cropped-project-image";
import { ProjectStatusIndicator } from "@/components/projects/project-status-indicator";
import { ShaderFlow } from "@/components/shaders/shader-flow";
import { PROJECT_BANNER_ASPECT_RATIO } from "@/lib/projects-types";
import { DottedPattern } from "@/components/ui/dotted-pattern";
import { ProjectIcon } from "@/lib/project-icons";
import {
  getPrimaryProjectImage,
  type ProjectRecord,
} from "@/lib/projects-data";

const BANNER_FADE_MASK =
  "radial-gradient(ellipse 95% 85% at 50% 20%, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.85) 100%)";

type ProjectBannerProps = {
  project: ProjectRecord;
};

export function ProjectBanner({ project }: ProjectBannerProps): ReactNode {
  const hero = getPrimaryProjectImage(project);

  return (
    <header className="relative w-full">
      <div className="relative mx-auto w-full max-w-275 px-6 pt-36 pb-10 sm:px-10 sm:pt-44 sm:pb-14">
        <Link
          href="/projects"
          className="focus-ring group mb-8 inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground/60 transition-colors hover:text-foreground"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          All projects
        </Link>

        <div className="relative overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
          <div className="relative overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-25"
            >
              <ShaderFlow
                brightness={2.5}
                iterations={8}
                flowSpeed={[0.05, 0.12]}
                scale={5}
              />
            </div>

            <div
              className="relative z-10 min-h-[14rem] w-full overflow-hidden sm:min-h-[18rem]"
              style={{ aspectRatio: PROJECT_BANNER_ASPECT_RATIO }}
            >
              <CroppedProjectImage
                image={hero}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, var(--background) 0%, transparent 45%), linear-gradient(to right, color-mix(in srgb, var(--background) 40%, transparent), transparent 50%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60"
                style={{
                  WebkitMaskImage: BANNER_FADE_MASK,
                  maskImage: BANNER_FADE_MASK,
                  background:
                    "linear-gradient(to top, var(--background), transparent 70%)",
                }}
              />
            </div>

            <div className="relative z-10 grid gap-6 border-t border-foreground/8 bg-background p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
              {project.liveUrl || project.designUrl ? (
                <div className="absolute top-6 right-6 z-10 sm:top-8 sm:right-8">
                  <GoLiveButton
                    url={(project.liveUrl ?? project.designUrl)!}
                  />
                </div>
              ) : null}

              <div className="flex min-w-0 flex-col gap-4 pr-0 sm:pr-28 md:pr-36">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-background">
                      <ProjectIcon
                        icon={project.icon}
                        className="h-4 w-4 text-foreground"
                        aria-hidden
                      />
                    </span>
                    <span className="text-sm font-medium tracking-tight text-foreground/70">
                      {project.iconLabel}
                    </span>
                  </div>
                </div>

                <h1 className="font-serif text-[2.25rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                  {project.title}
                </h1>

                <p className="max-w-[42ch] text-[17px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[19px]">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <ul className="flex flex-wrap gap-2">
                  <MetaPill label={project.role} />
                  <MetaPill label={project.year} />
                  <MetaPill label={project.timeline} />
                </ul>
                {project.status === "design-only" ? (
                  <ProjectStatusIndicator
                    status="design-only"
                    variant="pill"
                    className="shrink-0 text-[13px]"
                    iconClassName="h-4 w-4"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-24 hidden h-32 w-32 opacity-30 md:block"
        >
          <DottedPattern className="h-full w-full rounded-2xl" />
        </div>
      </div>
    </header>
  );
}

function GoLiveButton({ url }: { url: string }): ReactNode {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial="rest"
      // whileHover="hover"
      className="focus-ring inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-foreground/8 bg-background px-4 py-2.5 text-sm font-medium tracking-tight text-foreground shadow-sm transition-colors hover:bg-foreground/5 sm:px-5"
      aria-label="Open live project in a new tab"
    >
      Go live
      <motion.span
        className="inline-flex text-foreground/70"
        variants={{
          rest: { x: 0, y: 0 },
          hover: {
            x: [0, 4, 0],
            y: [0, -4, 0],
            transition: {
              duration: 0.5,
              ease: ARROW_EASE,
              times: [0, 0.4, 1],
            },
          },
        }}
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5 -rotate-40" strokeWidth={2.25} />
      </motion.span>
    </motion.a>
  );
}

function MetaPill({ label }: { label: string }): ReactNode {
  return (
    <li className="rounded-full border border-foreground/8 bg-background px-3.5 py-1.5 text-[13px] font-medium tracking-tight text-foreground/80">
      {label}
    </li>
  );
}

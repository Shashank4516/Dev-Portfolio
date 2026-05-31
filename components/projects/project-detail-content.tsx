import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { CaseStudy, ProjectRecord } from "@/lib/projects-data";

import { ProjectTechLoop } from "./project-tech-loop";

type ProjectDetailContentProps = {
  project: ProjectRecord;
};

export function ProjectDetailContent({
  project,
}: ProjectDetailContentProps): ReactNode {
  return (
    <div className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
      <FadeIn>
        <section className="w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
            Summary
          </h2>
          <p className="mt-6 max-w-[72ch] text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
            {project.summary}
          </p>

          {project.highlights.length > 0 ? (
            <ul className="mt-8 flex max-w-[72ch] flex-col gap-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[15px] leading-[1.5] tracking-tight text-foreground/80 sm:text-[16px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-10 border-t border-foreground/8 pt-10 sm:mt-12 sm:pt-12">
            <h3 className="font-serif text-[1.35rem] font-medium tracking-tight text-foreground sm:text-[1.5rem]">
              Tech stack
            </h3>
            <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.5] tracking-tight text-foreground/60 sm:text-[16px]">
              Tools and technologies used to design, build, and ship this
              project.
            </p>
            <div className="mt-6">
              <ProjectTechLoop
                techStack={project.techStack}
                projectTitle={project.title}
              />
            </div>
          </div>

          <div className="mt-10 border-t border-foreground/8 pt-10 sm:mt-12 sm:pt-12">
            <h3 className="font-serif text-[1.35rem] font-medium tracking-tight text-foreground sm:text-[1.5rem]">
              Case studies
            </h3>
            <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.5] tracking-tight text-foreground/60 sm:text-[16px]">
              How we framed the problem, what we tried, and what changed.
            </p>

            <ol className="mt-8 flex max-w-[72ch] flex-col gap-10 sm:gap-12">
              {project.caseStudies.map((study, index) => (
                <CaseStudyEntry
                  key={study.id}
                  study={study}
                  number={index + 1}
                  isLast={index === project.caseStudies.length - 1}
                />
              ))}
            </ol>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}

const CASE_STUDY_POINT_KEYS = [
  { key: "challenge" as const, label: "Challenge" },
  { key: "approach" as const, label: "Approach" },
  { key: "outcome" as const, label: "Outcome" },
];

function caseStudyPoints(
  study: CaseStudy
): { key: string; label: string; body: string }[] {
  return CASE_STUDY_POINT_KEYS.map(({ key, label }) => ({
    key,
    label,
    body: study[key],
  })).filter((point) => point.body.trim().length > 0);
}

function formatCaseStudyNumber(number: number): string {
  return String(number).padStart(2, "0");
}

function CaseStudyEntry({
  study,
  number,
  isLast,
}: {
  study: CaseStudy;
  number: number;
  isLast: boolean;
}): ReactNode {
  const points = caseStudyPoints(study);

  return (
    <li
      className={
        isLast
          ? "list-none"
          : "list-none border-b border-foreground/6 pb-10 sm:pb-12"
      }
    >
      <p className="font-serif text-[13px] font-medium tracking-[0.18em] text-foreground/40 tabular-nums sm:text-[14px]">
        {formatCaseStudyNumber(number)}
      </p>

      <h4 className="mt-2 text-[1.2rem] font-medium leading-[1.25] tracking-tight text-foreground sm:text-[1.3rem]">
        {study.title}
      </h4>

      {study.summary.trim().length > 0 ? (
        <p className="mt-3 text-[15px] leading-[1.55] tracking-tight text-foreground/65 sm:text-[16px]">
          {study.summary}
        </p>
      ) : null}

      {points.length > 0 ? (
        <ul
          className={[
            "flex flex-col gap-3",
            study.summary.trim().length > 0 ? "mt-6" : "mt-4",
          ].join(" ")}
        >
          {points.map((point) => (
            <li
              key={`${study.id}-${point.key}`}
              className="flex gap-3 text-[15px] leading-[1.5] tracking-tight text-foreground/80 sm:text-[16px]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"
              />
              <span>
                <span className="font-medium text-foreground">
                  {point.label}
                </span>
                <span className="text-foreground/45"> — </span>
                {point.body}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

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
            <div className="tech-loop-panel mt-6 -mx-2 overflow-hidden sm:-mx-4">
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

            <ol className="mt-8 flex flex-col gap-10 sm:gap-12">
              {project.caseStudies.map((study, index) => (
                <CaseStudyEntry
                  key={study.id}
                  study={study}
                  index={index + 1}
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

function CaseStudyEntry({
  study,
  index,
  isLast,
}: {
  study: CaseStudy;
  index: number;
  isLast: boolean;
}): ReactNode {
  return (
    <li
      className={
        isLast
          ? "list-none"
          : "list-none border-b border-foreground/6 pb-10 sm:pb-12"
      }
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-background text-sm font-medium tabular-nums text-foreground/70"
        >
          {String(index).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="text-[1.2rem] font-medium leading-tight tracking-tight text-foreground sm:text-[1.3rem]">
            {study.title}
          </h4>
          <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.55] tracking-tight text-foreground/65 sm:text-[16px]">
            {study.summary}
          </p>
        </div>
      </div>

      <dl className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
        <CaseStudyBlock label="Challenge" body={study.challenge} />
        <CaseStudyBlock label="Approach" body={study.approach} />
        <CaseStudyBlock label="Outcome" body={study.outcome} />
      </dl>
    </li>
  );
}

function CaseStudyBlock({
  label,
  body,
}: {
  label: string;
  body: string;
}): ReactNode {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] font-medium uppercase tracking-widest text-foreground/45">
        {label}
      </dt>
      <dd className="mt-2 text-[15px] leading-[1.6] tracking-tight text-foreground/80 sm:text-[16px]">
        {body}
      </dd>
    </div>
  );
}

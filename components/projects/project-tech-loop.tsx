"use client";

import { useMemo, type ComponentType, type ReactNode } from "react";

import LogoLoop from "@/components/LogoLoop";
import { getTechSvgUrl } from "@/lib/tech-logos";
import type { TechItem } from "@/lib/projects-types";

type LogoLoopItem = {
  src?: string;
  alt?: string;
  title?: string;
  node?: ReactNode;
  ariaLabel?: string;
  href?: string;
};

type LogoLoopProps = {
  logos: LogoLoopItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
};

const Loop = LogoLoop as ComponentType<LogoLoopProps>;

function TechPill({ label }: { label: string }): ReactNode {
  return (
    <span className="inline-flex h-[var(--logoloop-logoHeight)] items-center rounded-full border border-foreground/10 bg-background px-3 text-[13px] font-medium tracking-tight text-foreground/80">
      {label}
    </span>
  );
}

function buildLogos(items: TechItem[]): LogoLoopItem[] {
  return items.map(({ name, logoUrl }) => {
    const src = logoUrl?.trim() || getTechSvgUrl(name);
    if (src) {
      return { src, alt: name, title: name };
    }
    return {
      node: <TechPill label={name} />,
      ariaLabel: name,
    };
  });
}

type ProjectTechLoopProps = {
  techNames?: string[];
  techStack?: TechItem[];
  projectTitle?: string;
};

export function ProjectTechLoop({
  techNames,
  techStack,
  projectTitle,
}: ProjectTechLoopProps): ReactNode {
  const items = useMemo((): TechItem[] => {
    if (techStack && techStack.length > 0) return techStack;
    return (techNames ?? []).map((name) => ({ name }));
  }, [techNames, techStack]);

  const logos = useMemo(() => buildLogos(items), [items]);

  if (items.length === 0) return null;

  return (
    <Loop
      logos={logos}
      speed={60}
      direction="left"
      logoHeight={28}
      gap={32}
      pauseOnHover
      fadeOut
      fadeOutColor="var(--tech-loop-fade, var(--background))"
      scaleOnHover
      ariaLabel={
        projectTitle
          ? `Tech stack for ${projectTitle}`
          : "Project tech stack"
      }
      className="py-1"
    />
  );
}

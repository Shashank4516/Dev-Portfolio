"use client";

import Image from "next/image";
import { useMemo, type ReactNode } from "react";

import { getTechLogoImageClass, getTechLogoUrl } from "@/lib/tech-logos";
import type { TechItem } from "@/lib/projects-types";

const CARD_SIZE = 44;
const ICON_SIZE = 22;

function dedupeTechItems(items: TechItem[]): TechItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.name.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function TechIcon({ item, src }: { item: TechItem; src: string | null }): ReactNode {
  const isSvg =
    src?.endsWith(".svg") ||
    src?.includes("svgl.app") ||
    src?.includes("simpleicons.org") ||
    src?.startsWith("data:image/svg");
  const imageClass = [
    "h-[22px] w-auto max-w-full object-contain",
    getTechLogoImageClass(item.name),
  ]
    .filter(Boolean)
    .join(" ");

  if (src) {
    if (isSvg) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={ICON_SIZE}
          height={ICON_SIZE}
          className={imageClass}
          draggable={false}
        />
      );
    }
    return (
      <Image
        src={src}
        alt=""
        width={ICON_SIZE}
        height={ICON_SIZE}
        className={imageClass}
        draggable={false}
      />
    );
  }

  return (
    <span
      aria-hidden
      className="text-foreground/50 flex h-[22px] w-[22px] items-center justify-center rounded-md border border-foreground/10 text-[10px] font-semibold"
    >
      {item.name.charAt(0)}
    </span>
  );
}

function TechStackCard({ item }: { item: TechItem }): ReactNode {
  const src = item.logoUrl?.trim() || getTechLogoUrl(item.name);

  return (
    <li
      title={item.name}
      className="group grid h-11 shrink-0 cursor-default grid-cols-[44px_0fr] overflow-hidden rounded-lg border border-dashed border-foreground/20 bg-background shadow-sm transition-[grid-template-columns,box-shadow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:grid-cols-[44px_1fr] hover:border-foreground/30 hover:bg-muted hover:shadow-md motion-reduce:grid-cols-[44px_1fr] dark:bg-background dark:hover:bg-muted"
      style={{ height: CARD_SIZE }}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: CARD_SIZE, height: CARD_SIZE }}
      >
        <TechIcon item={item} src={src} />
      </div>
      <span className="text-foreground flex min-w-0 items-center overflow-hidden whitespace-nowrap pl-0 pr-0 text-[12px] font-medium tracking-tight opacity-0 transition-[opacity,padding-left,padding-right] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-0 group-hover:pl-2 group-hover:pr-2.5 group-hover:opacity-100 group-hover:delay-100 motion-reduce:pl-2 motion-reduce:pr-2.5 motion-reduce:opacity-100">
        {item.name}
      </span>
    </li>
  );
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
    const raw =
      techStack && techStack.length > 0
        ? techStack
        : (techNames ?? []).map((name) => ({ name }));
    return dedupeTechItems(raw);
  }, [techNames, techStack]);

  if (items.length === 0) return null;

  return (
    <ul
      role="list"
      aria-label={
        projectTitle
          ? `Tech stack for ${projectTitle}`
          : "Project tech stack"
      }
      className="flex flex-wrap gap-2 sm:gap-2.5"
    >
      {items.map((item) => (
        <TechStackCard key={item.name} item={item} />
      ))}
    </ul>
  );
}

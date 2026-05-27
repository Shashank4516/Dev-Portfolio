"use client";

import { ArrowRight, Package } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ComponentRecord } from "@/lib/components-data";

import { ComponentLivePreview } from "./component-live-preview";

type ComponentCardProps = {
  component: ComponentRecord;
  index: number;
};

export function ComponentCard({
  component,
  index,
}: ComponentCardProps): ReactNode {
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center justify-between gap-2.5 px-1 pt-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
              <Package
                className="h-3.5 w-3.5 text-foreground"
                aria-hidden="true"
              />
            </span>
            <span className="truncate text-sm font-medium tracking-tight text-foreground">
              {component.category}
            </span>
          </div>
          <span className="shrink-0 rounded-lg border border-foreground/8 bg-foreground/5 px-2 py-0.5 text-[11px] font-medium tracking-tight text-foreground/55">
            Live
          </span>
        </header>

        <div
          className="component-card__preview ring-foreground/5 relative h-52 w-full overflow-hidden rounded-2xl ring-1 sm:h-72 md:h-80"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <ComponentLivePreview slug={component.slug} variant="embed" />
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {component.tagline}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {component.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 px-1 pb-2">
          <p className="text-[12px] tracking-tight text-foreground/50">
            {component.meta}
          </p>
          <Link
            href={`/components/${component.slug}`}
            className="focus-ring group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-foreground/8 bg-background px-3 py-1.5 text-[12px] font-medium tracking-tight text-foreground/70 transition-colors hover:border-foreground/15 hover:text-foreground"
          >
            Install guide
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </FadeIn>
  );
}

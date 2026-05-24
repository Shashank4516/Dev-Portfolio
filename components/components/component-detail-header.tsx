import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ComponentRecord } from "@/lib/components-data";

type ComponentDetailHeaderProps = {
  component: ComponentRecord;
};

export function ComponentDetailHeader({
  component,
}: ComponentDetailHeaderProps): ReactNode {
  return (
    <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-10 sm:px-10 sm:pt-100 sm:pb-14">
      <FadeIn className="flex flex-col items-center gap-5 text-center">
        <p className="text-[13px] font-medium uppercase tracking-widest text-foreground/45">
          {component.category}
        </p>
        <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
          {component.title}
        </h1>
        <p className="max-w-[40ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
          {component.tagline}
        </p>
        <p className="text-[14px] tracking-tight text-foreground/45">
          {component.meta}
        </p>
      </FadeIn>
    </section>
  );
}

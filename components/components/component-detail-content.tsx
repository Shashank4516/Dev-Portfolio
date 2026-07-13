import { Suspense, type ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ComponentRecord } from "@/lib/components-data";
import { ComponentDetailInstallSection } from "@/components/components/component-detail-install-section";

import { ComponentLivePreview } from "./component-live-preview";

type ComponentDetailContentProps = {
  component: ComponentRecord;
};

export async function ComponentDetailContent({
  component,
}: ComponentDetailContentProps): Promise<ReactNode> {
  return (
    <div className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
      <FadeIn>
        <section className="w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
            Live preview
          </h2>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-normal tracking-tight text-foreground/60 sm:text-[16px]">
            Interact with the component below — same behavior as on the About
            page.
          </p>
          <div className="relative mt-8 h-52 w-full overflow-hidden rounded-2xl sm:h-72 md:h-80">
            <ComponentLivePreview slug={component.slug} />
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.08}>
        <section className="mt-8 w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
            Summary
          </h2>
          <p className="mt-6 max-w-[72ch] text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
            {component.summary}
          </p>

          {component.highlights.length > 0 ? (
            <ul className="mt-8 flex max-w-[72ch] flex-col gap-3">
              {component.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[15px] leading-normal tracking-tight text-foreground/80 sm:text-[16px]"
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
        </section>
      </FadeIn>

      <FadeIn delay={0.12}>
        <Suspense
          fallback={
            <section className="mt-8 w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
              <div>
                <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
                  Add to your project
                </h2>
                <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.55] tracking-tight text-foreground/60 sm:text-[16px]">
                  Loading install instructions…
                </p>
              </div>
              <div className="mt-10 h-48 w-full rounded-3xl border border-foreground/8 bg-background/40" />
            </section>
          }
        >
          <ComponentDetailInstallSection component={component} />
        </Suspense>
      </FadeIn>
    </div>
  );
}

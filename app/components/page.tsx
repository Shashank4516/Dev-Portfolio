import { ComponentsGrid } from "@/components/components/components-grid";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Components",
  description:
    "Open React UI components by Shashank — GSAP animations, Motion interactions, WebGL effects, and more. Preview live and install via CLI.",
  path: "/components",
});

export default function ComponentsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
            Components
          </h1>
          <p className="max-w-[38ch] text-[20px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px]">
           Try each one live. Take the code. Make it yours.
          </p>
        </FadeIn>
      </section>
      <ComponentsGrid />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

export default function ComponentNotFound(): ReactNode {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[60vh] w-full max-w-160 flex-col items-center justify-center px-6 pt-40 text-center sm:px-10"
    >
      <FadeIn>
        <h1 className="font-serif text-[2rem] font-medium tracking-tight text-foreground sm:text-[2.5rem]">
          Component not found
        </h1>
        <p className="mt-4 text-[17px] tracking-tight text-foreground/65">
          That component doesn&rsquo;t exist or may have moved.
        </p>
        <Link
          href="/components"
          className="focus-ring mt-8 inline-flex rounded-xl border border-foreground/8 bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
        >
          Back to components
        </Link>
      </FadeIn>
    </main>
  );
}

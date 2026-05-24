"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const Stack = dynamic(
  () =>
    import("@/components/about/stack").then((mod) => ({
      default: mod.Stack,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-52 items-center justify-center sm:h-72 md:h-80">
        <p className="text-sm tracking-tight text-foreground/50">
          Loading preview…
        </p>
      </div>
    ),
  }
);

const TextInvert = dynamic(
  () =>
    import("@/components/about/text-invert").then((mod) => ({
      default: mod.TextInvert,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-52 items-center justify-center sm:h-72 md:h-80">
        <p className="text-sm tracking-tight text-foreground/50">
          Loading preview…
        </p>
      </div>
    ),
  }
);

type ComponentLivePreviewProps = {
  slug: string;
  /** Card embed: hide duplicate headings, keep physics area interactive */
  variant?: "default" | "embed";
};

export function ComponentLivePreview({
  slug,
  variant = "default",
}: ComponentLivePreviewProps): ReactNode {
  const embed = variant === "embed";

  switch (slug) {
    case "stack":
      return (
        <Stack
          showHeading={!embed}
          embed={embed}
          size={embed ? "embed" : "wide"}
        />
      );
    case "text-invert":
      return (
        <TextInvert
          showHeading={!embed}
          embed={embed}
          size={embed ? "embed" : "wide"}
        />
      );
    default:
      return (
        <p className="py-12 text-center text-sm tracking-tight text-foreground/50">
          Preview unavailable for this component.
        </p>
      );
  }
}

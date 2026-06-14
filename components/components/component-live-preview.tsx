"use client";

import dynamic from "next/dynamic";
import { RotateCcw } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";

const CustomerStats = dynamic(
  () =>
    import("@/components/components/customer-stats").then((mod) => ({
      default: mod.CustomerStats,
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

const ProjectTechLoop = dynamic(
  () =>
    import("@/components/projects/project-tech-loop").then((mod) => ({
      default: mod.ProjectTechLoop,
    })),
  { ssr: false }
);

const PortraitMorph = dynamic(
  () =>
    import("@/components/hero/portrait-morph").then((mod) => ({
      default: mod.PortraitMorph,
    })),
  { ssr: false }
);

const ContactButton = dynamic(
  () =>
    import("@/components/contact/contact-button").then((mod) => ({
      default: mod.ContactButton,
    })),
  { ssr: false }
);

const LetterSwap = dynamic(
  () =>
    import("@/components/ui/letter-swap").then((mod) => ({
      default: mod.LetterSwap,
    })),
  { ssr: false }
);

const InfinityCardSwap = dynamic(
  () =>
    import("@/components/components/infinity-card-swap").then((mod) => ({
      default: mod.InfinityCardSwap,
    })),
  { ssr: false }
);

const DEMO_TECH_NAMES = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Figma",
] as const;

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
  const [refreshKey, setRefreshKey] = useState(0);
  const canReplay = slug === "customer-stats";

  const handleReplay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setRefreshKey((k) => k + 1);
  }, []);

  const preview = renderPreview(slug, embed);

  return (
    <div className="relative h-full w-full">
      {canReplay ? (
        <button
          type="button"
          onClick={handleReplay}
          onPointerDown={(e) => e.stopPropagation()}
          className={[
            "focus-ring absolute z-10 inline-flex cursor-pointer items-center justify-center rounded-lg border border-foreground/10 bg-background/90 text-foreground/70 shadow-sm backdrop-blur-sm transition-colors hover:border-foreground/15 hover:text-foreground",
            embed ? "top-2 right-2 h-7 w-7" : "top-3 right-3 h-8 w-8",
          ].join(" ")}
          aria-label="Replay animation"
          title="Replay animation"
        >
          <RotateCcw
            className={embed ? "h-3.5 w-3.5" : "h-4 w-4"}
            aria-hidden="true"
          />
        </button>
      ) : null}
      <div key={refreshKey} className="h-full w-full">
        {preview}
      </div>
    </div>
  );
}

function renderPreview(slug: string, embed: boolean): ReactNode {
  switch (slug) {
    case "customer-stats":
      return (
        <div className="grid! h-full w-full place-items-center">
          <CustomerStats />
        </div>
      );
    case "stack":
      return (
        <div className="h-full w-full">
          <Stack showHeading={!embed} embed size="embed" />
        </div>
      );
    case "text-invert":
      return (
        <div className="h-full w-full">
          <TextInvert showHeading={!embed} embed size="embed" />
        </div>
      );
    case "tech-loop":
      return (
        <div className="grid h-full w-full place-items-center px-4">
          <ProjectTechLoop techNames={[...DEMO_TECH_NAMES]} />
        </div>
      );
    case "portrait-morph":
      return (
        <div className="grid h-full w-full place-items-center p-4">
          <div className="aspect-square h-full max-h-full w-auto max-w-full overflow-hidden rounded-2xl border border-foreground/8">
            <PortraitMorph
              srcA="/portrait.png"
              srcB="/portrait-hover.png"
              alt="Portrait morph demo"
            />
          </div>
        </div>
      );
    case "contact-button":
      return (
        <div className="grid h-full w-full place-items-center">
          <ContactButton email="hello@example.com" />
        </div>
      );
    case "letter-swap":
      return (
        <div className="grid h-full w-full place-items-center px-6">
          <LetterSwap
            text="Hover me"
            swapText="Hove me"
            className="font-serif text-[2.25rem] font-medium tracking-tight text-foreground sm:text-[2.75rem]"
            frontClassName="text-foreground"
            backClassName="text-foreground/75"
          />
        </div>
      );
    case "infinity-card-swap":
      return (
        <div className="grid h-full w-full place-items-center px-6">
          <InfinityCardSwap />
        </div>
      );
    default:
      return (
        <p className="py-12 text-center text-sm tracking-tight text-foreground/50">
          Preview unavailable for this component.
        </p>
      );
  }
}

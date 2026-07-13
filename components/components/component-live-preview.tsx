"use client";

import { RotateCcw } from "lucide-react";
import {
  lazy,
  Suspense,
  useCallback,
  useMemo,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";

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

  const Preview = useMemo(() => getPreviewComponent(slug), [slug]);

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
        <Suspense fallback={<PreviewFallback />}>
          <Preview embed={embed} />
        </Suspense>
      </div>
    </div>
  );
}

type PreviewProps = {
  embed: boolean;
};

const previewCache = new Map<string, ComponentType<PreviewProps>>();

function getPreviewComponent(slug: string): ComponentType<PreviewProps> {
  const cached = previewCache.get(slug);
  if (cached) return cached;

  let PreviewImpl: ComponentType<PreviewProps>;

  switch (slug) {
    case "customer-stats": {
      const Lazy = lazy(() => import("./previews/customer-stats-preview"));
      PreviewImpl = function CustomerStatsPreview() {
        return (
          <div className="grid! h-full w-full place-items-center">
            <Lazy />
          </div>
        );
      };
      break;
    }
    case "stack": {
      const Lazy = lazy(() => import("./previews/stack-preview"));
      PreviewImpl = function StackPreview({ embed }) {
        return (
          <div className="h-full w-full">
            <Lazy showHeading={!embed} embed size="embed" />
          </div>
        );
      };
      break;
    }
    case "text-invert": {
      const Lazy = lazy(() => import("./previews/text-invert-preview"));
      PreviewImpl = function TextInvertPreview({ embed }) {
        return (
          <div className="h-full w-full">
            <Lazy showHeading={!embed} embed size="embed" />
          </div>
        );
      };
      break;
    }
    case "tech-loop": {
      const Lazy = lazy(() => import("./previews/project-tech-loop-preview"));
      PreviewImpl = function TechLoopPreview() {
        return (
          <div className="grid h-full w-full place-items-center px-4">
            <Lazy techNames={[...DEMO_TECH_NAMES]} />
          </div>
        );
      };
      break;
    }
    case "portrait-morph": {
      const Lazy = lazy(() => import("./previews/portrait-morph-preview"));
      PreviewImpl = function PortraitMorphPreview() {
        return (
          <div className="grid h-full w-full place-items-center p-4">
            <div className="aspect-square h-full max-h-full w-auto max-w-full overflow-hidden rounded-2xl border border-foreground/8">
              <Lazy
                srcA="/portrait.png"
                srcB="/portrait-hover.png"
                alt="Portrait morph demo"
              />
            </div>
          </div>
        );
      };
      break;
    }
    case "contact-button": {
      const Lazy = lazy(() => import("./previews/contact-button-preview"));
      PreviewImpl = function ContactButtonPreview() {
        return (
          <div className="grid h-full w-full place-items-center">
            <Lazy />
          </div>
        );
      };
      break;
    }
    case "letter-swap": {
      const Lazy = lazy(() => import("./previews/letter-swap-preview"));
      PreviewImpl = function LetterSwapPreview() {
        return (
          <div className="grid h-full w-full place-items-center px-6">
            <Lazy
              text="Hover me"
              swapText="Hello!"
              className="font-serif text-[2.25rem] font-medium tracking-tight text-foreground sm:text-[2.75rem]"
              frontClassName="text-foreground"
              backClassName="text-foreground/75"
            />
          </div>
        );
      };
      break;
    }
    case "infinity-card-swap": {
      const Lazy = lazy(() => import("./previews/infinity-card-swap-preview"));
      PreviewImpl = function InfinityCardSwapPreview() {
        return (
          <div className="grid h-full w-full place-items-center px-6">
            <Lazy />
          </div>
        );
      };
      break;
    }
    default: {
      PreviewImpl = function UnavailablePreview() {
        return (
          <p className="py-12 text-center text-sm tracking-tight text-foreground/50">
            Preview unavailable for this component.
          </p>
        );
      };
      break;
    }
  }

  previewCache.set(slug, PreviewImpl);
  return PreviewImpl;
}

function PreviewFallback(): ReactNode {
  return (
    <div className="flex h-52 items-center justify-center sm:h-72 md:h-80">
      <p className="text-sm tracking-tight text-foreground/50">
        Loading preview…
      </p>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { ComponentLivePreview } from "./component-live-preview";

type ComponentLazyPreviewProps = {
  slug: string;
};

export function ComponentLazyPreview({
  slug,
}: ComponentLazyPreviewProps): ReactNode {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return (
    <div ref={rootRef} className="h-full w-full">
      {mounted ? (
        <ComponentLivePreview slug={slug} variant="embed" />
      ) : (
        <div className="bg-foreground/2 dark:bg-foreground/5 flex h-full w-full items-center justify-center">
          <p className="text-sm tracking-tight text-foreground/45">Preview</p>
        </div>
      )}
    </div>
  );
}

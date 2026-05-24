"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";

import type { ProjectImage } from "@/lib/projects-data";

const SWIPE_THRESHOLD_PX = 48;
const SWIPE_RATIO = 0.18;

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

type ProjectCardGalleryProps = {
  images: ProjectImage[];
  aspectRatio: number;
  priority?: boolean;
  projectTitle: string;
};

export function ProjectCardGallery({
  images,
  aspectRatio,
  priority = false,
  projectTitle,
}: ProjectCardGalleryProps): ReactNode {
  const mounted = useIsMounted();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startX = useRef(0);
  const startY = useRef(0);
  const dragAxisRef = useRef<"none" | "x" | "y">("none");
  const count = images.length;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + count) % count);
    },
    [count]
  );

  const dampenDrag = useCallback(
    (raw: number): number => {
      if (index === 0 && raw > 0) return raw * 0.35;
      if (index === count - 1 && raw < 0) return raw * 0.35;
      return raw;
    },
    [index, count]
  );

  const stopNav = (e: PointerEvent): void => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>): void => {
    if (count <= 1) return;
    stopNav(e);
    startX.current = e.clientX;
    startY.current = e.clientY;
    dragAxisRef.current = "none";
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (!isDragging || count <= 1) return;

    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;

    if (dragAxisRef.current === "none") {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      dragAxisRef.current =
        Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    if (dragAxisRef.current !== "x") return;

    stopNav(e);
    setDragOffset(dampenDrag(dx));
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>): void => {
    if (count <= 1) return;
    stopNav(e);
    setIsDragging(false);

    const axis = dragAxisRef.current;
    dragAxisRef.current = "none";

    const dx = e.clientX - startX.current;
    const width = viewportRef.current?.clientWidth ?? 0;
    const passedDistance =
      Math.abs(dx) >= SWIPE_THRESHOLD_PX ||
      (width > 0 && Math.abs(dx) >= width * SWIPE_RATIO);

    if (axis === "x" && passedDistance) {
      go(dx < 0 ? 1 : -1);
    } else if (axis === "none" && passedDistance) {
      go(dx < 0 ? 1 : -1);
    }

    setDragOffset(0);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onPointerCancel = (e: PointerEvent<HTMLDivElement>): void => {
    setIsDragging(false);
    setDragOffset(0);
    dragAxisRef.current = "none";
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (count === 0) return null;

  const hasMultiple = count > 1;
  const showCarouselUi = mounted && hasMultiple;

  const trackStyle = hasMultiple
    ? {
        transform: `translateX(calc(-${index * 100}% + ${dragOffset}px))`,
        transition: isDragging
          ? "none"
          : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
      }
    : undefined;

  return (
    <div
      ref={viewportRef}
      className={`project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1 ${
        showCarouselUi
          ? isDragging
            ? "cursor-grabbing touch-pan-y"
            : "cursor-grab touch-pan-y"
          : ""
      }`}
      style={{ aspectRatio }}
      {...(showCarouselUi
        ? {
            role: "region" as const,
            "aria-label": `${projectTitle} screenshots — swipe or drag left or right to browse`,
            "aria-roledescription": "carousel",
          }
        : {})}
      onPointerDown={showCarouselUi ? onPointerDown : undefined}
      onPointerMove={showCarouselUi ? onPointerMove : undefined}
      onPointerUp={showCarouselUi ? onPointerUp : undefined}
      onPointerCancel={showCarouselUi ? onPointerCancel : undefined}
    >
      <div className="project-card__image-inner relative h-full w-full select-none overflow-hidden">
        <div
          className={`flex h-full ${hasMultiple ? "project-card-gallery__track" : ""}`}
          style={trackStyle}
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              className="relative h-full w-full shrink-0 grow-0 basis-full"
              aria-hidden={hasMultiple ? i !== index : undefined}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                draggable={false}
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={priority && i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {showCarouselUi ? (
        <div
          className="pointer-events-none absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-foreground/8 bg-background/90 px-2 py-1.5 backdrop-blur-sm"
          aria-hidden="true"
        >
          {images.map((img, i) => (
            <span
              key={img.src}
              className="h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: i === index ? 16 : 6,
                backgroundColor:
                  i === index
                    ? "color-mix(in srgb, var(--foreground) 85%, transparent)"
                    : "color-mix(in srgb, var(--foreground) 28%, transparent)",
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

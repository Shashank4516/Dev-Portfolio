"use client";

import { motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";

import { CroppedProjectImage } from "@/components/projects/cropped-project-image";
import type { ProjectImage } from "@/lib/projects-data";
import { useReducedMotion } from "@/lib/motion";

const SWIPE_THRESHOLD_PX = 48;
const SWIPE_RATIO = 0.18;
/** Start warming hover backgrounds before the card enters the viewport */
const HOVER_PREFETCH_ROOT_MARGIN = "400px 0px";

const previewMotion = {
  ambient: {
    rest: { opacity: 0, scale: 1 },
    hover: { opacity: 1, scale: 1.05 },
  },
  frame: {
    rest: { height: "78%", y: 0, x: "-50%" },
    hover: { height: "72%", y: 4, x: "-50%" },
  },
} as const;

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function pickHoverBackground(images: ProjectImage[]): string | undefined {
  if (images.length === 0) return undefined;
  return images[1]?.src ?? images[0]?.src;
}

type ProjectCardGalleryProps = {
  images: ProjectImage[];
  backgroundImage?: string;
  hasPin?: boolean;
  priority?: boolean;
  projectTitle: string;
};

export function ProjectCardGallery({
  images,
  backgroundImage,
  hasPin = false,
  priority = false,
  projectTitle,
}: ProjectCardGalleryProps): ReactNode {
  const mounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [shouldLoadHoverImage, setShouldLoadHoverImage] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const dragAxisRef = useRef<"none" | "x" | "y">("none");
  const count = images.length;
  const hoverBackgroundSrc =
    backgroundImage ?? pickHoverBackground(images);

  const loadHoverImage = useCallback(() => {
    if (!hoverBackgroundSrc) return;
    setShouldLoadHoverImage(true);
  }, [hoverBackgroundSrc]);

  // Prefetch ambient hover art early so first hover isn't waiting on a cold fetch.
  // Priority cards warm on idle after mount; others when near the viewport.
  useEffect(() => {
    if (!hoverBackgroundSrc || shouldLoadHoverImage) return;

    let cancelled = false;

    const warm = (): void => {
      if (cancelled) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = hoverBackgroundSrc;
      setShouldLoadHoverImage(true);
    };

    if (priority) {
      type IdleWindow = Window & {
        requestIdleCallback?: (
          callback: IdleRequestCallback,
          options?: IdleRequestOptions
        ) => number;
        cancelIdleCallback?: (handle: number) => void;
      };
      const win = window as IdleWindow;
      if (typeof win.requestIdleCallback === "function") {
        const idleId = win.requestIdleCallback(warm, { timeout: 1200 });
        return () => {
          cancelled = true;
          win.cancelIdleCallback?.(idleId);
        };
      }
      const timeoutId = window.setTimeout(warm, 200);
      return () => {
        cancelled = true;
        window.clearTimeout(timeoutId);
      };
    }

    const el = viewportRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        warm();
        io.disconnect();
      },
      { rootMargin: HOVER_PREFETCH_ROOT_MARGIN }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [hoverBackgroundSrc, priority, shouldLoadHoverImage]);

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
    <motion.div
      ref={viewportRef}
      className={`project-card__preview group/preview relative flex w-full flex-col overflow-hidden rounded-2xl border border-foreground/8 bg-foreground/3 p-3.5 pb-0 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-foreground/12 hover:shadow-md sm:p-4 sm:pb-0 aspect-[1.25] sm:aspect-[1.4] ${
        showCarouselUi
          ? isDragging
            ? "cursor-grabbing touch-pan-y"
            : "cursor-grab touch-pan-y"
          : ""
      }`}
      initial="rest"
      {...(prefersReducedMotion || isDragging
        ? { animate: "rest" as const }
        : { whileHover: "hover" as const, animate: "rest" as const })}
      onMouseEnter={loadHoverImage}
      onFocus={loadHoverImage}
      onTouchStart={loadHoverImage}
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
      <div className="z-10 flex min-h-6 items-center justify-end">
        {hasPin ? (
          <div className="flex h-6 w-6 items-center justify-center rounded-md border border-foreground/10 bg-transparent text-foreground/45">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 17v5" />
              <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
            </svg>
          </div>
        ) : null}
      </div>

      {hoverBackgroundSrc ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: shouldLoadHoverImage
              ? `url("${hoverBackgroundSrc}")`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          variants={previewMotion.ambient}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      ) : null}

      <motion.div
        className="project-card__preview-frame absolute bottom-0 left-1/2 z-20 w-[85%] overflow-hidden rounded-t-[10px] border border-b-0 border-foreground/8 bg-background shadow-[0_-8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
        variants={previewMotion.frame}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <div
          className={`project-card__image-inner relative h-full w-full select-none overflow-hidden rounded-t-[9px] ${
            images.some((image) => image.fit === "contain")
              ? "bg-[#0a0a0a]"
              : ""
          }`}
        >
          <div
            className={`flex h-full ${hasMultiple ? "project-card-gallery__track" : ""}`}
            style={trackStyle}
          >
            {images.map((img, i) => (
              <div
                key={img.src}
                className={
                  img.fit === "contain"
                    ? "relative flex h-full w-full shrink-0 grow-0 basis-full items-center justify-center"
                    : "relative h-full w-full shrink-0 grow-0 basis-full"
                }
                aria-hidden={hasMultiple ? i !== index : undefined}
              >
                <CroppedProjectImage
                  image={img}
                  fill
                  draggable={false}
                  style={
                    img.fit === "contain"
                      ? { objectPosition: "center" }
                      : undefined
                  }
                  sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                  priority={priority && i === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {showCarouselUi ? (
        <div
          className="pointer-events-none absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-foreground/8 bg-background/90 px-2 py-1.5 backdrop-blur-sm"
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
    </motion.div>
  );
}

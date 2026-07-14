import { flushSync } from "react-dom";

type ThemeName = "light" | "dark";

type RunThemeTransitionOptions = {
  next: ThemeName;
  setTheme: (theme: ThemeName) => void;
  originX: number;
  originY: number;
};

function cleanupThemeAnim(root: HTMLElement): void {
  delete root.dataset.themeAnim;
}

function getRevealRadius(originX: number, originY: number): number {
  const viewportWidth = Math.max(
    window.innerWidth,
    document.documentElement.clientWidth
  );
  const viewportHeight = Math.max(
    window.innerHeight,
    document.documentElement.clientHeight
  );
  const distanceToFarthestCorner = Math.hypot(
    Math.max(originX, viewportWidth - originX),
    Math.max(originY, viewportHeight - originY)
  );
  const overscan = Math.max(
    64,
    Math.ceil(Math.max(viewportWidth, viewportHeight) * 0.08)
  );

  return Math.ceil(distanceToFarthestCorner + overscan);
}

export function runThemeTransition({
  next,
  setTheme,
  originX,
  originY,
}: RunThemeTransitionOptions): void {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const supportsViewTransitions =
    typeof document !== "undefined" &&
    typeof document.startViewTransition === "function";

  if (!supportsViewTransitions || prefersReducedMotion) {
    setTheme(next);
    return;
  }

  const root = document.documentElement;
  const endRadius = getRevealRadius(originX, originY);
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const duration = isCoarsePointer ? 420 : 560;

  root.dataset.themeAnim = "1";

  let cleaned = false;
  let cleanupTimer: number | undefined;
  const cleanup = (): void => {
    if (cleaned) return;
    cleaned = true;
    if (cleanupTimer) {
      window.clearTimeout(cleanupTimer);
    }
    cleanupThemeAnim(root);
  };

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      setTheme(next);
    });
  });

  transition.finished.finally(cleanup);
  cleanupTimer = window.setTimeout(cleanup, duration + 180);

  void transition.ready
    .then(() => {
      const reveal = root.animate(
        [
          {
            clipPath: `circle(0px at ${originX}px ${originY}px)`,
            offset: 0,
          },
          {
            clipPath: `circle(${endRadius}px at ${originX}px ${originY}px)`,
            offset: 0.92,
          },
          {
            clipPath: `circle(${endRadius}px at ${originX}px ${originY}px)`,
            offset: 1,
          },
        ],
        {
          duration,
          easing: "cubic-bezier(0.25, 1, 0.5, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );

      reveal.finished.finally(cleanup);
    })
    .catch(cleanup);
}

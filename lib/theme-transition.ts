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
  const endRadius = Math.hypot(
    Math.max(originX, window.innerWidth - originX),
    Math.max(originY, window.innerHeight - originY)
  );
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const duration = isCoarsePointer ? 450 : 700;

  root.dataset.themeAnim = "1";

  let cleaned = false;
  const cleanup = (): void => {
    if (cleaned) return;
    cleaned = true;
    cleanupThemeAnim(root);
  };

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      setTheme(next);
    });
  });

  transition.finished.finally(cleanup);
  window.setTimeout(cleanup, duration + 120);

  void transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${originX}px ${originY}px)`,
            `circle(${endRadius}px at ${originX}px ${originY}px)`,
          ],
        },
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(cleanup);
}

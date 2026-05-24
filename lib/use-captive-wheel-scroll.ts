import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";

type UseCaptiveWheelScrollOptions = {
  enabled?: boolean;
};

/**
 * When the pointer is over the stage, wheel events scroll the inner container
 * instead of the page (works alongside Lenis via data-lenis-prevent-wheel).
 */
export function useCaptiveWheelScroll(
  scrollRef: RefObject<HTMLDivElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  { enabled = true }: UseCaptiveWheelScrollOptions = {}
): void {
  useEffect(() => {
    if (!enabled) return;

    const scrollEl = scrollRef.current;
    const stageEl = stageRef.current;
    if (!scrollEl || !stageEl) return;

    const onWheel = (event: WheelEvent): void => {
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
      if (maxScroll <= 0) return;

      const { scrollTop, clientHeight } = scrollEl;
      const atTop = scrollTop <= 0;
      const atBottom = scrollTop + clientHeight >= scrollEl.scrollHeight - 1;
      const scrollingUp = event.deltaY < 0;
      const scrollingDown = event.deltaY > 0;

      if ((scrollingUp && atTop) || (scrollingDown && atBottom)) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const nextScroll = Math.max(
        0,
        Math.min(maxScroll, scrollTop + event.deltaY)
      );

      if (nextScroll === scrollTop) return;

      scrollEl.scrollTop = nextScroll;
      ScrollTrigger.update();
    };

    stageEl.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      stageEl.removeEventListener("wheel", onWheel);
    };
  }, [scrollRef, stageRef, enabled]);
}

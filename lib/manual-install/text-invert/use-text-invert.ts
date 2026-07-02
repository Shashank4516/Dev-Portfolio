import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { type RefObject } from "react";

import { textInvert, type TextInvertOptions } from "@/lib/text-invert";

gsap.registerPlugin(useGSAP);

export type UseTextInvertOptions = Omit<TextInvertOptions, "scope"> & {
  scopeRef: RefObject<Element | null>;
  /** Delay before init so fonts/layout are ready. Default 100ms. */
  delay?: number;
};

/**
 * React hook — attach `tp_text_invert` to your markup, pass a scope ref, scroll to animate.
 */
export function useTextInvert({
  scopeRef,
  delay = 100,
  scroller,
  selector,
}: UseTextInvertOptions): void {
  useGSAP(
    () => {
      let cleanup: (() => void) | undefined;
      const timer = window.setTimeout(() => {
        const scope = scopeRef.current;
        if (!scope) return;

        cleanup = textInvert({
          scope,
          ...(scroller !== undefined ? { scroller } : {}),
          ...(selector !== undefined ? { selector } : {}),
        });
      }, delay);

      return () => {
        window.clearTimeout(timer);
        cleanup?.();
      };
    },
    {
      scope: scopeRef as RefObject<HTMLElement>,
      dependencies: [delay, scroller, selector],
      revertOnUpdate: true,
    }
  );
}

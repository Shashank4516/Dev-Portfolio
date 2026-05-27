"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { useCaptiveWheelScroll } from "@/lib/use-captive-wheel-scroll";
import { textInvert } from "@/lib/text-invert";

gsap.registerPlugin(useGSAP);

type TextInvertSize = "default" | "wide" | "embed";

type TextInvertProps = {
  showHeading?: boolean;
  /** Fills a card preview — scrollable stage, no nested border */
  embed?: boolean;
  size?: TextInvertSize;
};

const STAGE_CLASS: Record<TextInvertSize, string> = {
  default:
    "border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative w-full overflow-hidden rounded-4xl border",
  wide: "bg-foreground/2 dark:bg-foreground/5 relative w-full overflow-hidden rounded-4xl",
  embed:
    "bg-foreground/2 dark:bg-foreground/5 relative h-full w-full overflow-hidden rounded-2xl",
};

const SCROLL_CLASS: Record<TextInvertSize, string> = {
  default:
    "text-invert-scroll text-invert-scroll--hidden relative h-52 overflow-y-auto sm:h-64",
  wide:
    "text-invert-scroll text-invert-scroll--hidden relative h-52 overflow-y-auto sm:h-72 md:h-80",
  embed:
    "text-invert-scroll text-invert-scroll--hidden relative h-full overflow-y-auto",
};

/** Fills the first viewport — blank + scroll hint before headline. */
const INTRO_CLASS: Record<TextInvertSize, string> = {
  default:
    "flex min-h-52 shrink-0 flex-col items-center justify-center gap-2 sm:min-h-64",
  wide: "flex min-h-52 shrink-0 flex-col items-center justify-center gap-2 sm:min-h-72 md:min-h-80",
  embed:
    "flex min-h-full shrink-0 flex-col items-center justify-center gap-2",
};

const SPACER_BOTTOM_CLASS = "h-48 shrink-0 sm:h-56";

function TextInvertScrollIntro({ size }: { size: TextInvertSize }): ReactNode {
  return (
    <div
      className={INTRO_CLASS[size]}
      aria-hidden="true"
    >
      <p className="text-foreground/60 text-[11px] font-semibold tracking-[0.18em] uppercase">
        Scroll down
      </p>
      <ChevronDown
        className="text-invert-scroll-intro-arrow text-foreground/65 h-5 w-5"
        strokeWidth={2.5}
      />
    </div>
  );
}

export function TextInvert({
  showHeading = true,
  embed = false,
  size: sizeProp,
}: TextInvertProps): ReactNode {
  const size: TextInvertSize = sizeProp ?? (embed ? "embed" : "default");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const useInternalScroller = embed || size === "default";

  useCaptiveWheelScroll(scrollRef, stageRef, { enabled: useInternalScroller });

  useGSAP(
    () => {
      let cleanup: (() => void) | undefined;
      const timer = window.setTimeout(() => {
        const root = rootRef.current;
        if (!root) return;

        cleanup = textInvert({
          scope: root,
          ...(useInternalScroller && scrollRef.current
            ? { scroller: scrollRef.current }
            : {}),
        });

        if (scrollRef.current) {
          scrollRef.current.scrollTop = 0;
        }
      }, 100);

      return () => {
        window.clearTimeout(timer);
        cleanup?.();
      };
    },
    { scope: rootRef, dependencies: [embed, size], revertOnUpdate: true }
  );

  const copy = (
    <div
      data-text-invert-copy
      className="text-invert-copy flex flex-col gap-4 px-6 sm:px-8"
    >
      <span className="tp-subtitle-text tp_text_invert text-[13px] font-medium tracking-[0.12em] uppercase">
        What we do
      </span>
      <h4 className="tp-section-title-90 tp_text_invert tp_fade_bottom font-serif text-[1.65rem] leading-[1.12] font-medium tracking-tight sm:text-[2rem] md:text-[2.35rem]">
        We tell visual stories through smooth motions{" "}
        <span>
          {" "}
          <br />
          &amp; fluid Website
        </span>
      </h4>
    </div>
    
  );

  return (
    <div
      ref={rootRef}
      className={
        embed ? "h-full w-full" : size === "wide" ? "w-full" : "flex flex-col gap-3"
      }
    >
      {showHeading ? (
        <div className="flex items-center gap-3">
          <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
            Text invert
          </h3>
        </div>
      ) : null}

      <div ref={stageRef} className={STAGE_CLASS[size]}>
        {useInternalScroller ? (
          <>
            <p className="sr-only">
              Hover this preview and scroll down with your mouse wheel to reveal
              the headline animation.
            </p>
            <div
              ref={scrollRef}
              className={SCROLL_CLASS[size]}
              data-lenis-prevent
              data-lenis-prevent-wheel
            >
              <TextInvertScrollIntro size={size} />
              {copy}
              <div aria-hidden="true" className={SPACER_BOTTOM_CLASS} />
            </div>
          </>
        ) : (
          <div className="py-16 sm:py-20">{copy}</div>
        )}
      </div>
    </div>
  );
}

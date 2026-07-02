import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SplitText } from "@/lib/split-text";

gsap.registerPlugin(ScrollTrigger);

export type TextInvertOptions = {
  /** Limit query to elements inside this root. */
  scope?: Element | undefined;
  /** Scroll container for embedded previews; defaults to viewport. */
  scroller?: Element | undefined;
  /** Selector for text elements. */
  selector?: string;
};

export type TextInvertCleanup = () => void;

function bindScrollerProxy(scroller: Element): void {
  if (!(scroller instanceof HTMLElement)) return;

  ScrollTrigger.scrollerProxy(scroller, {
    scrollTop(value) {
      if (arguments.length && value !== undefined) {
        scroller.scrollTop = value;
      }
      return scroller.scrollTop;
    },
    getBoundingClientRect() {
      return scroller.getBoundingClientRect();
    },
  });
}

function unbindScrollerProxy(scroller: Element): void {
  if (!(scroller instanceof HTMLElement)) return;
  ScrollTrigger.scrollerProxy(scroller, {});
}

export function textInvert(options: TextInvertOptions = {}): TextInvertCleanup {
  const { scope, scroller, selector = ".tp_text_invert" } = options;

  const root = scope ?? document;
  const elements = root.querySelectorAll<HTMLElement>(selector);

  if (!elements.length) {
    return () => undefined;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    return () => undefined;
  }

  if (scroller) {
    bindScrollerProxy(scroller);
  }

  const split = new SplitText(Array.from(elements), { type: "lines" });
  const triggers: ScrollTrigger[] = [];

  split.lines.forEach((line) => {
    const scrollTriggerVars: ScrollTrigger.Vars = {
      trigger: line,
      scrub: 1,
      start: "top 85%",
      end: "bottom center",
    };

    if (scroller) {
      scrollTriggerVars.scroller = scroller;
    }

    const tween = gsap.to(line, {
      backgroundPositionX: 0,
      ease: "none",
      scrollTrigger: scrollTriggerVars,
    });

    const st = tween.scrollTrigger;
    if (st) {
      triggers.push(st);
    }
  });

  ScrollTrigger.refresh();

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    split.revert();
    if (scroller) {
      unbindScrollerProxy(scroller);
    }
    ScrollTrigger.refresh();
  };
}

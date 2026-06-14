"use client";

import { motion } from "motion/react";
import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type LetterSwapProps = {
  text: string;
  swapText?: string;
  className?: string;
  frontClassName?: string;
  backClassName?: string;
  stagger?: number;
  duration?: number;
};

function resolveSwapChars(text: string, swapText: string): string[] {
  const source = Array.from(swapText);
  return Array.from(text).map(
    (_, i) => source[i] ?? source.at(-1) ?? ""
  );
}

export function LetterSwap({
  text,
  swapText = text,
  className,
  frontClassName,
  backClassName,
  stagger = 0.035,
  duration = 0.58,
}: LetterSwapProps): ReactNode {
  const [active, setActive] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const chars = useMemo(() => Array.from(text), [text]);
  const swapChars = useMemo(
    () => resolveSwapChars(text, swapText),
    [text, swapText]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const activate = (): void => {
    setHasInteracted(true);
    setActive(true);
  };
  const deactivate = (): void => setActive(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setHasInteracted(true);
      setActive((v) => !v);
    }
  };

  return (
    <span
      className={[
        "inline cursor-default select-none align-baseline",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseEnter={activate}
      onMouseLeave={deactivate}
      onFocus={activate}
      onBlur={deactivate}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="text"
      aria-label={text}
    >
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, index) => {
          if (char === " ") {
            return (
              <span
                key={`space-${index}`}
                className="inline-block w-[0.28em]"
              />
            );
          }

          // Stagger: left to right on enter, right to left on leave.
          const delay = hasInteracted
            ? active
              ? index * stagger
              : (chars.length - 1 - index) * stagger
            : 0;

          const frontAnimate = reducedMotion
            ? { opacity: active ? 0 : 1 }
            : active
            ? {
                opacity: [1, 0],
                rotateX: [0, -18],
                scale: [1, 0.82],
                z: [0, -90],
                y: [0, 6],
                filter: ["blur(0px)", "blur(10px)"],
              }
            : hasInteracted
            ? {
                opacity: [0, 1],
                rotateX: [-18, 0],
                scale: [0.82, 1],
                z: [-90, 0],
                y: [6, 0],
                filter: ["blur(10px)", "blur(0px)"],
              }
            : { opacity: 1, rotateX: 0, scale: 1, z: 0, y: 0 };

          const backAnimate = reducedMotion
            ? { opacity: active ? 1 : 0 }
            : active
            ? {
                opacity: [0, 1],
                rotateX: [18, 0],
                scale: [0.82, 1],
                z: [-90, 0],
                y: [-6, 0],
                filter: ["blur(10px)", "blur(0px)"],
              }
            : hasInteracted
            ? {
                opacity: [1, 0],
                rotateX: [0, 18],
                scale: [1, 0.82],
                z: [0, -90],
                y: [0, -6],
                filter: ["blur(0px)", "blur(10px)"],
              }
            : { opacity: 0, rotateX: 18, scale: 0.82, z: -90, y: -6 };

          const transition = {
            duration: reducedMotion ? 0 : duration,
            delay: reducedMotion ? 0 : delay,
            ease: EASE,
          };

          return (
            <span
              key={`${char}-${index}`}
              className="relative inline-block align-middle"
              style={{ perspective: "900px", transformStyle: "preserve-3d" }}
            >
              {/* Invisible spacer gives the cell its natural width. */}
              <span className="invisible inline-block" aria-hidden="true">
                {char}
              </span>

              <motion.span
                className={[
                  "absolute inset-0 flex items-center justify-center will-change-transform",
                  frontClassName,
                ]
                  .filter(Boolean)
                  .join(" ")}
                initial={{
                  opacity: 1,
                  rotateX: 0,
                  scale: 1,
                  z: 0,
                  y: 0,
                  filter: "blur(0px)",
                }}
                animate={frontAnimate}
                transition={transition}
                style={{
                  transformOrigin: "center center",
                  transformStyle: "preserve-3d",
                }}
              >
                {char}
              </motion.span>

              <motion.span
                className={[
                  "absolute inset-0 flex items-center justify-center will-change-transform",
                  backClassName,
                ]
                  .filter(Boolean)
                  .join(" ")}
                initial={{
                  opacity: 0,
                  rotateX: 18,
                  scale: 0.82,
                  z: -90,
                  y: -6,
                  filter: "blur(10px)",
                }}
                animate={backAnimate}
                transition={transition}
                style={{
                  transformOrigin: "center center",
                  transformStyle: "preserve-3d",
                }}
              >
                {swapChars[index]}
              </motion.span>
            </span>
          );
        })}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

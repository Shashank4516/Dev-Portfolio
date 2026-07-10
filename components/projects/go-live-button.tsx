"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/lib/motion";

/** Matches Arc `btnAnimSlideRightUp` — cubic-bezier(0.23, 0.65, 0.74, 1.09) */
const SLIDE_EASE = [0.23, 0.65, 0.74, 1.09] as const;
const SLIDE_DURATION = 0.6;

const buttonVariants = {
  rest: {},
  hover: {},
};

/** Port of Arc Featured Projects `btnAnimSlideRightUp` keyframes */
const arrowSlideVariants: Variants = {
  rest: { x: "0%", y: "0%", opacity: 1 },
  hover: {
    x: ["0%", "100%", "100%", "-100%", "-100%", "0%"],
    y: ["0%", "-100%", "-100%", "100%", "100%", "0%"],
    opacity: [1, 1, 0, 0, 1, 1],
    transition: {
      duration: SLIDE_DURATION,
      ease: SLIDE_EASE,
      times: [0, 0.5, 0.51, 0.52, 0.53, 1],
    },
  },
};

type GoLiveButtonProps = {
  url: string;
  size?: "default" | "sm";
};

export function GoLiveButton({
  url,
  size = "default",
}: GoLiveButtonProps): ReactNode {
  const isSmall = size === "sm";
  const prefersReducedMotion = useReducedMotion();
  const iconBox = isSmall ? 18 : 22;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variants={buttonVariants}
      initial="rest"
      {...(prefersReducedMotion
        ? {}
        : { whileHover: "hover", whileFocusVisible: "hover" })}
      className={[
        "focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-foreground/8 bg-background font-medium tracking-tight text-foreground shadow-sm transition-colors hover:bg-foreground/5",
        isSmall
          ? "gap-2 px-3.5 py-2 text-[13px] sm:px-4"
          : "gap-2 px-4 py-2.5 text-sm sm:px-5",
      ].join(" ")}
      aria-label="Open live project in a new tab"
      onClick={(e) => e.stopPropagation()}
    >
      Go live
      <span
        className="inline-flex shrink-0 items-center justify-center overflow-hidden text-foreground/70"
        style={{ width: iconBox, height: iconBox }}
        aria-hidden="true"
      >
        <motion.span
          className="inline-flex origin-center scale-[0.78] will-change-transform"
          variants={arrowSlideVariants}
        >
          <ArrowUpRight
            style={{ width: iconBox, height: iconBox }}
            strokeWidth={2.25}
          />
        </motion.span>
      </span>
    </motion.a>
  );
}

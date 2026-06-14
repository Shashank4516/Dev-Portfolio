"use client";

import { LetterSwap } from "@/components/ui/letter-swap";
import type { ReactNode } from "react";

export function AboutIntroHeading(): ReactNode {
  return (
    <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
      Hello! I&rsquo;m{" "}
      <LetterSwap
        text="Shashank"
        swapText="Shashank"
        className="border-b border-foreground/30 pb-0.5"
        frontClassName="text-foreground"
        backClassName="italic text-foreground/85"
      />
      .
    </h1>
  );
}

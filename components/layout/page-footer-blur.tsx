"use client";

import GradualBlur from "@/components/GradualBlur";
import type { ReactNode } from "react";

export function PageFooterBlur(): ReactNode {
  return (
    <GradualBlur
      preset="page-footer"
      height="5.5rem"
      strength={1.5}
      curve="ease-out"
      style={{ bottom: "-0.75rem" }}
    />
  );
}

"use client";

import type { ReactNode } from "react";

import { ShaderFlow, type ShaderFlowProps } from "./shader-flow";

type SectionShaderBackdropProps = {
  className?: string;
} & Pick<
  ShaderFlowProps,
  | "flowSpeed"
  | "iterations"
  | "scale"
  | "brightness"
  | "colorLowA"
  | "colorHighA"
  | "fadeRx"
  | "fadeRy"
  | "fadeCx"
  | "fadeCy"
>;

export function SectionShaderBackdrop({
  className,
  ...shaderProps
}: SectionShaderBackdropProps): ReactNode {
  return (
    <div className={className}>
      <div className="absolute inset-0 opacity-50 sm:opacity-100">
        <ShaderFlow
          brightness={3}
          iterations={10}
          flowSpeed={[0, 0.1]}
          fadeRx={100}
          {...shaderProps}
        />
      </div>
    </div>
  );
}

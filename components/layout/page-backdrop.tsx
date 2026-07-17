import type { ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

export function PageBackdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-90 md:opacity-100"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 42%, transparent 88%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 42%, transparent 88%)",
        }}
      >
        <ShaderFlow
          className="absolute inset-0 h-full w-full"
          brightness={1.5}
          iterations={12}
          flowSpeed={[0.03, 0.1]}
          scale={5}
          colorLowA={[0.36, 0.34, 0.62]}
          colorHighA={[0.90, 0.68, 0.62]}
          fadeRx={100}
          fadeRy={0.65}
          fadeCx={0.5}
          fadeCy={0}
        />
      </div>
    </div>
  );
}

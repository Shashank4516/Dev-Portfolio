import type { ReactNode } from "react";

export function Experience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <p
            className="font-pixelette text-[3rem] leading-none tracking-tight text-foreground sm:text-[3.5rem]"
            aria-hidden="true"
          >
            404
          </p>
          <div className="flex flex-col gap-2">
            <p className="font-pixelette text-[15px] leading-snug tracking-wide text-foreground sm:text-[16px]">
              EXPERIENCE NOT FOUND
            </p>
            <p className="text-foreground/55 max-w-[32ch] text-[14px] leading-relaxed tracking-tight sm:text-[15px]">
              Nothing here yet — still building, still learning. Check back when
              someone hire me.
            </p>
          </div>
          <p className="font-pixelette text-foreground/35 mt-1 text-[11px] tracking-widest uppercase">
            err_exp_0x404
          </p>
        </div>
      </div>
    </div>
  );
}

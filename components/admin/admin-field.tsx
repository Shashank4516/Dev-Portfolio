import type { ReactNode } from "react";

type AdminFieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
};

export function AdminField({
  label,
  hint,
  children,
  className = "",
}: AdminFieldProps): ReactNode {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-sm font-medium tracking-tight text-foreground">
        {label}
      </span>
      {children}
      {hint ? (
        <span className="text-[13px] leading-snug tracking-tight text-foreground/50">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export const adminInputClassName =
  "w-full rounded-xl border border-foreground/10 bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/25 focus:ring-2 focus:ring-ring/30";

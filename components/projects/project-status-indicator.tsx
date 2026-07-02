import type { ReactNode } from "react";

import {
  PROJECT_STATUS_LABELS,
  type ProjectStatus,
} from "@/lib/projects-types";

type ProjectStatusIndicatorProps = {
  status?: ProjectStatus;
  showLabel?: boolean;
  className?: string;
  iconClassName?: string;
  variant?: "default" | "pill";
};

export function ProjectStatusIndicator({
  status = "live",
  showLabel = true,
  className = "",
  iconClassName,
  variant = "default",
}: ProjectStatusIndicatorProps): ReactNode {
  const label = PROJECT_STATUS_LABELS[status];

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 text-[11px] font-medium tracking-tight",
        variant === "pill"
          ? "rounded-full border border-foreground/8 bg-background px-3.5 py-1.5"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={`Project status: ${label}`}
      title={label}
    >
      <StatusMark
        status={status}
        {...(iconClassName ? { iconClassName } : {})}
      />
      {showLabel ? (
        <span className={labelClassName(status)}>{label}</span>
      ) : null}
    </span>
  );
}

function labelClassName(status: ProjectStatus): string {
  switch (status) {
    case "live":
      return "text-emerald-600 dark:text-emerald-400";
    case "building":
      return "text-red-600 dark:text-red-400";
    case "design-only":
      return "text-violet-600 dark:text-violet-400";
    default:
      return "text-foreground/55";
  }
}

function StatusMark({
  status,
  iconClassName,
}: {
  status: ProjectStatus;
  iconClassName?: string;
}): ReactNode {
  if (status === "live") {
    return (
      <span
        aria-hidden="true"
        className="relative inline-flex h-2 w-2 shrink-0"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
    );
  }

  if (status === "building") {
    return (
      <span
        aria-hidden="true"
        className="relative inline-flex h-2 w-2 shrink-0"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/35" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
      </span>
    );
  }

  if (status === "design-only") {
    return (
      <DesignOnlyIcon className={iconClassName ?? "h-3.5 w-3.5"} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center gap-0.5"
    >
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="inline-flex h-1 w-1 rounded-full bg-foreground/35"
        />
      ))}
    </span>
  );
}

export function DesignOnlyIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}): ReactNode {
  return (
    <span
      aria-hidden="true"
      className={[
        "inline-block shrink-0 bg-violet-600 dark:bg-violet-400",
        className,
      ].join(" ")}
      style={{
        maskImage: "url(/curve.png)",
        WebkitMaskImage: "url(/curve.png)",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

import {
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactElement } from "react";

import type { ProjectIconKey } from "./projects-types";

const PROJECT_ICONS: Record<
  Exclude<ProjectIconKey, "figma">,
  LucideIcon
> = {
  sparkles: Sparkles,
  compass: Compass,
  "line-chart": LineChart,
  wand: Wand2,
  layers: Layers,
  bot: Bot,
};

function FigmaIcon({
  className,
  "aria-hidden": ariaHidden = true,
}: {
  className?: string | undefined;
  "aria-hidden"?: boolean | undefined;
}): ReactElement {
  return (
    <Image
      src="/figma.svg"
      alt=""
      width={512}
      height={512}
      aria-hidden={ariaHidden}
      className={className ?? "h-4 w-4 object-contain"}
    />
  );
}

export function getProjectIcon(
  key: ProjectIconKey
): LucideIcon | null {
  if (key === "figma") return null;
  return PROJECT_ICONS[key];
}

export function ProjectIcon({
  icon,
  className,
  "aria-hidden": ariaHidden = true,
}: {
  icon: ProjectIconKey;
  className?: string;
  "aria-hidden"?: boolean;
}): ReactElement {
  if (icon === "figma") {
    return (
      <FigmaIcon
        {...(className !== undefined ? { className } : {})}
        aria-hidden={ariaHidden}
      />
    );
  }

  switch (icon) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden={ariaHidden} />;
    case "compass":
      return <Compass className={className} aria-hidden={ariaHidden} />;
    case "line-chart":
      return <LineChart className={className} aria-hidden={ariaHidden} />;
    case "wand":
      return <Wand2 className={className} aria-hidden={ariaHidden} />;
    case "layers":
      return <Layers className={className} aria-hidden={ariaHidden} />;
    case "bot":
      return <Bot className={className} aria-hidden={ariaHidden} />;
    default:
      return <Sparkles className={className} aria-hidden={ariaHidden} />;
  }
}

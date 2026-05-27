import {
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import type { ReactElement } from "react";

import type { ProjectIconKey } from "./projects-types";

const PROJECT_ICONS: Record<ProjectIconKey, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  "line-chart": LineChart,
  wand: Wand2,
  layers: Layers,
  bot: Bot,
};

export function getProjectIcon(key: ProjectIconKey): LucideIcon {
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
  }
}

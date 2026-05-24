import {
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
  type LucideIcon,
} from "lucide-react";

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

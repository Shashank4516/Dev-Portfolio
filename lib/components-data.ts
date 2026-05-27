export type ComponentDependency = {
  name: string;
  version: string;
  note?: string;
};

export type ComponentRecord = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  summary: string;
  previewImage: string;
  previewImageAlt: string;
  imageRatio: string;
  category: string;
  meta: string;
  highlights: string[];
  /** When published to npm; null means copy-from-repo for now */
  npmPackage: string | null;
  /** Peer dependency install command */
  npmInstall: string;
  /** Optional CLI add command (when npmPackage is set) */
  cliInstall?: string;
  /** Copy-from-repo instructions when not using the CLI */
  manualInstall?: string;
  dependencies: ComponentDependency[];
  usageCode: string;
  importPath: string;
  copyPaths: string[];
};

export const COMPONENTS: readonly ComponentRecord[] = [
  {
    id: "customer-stats",
    slug: "customer-stats",
    title: "Customer stats",
    tagline: "Avatar pill with animated counter",
    description:
      "Pixel-perfect stat pill from Figma — overlapping avatars + GSAP counter animation on scroll.",
    summary:
      "A compact, rounded stats badge built to match a Figma layout exactly: three overlapping customer avatars, a bold numeric count, and a supporting label. The count animates from 0 to its target value using GSAP + ScrollTrigger, respecting prefers-reduced-motion.",
    previewImage: "/components/customer-stats-preview.png",
    previewImageAlt:
      "Customer stats pill preview showing overlapping avatars and an animated number",
    imageRatio: "328 / 44",
    category: "Animation",
    meta: "Client · GSAP",
    highlights: [
      "Pixel-perfect spacing, radius, and typography from Figma",
      "GSAP tween updates formatted integer text",
      "ScrollTrigger runs once when entering view",
      "Respects prefers-reduced-motion",
    ],
    npmPackage: null,
    npmInstall: "npm install gsap @gsap/react",
    dependencies: [
      { name: "gsap", version: "^3.15.0" },
      { name: "@gsap/react", version: "^2.1.2", note: "useGSAP hook" },
    ],
    importPath: "@/components/components/customer-stats",
    copyPaths: [
      "components/components/customer-stats.tsx",
      "public/components/customer-stats/",
    ],
    manualInstall: `# Copy from this portfolio repo:

components/components/customer-stats.tsx  →  your-project/components/customer-stats.tsx
public/components/customer-stats/         →  your-project/public/components/customer-stats/

Then update the import path to match your alias (e.g. @/components/customer-stats).`,
    usageCode: `"use client";

import { CustomerStats } from "@/components/components/customer-stats";

export function HeroBadges() {
  return <CustomerStats value={38182} label="Happy Customers" />;
}`,
  },
  {
    id: "stack",
    slug: "stack",
    title: "Stack",
    tagline: "Physics-driven tech stack chips",
    description:
      "Draggable Matter.js pills that fall, collide, and reset — built for dark portfolios.",
    summary:
      "An interactive stack showcase where each technology appears as a branded pill. Users can drag chips around a bounded canvas; gravity and collisions are handled by Matter.js while DOM nodes stay in sync via requestAnimationFrame.",
    previewImage: "/components/stack-preview.png",
    previewImageAlt:
      "Stack component preview with draggable tech pills including React, Next.js, and Tailwind CSS",
    imageRatio: "16 / 10",
    category: "Interaction",
    meta: "Client · Matter.js",
    highlights: [
      "Matter.js physics with chamfered rectangular bodies",
      "Drag-and-drop via MouseConstraint with grab cursor states",
      "ResizeObserver keeps floor and walls aligned on layout changes",
      "Reset control re-mounts chips for a clean drop animation",
    ],
    npmPackage: null,
    npmInstall: "npm install matter-js",
    dependencies: [
      { name: "matter-js", version: "^0.20.0" },
      { name: "lucide-react", version: "^0.562.0", note: "reset icon" },
    ],
    importPath: "@/components/about/stack",
    copyPaths: ["components/about/stack.tsx"],
    manualInstall: `# Copy from this portfolio repo:

components/about/stack.tsx  →  your-project/components/stack.tsx

Align the import path with your tsconfig alias (e.g. @/components/stack).`,
    usageCode: `import { Stack } from "@/components/about/stack";

export default function AboutSection() {
  return (
    <section>
      <Stack />
    </section>
  );
}`,
  },
  {
    id: "text-invert",
    slug: "text-invert",
    title: "Text invert",
    tagline: "Scroll-driven headline color wipe",
    description:
      "GSAP ScrollTrigger scrubs a gradient across split lines — full opacity on scroll.",
    summary:
      "A scroll-linked text reveal where each line of a headline transitions from muted to full foreground color. Lines are split at runtime, animated with GSAP ScrollTrigger scrub, and styled with background-clip text gradients that adapt to light and dark themes.",
    previewImage: "/components/text-invert-preview.png",
    previewImageAlt:
      "Text invert component preview showing a headline with scroll-driven opacity wipe",
    imageRatio: "16 / 10",
    category: "Animation",
    meta: "Client · GSAP",
    highlights: [
      "Line-by-line split with a lightweight SplitText helper",
      "ScrollTrigger scrub ties wipe progress to scroll position",
      "Core-only CLI — your markup, your layout",
      "Light/dark gradient via CSS (.tp_text_invert)",
    ],
    npmPackage: "@shashank-portfolio/cli",
    npmInstall: "npm install gsap @gsap/react",
    cliInstall: `npx @shashank-portfolio/cli add text-invert --framework next
# or
npx @shashank-portfolio/cli add text-invert --framework vite`,
    manualInstall: `# Copy core files from this portfolio repo:

# Next.js → your project
packages/cli/registry/text-invert/split-text.ts       →  lib/split-text.ts
packages/cli/registry/text-invert/text-invert.ts       →  lib/text-invert.ts
packages/cli/registry/text-invert/use-text-invert.ts   →  lib/use-text-invert.ts
packages/cli/registry/text-invert/text-invert.css      →  styles/text-invert.css

# Vite + React → your project (use src/ prefix)
packages/cli/registry/text-invert/split-text.ts       →  src/lib/split-text.ts
packages/cli/registry/text-invert/text-invert.ts       →  src/lib/text-invert.ts
packages/cli/registry/text-invert/use-text-invert.ts   →  src/lib/use-text-invert.ts
packages/cli/registry/text-invert/text-invert.css      →  src/styles/text-invert.css

# Next.js only: add "use client"; as the first line of use-text-invert.ts

# Import CSS in app/layout.tsx (Next) or src/main.tsx (Vite):
import "@/styles/text-invert.css";`,
    dependencies: [
      { name: "gsap", version: "^3.13.0" },
      { name: "@gsap/react", version: "^2.1.0", note: "useTextInvert hook" },
    ],
    importPath: "@/lib/use-text-invert",
    copyPaths: [
      "packages/cli/registry/text-invert/",
    ],
    usageCode: `"use client";

import { useRef } from "react";
import { useTextInvert } from "@/lib/use-text-invert";

export function AboutSection() {
  const scopeRef = useRef<HTMLElement>(null);
  useTextInvert({ scopeRef });

  return (
    <section ref={scopeRef}>
      <span className="tp_text_invert">What we do</span>
      <h2 className="tp_text_invert">
        We tell visual stories through smooth motions
      </h2>
    </section>
  );
}`,
  },
] as const;

export function getAllComponentSlugs(): string[] {
  return COMPONENTS.map((c) => c.slug);
}

export function getComponentBySlug(slug: string): ComponentRecord | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}

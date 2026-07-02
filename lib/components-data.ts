export type ComponentDependency = {
  name: string;
  version: string;
  note?: string;
};

const CLI_PACKAGE = "@shashank-portfolio/cli";
const CLI_BIN = "shashank-ui";

/** Single-line npx command shown on cards and detail headers. */
export function npxInstallCommand(slug: string): string {
  return `npx ${CLI_PACKAGE} add ${slug} --framework next`;
}

function cliInstallCommand(slug: string): string {
  return `# Default — TypeScript + Tailwind (Next.js)
${npxInstallCommand(slug)}

# Vite + JavaScript + plain CSS (no TypeScript or Tailwind required)
npx ${CLI_PACKAGE} add ${slug} --framework vite --lang js --styling css

# Or install the CLI globally
npm i -g ${CLI_PACKAGE}
${CLI_BIN} add ${slug} --framework vite --lang js --styling css`;
}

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
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install gsap @gsap/react",
    cliInstall: cliInstallCommand("customer-stats"),
    dependencies: [
      { name: "gsap", version: "^3.15.0" },
      { name: "@gsap/react", version: "^2.1.2", note: "useGSAP hook" },
    ],
    importPath: "@/components/components/customer-stats",
    copyPaths: [
      "packages/cli/registry/customer-stats/",
    ],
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
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install matter-js",
    cliInstall: cliInstallCommand("stack"),
    dependencies: [
      { name: "matter-js", version: "^0.20.0" },
      { name: "lucide-react", version: "^0.562.0", note: "reset icon" },
    ],
    importPath: "@/components/about/stack",
    copyPaths: ["packages/cli/registry/stack/"],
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
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install gsap @gsap/react",
    cliInstall: cliInstallCommand("text-invert"),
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
  {
    id: "tech-loop",
    slug: "tech-loop",
    title: "Tech loop",
    tagline: "Expandable tech stack pills",
    description:
      "Hover-reveal logo chips with svgl.app fallbacks — used on project detail pages.",
    summary:
      "A row of compact tech stack cards: each pill shows a logo by default and expands on hover to reveal the technology name. Logos resolve from custom URLs, local assets, or svgl.app slugs. Duplicate names are filtered and dark-mode inversion is handled for icons that need it.",
    previewImage: "/components/tech-loop-preview.png",
    previewImageAlt:
      "Tech loop preview showing expandable React, Next.js, and TypeScript pills",
    imageRatio: "16 / 6",
    category: "UI",
    meta: "Client · Next.js",
    highlights: [
      "Hover expands dashed-border pills with smooth grid animation",
      "Automatic logo lookup via svgl.app with local overrides",
      "Accepts tech names or full TechItem objects with custom logo URLs",
      "Accessible list with project-scoped aria-label",
    ],
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install next",
    cliInstall: cliInstallCommand("tech-loop"),
    dependencies: [{ name: "next", version: "^16.0.0", note: "Image component" }],
    importPath: "@/components/projects/project-tech-loop",
    copyPaths: [
      "packages/cli/registry/tech-loop/",
    ],
    usageCode: `"use client";

import { ProjectTechLoop } from "@/components/projects/project-tech-loop";

export function ProjectTech() {
  return (
    <ProjectTechLoop
      projectTitle="My App"
      techNames={["React", "Next.js", "TypeScript", "Tailwind CSS"]}
    />
  );
}`,
  },
  {
    id: "portrait-morph",
    slug: "portrait-morph",
    title: "Portrait morph",
    tagline: "WebGL hover image transition",
    description:
      "Pointer-driven OGL shader morph between two portraits — edge ripple and magnetic direction.",
    summary:
      "A grayscale portrait container that morphs between two images on hover using a custom WebGL fragment shader. The transition origin follows the cursor entry point, ripple distortion runs along the wipe edge, and progress eases in and out with spring-like interpolation.",
    previewImage: "/components/portrait-morph-preview.png",
    previewImageAlt:
      "Portrait morph preview showing a grayscale portrait with hover transition",
    imageRatio: "1 / 1",
    category: "Interaction",
    meta: "Client · OGL",
    highlights: [
      "Custom GLSL wipe with fbm noise and edge ripple",
      "Transition origin and direction follow pointer entry",
      "ResizeObserver keeps canvas resolution in sync",
      "Static fallback image while textures load",
    ],
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install ogl",
    cliInstall: cliInstallCommand("portrait-morph"),
    dependencies: [{ name: "ogl", version: "^1.0.11" }],
    importPath: "@/components/hero/portrait-morph",
    copyPaths: ["packages/cli/registry/portrait-morph/"],
    usageCode: `"use client";

import { PortraitMorph } from "@/components/hero/portrait-morph";

export function HeroPortrait() {
  return (
    <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-4xl">
      <PortraitMorph
        srcA="/portrait.png"
        srcB="/portrait-hover.png"
        alt="Portrait"
      />
    </div>
  );
}`,
  },
  {
    id: "contact-button",
    slug: "contact-button",
    title: "Contact button",
    tagline: "Hover-reveal copy email CTA",
    description:
      "Layout-animated button that expands on hover to show email and copies on click.",
    summary:
      "A primary CTA button that swaps between a compact “Contact” label and the full email address on hover or focus. Click copies the address to the clipboard with a check icon confirmation. Built with Motion layout animations and a clipboard fallback for older browsers.",
    previewImage: "/components/contact-button-preview.png",
    previewImageAlt:
      "Contact button preview showing hover state with email and copy icon",
    imageRatio: "16 / 6",
    category: "UI",
    meta: "Client · Motion",
    highlights: [
      "Layout animation between compact and expanded states",
      "Copy-to-clipboard with success feedback icon",
      "Focus-visible expand matches hover behavior",
      "Configurable email via prop",
    ],
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install motion lucide-react",
    cliInstall: cliInstallCommand("contact-button"),
    dependencies: [
      { name: "motion", version: "^12.0.0" },
      { name: "lucide-react", version: "^0.562.0", note: "Mail, Copy, Check icons" },
    ],
    importPath: "@/components/contact/contact-button",
    copyPaths: ["packages/cli/registry/contact-button/"],
    usageCode: `"use client";

import { ContactButton } from "@/components/contact/contact-button";

export function HeroCtas() {
  return <ContactButton email="you@example.com" />;
}`,
  },
  {
    id: "letter-swap",
    slug: "letter-swap",
    title: "Letter swap",
    tagline: "3D hover letter flip",
    description:
      "Staggered rotateX flip per character — smooth hover swap with reverse stagger on leave.",
    summary:
      "A text hover effect that splits copy into individual characters and flips each one in 3D on pointer enter. Letters animate in with a left-to-right stagger and unwind in reverse on mouse leave. Supports alternate swap text, per-face styling, keyboard toggle, and prefers-reduced-motion.",
    previewImage: "/components/letter-swap-preview.png",
    previewImageAlt:
      "Letter swap preview showing 3D flipped text on hover",
    imageRatio: "16 / 6",
    category: "Animation",
    meta: "Client · Motion",
    highlights: [
      "Per-character rotateX flip with perspective",
      "Staggered in/out with reverse delay on leave",
      "Optional swapText for alternate back-face copy",
      "Keyboard focus and reduced-motion safe",
    ],
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install motion",
    cliInstall: cliInstallCommand("letter-swap"),
    dependencies: [{ name: "motion", version: "^12.0.0" }],
    importPath: "@/components/ui/letter-swap",
    copyPaths: ["packages/cli/registry/letter-swap/"],
    usageCode: `"use client";

import { LetterSwap } from "@/components/ui/letter-swap";

export function AboutHeading() {
  return (
    <h1 className="font-serif text-3xl">
      Hello! I&apos;m{" "}
      <LetterSwap
        text="Shashank"
        swapText="Shashank"
        className="border-b border-foreground/30 pb-0.5"
        backClassName="italic text-foreground/85"
      />
      .
    </h1>
  );
}`,
  },
  {
    id: "infinity-card-swap",
    slug: "infinity-card-swap",
    title: "Infinity card swap",
    tagline: "Interactive card stack",
    description:
      "GSAP-powered card stack that swaps on click, tap, or keyboard interaction.",
    summary:
      "An interaction-driven card swap animation based on the provided Figma node. Four rounded image cards sit in a compact perspective stack with a progressive layer blur; when users click, tap, or press Enter, the front card fades out briefly while the rear cards advance. Built with GSAP and scoped cleanup via @gsap/react.",
    previewImage: "/components/infinity-card-swap-preview.png",
    previewImageAlt:
      "Infinity card swap preview showing four rounded image cards stacked in motion",
    imageRatio: "16 / 10",
    category: "Animation",
    meta: "Client · GSAP",
    highlights: [
      "Matches the Figma card proportions, radius, border, and layered blur",
      "Swaps on click, tap, and keyboard interaction",
      "Click interaction automatically advances the card order",
      "Respects prefers-reduced-motion",
    ],
    npmPackage: CLI_PACKAGE,
    npmInstall: "npm install gsap @gsap/react",
    cliInstall: cliInstallCommand("infinity-card-swap"),
    dependencies: [
      { name: "gsap", version: "^3.15.0" },
      { name: "@gsap/react", version: "^2.1.2", note: "useGSAP hook" },
    ],
    importPath: "@/components/components/infinity-card-swap",
    copyPaths: [
      "packages/cli/registry/infinity-card-swap/",
    ],
    usageCode: `"use client";

import { InfinityCardSwap } from "@/components/components/infinity-card-swap";

export function HeroCardLoop() {
  return <InfinityCardSwap />;
}`,
  },
] as const;

export function getAllComponentSlugs(): string[] {
  return COMPONENTS.map((c) => c.slug);
}

export function getComponentBySlug(slug: string): ComponentRecord | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}

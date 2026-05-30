/** Local brand assets (override svgl / simpleicons when set) */
export const TECH_CUSTOM_LOGOS: Record<string, string> = {
  React: "/tech/react.png",
  "Next.js": "/tech/nextjs.png",
};

/** PNG/SVG assets that need inversion on dark backgrounds */
const TECH_INVERT_IN_DARK = new Set(["Next.js"]);

export function getTechLogoImageClass(name: string): string {
  if (TECH_INVERT_IN_DARK.has(name)) {
    return "dark:invert";
  }
  return "";
}

/** svgl.app library slugs — https://svgl.app */
const TECH_SLUGS: Record<string, string> = {
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  React: "react",
  Figma: "figma",
  Framer: "framer",
  Vercel: "vercel",
  PostgreSQL: "postgresql",
  "OpenAI API": "openai",
  "Node.js": "nodedotjs",
  Stripe: "stripe",
  GSAP: "gsap",
  "Sanity CMS": "sanity",
  Supabase: "supabase",
  Vite: "vite",
  "Anthropic API": "anthropic",
  "Ruby on Rails": "rubyonrails",
  Mixpanel: "mixpanel",
  Resend: "resend",
  Amplitude: "amplitude",
  "React Native": "react",
  "Whisper API": "openai",
  Motion: "framer",
};

export function getTechLogoUrl(name: string): string | null {
  const custom = TECH_CUSTOM_LOGOS[name];
  if (custom) return custom;
  const slug = TECH_SLUGS[name];
  return slug ? `https://svgl.app/library/${slug}.svg` : null;
}

/** @deprecated Use getTechLogoUrl */
export function getTechSvgUrl(name: string): string | null {
  return getTechLogoUrl(name);
}

export function getTechNamesFromStack(
  techStack: { name: string }[]
): string[] {
  return techStack.map((t) => t.name);
}

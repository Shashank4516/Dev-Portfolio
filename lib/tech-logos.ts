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

export function getTechSvgUrl(name: string): string | null {
  const slug = TECH_SLUGS[name];
  return slug ? `https://svgl.app/library/${slug}.svg` : null;
}

export function getTechNamesFromStack(
  techStack: { name: string }[]
): string[] {
  return techStack.map((t) => t.name);
}

import { Github, Mail } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";
import { siteConfig } from "@/lib/metadata";
import { ShaderFlow } from "../shaders/shader-flow";

const SOCIAL_LINKS = [
  { label: "Email", kind: "email" as const },
  ...(siteConfig.social.github
    ? [{ label: "GitHub", kind: "github" as const }]
    : []),
  ...(siteConfig.social.linkedin
    ? [{ label: "LinkedIn", kind: "linkedin" as const }]
    : []),
  ...(siteConfig.social.x ? [{ label: "X", kind: "x" as const }] : []),
];

export function ContactCard(): ReactNode {
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        <div className="border-foreground/8 bg-background relative w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-80 dark:opacity-60"
            >
              <ShaderFlow
                className="absolute inset-0 h-full w-full"
                brightness={1.5}
                iterations={12}
                flowSpeed={[0.03, 0.1]}
                scale={3}
                colorLowA={[0.36, 0.34, 0.62]}
                colorHighA={[0.9, 0.68, 0.62]}
                fadeRx={1.4}
                fadeRy={0.65}
                fadeCx={0.5}
                fadeCy={0}
              />
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-6">
              <div className="flex flex-col gap-5">
                <h2 className="text-foreground font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
                  Let&rsquo;s connect
                </h2>
                <p className="text-foreground/65 mb-6 max-w-[29ch] text-[18px] leading-[1.4] tracking-tight sm:text-[22px]">
                  I&rsquo;m always open to discussing new projects, creative
                  ideas, or opportunities to be part of your visions. Just reach
                  out!
                </p>
                <ContactCardCtas />
              </div>

              <div className="border-foreground/8 bg-background flex flex-col items-center justify-center gap-6 rounded-[1.1rem] border p-6 sm:p-8">
                <div className="flex items-center gap-3 opacity-75">
                  {SOCIAL_LINKS.map((link) => (
                    <SocialIcon
                      key={link.label}
                      label={link.label}
                      {...(link.kind === "email"
                        ? { lucideIcon: Mail }
                        : link.kind === "github"
                          ? { lucideIcon: Github }
                          : link.kind === "linkedin"
                            ? { imageSrc: "/linkedin.svg" }
                            : { imageSrc: "/icons/twitter.png" })}
                    />
                  ))}
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <p className="text-foreground/70 text-[13px] tracking-tight">
                    2026 &copy; Built with Next.js
                  </p>
                  <p className="text-foreground/45 text-[12px] tracking-tight">
                    By Love ❤️
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function SocialIcon({
  label,
  lucideIcon: LucideIcon,
  imageSrc,
}: {
  label: string;
  lucideIcon?: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
  }>;
  imageSrc?: string;
}): ReactNode {
  return (
    <span
      role="img"
      aria-label={label}
      className="border-foreground/8 bg-background text-foreground/70 inline-flex h-11 w-11 items-center justify-center rounded-xl border"
    >
      {LucideIcon ? (
        <LucideIcon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      ) : imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          width={14}
          height={14}
          aria-hidden="true"
          className="max-h-3.5 max-w-3.5 object-contain brightness-0 dark:invert"
        />
      ) : null}
    </span>
  );
}

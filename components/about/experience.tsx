import { EntryLogo } from "@/components/about/entry-logo";
import type { ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  logoSrc?: string;
  slug?: string;
  brand?: string;
  tileBg?: string;
  logoFit?: "contain" | "cover";
  logoPad?: number;
};

const ENTRIES: Entry[] = [
  {
    company: "Freelancing",
    role: "Self Employed",
    period: "March 2026 – Present",
    brand: "#1f1f1f",
  },
  {
    company: "Luminaire",
    role: "Self Employed",
    period: "Jan 2026 – Present",
    logoSrc: "/Logomark.png",
    tileBg: "#0a0a0a",
    logoFit: "contain",
    logoPad: 11,
  },
];

const ROW_HEIGHT = 64;

export function Experience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 pb-2 sm:px-4 sm:pt-4 sm:pb-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.company}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <EntryLogo
                label={entry.company}
                {...(entry.logoSrc ? { logoSrc: entry.logoSrc } : {})}
                {...(entry.slug ? { slug: entry.slug } : {})}
                {...(entry.brand ? { brand: entry.brand } : {})}
                {...(entry.tileBg ? { tileBg: entry.tileBg } : {})}
                {...(entry.logoFit ? { logoFit: entry.logoFit } : {})}
                {...(entry.logoPad != null ? { logoPad: entry.logoPad } : {})}
              />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground line-clamp-1 text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.company}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.role}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

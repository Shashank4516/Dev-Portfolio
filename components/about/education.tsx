import { EntryLogo } from "@/components/about/entry-logo";
import type { ReactNode } from "react";

type Entry = {
  school: string;
  degree: string;
  period: string;
  slug?: string;
  brand?: string;
};

const ENTRIES: Entry[] = [
  {
    school: "Rhode Island School of Design",
    degree: "BFA, Graphic Design",
    period: "2013 – 2017",
    brand: "#E63946",
  },
  {
    school: "Stanford University",
    degree: "HCI Certificate, d.school",
    period: "2018",
    brand: "#8C1515",
  },
  {
    school: "Bruno Simon's Three.js Journey",
    degree: "WebGL & Shaders",
    period: "2022",
    brand: "#0AE448",
  },
];

const ROW_HEIGHT = 64;

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 pb-2 sm:px-4 sm:pt-4 sm:pb-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.school}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <EntryLogo
                label={entry.school}
                {...(entry.slug ? { slug: entry.slug } : {})}
                {...(entry.brand ? { brand: entry.brand } : {})}
              />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground line-clamp-1 text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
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

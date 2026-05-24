import type { ReactNode } from "react";

const SKILLS = [
  "UI/UX Design",
  "Design Systems",
  "Prototyping & Motion",
  "Frontend Development",
  "TypeScript & React",
  "Interaction Design",
  "Performance Tuning",
  "Accessibility",
  "Visual Identity",
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        What I do
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 pb-2 sm:px-4 sm:pt-4 sm:pb-4">
        <div className="flex flex-wrap gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-foreground/8 bg-background px-4 py-2 text-[14px] tracking-tight text-foreground/85 sm:text-[15px]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

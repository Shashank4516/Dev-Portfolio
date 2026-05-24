import type { ReactNode } from "react";

type AdminCardProps = {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function AdminCard({
  title,
  description,
  children,
  className = "",
}: AdminCardProps): ReactNode {
  return (
    <section
      className={`rounded-4xl border border-foreground/8 bg-foreground/1.5 p-6 sm:p-8 dark:bg-foreground/3 ${className}`}
    >
      {title ? (
        <div className="mb-6">
          <h2 className="font-serif text-[1.35rem] font-medium tracking-tight text-foreground sm:text-[1.5rem]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1.5 text-[14px] tracking-tight text-foreground/55 sm:text-[15px]">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

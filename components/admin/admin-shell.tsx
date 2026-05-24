import Link from "next/link";
import type { ReactNode } from "react";

import { AdminLogoutButton } from "@/components/admin/admin-logout-button";

type AdminShellProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AdminShell({
  title,
  description,
  actions,
  children,
}: AdminShellProps): ReactNode {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-foreground/8 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-275 items-center justify-between gap-4 px-6 py-4 sm:px-10">
          <div className="flex items-center gap-6">
            <Link
              href="/admin"
              className="font-serif text-lg font-medium tracking-tight text-foreground"
            >
              Portfolio CMS
            </Link>
            <Link
              href="/"
              className="text-sm text-foreground/55 transition-colors hover:text-foreground"
            >
              View site
            </Link>
          </div>
          <AdminLogoutButton />
        </div>
      </header>

      <div className="mx-auto w-full max-w-275 px-6 py-10 sm:px-10 sm:py-14">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-[2rem] font-medium tracking-tight text-foreground sm:text-[2.5rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed tracking-tight text-foreground/60 sm:text-[16px]">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
        </div>
        {children}
      </div>
    </div>
  );
}

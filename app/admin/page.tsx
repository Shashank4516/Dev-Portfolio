import Link from "next/link";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { DbStatusBanner } from "@/components/admin/db-status-banner";
import { ProjectsList } from "@/components/admin/projects-list";
import { isDatabaseConfigured } from "@/lib/db";
import { listProjectsForAdmin } from "@/lib/projects-repository";

export default async function AdminDashboardPage(): Promise<ReactNode> {
  const projects = isDatabaseConfigured() ? await listProjectsForAdmin() : [];

  return (
    <AdminShell
      title="Projects"
      description="Create and publish portfolio projects. Changes appear on the live site after save."
      actions={
        <Link
          href="/admin/projects/new"
          className="focus-ring inline-flex cursor-pointer rounded-xl border border-foreground/10 bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          New project
        </Link>
      }
    >
      <DbStatusBanner />
      <ProjectsList projects={projects} />
    </AdminShell>
  );
}

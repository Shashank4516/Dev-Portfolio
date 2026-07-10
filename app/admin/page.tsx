import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { ProjectsList } from "@/components/admin/projects-list";
import { StaticProjectsBanner } from "@/components/admin/static-projects-banner";
import { listProjectsForAdmin } from "@/lib/projects-repository";

export default async function AdminDashboardPage(): Promise<ReactNode> {
  const projects = await listProjectsForAdmin();

  return (
    <AdminShell
      title="Projects"
      description="Read-only preview of projects from data/projects.json."
    >
      <StaticProjectsBanner />
      <ProjectsList projects={projects} />
    </AdminShell>
  );
}

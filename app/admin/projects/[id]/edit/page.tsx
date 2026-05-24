import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { DbStatusBanner } from "@/components/admin/db-status-banner";
import { ProjectForm } from "@/components/admin/project-form";
import { getProjectBySlugForAdmin } from "@/lib/projects-repository";

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProjectPage({
  params,
}: EditProjectPageProps): Promise<ReactNode> {
  const { id } = await params;
  const project = await getProjectBySlugForAdmin(id);

  if (!project) {
    notFound();
  }

  return (
    <AdminShell title={`Edit ${project.title}`} description="Update and save to refresh the live portfolio.">
      <DbStatusBanner />
      <ProjectForm projectId={id} initial={project} />
    </AdminShell>
  );
}

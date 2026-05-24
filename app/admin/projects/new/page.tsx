import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { DbStatusBanner } from "@/components/admin/db-status-banner";
import { ProjectForm } from "@/components/admin/project-form";

export default function NewProjectPage(): ReactNode {
  return (
    <AdminShell
      title="New project"
      description="Add images, copy, tech stack, and case studies. Card images use a uniform 4:3 ratio."
    >
      <DbStatusBanner />
      <ProjectForm />
    </AdminShell>
  );
}

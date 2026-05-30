import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { DbStatusBanner } from "@/components/admin/db-status-banner";
import { ProjectForm } from "@/components/admin/project-form";

export default function NewProjectPage(): ReactNode {
  return (
    <AdminShell
      title="New project"
      description="Add images, copy, tech stack, and case studies. Upload then drag to crop for 16:10 cards and the detail banner."
    >
      <DbStatusBanner />
      <ProjectForm />
    </AdminShell>
  );
}

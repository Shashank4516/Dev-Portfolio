import type { ReactNode } from "react";

export function StaticProjectsBanner(): ReactNode {
  return (
    <div
      role="status"
      className="mb-8 rounded-2xl border border-foreground/10 bg-foreground/5 px-5 py-4 text-sm text-foreground"
    >
      <p className="font-medium">Static projects mode</p>
      <p className="mt-1 text-foreground/70">
        Projects load from{" "}
        <code className="text-foreground/80">data/projects.json</code> for fast,
        database-free deploys. Edit that file and add images under{" "}
        <code className="text-foreground/80">public/uploads/projects/</code>,
        then redeploy.
      </p>
    </div>
  );
}

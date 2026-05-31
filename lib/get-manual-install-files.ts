import { readFileSync } from "node:fs";
import path from "node:path";

export type ManualInstallFile = {
  /** Destination path in the user's project */
  path: string;
  code: string;
  note?: string;
};

export type ManualInstallBundle = {
  intro: string;
  files: ManualInstallFile[];
  footer?: string;
};

function readRepoFile(...segments: string[]): string {
  const repoRoot = path.resolve(process.cwd(), "..");
  return readFileSync(path.join(repoRoot, ...segments), "utf8");
}

export function getManualInstallBundle(
  slug: string
): ManualInstallBundle | null {
  switch (slug) {
    case "text-invert": {
      const registry = ["packages", "cli", "registry", "text-invert"];
      const splitText = readRepoFile(...registry, "split-text.ts");
      const textInvert = readRepoFile(...registry, "text-invert.ts");
      const useTextInvert = readRepoFile(...registry, "use-text-invert.ts");
      const css = readRepoFile(...registry, "text-invert.css");

      return {
        intro:
          "Create each file below in your project. Next.js paths are shown — for Vite + React, use the same names under src/ (e.g. src/lib/split-text.ts).",
        files: [
          { path: "lib/split-text.ts", code: splitText },
          { path: "lib/text-invert.ts", code: textInvert },
          {
            path: "lib/use-text-invert.ts",
            code: `"use client";\n\n${useTextInvert}`,
            note: "Next.js only — add the use client line. Vite: use src/lib/use-text-invert.ts without it.",
          },
          { path: "styles/text-invert.css", code: css },
        ],
        footer: `// app/layout.tsx (Next.js) or src/main.tsx (Vite)
import "@/styles/text-invert.css";`,
      };
    }

    case "customer-stats": {
      const code = readRepoFile(
        "rbp-portfolio",
        "components",
        "components",
        "customer-stats.tsx"
      );

      return {
        intro:
          "Copy the component file and avatar images into your project. Adjust import paths and image src values to match your setup.",
        files: [
          {
            path: "components/customer-stats.tsx",
            code,
            note: "Uses next/image — copy public/components/customer-stats/ from this repo for avatar PNGs.",
          },
        ],
      };
    }

    case "stack": {
      const code = readRepoFile(
        "rbp-portfolio",
        "components",
        "about",
        "stack.tsx"
      );

      return {
        intro:
          "Copy the file below and align the import path with your tsconfig alias (e.g. @/components/stack).",
        files: [{ path: "components/stack.tsx", code }],
      };
    }

    default:
      return null;
  }
}

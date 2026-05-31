import "server-only";

import { highlightCode, inferCodeLanguage } from "@/lib/highlight-code";
import type { ManualInstallBundle, ManualInstallFile } from "@/lib/get-manual-install-files";

export type HighlightedManualInstallFile = ManualInstallFile & {
  highlightedHtml: string;
};

export type HighlightedManualInstallBundle = {
  intro: string;
  files: HighlightedManualInstallFile[];
  footer?: string | undefined;
  footerHighlightedHtml?: string | undefined;
};

export async function highlightManualInstallBundle(
  bundle: ManualInstallBundle
): Promise<HighlightedManualInstallBundle> {
  const files = await Promise.all(
    bundle.files.map(async (file) => ({
      ...file,
      highlightedHtml: await highlightCode(
        file.code,
        inferCodeLanguage(file.path, file.code)
      ),
    }))
  );

  const result: HighlightedManualInstallBundle = {
    intro: bundle.intro,
    files,
  };

  if (bundle.footer) {
    result.footer = bundle.footer;
    result.footerHighlightedHtml = await highlightCode(
      bundle.footer,
      inferCodeLanguage("layout.tsx", bundle.footer)
    );
  }

  return result;
}

export async function highlightInstallCode(
  code: string,
  hint?: string
): Promise<string> {
  return highlightCode(code, hint ? inferCodeLanguage(hint, code) : undefined);
}

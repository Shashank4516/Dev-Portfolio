import "server-only";

import {
  buildCliCommand,
  CLI_VARIANT_PRESETS,
  cliPresetKey,
  globalCliPackageCommand,
  type CliPresetId,
} from "@/lib/cli-install-commands";
import { componentSupportsCss } from "@/lib/get-component-cli-support";
import { highlightInstallCode } from "@/lib/highlight-install-blocks";

export type HighlightedCliPreset = {
  key: string;
  code: string;
  highlightedHtml: string;
};

export type PreparedCliInstallData = {
  supportsCss: boolean;
  presets: HighlightedCliPreset[];
  globalPackageCommand: string;
  globalPackageHighlightedHtml: string;
};

const PRESET_IDS: CliPresetId[] = ["tailwind-ts", "tailwind-js", "css"];

export async function prepareCliInstallData(
  slug: string
): Promise<PreparedCliInstallData> {
  const supportsCss = componentSupportsCss(slug);
  const presetIds = supportsCss
    ? PRESET_IDS
    : PRESET_IDS.filter((id) => id !== "css");

  const presetEntries = await Promise.all(
    presetIds.flatMap((presetId) =>
      [false, true].map(async (globalInstall) => {
        const key = cliPresetKey(presetId, globalInstall);
        const code = buildCliCommand(
          slug,
          CLI_VARIANT_PRESETS[presetId],
          globalInstall
        );
        const highlightedHtml = await highlightInstallCode(code, "cli");

        return { key, code, highlightedHtml };
      })
    )
  );

  const globalPackageCommand = globalCliPackageCommand();

  return {
    supportsCss,
    presets: presetEntries,
    globalPackageCommand,
    globalPackageHighlightedHtml: await highlightInstallCode(
      globalPackageCommand,
      "npm"
    ),
  };
}

export const CLI_PACKAGE = "@shashank-portfolio/cli";
export const CLI_BIN = "shashank-ui";

export type CliFramework = "next" | "vite";
export type CliLang = "ts" | "js";
export type CliStyling = "tailwind" | "css";

export type CliVariant = {
  framework: CliFramework;
  lang: CliLang;
  styling: CliStyling;
};

export type CliPresetId = "tailwind-ts" | "tailwind-js" | "css";

export const CLI_VARIANT_PRESETS: Record<CliPresetId, CliVariant> = {
  "tailwind-ts": {
    framework: "next",
    lang: "ts",
    styling: "tailwind",
  },
  "tailwind-js": {
    framework: "next",
    lang: "js",
    styling: "tailwind",
  },
  css: {
    framework: "vite",
    lang: "js",
    styling: "css",
  },
};

export function resolveCliPresetId(
  lang: CliLang,
  styling: CliStyling
): CliPresetId {
  if (styling === "css") {
    return "css";
  }

  return lang === "js" ? "tailwind-js" : "tailwind-ts";
}

export function cliPresetKey(
  presetId: CliPresetId,
  globalInstall = false
): string {
  return globalInstall ? `${presetId}-global` : presetId;
}

export function buildCliCommand(
  slug: string,
  variant: CliVariant,
  globalInstall = false
): string {
  const parts = globalInstall
    ? [CLI_BIN, "add", slug]
    : ["npx", CLI_PACKAGE, "add", slug];

  if (variant.framework !== "next") {
    parts.push(`--framework ${variant.framework}`);
  }

  if (variant.lang === "js") {
    parts.push("--lang js");
  }

  if (variant.styling === "css") {
    parts.push("--styling css");
  }

  return parts.join(" ");
}

export function globalCliPackageCommand(): string {
  return `npm i -g ${CLI_PACKAGE}`;
}

/** Single-line npx command shown on cards and detail headers. */
export function npxInstallCommand(slug: string): string {
  return buildCliCommand(slug, CLI_VARIANT_PRESETS["tailwind-ts"]);
}

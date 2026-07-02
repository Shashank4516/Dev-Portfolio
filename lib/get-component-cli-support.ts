import "server-only";

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

type RegistryManifest = {
  css?: unknown;
  stylesheets?: unknown[];
  files?: Array<{ source: string }>;
};

function resolveRegistryDir(): string | null {
  const cwd = process.cwd();
  const candidates = [
    path.join(cwd, "..", "packages", "cli", "registry"),
    path.join(cwd, "packages", "cli", "registry"),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

function readRegistryManifest(slug: string): RegistryManifest | null {
  const registryDir = resolveRegistryDir();
  if (!registryDir) {
    return null;
  }

  const manifestPath = path.join(registryDir, slug, "manifest.json");

  try {
    return JSON.parse(readFileSync(manifestPath, "utf8")) as RegistryManifest;
  } catch {
    return null;
  }
}

export function componentSupportsCss(slug: string): boolean {
  const registryDir = resolveRegistryDir();
  if (!registryDir) {
    return true;
  }

  const componentDir = path.join(registryDir, slug);
  const manifest = readRegistryManifest(slug);

  if (manifest?.css) {
    return true;
  }

  if (manifest?.stylesheets?.length) {
    return true;
  }

  const cssDir = path.join(componentDir, "css");
  if (!existsSync(cssDir)) {
    return false;
  }

  return readdirSync(cssDir).some((name) => !name.startsWith("."));
}

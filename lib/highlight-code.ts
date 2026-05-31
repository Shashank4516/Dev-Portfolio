import "server-only";

import { createHighlighter, type Highlighter } from "shiki";

const LIGHT_THEME = "github-light";
const DARK_THEME = "github-dark";

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [LIGHT_THEME, DARK_THEME],
      langs: [
        "typescript",
        "tsx",
        "css",
        "shell",
        "bash",
        "javascript",
        "jsx",
      ],
    });
  }

  return highlighterPromise;
}

export function inferCodeLanguage(pathOrLabel: string, code: string): string {
  const lower = pathOrLabel.toLowerCase();

  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".tsx")) return "tsx";
  if (lower.endsWith(".ts")) return "typescript";
  if (lower.endsWith(".jsx")) return "jsx";
  if (lower.endsWith(".js")) return "javascript";

  const trimmed = code.trimStart();
  if (trimmed.startsWith("npm ") || trimmed.startsWith("npx ")) return "shell";
  if (trimmed.startsWith("#") && !trimmed.startsWith("#!")) return "shell";
  if (trimmed.includes("import ") && trimmed.includes("from ")) return "tsx";
  if (trimmed.startsWith('"use client"')) return "tsx";

  return "typescript";
}

function normalizePreHtml(html: string): string {
  return html
    .replace(
      /<pre class="([^"]*)" style="[^"]*" tabindex="0">/,
      '<pre class="$1 install-code-pre" style="background-color:transparent;margin:0;padding:0" tabindex="0">'
    )
    .replace(/<code>/, '<code class="install-code-inner">');
}

async function highlightForTheme(
  highlighter: Highlighter,
  code: string,
  lang: string,
  theme: string
): Promise<string> {
  return normalizePreHtml(
    highlighter.codeToHtml(code, {
      lang,
      theme,
    })
  );
}

export async function highlightCode(
  code: string,
  language?: string
): Promise<string> {
  const lang = language ?? inferCodeLanguage("", code);
  const highlighter = await getHighlighter();

  const resolvedLang = highlighter.getLoadedLanguages().includes(lang)
    ? lang
    : "typescript";

  const [lightHtml, darkHtml] = await Promise.all([
    highlightForTheme(highlighter, code, resolvedLang, LIGHT_THEME),
    highlightForTheme(highlighter, code, resolvedLang, DARK_THEME),
  ]);

  return [
    `<div class="install-code-theme block dark:hidden">${lightHtml}</div>`,
    `<div class="install-code-theme hidden dark:block">${darkHtml}</div>`,
  ].join("");
}

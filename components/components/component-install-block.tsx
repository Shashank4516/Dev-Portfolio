"use client";

import { Check, ChevronDown, Copy } from "lucide-react";
import { useCallback, useMemo, useState, type ReactNode } from "react";

const COLLAPSE_LINE_THRESHOLD = 20;
const COLLAPSED_MAX_HEIGHT_PX = 320;

type ComponentInstallBlockProps = {
  label: string;
  code: string;
  highlightedHtml: string;
  /** File paths use monospace; step labels use uppercase tracking */
  variant?: "step" | "file";
  /** Hide the label when the parent shows it (e.g. tabs) */
  showLabel?: boolean;
  /** Collapse long code with a read-more control */
  collapsible?: boolean;
};

export function ComponentInstallBlock({
  label,
  code,
  highlightedHtml,
  variant = "step",
  showLabel = true,
  collapsible = true,
}: ComponentInstallBlockProps): ReactNode {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const lineCount = useMemo(() => code.split("\n").length, [code]);
  const isLong = collapsible && lineCount > COLLAPSE_LINE_THRESHOLD;
  const isCollapsed = isLong && !expanded;

  const onCopy = useCallback(async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [code]);

  return (
    <div>
      {showLabel ? (
        <h3
          className={
            variant === "file"
              ? "font-mono text-[13px] font-medium tracking-tight text-foreground/70"
              : "text-[13px] font-medium uppercase tracking-widest text-foreground/45"
          }
        >
          {label}
        </h3>
      ) : null}

      <div className={showLabel ? "mt-3" : undefined}>
        <div className="relative overflow-hidden rounded-2xl border border-foreground/8 bg-background">
          <button
            type="button"
            onClick={() => void onCopy()}
            className="focus-ring border-foreground/8 text-foreground/70 hover:text-foreground absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-background/90 backdrop-blur-sm transition-colors"
            aria-label={copied ? "Copied" : "Copy code"}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <div
            className="relative"
            style={
              isCollapsed
                ? { maxHeight: COLLAPSED_MAX_HEIGHT_PX }
                : undefined
            }
          >
            <div
              className={[
                "install-code overflow-x-auto p-4 pr-14 text-[13px] leading-[1.55] tracking-tight sm:text-[14px]",
                isCollapsed ? "overflow-y-hidden pb-14" : "overflow-y-auto",
              ].join(" ")}
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            />

            {isCollapsed ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background via-background/90 to-transparent"
              />
            ) : null}
          </div>

          {isCollapsed ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-4 pt-16">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="focus-ring border-foreground/10 text-foreground/70 hover:border-foreground/15 hover:text-foreground pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border bg-background px-4 py-1.5 text-[13px] font-medium tracking-tight shadow-sm backdrop-blur-sm transition-colors"
                aria-expanded={false}
              >
                {`Read more (${lineCount} lines)`}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {isLong && expanded ? (
            <div className="flex justify-center border-t border-foreground/8 px-4 py-3">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="focus-ring text-foreground/60 hover:text-foreground inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium tracking-tight transition-colors"
                aria-expanded={true}
              >
                Show less
                <ChevronDown
                  className="h-3.5 w-3.5 rotate-180"
                  aria-hidden="true"
                />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

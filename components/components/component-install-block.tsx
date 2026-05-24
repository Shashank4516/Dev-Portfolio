"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";

type ComponentInstallBlockProps = {
  label: string;
  code: string;
};

export function ComponentInstallBlock({
  label,
  code,
}: ComponentInstallBlockProps): ReactNode {
  const [copied, setCopied] = useState(false);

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
      <h3 className="text-[13px] font-medium uppercase tracking-widest text-foreground/45">
        {label}
      </h3>
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-foreground/8 bg-background">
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
        <pre className="overflow-x-auto p-4 pr-14 font-mono text-[13px] leading-[1.55] tracking-tight text-foreground/85 sm:text-[14px]">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

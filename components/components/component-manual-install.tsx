"use client";

import { useState, type ReactNode } from "react";

import type { HighlightedManualInstallBundle } from "@/lib/highlight-install-blocks";

import { ComponentInstallBlock } from "./component-install-block";

type ManualInstallTab = {
  id: string;
  label: string;
  code: string;
  highlightedHtml: string;
  note?: string | undefined;
};

function tabLabelFromPath(filePath: string): string {
  const name = filePath.split("/").pop() ?? filePath;
  return name.length > 28 ? `${name.slice(0, 25)}…` : name;
}

function buildTabs(bundle: HighlightedManualInstallBundle): ManualInstallTab[] {
  const fileTabs: ManualInstallTab[] = bundle.files.map((file) => {
    const tab: ManualInstallTab = {
      id: file.path,
      label: tabLabelFromPath(file.path),
      code: file.code,
      highlightedHtml: file.highlightedHtml,
    };
    if (file.note) {
      tab.note = file.note;
    }
    return tab;
  });

  if (!bundle.footer || !bundle.footerHighlightedHtml) {
    return fileTabs;
  }

  return [
    ...fileTabs,
    {
      id: "__import-styles__",
      label: "Import styles",
      code: bundle.footer,
      highlightedHtml: bundle.footerHighlightedHtml,
    },
  ];
}

type ComponentManualInstallProps = HighlightedManualInstallBundle;

export function ComponentManualInstall(
  bundle: ComponentManualInstallProps
): ReactNode {
  const tabs = buildTabs(bundle);
  const showTabs = tabs.length > 1;
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");

  const activeTab =
    tabs.find((tab) => tab.id === activeId) ?? tabs[0] ?? null;

  if (!activeTab) {
    return null;
  }

  return (
    <>
      <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.55] tracking-tight text-foreground/60 sm:text-[16px]">
        {bundle.intro}
      </p>

      {showTabs ? (
        <div
          className="mt-6 inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-foreground/8 bg-background p-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Manual installation files"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeId;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`manual-install-panel-${tab.id}`}
                id={`manual-install-tab-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={[
                  "focus-ring shrink-0 cursor-pointer rounded-xl px-3 py-2 font-mono text-[12px] tracking-tight transition-colors sm:px-3.5 sm:text-[13px]",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-foreground/55 hover:bg-foreground/5 hover:text-foreground/80",
                ].join(" ")}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        className={showTabs ? "mt-4" : "mt-6"}
        role="tabpanel"
        id={`manual-install-panel-${activeTab.id}`}
        aria-labelledby={`manual-install-tab-${activeTab.id}`}
      >
        <ComponentInstallBlock
          key={activeTab.id}
          label={activeTab.label}
          code={activeTab.code}
          highlightedHtml={activeTab.highlightedHtml}
          variant="file"
          showLabel={!showTabs}
        />
        {activeTab.note ? (
          <p className="mt-2 text-[13px] leading-[1.5] tracking-tight text-foreground/50">
            {activeTab.note}
          </p>
        ) : null}
      </div>
    </>
  );
}

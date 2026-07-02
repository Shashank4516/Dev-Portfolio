"use client";

import { ChevronDown } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import {
  cliPresetKey,
  resolveCliPresetId,
  type CliLang,
  type CliStyling,
} from "@/lib/cli-install-commands";
import type { PreparedCliInstallData } from "@/lib/prepare-cli-install-presets";

import { ComponentInstallBlock } from "./component-install-block";

type ComponentCliInstallProps = PreparedCliInstallData;

const selectClassName =
  "focus-ring appearance-none rounded-xl border border-foreground/10 bg-background py-2 pr-9 pl-3 text-[13px] font-medium tracking-tight text-foreground shadow-sm transition-colors hover:border-foreground/15";

function SelectField({
  label,
  value,
  onChange,
  disabled,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  children: ReactNode;
}): ReactNode {
  return (
    <label className="relative inline-flex flex-col gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-widest text-foreground/40">
        {label}
      </span>
      <span className="relative inline-flex">
        <select
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={[
            selectClassName,
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          ].join(" ")}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-foreground/45"
        />
      </span>
    </label>
  );
}

export function ComponentCliInstall({
  supportsCss,
  presets,
  globalPackageCommand,
  globalPackageHighlightedHtml,
}: ComponentCliInstallProps): ReactNode {
  const [lang, setLang] = useState<CliLang>("ts");
  const [styling, setStyling] = useState<CliStyling>("tailwind");
  const [globalInstall, setGlobalInstall] = useState(false);

  const presetMap = useMemo(
    () => new Map(presets.map((preset) => [preset.key, preset])),
    [presets]
  );

  const activePreset = useMemo(() => {
    const presetId = resolveCliPresetId(lang, styling);
    const key = cliPresetKey(presetId, globalInstall);
    return presetMap.get(key) ?? presets[0] ?? null;
  }, [globalInstall, lang, presetMap, presets, styling]);

  const onStylingChange = (nextStyling: CliStyling): void => {
    setStyling(nextStyling);

    if (nextStyling === "css") {
      setLang("js");
    }
  };

  if (!activePreset) {
    return null;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        <SelectField
          label="Language"
          value={lang}
          disabled={styling === "css"}
          onChange={(value) => setLang(value as CliLang)}
        >
          <option value="ts">TypeScript</option>
          <option value="js">JavaScript</option>
        </SelectField>

        <SelectField
          label="Styling"
          value={styling}
          onChange={(value) => onStylingChange(value as CliStyling)}
        >
          <option value="tailwind">Tailwind</option>
          <option value="css" disabled={!supportsCss}>
            CSS{supportsCss ? "" : " (unavailable)"}
          </option>
        </SelectField>

        <SelectField
          label="Install"
          value={globalInstall ? "global" : "npx"}
          onChange={(value) => setGlobalInstall(value === "global")}
        >
          <option value="npx">npx</option>
          <option value="global">Global CLI</option>
        </SelectField>
      </div>

      {styling === "css" ? (
        <p className="mt-3 text-[13px] leading-[1.5] tracking-tight text-foreground/50">
          Plain CSS uses Vite + JavaScript output — no TypeScript or Tailwind
          required.
        </p>
      ) : null}

      <div className="mt-4">
        <ComponentInstallBlock
          label="CLI command"
          code={activePreset.code}
          highlightedHtml={activePreset.highlightedHtml}
          variant="file"
          showLabel={false}
          collapsible={false}
        />
      </div>

      {globalInstall ? (
        <div className="mt-4">
          <ComponentInstallBlock
            label="Install CLI globally (run once)"
            code={globalPackageCommand}
            highlightedHtml={globalPackageHighlightedHtml}
            variant="file"
            collapsible={false}
          />
        </div>
      ) : null}
    </div>
  );
}

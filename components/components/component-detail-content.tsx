import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ComponentRecord } from "@/lib/components-data";
import { getManualInstallBundle } from "@/lib/get-manual-install-files";
import { highlightInstallCode, highlightManualInstallBundle } from "@/lib/highlight-install-blocks";
import { prepareCliInstallData } from "@/lib/prepare-cli-install-presets";

import { ComponentCliInstall } from "./component-cli-install";
import { ComponentInstallBlock } from "./component-install-block";
import { ComponentLivePreview } from "./component-live-preview";
import { ComponentManualInstall } from "./component-manual-install";

type ComponentDetailContentProps = {
  component: ComponentRecord;
};

export async function ComponentDetailContent({
  component,
}: ComponentDetailContentProps): Promise<ReactNode> {
  const manualInstallBundle = getManualInstallBundle(component.slug);
  const manualInstall = manualInstallBundle
    ? await highlightManualInstallBundle(manualInstallBundle)
    : null;

  const cliInstallData = component.npmPackage
    ? await prepareCliInstallData(component.slug)
    : null;

  const [npmInstallHtml, usageCodeHtml, copyPathsHtml] = await Promise.all([
    highlightInstallCode(component.npmInstall, "npm"),
    highlightInstallCode(component.usageCode, "usage.tsx"),
    component.copyPaths.length > 0
      ? highlightInstallCode(
          `# Files in this portfolio repo:\n${component.copyPaths.join("\n")}`,
          "paths"
        )
      : Promise.resolve(""),
  ]);

  return (
    <div className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
      <FadeIn>
        <section className="w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
            Live preview
          </h2>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.5] tracking-tight text-foreground/60 sm:text-[16px]">
            Interact with the component below — same behavior as on the About
            page.
          </p>
          <div className="relative mt-8 h-52 w-full overflow-hidden rounded-2xl sm:h-72 md:h-80">
            <ComponentLivePreview slug={component.slug} />
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.08}>
        <section className="mt-8 w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
            Summary
          </h2>
          <p className="mt-6 max-w-[72ch] text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
            {component.summary}
          </p>

          {component.highlights.length > 0 ? (
            <ul className="mt-8 flex max-w-[72ch] flex-col gap-3">
              {component.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[15px] leading-[1.5] tracking-tight text-foreground/80 sm:text-[16px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </FadeIn>

      <FadeIn delay={0.12}>
        <section className="mt-8 w-full rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-10 md:p-12 dark:bg-foreground/3">
          <div>
            <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Add to your project
            </h2>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.55] tracking-tight text-foreground/60 sm:text-[16px]">
              Run the CLI to copy files into your project. Pick your language and
              styling below — the command updates automatically.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-8 border-t border-foreground/8 pt-10 sm:mt-12 sm:pt-12">
            {component.npmPackage && cliInstallData ? (
              <div>
                <h3 className="text-[13px] font-medium uppercase tracking-widest text-foreground/45">
                  1. Add via CLI (recommended)
                </h3>
                <div className="mt-4">
                  <ComponentCliInstall {...cliInstallData} />
                </div>
              </div>
            ) : null}

            <ComponentInstallBlock
              label={
                component.npmPackage && cliInstallData
                  ? "2. Install dependencies"
                  : "1. Install dependencies"
              }
              code={component.npmInstall}
              highlightedHtml={npmInstallHtml}
            />

            {component.dependencies.length > 0 ? (
              <div>
                <h3 className="text-[13px] font-medium uppercase tracking-widest text-foreground/45">
                  Required packages
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {component.dependencies.map((dep) => (
                    <li
                      key={dep.name}
                      className="rounded-xl border border-foreground/8 bg-background px-3 py-1.5 text-[13px] tracking-tight text-foreground/75"
                    >
                      <span className="font-mono text-foreground">
                        {dep.name}
                      </span>
                      <span className="text-foreground/45">
                        {" "}
                        {dep.version}
                      </span>
                      {dep.note ? (
                        <span className="text-foreground/40">
                          {" "}
                          · {dep.note}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {manualInstall ? (
              <div>
                <h3 className="text-[13px] font-medium uppercase tracking-widest text-foreground/45">
                  {component.npmPackage
                    ? "3. Manual installation"
                    : "2. Manual installation"}
                </h3>
                <ComponentManualInstall {...manualInstall} />
              </div>
            ) : component.copyPaths.length > 0 ? (
              <ComponentInstallBlock
                label={
                  component.npmPackage ? "3. Copy from repo" : "2. Copy from repo"
                }
                code={`# Files in this portfolio repo:\n${component.copyPaths.join("\n")}`}
                highlightedHtml={copyPathsHtml}
              />
            ) : null}

            <ComponentInstallBlock
              label={
                manualInstall || component.npmPackage
                  ? "4. Use in your app"
                  : "3. Use in your app"
              }
              code={component.usageCode}
              highlightedHtml={usageCodeHtml}
            />
          </div>
        </section>
      </FadeIn>
    </div>
  );
}

import type { ReactNode } from "react";

import { COMPONENTS } from "@/lib/components-data";

import { ComponentCard } from "./component-card";

export function ComponentsGrid(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="relative z-0 mx-auto w-full max-w-275 px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {COMPONENTS.map((component, index) => (
            <ComponentCard
              key={component.id}
              component={component}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

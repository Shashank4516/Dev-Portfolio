import type { ReactNode } from "react";

import { getSiteJsonLd } from "@/lib/site-json-ld";

export function SiteJsonLd(): ReactNode {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getSiteJsonLd()) }}
    />
  );
}

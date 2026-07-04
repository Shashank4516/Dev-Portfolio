import { siteConfig } from "@/lib/metadata";

export function getSiteJsonLd(): Record<string, unknown> {
  const sameAs = [
    siteConfig.social.github,
    siteConfig.social.linkedin,
    siteConfig.social.x,
  ].filter((url) => url.length > 0);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        jobTitle: siteConfig.jobTitle,
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };
}

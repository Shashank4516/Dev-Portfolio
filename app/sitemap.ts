import type { MetadataRoute } from "next";
import { promises as fs } from "fs";
import path from "path";

import { COMPONENTS } from "@/lib/components-data";
import { siteConfig } from "@/lib/metadata";
import { listProjects } from "@/lib/projects-repository";

function absoluteUrl(pathname: string): string {
  if (pathname.startsWith("http://") || pathname.startsWith("https://")) {
    return pathname;
  }
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.url}${normalized}`;
}

async function fileModifiedAt(relativePath: string): Promise<Date> {
  try {
    const stat = await fs.stat(path.join(process.cwd(), relativePath));
    return stat.mtime;
  } catch {
    return new Date();
  }
}

function yearToDate(year: string): Date | null {
  const parsed = Number.parseInt(year, 10);
  if (!Number.isFinite(parsed) || parsed < 2000 || parsed > 2100) {
    return null;
  }
  return new Date(Date.UTC(parsed, 11, 31));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const [projectsMtime, componentsMtime, aboutMtime, homeMtime] =
    await Promise.all([
      fileModifiedAt("data/projects.json"),
      fileModifiedAt("lib/components-data.ts"),
      fileModifiedAt("app/about/page.tsx"),
      fileModifiedAt("app/page.tsx"),
    ]);

  const projects = await listProjects({ publishedOnly: true });

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: homeMtime,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: projectsMtime,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/components`,
      lastModified: componentsMtime,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: aboutMtime,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => {
    const images = project.images
      .map((image) => absoluteUrl(image.src))
      .filter(Boolean);

    return {
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: yearToDate(project.year) ?? projectsMtime,
      changeFrequency: "monthly" as const,
      priority: project.status === "live" ? 0.8 : 0.7,
      ...(images.length > 0 ? { images } : {}),
    };
  });

  const componentRoutes: MetadataRoute.Sitemap = COMPONENTS.map(
    (component) => ({
      url: `${baseUrl}/components/${component.slug}`,
      lastModified: componentsMtime,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      images: [absoluteUrl(component.previewImage)],
    })
  );

  return [...staticRoutes, ...projectRoutes, ...componentRoutes];
}

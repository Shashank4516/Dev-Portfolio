import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { createMetadata, siteConfig } from "@/lib/metadata";
import { listProjects } from "@/lib/projects-repository";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const revalidate = 60;

export const metadata: Metadata = {
  ...createMetadata({
    description: siteConfig.description,
    path: "/",
  }),
  title: {
    absolute: siteConfig.title,
  },
};

export default async function HomePage(): Promise<ReactNode> {
  const projects = await listProjects({ publishedOnly: true });

  return (
    <main id="main-content" className="flex flex-1 flex-col gap-20 sm:gap-28">
      <Hero />
      <Projects projects={projects} withHeadline viewMoreVisible />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

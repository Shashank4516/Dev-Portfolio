import { ContactCard } from "@/components/contact/contact-card";
import { ProjectBanner } from "@/components/projects/project-banner";
import { ProjectDetailContent } from "@/components/projects/project-detail-content";
import { createMetadata } from "@/lib/metadata";
import { getPrimaryProjectImage } from "@/lib/projects-types";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects-repository";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export const revalidate = 60;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return createMetadata({ title: "Project not found", noIndex: true });
  }

  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: getPrimaryProjectImage(project).src,
  });
}

export default async function ProjectPage({
  params,
}: ProjectPageProps): Promise<ReactNode> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <ProjectBanner project={project} />
      <ProjectDetailContent project={project} />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

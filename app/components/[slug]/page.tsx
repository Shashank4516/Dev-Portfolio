import { ComponentDetailContent } from "@/components/components/component-detail-content";
import { ComponentDetailHeader } from "@/components/components/component-detail-header";
import { ContactCard } from "@/components/contact/contact-card";
import { createMetadata } from "@/lib/metadata";
import {
  getAllComponentSlugs,
  getComponentBySlug,
} from "@/lib/components-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

type ComponentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams(): { slug: string }[] {
  return getAllComponentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ComponentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    return createMetadata({ title: "Component not found", noIndex: true });
  }

  return createMetadata({
    title: component.title,
    description: component.description,
    path: `/components/${component.slug}`,
    image: component.previewImage,
  });
}

export default async function ComponentPage({
  params,
}: ComponentPageProps): Promise<ReactNode> {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <ComponentDetailHeader component={component} />
      <ComponentDetailContent component={component} />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}

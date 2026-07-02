import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

import { PrismaClient } from "../generated/prisma/client";
import { PROJECTS } from "../lib/projects-data";
import { PROJECT_CARD_ASPECT_RATIO } from "../lib/projects-types";

const connectionString =
  process.env.DATABASE_URL ?? process.env.DATABASE_PUBLIC_URL;

if (!connectionString) {
  console.error("Set DATABASE_URL or DATABASE_PUBLIC_URL before seeding.");
  process.exit(1);
}

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main(): Promise<void> {
  const count = await prisma.project.count();
  if (count > 0) {
    console.log(`Database already has ${count} project(s). Skipping seed.`);
    return;
  }

  for (const [index, project] of PROJECTS.entries()) {
    await prisma.project.create({
      data: {
        slug: project.slug,
        icon: project.icon,
        iconLabel: project.iconLabel,
        title: project.title,
        tagline: project.tagline,
        description: project.description,
        summary: project.summary,
        meta: project.meta,
        role: project.role,
        year: project.year,
        timeline: project.timeline,
        liveUrl: project.liveUrl ?? null,
        imageRatio: PROJECT_CARD_ASPECT_RATIO,
        published: true,
        sortOrder: index,
        status: project.status ?? "live",
        images: {
          create: project.images.map((img, i) => ({
            src: img.src,
            alt: img.alt,
            sortOrder: i,
          })),
        },
        techItems: {
          create: project.techStack.map((t, i) => ({
            name: t.name,
            sortOrder: i,
          })),
        },
        highlights: {
          create: project.highlights.map((text, i) => ({
            text,
            sortOrder: i,
          })),
        },
        caseStudies: {
          create: project.caseStudies.map((c, i) => ({
            id: c.id,
            title: c.title,
            summary: c.summary,
            challenge: c.challenge,
            approach: c.approach,
            outcome: c.outcome,
            sortOrder: i,
          })),
        },
      },
    });
  }

  console.log(`Seeded ${PROJECTS.length} projects into normalized tables.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

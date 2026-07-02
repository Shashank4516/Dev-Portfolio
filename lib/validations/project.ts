import { z } from "zod";

import { PROJECT_ICON_KEYS, PROJECT_STATUSES } from "@/lib/projects-types";

const projectImageSchema = z.object({
  src: z.string().url().or(z.string().startsWith("/")),
  alt: z.string().min(1).max(300),
  focalX: z.number().min(0).max(100).optional(),
  focalY: z.number().min(0).max(100).optional(),
  scale: z.number().min(1).max(3).optional(),
});

const techItemSchema = z.object({
  name: z.string().min(1).max(80),
  logoUrl: z.string().url().optional().or(z.literal("")),
});

const caseStudySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(200),
  summary: z.string().min(1),
  challenge: z.string().min(1),
  approach: z.string().min(1),
  outcome: z.string().min(1),
});

export const projectPayloadSchema = z.object({
  slug: z
    .string()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  icon: z.enum(
    PROJECT_ICON_KEYS as unknown as [
      (typeof PROJECT_ICON_KEYS)[number],
      ...(typeof PROJECT_ICON_KEYS)[number][],
    ]
  ),
  iconLabel: z.string().min(1).max(80),
  title: z.string().min(1).max(120),
  tagline: z.string().min(1).max(300),
  description: z.string().min(1).max(500),
  summary: z.string().min(1),
  meta: z.string().min(1).max(120),
  role: z.string().min(1).max(80),
  year: z.string().min(1).max(10),
  timeline: z.string().min(1).max(40),
  liveUrl: z.string().url().optional().or(z.literal("")),
  designUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(
    PROJECT_STATUSES as unknown as [
      (typeof PROJECT_STATUSES)[number],
      ...(typeof PROJECT_STATUSES)[number][],
    ]
  ),
  imageRatio: z.number().positive().max(4),
  images: z.array(projectImageSchema).min(1),
  techStack: z.array(techItemSchema),
  highlights: z.array(z.string().min(1)),
  caseStudies: z.array(caseStudySchema),
  published: z.boolean(),
  sortOrder: z.number().int().min(0),
});

export type ProjectPayload = z.infer<typeof projectPayloadSchema>;

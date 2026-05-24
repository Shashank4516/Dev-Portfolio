import { isDatabaseConfigured } from "@/lib/db";
import { payloadToProjectInput } from "@/lib/project-input";
import {
  createProject,
  listProjectsForAdmin,
} from "@/lib/projects-repository";
import { revalidateProjectPages } from "@/lib/revalidate-projects";
import { projectPayloadSchema } from "@/lib/validations/project";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured", projects: [] },
      { status: 503 }
    );
  }

  const projects = await listProjectsForAdmin();
  return NextResponse.json({ projects });
}

export async function POST(request: Request): Promise<NextResponse> {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = projectPayloadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const project = await createProject(payloadToProjectInput(parsed.data));
    if (project.published) {
      revalidateProjectPages(project.slug);
    }
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

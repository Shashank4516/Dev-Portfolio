import { getProjectByIdForAdmin } from "@/lib/projects-repository";
import { NextResponse } from "next/server";

const STATIC_MODE_ERROR =
  "Projects are read from data/projects.json. Database writes are disabled.";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(
  _request: Request,
  context: RouteContext
): Promise<NextResponse> {
  const { id } = await context.params;
  const project = await getProjectByIdForAdmin(id);

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ project, mode: "static" });
}

export async function PATCH(): Promise<NextResponse> {
  return NextResponse.json({ error: STATIC_MODE_ERROR }, { status: 503 });
}

export async function DELETE(): Promise<NextResponse> {
  return NextResponse.json({ error: STATIC_MODE_ERROR }, { status: 503 });
}

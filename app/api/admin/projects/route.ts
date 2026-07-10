import { listProjectsForAdmin } from "@/lib/projects-repository";
import { NextResponse } from "next/server";

const STATIC_MODE_ERROR =
  "Projects are read from data/projects.json. Database writes are disabled.";

export async function GET(): Promise<NextResponse> {
  const projects = await listProjectsForAdmin();
  return NextResponse.json({ projects, mode: "static" });
}

export async function POST(): Promise<NextResponse> {
  return NextResponse.json({ error: STATIC_MODE_ERROR }, { status: 503 });
}

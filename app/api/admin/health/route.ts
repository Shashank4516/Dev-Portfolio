import { PROJECTS } from "@/lib/projects-data";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    mode: "static",
    projects: PROJECTS.length,
    message: "Projects load from data/projects.json.",
  });
}

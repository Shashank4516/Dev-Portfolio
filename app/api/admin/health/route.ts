import { getPrisma, isDatabaseConfigured } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      database: false,
      message: "DATABASE_URL or DATABASE_PUBLIC_URL is not set",
    });
  }

  try {
    await getPrisma().$queryRaw`SELECT 1`;
    return NextResponse.json({ database: true, connected: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Connection failed";
    return NextResponse.json(
      { database: true, connected: false, error: message },
      { status: 503 }
    );
  }
}

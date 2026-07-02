import { NextResponse } from "next/server";

import { getMediaAsset } from "@/lib/media-assets-repository";

export const runtime = "nodejs";

type MediaRouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: MediaRouteProps
): Promise<NextResponse> {
  const { id } = await params;
  const asset = await getMediaAsset(id);

  if (!asset) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(new Uint8Array(asset.data), {
    status: 200,
    headers: {
      "Content-Type": asset.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

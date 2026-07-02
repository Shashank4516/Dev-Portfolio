import "server-only";

import { getPrisma, isDatabaseConfigured } from "@/lib/db";

export async function createMediaAsset(
  data: Buffer,
  contentType: string
): Promise<string> {
  const asset = await getPrisma().mediaAsset.create({
    data: {
      data: new Uint8Array(data),
      contentType,
    },
  });
  return `/api/media/${asset.id}`;
}

export async function getMediaAsset(
  id: string
): Promise<{ data: Buffer; contentType: string } | null> {
  if (!isDatabaseConfigured()) return null;

  const asset = await getPrisma().mediaAsset.findUnique({
    where: { id },
    select: { data: true, contentType: true },
  });

  if (!asset) return null;

  return {
    data: Buffer.from(asset.data),
    contentType: asset.contentType,
  };
}

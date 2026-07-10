import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { put } from "@vercel/blob";

export type ProjectImageUploadInput = {
  buffer: Buffer;
  contentType: string;
  ext: "jpg" | "png" | "webp" | "gif";
};

export function extensionForMime(
  mime: string
): ProjectImageUploadInput["ext"] | null {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    default:
      return null;
  }
}

function blobStorageConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

function isVercelRuntime(): boolean {
  return process.env.VERCEL === "1";
}

async function uploadToLocalDisk(
  input: ProjectImageUploadInput
): Promise<string> {
  const filename = `${randomUUID()}.${input.ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", "projects");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), input.buffer);
  return `/uploads/projects/${filename}`;
}

async function uploadToVercelBlob(
  input: ProjectImageUploadInput
): Promise<string> {
  const filename = `projects/${randomUUID()}.${input.ext}`;
  const blob = await put(filename, input.buffer, {
    access: "public",
    contentType: input.contentType,
    addRandomSuffix: false,
  });
  return blob.url;
}

export async function uploadProjectImage(
  input: ProjectImageUploadInput
): Promise<string> {
  if (blobStorageConfigured()) {
    return uploadToVercelBlob(input);
  }

  if (isVercelRuntime()) {
    throw new Error(
      "Image upload on Vercel needs BLOB_READ_WRITE_TOKEN, or add images to public/uploads/projects/ in data/projects.json."
    );
  }

  return uploadToLocalDisk(input);
}

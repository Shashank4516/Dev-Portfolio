import {
  DEFAULT_IMAGE_CROP,
  type ProjectImage,
} from "@/lib/projects-types";
import type { CSSProperties } from "react";

export type ImageCrop = {
  focalX: number;
  focalY: number;
  scale: number;
};

type ImageCropInput = {
  focalX?: number | undefined;
  focalY?: number | undefined;
  scale?: number | undefined;
};

export function normalizeImageCrop(img: ImageCropInput): ImageCrop {
  return {
    focalX: img.focalX ?? DEFAULT_IMAGE_CROP.focalX,
    focalY: img.focalY ?? DEFAULT_IMAGE_CROP.focalY,
    scale: img.scale ?? DEFAULT_IMAGE_CROP.scale,
  };
}

/** Styles for Next/Image with fill + object-cover */
export function projectImageStyle(
  img: Pick<ProjectImage, "src" | "alt"> & ImageCropInput
): CSSProperties {
  const { focalX, focalY, scale } = normalizeImageCrop(img);
  if (scale <= 1) {
    return { objectPosition: `${focalX}% ${focalY}%` };
  }
  return {
    objectPosition: `${focalX}% ${focalY}%`,
    transform: `scale(${scale})`,
    transformOrigin: `${focalX}% ${focalY}%`,
  };
}

export function projectImageClassName(
  img?: Pick<ProjectImage, "fit">
): string {
  return img?.fit === "contain" ? "object-contain" : "object-cover";
}

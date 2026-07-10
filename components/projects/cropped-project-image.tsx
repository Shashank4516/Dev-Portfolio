import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";

import {
  projectImageClassName,
  projectImageStyle,
} from "@/lib/project-image-style";
import type { ProjectImage } from "@/lib/projects-types";

type CroppedProjectImageProps = Omit<ImageProps, "src" | "alt" | "style"> & {
  image: ProjectImage;
  style?: ImageProps["style"];
};

export function CroppedProjectImage({
  image,
  className,
  style,
  ...props
}: CroppedProjectImageProps): ReactNode {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      className={[projectImageClassName(image), className].filter(Boolean).join(" ")}
      style={{ ...projectImageStyle(image), ...style }}
      {...props}
    />
  );
}

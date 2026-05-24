import { revalidatePath } from "next/cache";

export function revalidateProjectPages(slug: string): void {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/sitemap.xml");
}

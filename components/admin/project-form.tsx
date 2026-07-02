"use client";

import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";

import { AdminCard } from "@/components/admin/admin-card";
import { AdminField, adminInputClassName } from "@/components/admin/admin-field";
import { ImageCropEditor } from "@/components/admin/image-crop-editor";
import { ProjectTechLoop } from "@/components/projects/project-tech-loop";
import { ProjectIcon } from "@/lib/project-icons";
import type { ProjectPayload } from "@/lib/validations/project";
import { normalizeImageCrop } from "@/lib/project-image-style";
import {
  DEFAULT_IMAGE_CROP,
  PROJECT_BANNER_ASPECT_RATIO,
  PROJECT_CARD_ASPECT_RATIO,
  PROJECT_ICON_KEYS,
  PROJECT_STATUS_LABELS,
  PROJECT_STATUSES,
  slugifyTitle,
  type CaseStudy,
  type ProjectImage,
  type ProjectRecord,
  type TechItem,
} from "@/lib/projects-types";

type ProjectFormProps = {
  projectId?: string;
  initial?: ProjectRecord;
};

function emptyCaseStudy(): CaseStudy {
  return {
    id: crypto.randomUUID(),
    title: "",
    summary: "",
    challenge: "",
    approach: "",
    outcome: "",
  };
}

function defaultForm(): ProjectPayload {
  return {
    slug: "",
    icon: "sparkles",
    iconLabel: "",
    title: "",
    tagline: "",
    description: "",
    summary: "",
    meta: "",
    role: "",
    year: new Date().getFullYear().toString(),
    timeline: "",
    liveUrl: "",
    designUrl: "",
    imageRatio: PROJECT_CARD_ASPECT_RATIO,
    images: [{ src: "", alt: "", ...DEFAULT_IMAGE_CROP }],
    techStack: [{ name: "" }],
    highlights: [""],
    caseStudies: [emptyCaseStudy()],
    published: false,
    sortOrder: 0,
    status: "live",
  };
}

function recordToPayload(project: ProjectRecord): ProjectPayload {
  return {
    slug: project.slug,
    icon: project.icon,
    iconLabel: project.iconLabel,
    title: project.title,
    tagline: project.tagline,
    description: project.description,
    summary: project.summary,
    meta: project.meta,
    role: project.role,
    year: project.year,
    timeline: project.timeline,
    liveUrl: project.liveUrl ?? "",
    designUrl: project.designUrl ?? "",
    imageRatio: PROJECT_CARD_ASPECT_RATIO,
    images:
      project.images.length > 0
        ? project.images
        : [{ src: "", alt: "", ...DEFAULT_IMAGE_CROP }],
    techStack:
      project.techStack.length > 0 ? project.techStack : [{ name: "" }],
    highlights: project.highlights.length > 0 ? project.highlights : [""],
    caseStudies:
      project.caseStudies.length > 0
        ? project.caseStudies
        : [emptyCaseStudy()],
    published: project.published ?? false,
    sortOrder: project.sortOrder ?? 0,
    status: project.status ?? "live",
  };
}

export function ProjectForm({
  projectId,
  initial,
}: ProjectFormProps): ReactNode {
  const router = useRouter();
  const isEdit = Boolean(projectId);

  const [form, setForm] = useState<ProjectPayload>(() =>
    initial ? recordToPayload(initial) : defaultForm()
  );
  const [slugManual, setSlugManual] = useState(Boolean(initial?.slug));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

  const update = useCallback(
    <K extends keyof ProjectPayload>(key: K, value: ProjectPayload[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  function onTitleChange(title: string): void {
    setForm((prev) => {
      const next = { ...prev, title };
      if (!slugManual) {
        next.slug = slugifyTitle(title);
      }
      if (!prev.iconLabel && title) {
        next.iconLabel = title.slice(0, 24);
      }
      if (!prev.meta && prev.role && prev.year) {
        next.meta = `${prev.role}, ${prev.year}`;
      }
      return next;
    });
  }

  function onRoleYearChange(role: string, year: string): void {
    setForm((prev) => ({
      ...prev,
      role,
      year,
      meta: `${role}, ${year}`,
    }));
  }

  async function uploadImage(file: File, index: number): Promise<void> {
    setUploadingIndex(index);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body });
    setUploadingIndex(null);
    if (!res.ok) {
      let message = "Upload failed";
      try {
        const data = (await res.json()) as { error?: string };
        message = data.error ?? message;
      } catch {
        // Server may return an empty body on hard failures.
      }
      window.alert(message);
      return;
    }
    const { url } = (await res.json()) as { url: string };
    setForm((prev) => {
      const images = [...prev.images];
      const current = images[index] ?? { src: "", alt: "" };
      images[index] = {
        ...current,
        src: url,
        alt: current.alt || prev.title || "Project screenshot",
        focalX: current.focalX ?? DEFAULT_IMAGE_CROP.focalX,
        focalY: current.focalY ?? DEFAULT_IMAGE_CROP.focalY,
        scale: current.scale ?? DEFAULT_IMAGE_CROP.scale,
      };
      return { ...prev, images };
    });
  }

  async function onSubmit(): Promise<void> {
    setError("");
    setSaving(true);

    const payload: ProjectPayload = {
      ...form,
      imageRatio: PROJECT_CARD_ASPECT_RATIO,
      liveUrl: form.status === "design-only" ? "" : form.liveUrl,
      designUrl: form.status === "design-only" ? form.designUrl : "",
      highlights: form.highlights.filter((h) => h.trim()),
      techStack: form.techStack.filter((t) => t.name.trim()),
      images: form.images.filter((img) => img.src.trim()),
      caseStudies: form.caseStudies.filter((c) => c.title.trim()),
    };

    const url = isEdit
      ? `/api/admin/projects/${projectId}`
      : "/api/admin/projects";
    const method = isEdit ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = (await res.json()) as {
        error?: string;
        details?: unknown;
      };
      setError(data.error ?? "Save failed");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-8">
      <AdminCard title="Basics" description="Title, slug, and listing metadata.">
        <div className="grid gap-5 sm:grid-cols-2">
          <AdminField label="Title" className="sm:col-span-2">
            <input
              required
              value={form.title}
              onChange={(e) => onTitleChange(e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField
            label="URL slug"
            hint="Used in /projects/your-slug"
          >
            <input
              required
              value={form.slug}
              onChange={(e) => {
                setSlugManual(true);
                update("slug", slugifyTitle(e.target.value));
              }}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Card label">
            <input
              required
              value={form.iconLabel}
              onChange={(e) => update("iconLabel", e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Icon">
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Project icon"
            >
              {PROJECT_ICON_KEYS.map((key) => {
                const selected = form.icon === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={key}
                    title={key}
                    onClick={() => update("icon", key)}
                    className={[
                      "focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors",
                      selected
                        ? "border-foreground bg-foreground/8 text-foreground"
                        : "border-foreground/10 bg-background text-foreground/70 hover:border-foreground/20 hover:bg-foreground/4",
                    ].join(" ")}
                  >
                    <span className="inline-flex h-4 w-4 items-center justify-center">
                      <ProjectIcon icon={key} className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </AdminField>
          <AdminField label="Role">
            <input
              required
              value={form.role}
              onChange={(e) => onRoleYearChange(e.target.value, form.year)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Year">
            <input
              required
              value={form.year}
              onChange={(e) => onRoleYearChange(form.role, e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Timeline">
            <input
              required
              value={form.timeline}
              onChange={(e) => update("timeline", e.target.value)}
              placeholder="12 weeks"
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Meta line" className="sm:col-span-2">
            <input
              required
              value={form.meta}
              onChange={(e) => update("meta", e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          {form.status === "design-only" ? (
            <AdminField label="Design file URL" className="sm:col-span-2">
              <input
                type="url"
                value={form.designUrl}
                onChange={(e) => update("designUrl", e.target.value)}
                placeholder="https://figma.com/..."
                className={adminInputClassName}
              />
            </AdminField>
          ) : (
            <AdminField label="Live project URL" className="sm:col-span-2">
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => update("liveUrl", e.target.value)}
                placeholder="https://"
                className={adminInputClassName}
              />
            </AdminField>
          )}
        </div>
      </AdminCard>

      <AdminCard
        title="Copy"
        description="Shown on the project card and detail page."
      >
        <div className="flex flex-col gap-5">
          <AdminField label="Tagline (card headline)">
            <textarea
              required
              rows={2}
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Short description (card)">
            <textarea
              required
              rows={2}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
          <AdminField label="Summary (detail page)">
            <textarea
              required
              rows={5}
              value={form.summary}
              onChange={(e) => update("summary", e.target.value)}
              className={adminInputClassName}
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="Images"
        description="Gallery cards use a 16:10 frame. Drag to reposition and zoom after upload so nothing important is cropped on cards or the detail banner."
      >
        <ul className="flex flex-col gap-6">
          {form.images.map((img, index) => (
            <li
              key={index}
              className="rounded-2xl border border-foreground/8 p-4"
            >
              <div className="flex flex-col gap-4 lg:flex-row">
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <AdminField label="Image URL">
                    <input
                      value={img.src}
                      onChange={(e) => {
                        const images = [...form.images];
                        images[index] = {
                          ...img,
                          src: e.target.value,
                        } as ProjectImage;
                        update("images", images);
                      }}
                      className={adminInputClassName}
                    />
                  </AdminField>
                  <AdminField label="Alt text">
                    <input
                      value={img.alt}
                      onChange={(e) => {
                        const images = [...form.images];
                        images[index] = { ...img, alt: e.target.value };
                        update("images", images);
                      }}
                      className={adminInputClassName}
                    />
                  </AdminField>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground">
                    <Upload className="h-4 w-4" aria-hidden />
                    {uploadingIndex === index ? "Uploading…" : "Upload image"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      disabled={uploadingIndex !== null}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void uploadImage(file, index);
                      }}
                    />
                  </label>
                  {img.src ? (
                    <ImageCropEditor
                      src={img.src}
                      aspectRatio={PROJECT_CARD_ASPECT_RATIO}
                      bannerAspectRatio={PROJECT_BANNER_ASPECT_RATIO}
                      crop={normalizeImageCrop(img)}
                      onChange={(crop) => {
                        const images = [...form.images];
                        images[index] = {
                          ...img,
                          focalX: crop.focalX,
                          focalY: crop.focalY,
                          scale: crop.scale,
                        };
                        update("images", images);
                      }}
                    />
                  ) : null}
                </div>
                {form.images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        "images",
                        form.images.filter((_, i) => i !== index)
                      )
                    }
                    className="self-start text-sm text-red-600 dark:text-red-400"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() =>
            update("images", [
              ...form.images,
              { src: "", alt: form.title || "", ...DEFAULT_IMAGE_CROP },
            ])
          }
          className="focus-ring mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add image
        </button>
      </AdminCard>

      <AdminCard
        title="Tech stack"
        description="Names match built-in or svgl SVG logos. Optional custom logo URL per item."
      >
        <div className="mb-6 rounded-xl border border-foreground/8 bg-foreground/[0.02] p-4">
          <ProjectTechLoop
            techStack={form.techStack
              .filter((t) => t.name.trim())
              .map((t) => ({
                name: t.name,
                ...(t.logoUrl?.trim() ? { logoUrl: t.logoUrl.trim() } : {}),
              }))}
            projectTitle={form.title || "Preview"}
          />
        </div>
        <ul className="flex flex-col gap-3">
          {form.techStack.map((tech, index) => (
            <li key={index} className="flex flex-col gap-2 sm:flex-row">
              <input
                placeholder="e.g. Next.js"
                value={tech.name}
                onChange={(e) => {
                  const techStack = [...form.techStack];
                  techStack[index] = {
                    ...tech,
                    name: e.target.value,
                  } as TechItem;
                  update("techStack", techStack);
                }}
                className={adminInputClassName}
              />
              <input
                placeholder="Custom logo URL (optional)"
                value={tech.logoUrl ?? ""}
                onChange={(e) => {
                  const techStack = [...form.techStack];
                  techStack[index] = {
                    ...tech,
                    logoUrl: e.target.value,
                  } as TechItem;
                  update("techStack", techStack);
                }}
                className={adminInputClassName}
              />
              <button
                type="button"
                aria-label="Remove tech"
                onClick={() =>
                  update(
                    "techStack",
                    form.techStack.filter((_, i) => i !== index)
                  )
                }
                className="shrink-0 self-center p-2 text-foreground/45 hover:text-foreground"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => update("techStack", [...form.techStack, { name: "" }])}
          className="focus-ring mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add technology
        </button>
      </AdminCard>

      <AdminCard title="Highlights">
        <ul className="flex flex-col gap-3">
          {form.highlights.map((item, index) => (
            <li key={index} className="flex gap-2">
              <input
                value={item}
                onChange={(e) => {
                  const highlights = [...form.highlights];
                  highlights[index] = e.target.value;
                  update("highlights", highlights);
                }}
                className={adminInputClassName}
              />
              <button
                type="button"
                aria-label="Remove highlight"
                onClick={() =>
                  update(
                    "highlights",
                    form.highlights.filter((_, i) => i !== index)
                  )
                }
                className="shrink-0 p-2 text-foreground/45"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => update("highlights", [...form.highlights, ""])}
          className="focus-ring mt-3 inline-flex items-center gap-2 text-sm font-medium"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add highlight
        </button>
      </AdminCard>

      <AdminCard title="Case studies">
        <ul className="flex flex-col gap-8">
          {form.caseStudies.map((study, index) => (
            <li
              key={study.id}
              className="rounded-2xl border border-foreground/8 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground/55">
                  Case study {index + 1}
                </span>
                {form.caseStudies.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        "caseStudies",
                        form.caseStudies.filter((_, i) => i !== index)
                      )
                    }
                    className="text-sm text-red-600 dark:text-red-400"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="grid gap-4">
                {(
                  [
                    ["title", "Title"],
                    ["summary", "Summary"],
                    ["challenge", "Challenge"],
                    ["approach", "Approach"],
                    ["outcome", "Outcome"],
                  ] as const
                ).map(([key, label]) => (
                  <AdminField key={key} label={label}>
                    <textarea
                      rows={key === "title" ? 1 : 3}
                      value={study[key]}
                      onChange={(e) => {
                        const caseStudies = [...form.caseStudies];
                        caseStudies[index] = {
                          ...study,
                          [key]: e.target.value,
                        };
                        update("caseStudies", caseStudies);
                      }}
                      className={adminInputClassName}
                    />
                  </AdminField>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() =>
            update("caseStudies", [...form.caseStudies, emptyCaseStudy()])
          }
          className="focus-ring mt-4 inline-flex items-center gap-2 text-sm font-medium"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Add case study
        </button>
      </AdminCard>

      <AdminCard title="Publishing">
        <div className="flex flex-col gap-5">
          <AdminField label="Status" className="sm:max-w-xs">
            <select
              value={form.status}
              onChange={(e) => {
                const status = e.target.value as ProjectPayload["status"];
                setForm((prev) => ({
                  ...prev,
                  status,
                  liveUrl: status === "design-only" ? "" : prev.liveUrl,
                  designUrl: status === "design-only" ? prev.designUrl : "",
                }));
              }}
              className={adminInputClassName}
            >
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {PROJECT_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </AdminField>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => update("published", e.target.checked)}
              className="h-4 w-4 rounded border-foreground/20"
            />
            <span className="text-sm font-medium">Published on portfolio</span>
          </label>
          <AdminField label="Sort order" className="sm:w-40">
            <input
              type="number"
              min={0}
              value={form.sortOrder}
              onChange={(e) =>
                update("sortOrder", Number.parseInt(e.target.value, 10) || 0)
              }
              className={adminInputClassName}
            />
          </AdminField>
          </div>
        </div>
      </AdminCard>

      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3 pb-16">
        <button
          type="button"
          disabled={saving}
          onClick={() => void onSubmit()}
          className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl border border-foreground/10 bg-foreground px-5 py-2.5 text-sm font-medium text-background disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Saving…
            </>
          ) : isEdit ? (
            "Save changes"
          ) : (
            "Create project"
          )}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="focus-ring cursor-pointer rounded-xl border border-foreground/10 px-5 py-2.5 text-sm font-medium hover:bg-foreground/5"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

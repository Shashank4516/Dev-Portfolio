"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";

import {
  projectImageStyle,
  type ImageCrop,
} from "@/lib/project-image-style";
import { DEFAULT_IMAGE_CROP } from "@/lib/projects-types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function aspectLabel(ratio: number): string {
  if (Math.abs(ratio - 16 / 10) < 0.01) return "16:10";
  if (Math.abs(ratio - 16 / 9) < 0.01) return "16:9";
  if (Math.abs(ratio - 4 / 3) < 0.01) return "4:3";
  return `${ratio.toFixed(2)}:1`;
}

type ImageCropEditorProps = {
  src: string;
  aspectRatio: number;
  /** Optional second preview (e.g. detail page banner). */
  bannerAspectRatio?: number;
  crop: ImageCrop;
  onChange: (crop: ImageCrop) => void;
  label?: string;
};

function CropPreview({
  src,
  aspectRatio,
  crop,
  label,
  interactive = false,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: {
  src: string;
  aspectRatio: number;
  crop: ImageCrop;
  label: string;
  onPointerDown?: (e: PointerEvent<HTMLDivElement>) => void;
  onPointerMove?: (e: PointerEvent<HTMLDivElement>) => void;
  onPointerUp?: (e: PointerEvent<HTMLDivElement>) => void;
  onPointerCancel?: (e: PointerEvent<HTMLDivElement>) => void;
  interactive?: boolean;
}): ReactNode {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[12px] font-medium tracking-tight text-foreground/55">
        {label} ({aspectLabel(aspectRatio)})
      </span>
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 ${
          interactive
            ? "cursor-grab touch-none active:cursor-grabbing"
            : "pointer-events-none"
        }`}
        style={{ aspectRatio }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
          style={projectImageStyle({
            src,
            alt: "",
            focalX: crop.focalX,
            focalY: crop.focalY,
            scale: crop.scale,
          })}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10"
        />
      </div>
    </div>
  );
}

export function ImageCropEditor({
  src,
  aspectRatio,
  bannerAspectRatio,
  crop,
  onChange,
  label = "Adjust framing",
}: ImageCropEditorProps): ReactNode {
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const applyDrag = useCallback(
    (dx: number, dy: number) => {
      const w = containerRef.current?.clientWidth ?? 280;
      const sens = 120 / w;
      onChange({
        ...crop,
        focalX: clamp(crop.focalX - dx * sens, 0, 100),
        focalY: clamp(crop.focalY - dy * sens, 0, 100),
      });
    },
    [crop, onChange]
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>): void => {
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    if (dx !== 0 || dy !== 0) applyDrag(dx, dy);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>): void => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const pointerHandlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-4 rounded-xl border border-foreground/8 bg-foreground/[0.02] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <button
          type="button"
          onClick={() => onChange({ ...DEFAULT_IMAGE_CROP })}
          className="focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-foreground/10 px-2.5 py-1 text-[12px] font-medium text-foreground/70 hover:bg-foreground/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          Reset
        </button>
      </div>
      <p className="text-[12px] leading-relaxed text-foreground/55">
        Drag the preview to pan. Use zoom if edges are still cut off.
      </p>

      <CropPreview
        src={src}
        aspectRatio={aspectRatio}
        crop={crop}
        label="Project card"
        interactive
        {...pointerHandlers}
      />

      {bannerAspectRatio ? (
        <CropPreview
          src={src}
          aspectRatio={bannerAspectRatio}
          crop={crop}
          label="Detail page banner"
          interactive={false}
        />
      ) : null}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="crop-zoom"
            className="text-[12px] font-medium text-foreground/55"
          >
            Zoom
          </label>
          <span className="text-[12px] tabular-nums text-foreground/45">
            {Math.round(crop.scale * 100)}%
          </span>
        </div>
        <input
          id="crop-zoom"
          type="range"
          min={100}
          max={250}
          step={5}
          value={Math.round(crop.scale * 100)}
          onChange={(e) =>
            onChange({
              ...crop,
              scale: Number.parseInt(e.target.value, 10) / 100,
            })
          }
          className="w-full accent-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div>
          <span className="mb-1.5 block text-[11px] text-foreground/45">
            Horizontal
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(crop.focalX)}
            onChange={(e) =>
              onChange({
                ...crop,
                focalX: Number.parseInt(e.target.value, 10),
              })
            }
            className="w-full accent-foreground"
            aria-label="Horizontal position"
          />
        </div>
        <div>
          <span className="mb-1.5 block text-[11px] text-foreground/45">
            Vertical
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(crop.focalY)}
            onChange={(e) =>
              onChange({
                ...crop,
                focalY: Number.parseInt(e.target.value, 10),
              })
            }
            className="w-full accent-foreground"
            aria-label="Vertical position"
          />
        </div>
      </div>
    </div>
  );
}

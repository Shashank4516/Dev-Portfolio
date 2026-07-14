import type { CSSProperties, ReactNode } from "react";

type EntryLogoProps = {
  label: string;
  slug?: string;
  brand?: string;
  logoSrc?: string;
  /** Tile background when using a logoSrc (e.g. #000 for dark logomarks). */
  tileBg?: string;
  /** How the logo fills the tile. Default contain. */
  logoFit?: "contain" | "cover";
  /** Inner padding (px) for contain logos. Default 4. */
  logoPad?: number;
};

export function EntryLogo({
  label,
  slug,
  brand,
  logoSrc,
  tileBg,
  logoFit = "contain",
  logoPad = 4,
}: EntryLogoProps): ReactNode {
  const initials = label.charAt(0);
  const useBrandFill = !slug && !logoSrc && brand;
  const isDarkTile = Boolean(logoSrc && tileBg);

  const tileStyle: CSSProperties = {
    width: 48,
    height: 48,
    minWidth: 48,
    minHeight: 48,
    borderRadius: 14,
    ...(useBrandFill ? { backgroundColor: brand } : {}),
    ...(isDarkTile ? { backgroundColor: tileBg } : {}),
  };

  return (
    <div
      className={[
        "shrink-0 flex items-center justify-center overflow-hidden ring-1",
        isDarkTile
          ? "ring-white/12"
          : "bg-white ring-foreground/8 dark:ring-white/10",
      ].join(" ")}
      aria-hidden="true"
      style={tileStyle}
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt=""
          width={48}
          height={48}
          className={[
            "h-full w-full",
            logoFit === "cover" ? "object-cover" : "object-contain",
          ].join(" ")}
          style={
            logoFit === "contain"
              ? { padding: logoPad, boxSizing: "border-box" }
              : undefined
          }
          draggable={false}
        />
      ) : slug ? (
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt=""
          width={24}
          height={24}
          style={{ width: 24, height: 24 }}
          draggable={false}
        />
      ) : (
        <span className="text-[18px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </div>
  );
}

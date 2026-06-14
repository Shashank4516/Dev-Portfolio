import type { ReactNode } from "react";

type EntryLogoProps = {
  label: string;
  slug?: string;
  brand?: string;
  logoSrc?: string;
};

export function EntryLogo({
  label,
  slug,
  brand,
  logoSrc,
}: EntryLogoProps): ReactNode {
  const initials = label.charAt(0);
  const useBrandFill = !slug && !logoSrc && brand;

  return (
    <div
      className="ring-foreground/8 shrink-0 flex items-center justify-center overflow-hidden bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        width: 48,
        height: 48,
        minWidth: 48,
        minHeight: 48,
        borderRadius: 14,
        ...(useBrandFill ? { backgroundColor: brand } : {}),
      }}
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt=""
          width={48}
          height={48}
          className="h-full w-full object-contain p-1"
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

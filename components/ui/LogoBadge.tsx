"use client";

import Image from "next/image";
import { useState } from "react";

type LogoBadgeProps = {
  /** Path under /public/logos, or null while the asset isn't provided. */
  logo: string | null;
  /** Initials shown when no logo file is available. */
  monogram: string;
  /** Accessible name for the logo image. */
  alt: string;
  /** Outer square size in px. */
  size?: number;
};

/**
 * The animated logo slot used by experience entries and case-study cards.
 * Renders the official logo asset when present; gracefully falls back to
 * a monogram if `logo` is null OR the file fails to load, so nothing
 * breaks before the real files are dropped into /public/logos.
 *
 * Scroll-into-view draw/mask animation + accent hover tint land in the
 * sections that consume this (milestones d/e) — this component stays the
 * single place that knows how to resolve logo vs. fallback.
 */
export default function LogoBadge({
  logo,
  monogram,
  alt,
  size = 64,
}: LogoBadgeProps) {
  const [failed, setFailed] = useState(false);
  const showLogo = logo !== null && !failed;

  return (
    <span
      className="flex shrink-0 items-center justify-center border border-line bg-fg/[0.03]"
      style={{ width: size, height: size }}
    >
      {showLogo ? (
        <Image
          src={logo}
          alt={alt}
          width={size - 20}
          height={size - 20}
          className="object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-display text-xs font-bold tracking-[0.15em] text-muted"
        >
          {monogram}
        </span>
      )}
    </span>
  );
}

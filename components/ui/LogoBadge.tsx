"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/easings";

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
 * Animated logo slot for experience entries and case-study cards.
 * - Scroll-into-view: mask reveal (clip-path curtain + settle scale) —
 *   works for SVG and raster assets alike; we never redraw any logo.
 * - Hover: the asset tints toward the gold accent (CSS filter), border
 *   warms up.
 * - Fallback: monogram when `logo` is null or the file fails to load.
 */
export default function LogoBadge({
  logo,
  monogram,
  alt,
  size = 64,
}: LogoBadgeProps) {
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  const showLogo = logo !== null && !failed;

  return (
    <motion.span
      initial={
        reduced ? false : { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, ease: EASE.inOut }}
      className="group flex shrink-0 items-center justify-center border border-line bg-fg/[0.03] transition-colors duration-500 hover:border-accent/60"
      style={{ width: size, height: size }}
    >
      {showLogo ? (
        <motion.span
          initial={reduced ? false : { scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE.out }}
          className="flex items-center justify-center"
        >
          <Image
            src={logo}
            alt={alt}
            width={size - 20}
            height={size - 20}
            className="object-contain transition-[filter] duration-500 group-hover:[filter:sepia(1)_saturate(4)_hue-rotate(-12deg)_brightness(1.1)]"
            onError={() => setFailed(true)}
          />
        </motion.span>
      ) : (
        <span
          aria-hidden="true"
          className="font-display text-xs font-bold tracking-[0.15em] text-muted transition-colors duration-500 group-hover:text-accent"
        >
          {monogram}
        </span>
      )}
    </motion.span>
  );
}

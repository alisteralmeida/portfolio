"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/easings";

/**
 * Results screenshot inside a case card — the receipts. Curtain-reveals
 * on first view, sits slightly dimmed, and sharpens to full brightness
 * on card hover (via the parent `group`).
 */
export default function WorkShot({
  src,
  width,
  height,
  alt,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.figure
      initial={reduced ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 1.1, ease: EASE.inOut }}
      className="overflow-hidden rounded-sm border border-line bg-fg/[0.04]"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) 90vw, 50vw"
        className="h-auto w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
      />
    </motion.figure>
  );
}

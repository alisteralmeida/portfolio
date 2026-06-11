"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic portrait treatment:
 * - the source photo sits on a black backdrop; `mix-blend-mode: lighten`
 *   melts it into the near-black canvas (no hard rectangle edge)
 * - a gold grade + grain-free vignette keeps it in the palette
 * - parallax: the image drifts slower than the page (scrubbed)
 * - reveal: clip-path curtain opens upward on first view
 */
export default function Portrait({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "power4.inOut",
          scrollTrigger: { trigger: frame, start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        img,
        { yPercent: 12, scale: 1.12 },
        {
          yPercent: -8,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, frame);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={frameRef} className="relative overflow-hidden">
      <div ref={imgRef} className="relative">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 90vw, 40vw"
          className="h-auto w-full mix-blend-lighten [filter:saturate(0.7)_contrast(1.06)]"
        />
        {/* Gold grade + vignette, kept inside the one-accent palette. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(160deg,rgba(247,167,31,0.16),transparent_55%)] mix-blend-overlay"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_38%,transparent_55%,#070707_98%)]"
        />
      </div>
    </div>
  );
}

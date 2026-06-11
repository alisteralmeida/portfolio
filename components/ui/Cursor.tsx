"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom cursor: a small accent dot + a lagging ring that grows over
 * interactive elements (links, buttons, [data-cursor]). Pure transform
 * animation on two fixed elements — no layout cost.
 *
 * Self-disables on touch devices and for reduced motion; it never
 * replaces the native cursor for keyboard users (focus styles remain).
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!fine || reduced || !dot || !ring) return;

    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let hover = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = (e.target as HTMLElement).closest(
        "a, button, [data-cursor]"
      );
      hover = !!target;
    };

    const tick = () => {
      // Dot snaps, ring trails — the lag is the texture.
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      gsap.set(dot, { x: pos.x, y: pos.y });
      gsap.set(ring, {
        x: ringPos.x,
        y: ringPos.y,
        scale: hover ? 2.2 : 1,
        opacity: hover ? 0.9 : 0.5,
      });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent [html.has-cursor_&]:block"
        style={{ marginLeft: -3, marginTop: -3 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-8 w-8 rounded-full border border-accent/70 [html.has-cursor_&]:block"
        style={{ marginLeft: -16, marginTop: -16 }}
      />
    </>
  );
}

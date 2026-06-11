"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatStatValue } from "@/lib/format";

gsap.registerPlugin(ScrollTrigger);

/**
 * Count-up number that animates from 0 when scrolled into view (once).
 * Tabular figures prevent horizontal jitter mid-count. Reduced motion
 * renders the final value immediately.
 */
export default function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  duration = 1.6,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${formatStatValue(value, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const counter = { v: 0 };
    const tween = gsap.to(counter, {
      v: value,
      duration,
      ease: "power3.out",
      paused: true,
      onUpdate: () => {
        el.textContent = `${prefix}${formatStatValue(counter.v, decimals)}${suffix}`;
      },
    });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => tween.play(),
    });
    el.textContent = `${prefix}${formatStatValue(0, decimals)}${suffix}`;

    return () => {
      st.kill();
      tween.kill();
    };
  }, [value, prefix, suffix, decimals, duration]);

  // SSR renders the final value — no-JS and reduced-motion safe.
  return (
    <span ref={ref} className={`tabular ${className ?? ""}`}>
      {final}
    </span>
  );
}

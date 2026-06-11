"use client";

import {
  useEffect,
  useRef,
  createElement,
  type ElementType,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitLines } from "@/lib/split";
import { GSAP_EASE, STAGGER } from "@/lib/easings";

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits its text into masked lines and reveals them with a staggered
 * rise when scrolled into view. Re-splits on resize (line breaks move).
 * Reduced motion: text simply appears.
 */
export default function RevealLines({
  children,
  as = "p",
  className,
  start = "top 85%",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const original = el.textContent ?? "";
    let st: ScrollTrigger | undefined;
    let tween: gsap.core.Tween | undefined;

    const build = () => {
      tween?.kill();
      st?.kill();
      el.textContent = original;
      const lines = splitLines(el);
      gsap.set(lines, { yPercent: 110 });
      tween = gsap.to(lines, {
        yPercent: 0,
        duration: 1,
        ease: GSAP_EASE.inOut,
        stagger: STAGGER.lines,
        paused: true,
      });
      st = ScrollTrigger.create({
        trigger: el,
        start,
        once: true,
        onEnter: () => tween!.play(),
      });
    };

    build();
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      build();
      // If it already revealed, don't hide text again on re-split.
      if (st && tween && st.progress > 0) tween.progress(1);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      tween?.kill();
      st?.kill();
      el.textContent = original;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createElement(as, { ref, className }, children);
}

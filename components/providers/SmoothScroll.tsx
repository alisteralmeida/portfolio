"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis ↔ GSAP wiring, done once for the whole app:
 * - Lenis is driven by gsap.ticker (single rAF loop, no double updates)
 * - ScrollTrigger.update fires on every Lenis scroll, so pins/scrubs
 *   never desync from the smoothed scroll position
 * - lagSmoothing is off so ScrollTrigger trusts real time
 *
 * Honors prefers-reduced-motion: native scroll is left untouched and
 * ScrollTrigger still works (sections reveal instantly elsewhere).
 */
const LenisContext = createContext<RefObject<Lenis | null> | null>(null);

/** Access the live Lenis instance (e.g. for programmatic scrollTo). */
export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      // `anchors` makes in-page #links glide instead of jumping.
      anchors: { offset: 0 },
      duration: 1.1,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      // gsap.ticker reports seconds; Lenis expects milliseconds.
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
  );
}

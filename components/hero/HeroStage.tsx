"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onLoaded } from "@/lib/loader";
import { splitChars } from "@/lib/split";
import { GSAP_EASE, STAGGER } from "@/lib/easings";

gsap.registerPlugin(ScrollTrigger);

/**
 * Client island for the whole hero experience:
 * - Signal Field canvas behind the type (lazy, no SSR, static fallback)
 * - kinetic name: chars rise in after the preloader, width axis swells
 * - scroll dispersion: as the hero scrolls out, the name's characters
 *   scatter, rotate and dissolve — scrubbed, fully reversible
 * - the same scroll progress "charges" the 3D field via a shared ref
 */
const SignalField = dynamic(() => import("@/components/canvas/SignalField"), {
  ssr: false,
  // Lightweight fallback: a faint gold glow so the hero never looks empty.
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_70%,rgba(247,167,31,0.14),transparent_70%)]"
    />
  ),
});

export default function HeroStage({
  name,
  role,
  hook,
  scrollCue,
}: {
  name: string;
  role: string;
  hook: string;
  scrollCue: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const rowARef = useRef<HTMLSpanElement>(null);
  const rowBRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLParagraphElement>(null);
  const hookRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef(0);

  const [first, last] = name.split(" ");

  useEffect(() => {
    const root = rootRef.current;
    const rowA = rowARef.current;
    const rowB = rowBRef.current;
    if (!root || !rowA || !rowB) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Calm fallback: everything stays static and visible.
      return;
    }

    const ctx = gsap.context(() => {
      const charsA = splitChars(rowA);
      const charsB = splitChars(rowB);
      const all = [...charsA, ...charsB];

      // background-clip:text doesn't paint through inline-block children —
      // move the gold gradient from the row onto each split character.
      rowB.classList.remove("text-gold-shift");
      charsB.forEach((c) => c.classList.add("text-gold-shift"));

      // --- Intro: released by the preloader -------------------------
      gsap.set(all, { yPercent: 120, rotation: 6, opacity: 0 });
      gsap.set([metaRef.current, hookRef.current, cueRef.current], {
        y: 24,
        opacity: 0,
      });
      gsap.set(h1Ref.current, { fontStretch: "75%" });

      // Built only after the intro finishes so the scrubbed timeline
      // captures the chars' *visible* state as its starting values
      // (otherwise ScrollTrigger.refresh re-locks them at opacity 0).
      const buildDisperse = () =>
        ctx.add(() => {
          const disperse = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom 20%",
              scrub: 0.6,
              onUpdate: (self) => {
                scrollRef.current = self.progress;
              },
            },
          });
          all.forEach((ch) => {
            disperse.fromTo(
              ch,
              { x: 0, y: 0, rotation: 0, opacity: 1 },
              {
                x: gsap.utils.random(-340, 340),
                y: gsap.utils.random(-420, -80),
                rotation: gsap.utils.random(-55, 55),
                opacity: 0,
                ease: "none",
                immediateRender: false,
              },
              0
            );
          });
          disperse.to(
            [metaRef.current, hookRef.current, cueRef.current],
            { opacity: 0, y: -40, ease: "none" },
            0
          );
        });

      const off = onLoaded(() => {
        gsap
          .timeline({ onComplete: buildDisperse })
          .to(all, {
            yPercent: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.1,
            ease: GSAP_EASE.inOut,
            stagger: { each: STAGGER.chars, from: "start" },
          })
          // The width axis swells open — the variable-font money move.
          .to(
            h1Ref.current,
            { fontStretch: "125%", duration: 1.4, ease: GSAP_EASE.out },
            0.15
          )
          .to(
            [metaRef.current, hookRef.current, cueRef.current],
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: GSAP_EASE.out,
              stagger: 0.12,
            },
            0.55
          );
      });

      return () => off();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      <SignalField scrollRef={scrollRef} />

      <div className="relative flex h-full flex-col justify-center px-6 md:px-12">
        <p
          ref={metaRef}
          className="max-w-md text-xs uppercase tracking-[0.3em] text-muted md:text-sm"
        >
          {role}
        </p>

        <h1
          ref={h1Ref}
          aria-label={name}
          className="display-expanded mt-8 font-display text-[clamp(3.2rem,13vw,12rem)] font-black uppercase leading-[0.88]"
        >
          <span ref={rowARef} className="block" aria-hidden="true">
            {first}
          </span>
          <span
            ref={rowBRef}
            className="text-gold-shift block"
            aria-hidden="true"
          >
            {last}
          </span>
        </h1>

        <p
          ref={hookRef}
          className="mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {hook}
        </p>

        <p
          ref={cueRef}
          aria-hidden="true"
          className="absolute bottom-8 left-6 text-[10px] uppercase tracking-[0.4em] text-muted md:left-12"
        >
          {scrollCue} ↓
        </p>
      </div>
    </div>
  );
}

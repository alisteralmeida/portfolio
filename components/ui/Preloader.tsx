"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { markLoaded } from "@/lib/loader";
import { useLenis } from "@/components/providers/SmoothScroll";
import { GSAP_EASE } from "@/lib/easings";

/**
 * Preloader — brand mark + 0–100 counter that resolves into the hero.
 * Counts to ~90 on an eased tween, holds for window `load`, completes,
 * then the curtain lifts and `markLoaded()` releases the hero intro.
 * Scroll is locked while it runs. Reduced motion: quick fade instead.
 */
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLParagraphElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const root = rootRef.current;
    const num = numRef.current;
    if (!root || !num) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    lenis?.current?.stop();
    document.documentElement.style.overflow = "hidden";

    const release = () => {
      document.documentElement.style.overflow = "";
      lenis?.current?.start();
      markLoaded();
      setGone(true);
    };

    if (reduced) {
      // Calm fallback: brief mark, no counter theatrics.
      const t = setTimeout(() => {
        gsap.to(root, { autoAlpha: 0, duration: 0.4, onComplete: release });
      }, 350);
      return () => clearTimeout(t);
    }

    const counter = { v: 0 };
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      // Hidden tab: rAF is suspended, so animated exit would hang.
      // Release instantly — the user opened us in a background tab.
      if (document.hidden) {
        gsap.set(root, { autoAlpha: 0 });
        release();
        return;
      }
      const tl = gsap.timeline({ onComplete: release });
      tl.to(counter, {
        v: 100,
        duration: 0.5,
        ease: "power2.out",
        onUpdate: () => {
          num.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .to([markRef.current, num.parentElement], {
          yPercent: -120,
          duration: 0.7,
          ease: GSAP_EASE.inOut,
          stagger: 0.06,
        })
        // Curtain lifts to reveal the hero.
        .to(root, {
          yPercent: -100,
          duration: 1.0,
          ease: GSAP_EASE.inOut,
        });
    };

    // Ease toward 90 while real loading happens.
    const tween = gsap.to(counter, {
      v: 90,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: () => {
        num.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
      onComplete: () => {
        if (document.readyState === "complete") finish();
      },
    });

    const onLoad = () => {
      if (tween.progress() > 0.6) finish();
      else tween.eventCallback("onComplete", finish);
    };
    if (document.readyState === "complete") {
      tween.eventCallback("onComplete", finish);
    } else {
      window.addEventListener("load", onLoad);
    }

    // Safety: never trap the user behind a stuck loader.
    const failsafe = setTimeout(finish, 4000);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(failsafe);
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg px-6 py-8 md:px-12"
    >
      <p
        ref={markRef}
        className="font-display text-sm font-bold uppercase tracking-[0.2em]"
      >
        AA<span className="text-accent">.</span>
      </p>
      <div className="flex items-end justify-between">
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted">
          Performance · Signal · Growth
        </p>
        <span className="overflow-hidden">
          <span
            ref={numRef}
            className="tabular block font-display text-7xl font-black text-gold-shift md:text-9xl"
          >
            000
          </span>
        </span>
      </div>
    </div>
  );
}

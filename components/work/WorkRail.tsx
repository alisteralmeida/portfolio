"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The case-study centerpiece: on desktop the section pins and the card
 * rail scrubs horizontally with the scroll; a progress bar tracks it
 * and headline numbers parallax against the rail. On mobile / reduced
 * motion it degrades to a vertical stack (no pin).
 */
export default function WorkRail({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () => rail.scrollWidth - window.innerWidth;
        const tween = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current)
                gsap.set(barRef.current, { scaleX: self.progress });
            },
          },
        });

        // Headline numbers drift slightly against the rail — parallax
        // depth while dragging through.
        const nums = gsap.utils.toArray<HTMLElement>(
          rail.querySelectorAll("[data-card-num]")
        );
        const parallax = nums.map((el) =>
          gsap.fromTo(
            el,
            { xPercent: 8 },
            {
              xPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("li"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          )
        );
        return () => {
          parallax.forEach((p) => p.kill());
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden"
    >
      <div className="px-6 pb-10 md:absolute md:left-12 md:top-16 md:p-0">
        {heading}
      </div>

      <ol
        ref={railRef}
        className="flex flex-col gap-6 px-6 md:w-max md:flex-row md:items-center md:gap-8 md:px-[12vw]"
      >
        {children}
      </ol>

      {/* Progress bar, desktop only. */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-12 right-12 hidden h-px bg-line md:block"
      >
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-accent" />
      </div>
    </div>
  );
}

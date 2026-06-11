"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars, splitLines } from "@/lib/split";
import { GSAP_EASE, STAGGER } from "@/lib/easings";

gsap.registerPlugin(ScrollTrigger);

/**
 * About — a full-bleed cinematic scene. The seated portrait runs edge
 * to edge (subject right), content layers on the left over the
 * darkened wall.
 *
 * Choreography (motion allowed):
 * - intro, once on approach: image fades/settles in, label rises,
 *   lead characters climb in, body lines follow
 * - exit, pinned + scrubbed: the image fades to black while the lead's
 *   letters disperse and the body drifts away; fully reversible
 * Reduced motion: a static, fully readable layout.
 */
export default function AboutScene({
  label,
  lead,
  body,
  image,
}: {
  label: string;
  lead: string;
  body: string;
  image: { src: string; alt: string };
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const blackoutRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const leadChars = splitChars(leadRef.current!);
        const bodyLines = splitLines(bodyRef.current!);

        // --- initial states ------------------------------------------
        gsap.set(imgWrapRef.current, { autoAlpha: 0, scale: 1.07 });
        gsap.set(labelRef.current, { y: 20, opacity: 0 });
        gsap.set(leadChars, { yPercent: 120, rotation: 5, opacity: 0 });
        gsap.set(bodyLines, { yPercent: 110 });

        // --- intro: plays once as the scene approaches ----------------
        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: "top 70%", once: true },
          })
          .to(imgWrapRef.current, {
            autoAlpha: 1,
            scale: 1,
            duration: 1.5,
            ease: GSAP_EASE.out,
          })
          .to(
            labelRef.current,
            { y: 0, opacity: 1, duration: 0.8, ease: GSAP_EASE.out },
            0.25
          )
          .to(
            leadChars,
            {
              yPercent: 0,
              rotation: 0,
              opacity: 1,
              duration: 0.9,
              ease: GSAP_EASE.inOut,
              stagger: { each: STAGGER.chars, from: "start" },
            },
            0.35
          )
          .to(
            bodyLines,
            {
              yPercent: 0,
              duration: 0.9,
              ease: GSAP_EASE.inOut,
              stagger: STAGGER.lines,
            },
            0.75
          );

        // --- exit: pinned, scrubbed, reversible ------------------------
        // Explicit fromTo + immediateRender:false so start values are
        // the *visible* state, never the pre-intro one.
        const exit = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=85%",
            scrub: 0.5,
            pin: true,
            anticipatePin: 1,
          },
        });
        exit.fromTo(
          imgWrapRef.current,
          { scale: 1 },
          { scale: 1.06, ease: "none", immediateRender: false },
          0
        );
        // The image fades to black across the back half of the scrub.
        exit.fromTo(
          blackoutRef.current,
          { opacity: 0 },
          { opacity: 1, ease: "none", immediateRender: false, duration: 0.85 },
          0.15
        );
        leadChars.forEach((ch) => {
          exit.fromTo(
            ch,
            { x: 0, y: 0, rotation: 0, opacity: 1 },
            {
              x: gsap.utils.random(-260, 260),
              y: gsap.utils.random(-320, -60),
              rotation: gsap.utils.random(-45, 45),
              opacity: 0,
              ease: "none",
              immediateRender: false,
            },
            0
          );
        });
        exit.fromTo(
          bodyLines,
          { y: 0, opacity: 1 },
          {
            y: -60,
            opacity: 0,
            ease: "none",
            stagger: 0.015,
            immediateRender: false,
          },
          0
        );
        exit.fromTo(
          labelRef.current,
          { opacity: 1 },
          { opacity: 0, ease: "none", immediateRender: false },
          0
        );
      }, section);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden">
      <div className="relative flex h-svh items-center">
        {/* Full-bleed plate, subject anchored right. */}
        <div ref={imgWrapRef} className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={88}
            sizes="100vw"
            className="object-cover object-[70%_50%]"
          />
          {/* Readability scrim over the left text zone. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,0.9)_0%,rgba(7,7,7,0.55)_34%,rgba(7,7,7,0.1)_58%,transparent_75%)]"
          />
        </div>

        {/* Fade-to-black layer, driven by the exit scrub. */}
        <div
          ref={blackoutRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-bg opacity-0"
        />

        <div className="relative z-10 max-w-2xl px-6 md:px-12">
          <h2
            ref={labelRef}
            className="text-xs uppercase tracking-[0.3em] text-accent"
          >
            {label}
          </h2>
          <p
            ref={leadRef}
            className="mt-8 font-display text-[1.65rem] font-semibold leading-[1.18] tracking-[-0.01em] md:text-[2.5rem]"
          >
            {lead}
          </p>
          <p
            ref={bodyRef}
            className="mt-8 max-w-[34rem] text-base font-normal leading-[1.8] text-fg/80 md:text-lg"
          >
            {body}
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, type ReactNode } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$%+";

/**
 * Link whose label scrambles through random glyphs and resolves back on
 * hover — the signature hover state for nav and footer links.
 * Width is locked during the scramble so layout never shifts.
 */
export default function ScrambleLink({
  href,
  label,
  className,
  children,
  external,
}: {
  href: string;
  label: string;
  className?: string;
  /** Optional extra content rendered after the scrambling label. */
  children?: ReactNode;
  external?: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);

  const scramble = () => {
    const span = spanRef.current;
    if (!span) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(rafRef.current);
    span.style.width = `${span.offsetWidth}px`;
    const start = performance.now();
    const dur = 420;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const settled = Math.floor(t * label.length);
      span.textContent =
        label.slice(0, settled) +
        [...label.slice(settled)]
          .map((c) =>
            c === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]
          )
          .join("");
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else span.style.width = "";
    };
    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <a
      href={href}
      className={className}
      onPointerEnter={scramble}
      onFocus={scramble}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span
        ref={spanRef}
        className="inline-block whitespace-pre"
        aria-hidden="true"
      >
        {label}
      </span>
      <span className="sr-only">{label}</span>
      {children}
    </a>
  );
}

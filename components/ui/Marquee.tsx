import type { ReactNode } from "react";

/**
 * Infinite marquee strip — pure CSS animation (GPU transform only),
 * duplicated content for the seamless loop. Pauses entirely under
 * prefers-reduced-motion (see globals.css).
 */
export default function Marquee({
  children,
  duration = 30,
  reverse = false,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  /** Seconds per loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      className={`marquee overflow-hidden ${className ?? ""}`}
      aria-label={ariaLabel}
    >
      <div
        className="marquee-track flex w-max items-center"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

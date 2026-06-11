import { site } from "@/content/site";

/**
 * Hero — milestone (a) version: type, palette, layout.
 * The Signal Field 3D canvas, preloader hand-off, and kinetic type
 * reveals land in milestone (b) behind this same markup.
 */
export default function Hero() {
  const [first, last] = site.hero.name.split(" ");

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 md:px-12"
    >
      <p className="max-w-md text-xs uppercase tracking-[0.3em] text-muted md:text-sm">
        {site.hero.role}
      </p>

      <h1 className="display-expanded mt-8 font-display text-[clamp(3.2rem,13vw,12rem)] font-black uppercase leading-[0.88]">
        {first}
        <br />
        <span className="text-gold-shift">{last}</span>
      </h1>

      <p className="mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg">
        {site.hero.hook}
      </p>

      <p
        aria-hidden="true"
        className="absolute bottom-8 left-6 text-[10px] uppercase tracking-[0.4em] text-muted md:left-12"
      >
        {site.hero.scrollCue} ↓
      </p>
    </section>
  );
}

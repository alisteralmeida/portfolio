import { site } from "@/content/site";

/**
 * About — milestone (a) static prose; staggered line reveals come in
 * milestone (c).
 */
export default function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-12 md:py-36">
      <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
        {site.about.heading}
      </h2>
      <p className="mt-10 max-w-4xl font-display text-xl font-medium leading-snug md:text-3xl">
        {site.about.body}
      </p>
    </section>
  );
}

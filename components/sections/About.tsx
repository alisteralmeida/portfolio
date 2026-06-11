import { site } from "@/content/site";
import RevealLines from "@/components/ui/RevealLines";
import Reveal from "@/components/ui/Reveal";
import Portrait from "@/components/ui/Portrait";

/**
 * About — staggered line-mask reveal on the prose, with the portrait
 * (gold-graded, parallaxed, curtain-revealed) beside it.
 */
export default function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-12 md:py-36">
      <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
        {site.about.heading}
      </h2>

      <div className="mt-10 grid gap-14 md:grid-cols-[3fr_2fr] md:gap-20">
        <RevealLines className="max-w-4xl font-display text-xl font-medium leading-snug md:text-3xl">
          {site.about.body}
        </RevealLines>

        <Reveal className="md:-mt-10" y={0}>
          <Portrait
            src={site.about.portrait.src}
            alt={site.about.portrait.alt}
            width={site.about.portrait.width}
            height={site.about.portrait.height}
          />
        </Reveal>
      </div>
    </section>
  );
}

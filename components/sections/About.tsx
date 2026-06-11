import { site } from "@/content/site";
import RevealLines from "@/components/ui/RevealLines";
import Reveal from "@/components/ui/Reveal";
import Portrait from "@/components/ui/Portrait";

/**
 * About — editorial layout: a short display lead, then quiet body copy
 * at a comfortable reading measure (lighter weight, looser leading),
 * portrait on its own column. Both text blocks reveal line-by-line.
 */
export default function About() {
  return (
    <section id="about" className="px-6 py-28 md:px-12 md:py-44">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-accent md:col-span-2">
          {site.about.heading}
        </h2>

        <div className="md:col-span-6 lg:col-span-5">
          <RevealLines className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.01em] md:text-[2.6rem]">
            {site.about.lead}
          </RevealLines>
          <RevealLines
            className="mt-10 max-w-[36rem] text-base font-normal leading-[1.85] text-fg/70 md:text-lg"
            start="top 90%"
          >
            {site.about.body}
          </RevealLines>
        </div>

        <Reveal
          className="md:col-span-4 md:col-start-9 md:self-center"
          y={0}
        >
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

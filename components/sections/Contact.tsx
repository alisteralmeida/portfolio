import { site } from "@/content/site";
import Reveal from "@/components/ui/Reveal";
import RevealLines from "@/components/ui/RevealLines";
import Magnetic from "@/components/ui/Magnetic";
import Marquee from "@/components/ui/Marquee";
import ScrambleLink from "@/components/ui/ScrambleLink";

/**
 * Contact / footer — oversized "Let's talk" reveal, magnetic email CTA
 * with scramble hover, and the name marquee running across the foot.
 */
export default function Contact() {
  return (
    <footer id="contact" className="overflow-hidden border-t border-line">
      <div className="px-6 py-24 md:px-12 md:py-36">
        <RevealLines
          as="h2"
          className="display-expanded font-display text-[clamp(3rem,11vw,10rem)] font-black uppercase leading-[0.9]"
        >
          {site.contact.heading}
        </RevealLines>

        <Reveal delay={0.15}>
          <p className="mt-10 max-w-xl text-base leading-[1.8] text-fg/70 md:text-lg">
            {site.contact.tagline}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <Magnetic className="mt-14 inline-block">
            <ScrambleLink
              href={`mailto:${site.contact.email}`}
              label={site.contact.email}
              className="inline-block border border-line px-8 py-5 font-display text-lg font-bold transition-colors duration-500 hover:border-accent hover:text-accent md:px-12 md:py-7 md:text-2xl"
            />
          </Magnetic>
        </Reveal>

        <Reveal delay={0.3}>
          <ul className="mt-14 flex flex-wrap gap-x-12 gap-y-4 text-sm text-muted">
            <li>
              <a
                href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                className="transition-colors duration-300 hover:text-accent"
              >
                {site.contact.phone}
              </a>
            </li>
            <li>{site.contact.location}</li>
            <li>
              <ScrambleLink
                href={site.contact.linkedin}
                label="LinkedIn ↗"
                external
                className="transition-colors duration-300 hover:text-accent"
              />
            </li>
          </ul>
        </Reveal>
      </div>

      {/* Footer name marquee. */}
      <div className="border-t border-line py-6" aria-hidden="true">
        <Marquee duration={20}>
          <span className="display-expanded mx-6 whitespace-nowrap font-display text-4xl font-black uppercase text-fg/10 md:text-6xl">
            {site.hero.name} ·&nbsp;
          </span>
        </Marquee>
      </div>

      <div className="flex items-center justify-between border-t border-line px-6 py-5 text-[10px] uppercase tracking-[0.25em] text-muted md:px-12">
        <p>
          © {new Date().getFullYear()} {site.hero.name}
        </p>
        <p>{site.contact.location}</p>
      </div>
    </footer>
  );
}

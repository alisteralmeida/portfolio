import { site } from "@/content/site";
import LogoBadge from "@/components/ui/LogoBadge";
import Reveal from "@/components/ui/Reveal";

/**
 * Experience timeline — rows rise in with a stagger, logo slots mask-
 * reveal (see LogoBadge), and the whole row warms on hover.
 */
export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-line px-6 py-24 md:px-12 md:py-36"
    >
      <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
        {site.experience.heading}
      </h2>

      <ol className="mt-12 divide-y divide-line border-y border-line">
        {site.experience.entries.map((entry, i) => (
          <Reveal key={`${entry.org}-${entry.dates}`} delay={i * 0.05}>
            <li className="group flex flex-col gap-5 py-8 transition-colors duration-500 md:flex-row md:items-center md:gap-8">
              <LogoBadge
                logo={entry.logo}
                monogram={entry.monogram}
                alt={`${entry.org} logo`}
                size={56}
              />
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold transition-colors duration-300 group-hover:text-accent md:text-xl">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm text-muted">{entry.org}</p>
              </div>
              <p className="tabular text-xs uppercase tracking-[0.2em] text-muted">
                {entry.dates}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

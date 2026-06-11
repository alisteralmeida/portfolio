import { site } from "@/content/site";
import LogoBadge from "@/components/ui/LogoBadge";

/**
 * Experience timeline — milestone (a) static list with the logo slots
 * in place; scroll reveals + logo draw-on animations are milestone (e).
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
        {site.experience.entries.map((entry) => (
          <li
            key={`${entry.org}-${entry.dates}`}
            className="flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-8"
          >
            <LogoBadge
              logo={entry.logo}
              monogram={entry.monogram}
              alt={`${entry.org} logo`}
              size={56}
            />
            <div className="flex-1">
              <h3 className="font-display text-lg font-bold md:text-xl">
                {entry.role}
              </h3>
              <p className="mt-1 text-sm text-muted">{entry.org}</p>
            </div>
            <p className="tabular text-xs uppercase tracking-[0.2em] text-muted">
              {entry.dates}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

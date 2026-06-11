import { site } from "@/content/site";
import { formatStat } from "@/lib/format";

/**
 * Stats band — milestone (a) renders the final values statically;
 * scroll-triggered count-ups arrive in milestone (c) on this markup.
 */
export default function Stats() {
  return (
    <section
      id="stats"
      aria-label="Key results"
      className="border-y border-line px-6 py-20 md:px-12 md:py-28"
    >
      <dl className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3">
        {site.stats.map((stat) => (
          <div key={stat.label}>
            <dd className="display-expanded tabular font-display text-4xl font-black md:text-6xl">
              {formatStat(stat)}
            </dd>
            <dt className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

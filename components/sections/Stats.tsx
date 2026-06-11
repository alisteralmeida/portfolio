import { site } from "@/content/site";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

/**
 * Stats band — numbers count up from zero as the band scrolls into
 * view; each cell rises in with a stagger.
 */
export default function Stats() {
  return (
    <section
      id="stats"
      aria-label="Key results"
      className="border-y border-line px-6 py-20 md:px-12 md:py-28"
    >
      <dl className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3">
        {site.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <dd className="display-expanded font-display text-4xl font-black md:text-6xl">
              <CountUp
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </dd>
            <dt className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
              {stat.label}
            </dt>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

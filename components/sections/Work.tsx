import { site } from "@/content/site";
import { formatStat } from "@/lib/format";
import LogoBadge from "@/components/ui/LogoBadge";

/**
 * Work / case studies — milestone (a) renders the cards as a simple
 * vertical stack so content and hierarchy can be reviewed. The pinned
 * horizontal-scroll treatment (the centerpiece) is milestone (d).
 */
export default function Work() {
  return (
    <section id="work" className="px-6 py-24 md:px-12 md:py-36">
      <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
        {site.work.heading}
      </h2>

      <ol className="mt-12 space-y-6">
        {site.work.cases.map((cs, i) => {
          const [headline, ...rest] = cs.metrics;
          return (
            <li
              key={cs.code}
              className="border border-line bg-fg/[0.02] p-8 md:p-12"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-center gap-5">
                  <LogoBadge
                    logo={cs.logo}
                    monogram={cs.code}
                    alt={`${cs.title} logo`}
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted">
                      {cs.category} · {cs.channel}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold md:text-2xl">
                      {cs.title}
                    </h3>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="tabular font-display text-sm text-muted"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* The numbers are the hero of each card. */}
              <p className="display-expanded tabular mt-10 font-display text-5xl font-black text-gold-shift md:text-7xl">
                {formatStat(headline)}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
                {headline.label}
              </p>

              {rest.length > 0 && (
                <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
                  {rest.map((m) => (
                    <div key={m.label}>
                      <dd className="tabular font-display text-2xl font-bold">
                        {formatStat(m)}
                      </dd>
                      <dt className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              )}

              <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
                {cs.strategy}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

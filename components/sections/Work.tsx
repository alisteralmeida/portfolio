import { site } from "@/content/site";
import CountUp from "@/components/ui/CountUp";
import LogoBadge from "@/components/ui/LogoBadge";
import WorkRail from "@/components/work/WorkRail";
import WorkShot from "@/components/work/WorkShot";

/**
 * Work / case studies — pinned horizontal rail on desktop (see
 * WorkRail), vertical stack on mobile. Each card: the metric is the
 * hero, with the real Ads Manager screenshot underneath as proof.
 */
export default function Work() {
  return (
    <section id="work" className="relative border-t border-line py-24 md:py-0">
      <WorkRail
        heading={
          <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
            {site.work.heading}
          </h2>
        }
      >
        {site.work.cases.map((cs, i) => {
          const [headline, ...rest] = cs.metrics;
          return (
            <li
              key={cs.code}
              className="group flex flex-col border border-line bg-fg/[0.02] p-8 transition-colors duration-500 hover:border-accent/40 md:h-[72svh] md:w-[62vw] md:shrink-0 md:p-12 lg:w-[48vw]"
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

              <div data-card-num className="my-8 md:my-auto md:py-6">
                <p className="display-expanded font-display text-5xl font-black text-gold-shift md:text-[clamp(3.5rem,6vw,6.5rem)]">
                  <CountUp
                    value={headline.value}
                    prefix={headline.prefix}
                    suffix={headline.suffix}
                    decimals={headline.decimals}
                  />
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
                  {headline.label}
                </p>
              </div>

              {cs.shot && (
                <WorkShot
                  src={cs.shot.src}
                  width={cs.shot.width}
                  height={cs.shot.height}
                  alt={cs.shot.alt}
                />
              )}

              <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                {rest.length > 0 && (
                  <dl className="flex flex-wrap gap-x-12 gap-y-4">
                    {rest.map((m) => (
                      <div key={m.label}>
                        <dd className="font-display text-2xl font-bold">
                          <CountUp
                            value={m.value}
                            prefix={m.prefix}
                            suffix={m.suffix}
                            decimals={m.decimals}
                          />
                        </dd>
                        <dt className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">
                          {m.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="max-w-md text-sm leading-relaxed text-muted">
                  {cs.strategy}
                </p>
              </div>
            </li>
          );
        })}
      </WorkRail>
    </section>
  );
}

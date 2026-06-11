import { site } from "@/content/site";
import Reveal from "@/components/ui/Reveal";

/**
 * Capabilities — staggered cell reveals; each cell reacts to hover with
 * an accent sweep rising from the bottom (pure CSS, GPU transform).
 */
export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-line px-6 py-24 md:px-12 md:py-36"
    >
      <h2 className="text-xs uppercase tracking-[0.3em] text-accent">
        {site.capabilities.heading}
      </h2>

      <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {site.capabilities.groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07} className="bg-bg">
            <li className="group relative h-full overflow-hidden p-8">
              {/* Accent sweep — rises on hover. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 [transition-timing-function:cubic-bezier(0.83,0,0.17,1)] group-hover:scale-y-100"
              />
              <div className="relative transition-colors duration-300 group-hover:text-bg">
                <h3 className="font-display text-base font-bold uppercase tracking-wide">
                  {group.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-bg/80">
                  {group.items.join(" · ")}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

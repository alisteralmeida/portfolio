import { site } from "@/content/site";

/**
 * Capabilities — milestone (a) static grid; the hover-reactive
 * marquee/grid treatment is milestone (e).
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
        {site.capabilities.groups.map((group) => (
          <li key={group.title} className="bg-bg p-8">
            <h3 className="font-display text-base font-bold uppercase tracking-wide">
              {group.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {group.items.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

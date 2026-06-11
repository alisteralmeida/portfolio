import { site } from "@/content/site";
import Marquee from "@/components/ui/Marquee";

/**
 * Certifications — an infinite marquee strip (pauses under reduced
 * motion; the full list stays readable to screen readers via the
 * aria-label on the marquee).
 */
export default function Certifications() {
  return (
    <section
      aria-label={`Certifications: ${site.certifications.join(", ")}`}
      className="border-t border-line py-10"
    >
      <Marquee duration={26}>
        {site.certifications.map((cert) => (
          <span
            key={cert}
            className="mx-8 flex items-center gap-8 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.25em] text-muted"
          >
            {cert}
            <span aria-hidden="true" className="text-accent">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

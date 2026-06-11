import { site } from "@/content/site";

/**
 * Certifications strip — milestone (a) static; becomes part of the
 * marquee motion pass in milestone (e).
 */
export default function Certifications() {
  return (
    <section
      aria-label="Certifications"
      className="border-t border-line px-6 py-12 md:px-12"
    >
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
        {site.certifications.map((cert) => (
          <li
            key={cert}
            className="text-xs uppercase tracking-[0.25em] text-muted"
          >
            {cert}
          </li>
        ))}
      </ul>
    </section>
  );
}

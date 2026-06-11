import { site } from "@/content/site";

/**
 * Contact / footer — milestone (a) static layout; oversized animated
 * type, magnetic CTA, and the name marquee are milestone (f).
 */
export default function Contact() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="px-6 py-24 md:px-12 md:py-36">
        <h2 className="display-expanded font-display text-[clamp(3rem,11vw,10rem)] font-black uppercase leading-[0.9]">
          {site.contact.heading.split(" ")[0]}
          <br />
          <span className="text-gold-shift">
            {site.contact.heading.split(" ").slice(1).join(" ")}
          </span>
        </h2>

        <a
          href={`mailto:${site.contact.email}`}
          className="mt-14 inline-block font-display text-xl font-bold underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-300 hover:text-accent md:text-3xl"
        >
          {site.contact.email}
        </a>

        <ul className="mt-12 flex flex-wrap gap-x-12 gap-y-4 text-sm text-muted">
          <li>
            <a
              href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
              className="transition-colors duration-300 hover:text-accent"
            >
              {site.contact.phone}
            </a>
          </li>
          <li>{site.contact.location}</li>
          <li>
            <a
              href={site.contact.linkedin}
              className="transition-colors duration-300 hover:text-accent"
            >
              LinkedIn ↗
            </a>
          </li>
        </ul>
      </div>

      <div className="flex items-center justify-between border-t border-line px-6 py-5 text-[10px] uppercase tracking-[0.25em] text-muted md:px-12">
        <p>© {new Date().getFullYear()} {site.hero.name}</p>
        <p>Toronto, ON</p>
      </div>
    </footer>
  );
}

import { site } from "@/content/site";

/**
 * Fixed anchored nav. Server component — the smooth glide on anchor
 * clicks comes from Lenis (`anchors: true`), no JS needed here.
 * Hover/magnetic treatments arrive in the polish milestone.
 */
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="flex items-center justify-between px-6 py-5 md:px-12"
      >
        <a
          href="#top"
          className="font-display text-sm font-bold uppercase tracking-[0.2em]"
        >
          AA<span className="text-accent">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs uppercase tracking-[0.25em] text-muted transition-colors duration-300 hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-xs uppercase tracking-[0.25em] text-muted transition-colors duration-300 hover:text-accent md:hidden"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}

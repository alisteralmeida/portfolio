import Image from "next/image";
import { site } from "@/content/site";
import Marquee from "@/components/ui/Marquee";

/**
 * Brands strip — logo marquee of names worked with. Logos run dimmed
 * grayscale and bloom to full color on hover; the heading carries the
 * 40+ brands / 15 industries / 5 countries proof.
 */
export default function Brands() {
  return (
    <section
      aria-label={`Brands I have worked with: ${site.brands.logos
        .map((b) => b.name)
        .join(", ")}`}
      className="border-t border-line py-16 md:py-20"
    >
      <p className="px-6 text-center text-[10px] uppercase tracking-[0.4em] text-muted md:px-12">
        {site.brands.heading}
      </p>
      <div className="mt-10">
        <Marquee duration={34}>
          {site.brands.logos.map((brand) => (
            <span
              key={brand.name}
              className="mx-10 flex h-10 w-auto items-center md:mx-14"
              title={brand.name}
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={160}
                height={40}
                className="h-8 w-auto object-contain opacity-50 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:h-9"
              />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

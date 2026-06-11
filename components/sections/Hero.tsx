import { site } from "@/content/site";
import HeroStage from "@/components/hero/HeroStage";

/**
 * Hero — server shell; all motion (Signal Field canvas, kinetic name,
 * scroll dispersion) lives in the HeroStage client island. The name is
 * SSR'd inside HeroStage for SEO; only the WebGL canvas skips SSR.
 */
export default function Hero() {
  return (
    <section id="top" className="relative min-h-svh overflow-hidden">
      <HeroStage
        name={site.hero.name}
        role={site.hero.role}
        hook={site.hero.hook}
        scrollCue={site.hero.scrollCue}
      />
    </section>
  );
}

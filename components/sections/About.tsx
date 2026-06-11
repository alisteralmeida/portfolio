import { site } from "@/content/site";
import AboutScene from "@/components/about/AboutScene";

/**
 * About — server shell; the full-bleed pinned scene (edge-to-edge
 * portrait, layered text, fade-to-black + letter-dispersion exit)
 * lives in the AboutScene client island.
 */
export default function About() {
  return (
    <AboutScene
      label={site.about.heading}
      lead={site.about.lead}
      body={site.about.body}
      image={site.about.image}
    />
  );
}

import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Brands from "@/components/sections/Brands";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Capabilities from "@/components/sections/Capabilities";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

/**
 * Single long-scroll page. Stays a server component — heavy/animated
 * pieces (3D hero, preloader, cursor) mount inside sections as
 * dynamically-imported client islands in later milestones.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Brands />
        <About />
        <Work />
        <Capabilities />
        <Experience />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}

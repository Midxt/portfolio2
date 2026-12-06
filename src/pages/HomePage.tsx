import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { Experience } from "../components/sections/Experience";
import { Expertise } from "../components/sections/Expertise";
import { Hero } from "../components/sections/Hero";
import { Projects } from "../components/sections/Projects";
import { TechnicalEngagements } from "../components/sections/TechnicalEngagements";
import { TechnicalResearch } from "../components/sections/TechnicalResearch";

export function HomePage() {
  return (
    <>
      <Hero />
      <Projects featuredOnly />
      <About />
      <Expertise />
      <TechnicalResearch featuredOnly />
      <Experience featuredOnly />
      <TechnicalEngagements featuredOnly />
      <Contact />
    </>
  );
}

import { lazy, Suspense } from "react";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

const OrbitalSystem = lazy(() =>
  import("./OrbitalSystem").then((module) => ({
    default: module.OrbitalSystem,
  })),
);

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <Reveal>
          <p className="eyebrow">
            Computer Engineering | Software | Embedded Systems
          </p>
          <h1 className="hero__title">Building technology with purpose.</h1>
          <p className="hero__lead">
            I&apos;m Muhammed Lawal Idris, a Computer Engineering student
            interested in software development, embedded systems, and
            engineering design. I enjoy exploring how technology works and
            turning ideas into practical solutions.
          </p>
          <p className="hero__support">
            From developing software applications to exploring
            microcontroller-based systems and engineering models, I am driven by
            curiosity, learning, and practical problem-solving.
          </p>
          <div className="hero__actions">
            <Button to="/projects" variant="primary">
              Explore My Work
            </Button>
            <Button to="/contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            Currently exploring robotics programming and engineering systems
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Suspense
            fallback={
              <div
                className="orbital-system orbital-system--loading"
                aria-label="Loading interactive orbital map"
              />
            }
          >
            <OrbitalSystem />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}

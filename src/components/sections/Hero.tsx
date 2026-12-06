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
            Computer Engineering · 300 Level · Summit University Offa
          </p>
          <h1 className="hero__title">
            Engineering ideas into intelligent systems.
          </h1>
          <p className="hero__lead">
            I&apos;m Muhammed Lawal Idris, a Computer Engineering student
            working across software, hardware, research, and engineering
            design. I explore problems from different angles and turn what I
            learn into clear, practical work.
          </p>
          <p className="hero__support">
            My experience includes software development, embedded systems,
            robotics exploration, engineering design, published research, and
            seven years of tutoring and educational content development.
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
            B.Eng. Computer Engineering · Expected graduation 2029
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

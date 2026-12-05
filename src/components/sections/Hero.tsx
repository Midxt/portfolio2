import { motion, useReducedMotion } from 'motion/react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <Reveal>
          <p className="eyebrow">
            Computer Engineering | Software Development | Engineering
          </p>
          <h1 className="hero__title">Building technology with purpose.</h1>
          <p className="hero__lead">
            I&apos;m Muhammed Lawal Idris, a Computer Engineering student and
            technology enthusiast interested in building useful software,
            exploring engineering systems, and solving practical problems
            through technology.
          </p>
          <p className="hero__support">
            My interests span software development, engineering design,
            research, and digital solutions.
          </p>
          <div className="hero__actions">
            <Button to="/projects" variant="primary">
              Explore My Work
            </Button>
            <Button to="/contact" variant="secondary">
              Let&apos;s Connect
            </Button>
          </div>
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            Currently exploring robotics programming and engineering systems
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="hero__visual" aria-hidden="true">
            <motion.div
              className="hero__orbit"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 48, ease: 'linear', repeat: Infinity }
              }
            />
            <div className="hero__orbit hero__orbit--inner" />
            <div className="hero__node hero__node--a">Software</div>
            <div className="hero__node hero__node--b">Systems</div>
            <div className="hero__node hero__node--c">Design</div>
            <div className="hero__node hero__node--d">Research</div>
            <div className="hero__center">CE</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

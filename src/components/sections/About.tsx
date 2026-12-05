import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A little about me."
      description="A Computer Engineering student focused on useful technology, clear thinking, and practical implementation."
    >
      <div className="split">
        <Reveal>
          <div className="prose">
            <p>
              I&apos;m a Computer Engineering student at Summit University,
              Offa, with a strong interest in software development, engineering
              systems, and practical applications of technology.
            </p>
            <p>
              I enjoy learning how systems work, developing digital solutions,
              exploring engineering tools, and translating ideas into practical
              implementations.
            </p>
            <p>
              Beyond software development, I have experience in tutoring,
              technical documentation, research, and engineering design.
            </p>
            <p>
              I believe technology becomes valuable when it solves real problems
              and makes people&apos;s lives easier.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="about-visual surface-card">
            <div className="about-visual__panel">
              <p className="eyebrow">Focus</p>
              <div className="stat-row">
                <div className="stat">
                  <strong>Computer Engineering</strong>
                  <span>Academic foundation in systems and technology</span>
                </div>
                <div className="stat">
                  <strong>Software &amp; Design</strong>
                  <span>Building interfaces and exploring engineering models</span>
                </div>
                <div className="stat">
                  <strong>Teaching &amp; Documentation</strong>
                  <span>Explaining concepts and organising technical information</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
